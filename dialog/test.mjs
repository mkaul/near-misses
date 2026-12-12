#!/usr/bin/env node
// Tests for the case exercise:  node dialog/test.mjs
// - vendored engine files unchanged (checksums in dialog/VENDOR.md)
// - every case × every map yields a valid dialogue
// - random walks always end; a "far" answer leads to the follow-up question
// - comparison and counter-reading export
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import { validateDialog, newState, viewNode, choose, MAX_VISITS } from './engine.js';
import { buildCaseDialog, comparison, differing, counterReading, touchedEntries, KS } from './fallubung.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const json = async p => JSON.parse(await readFile(path.join(root, p), 'utf8'));
const NAMES = { buddha: { de: 'Buddhismus', en: 'Buddhism' }, christ: { de: 'Christentum', en: 'Christianity' }, islam: { de: 'Islam', en: 'Islam' }, nonduality: { de: 'Nondualität', en: 'Nonduality' } };

let passed = 0;
let failed = 0;
async function test(name, fn) {
  try { await fn(); passed++; console.log(`✓ ${name}`); } catch (e) { failed++; console.error(`✗ ${name}\n  ${e.message}`); }
}

function rng(seed) {
  return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
function walk(dialog, pick, max = 200) {
  let s = newState(dialog);
  const seen = [];
  for (let i = 0; i < max && !s.finished; i++) {
    const v = viewNode(dialog, s);
    seen.push(v);
    s = choose(dialog, s, v.kind === 'question' ? pick(v, s) : 'next', '2026-12-12T12:00:00.000Z').state;
  }
  return { state: s, seen };
}

const faelle = await json('map-editor/maps/faelle.json');
const index = await json('map-editor/maps/index.json');
const maps = Object.fromEntries(await Promise.all(index.map(async m => [m.id, await json(path.join('map-editor', m.file))])));

await test('Übernommene Engine-Dateien sind unverändert (VENDOR.md)', async () => {
  const vendor = await readFile(path.join(here, 'VENDOR.md'), 'utf8');
  for (const f of ['engine.js', 'richtext.js']) {
    const want = vendor.match(new RegExp(`\\| ${f.replace('.', '\\.')} \\| ([0-9a-f]{16}) \\|`))?.[1];
    const have = createHash('sha256').update(await readFile(path.join(here, f))).digest('hex').slice(0, 16);
    assert.equal(have, want, `${f} weicht von der Kopie im Fessel-Dialog ab – dort ändern und neu kopieren`);
  }
});

for (const c of faelle.cases) {
  for (const m of index) {
    const meta = { id: m.id, name: NAMES[m.id] || { de: m.id, en: m.id } };
    const d = buildCaseDialog(c, maps[m.id], meta);
    await test(`${c.id} × ${m.id}: gültiger Dialog, alle Zufallsläufe enden`, async () => {
      const { errors } = validateDialog(d);
      assert.deepEqual(errors, []);
      for (let seed = 1; seed <= 60; seed++) {
        const r = rng(seed);
        const { state } = walk(d, v => v.options[Math.floor(r() * v.options.length)].id);
        assert.ok(state.finished, `Lauf ${seed} endet nicht`);
        assert.ok(Object.values(state.visits).every(n => n <= MAX_VISITS));
      }
    });
  }
}

const theCase = faelle.cases.find(c => c.id === 'einverstanden');
const meta = { id: 'buddha', name: NAMES.buddha };
const d = buildCaseDialog(theCase, maps.buddha, meta);

await test('einverstanden: Klassennamen und Prüffragen kommen aus der gewählten Karte', async () => {
  const v = viewNode(d, choose(d, newState(d), 'next').state, 'de');
  assert.equal(v.id, 'k-A');
  assert.ok(v.title.startsWith('A · ' + maps.buddha.classes[0].de.name));
  assert.ok(v.text.includes(maps.buddha.classes[0].de.q));
  const christ = buildCaseDialog(theCase, maps.christ, { id: 'christ', name: NAMES.christ });
  assert.ok(viewNode(christ, choose(christ, newState(christ), 'next').state, 'de').title.includes(maps.christ.classes[0].de.name));
});

await test('Weit auseinander führt zur Rückfrage; „noch einmal lesen“ kehrt mit Spiegel zurück', async () => {
  const k = KS.find(x => theCase.hits[x].level === 'yes' || theCase.hits[x].level === 'no');
  const far = theCase.hits[k].level === 'yes' ? 'no' : 'yes';
  let s = choose(d, newState(d), 'next').state;
  for (const x of KS.slice(0, KS.indexOf(k))) s = choose(d, s, theCase.hits[x].level).state;
  assert.equal(s.current, `k-${k}`);
  const r = choose(d, s, far);
  assert.equal(r.feedback.verdict, 'far');
  assert.equal(r.to, `r-${k}`);
  s = choose(d, r.state, 'reread').state;
  assert.equal(s.current, `k-${k}`);
  const v = viewNode(d, s, 'de');
  assert.equal(v.mirror.visit, 2);
  assert.ok(v.lead.includes('Zweiter Blick'));
  assert.ok(v.options.find(o => o.id === far).previous);
});

await test('Vergleich, Abweichungen und Gegenlesart im Einreichungsformat', async () => {
  // Answer everything like the map except one class, where we disagree.
  const k = KS.find(x => theCase.hits[x].level !== 'part');
  const other = theCase.hits[k].level === 'yes' ? 'no' : 'yes';
  const { state } = walk(d, v => {
    if (v.id === `k-${k}`) return other;
    if (v.id === `r-${k}`) return 'dissent';
    return v.id.startsWith('k-') ? theCase.hits[v.id.slice(2)].level : v.options[0].id;
  });
  const cmp = comparison(theCase, state);
  assert.equal(cmp[k].mine, other);
  assert.ok(cmp[k].dissent);
  assert.deepEqual(differing(cmp), [k]);
  const file = counterReading(theCase, maps.buddha, meta, { [k]: { level: other, text: 'Meine Begründung.' } }, 'de', new Date(2026, 11, 12));
  const sub = JSON.parse(file.text);
  assert.equal(sub.format, 'landkarte-faelle/1');
  assert.equal(sub.cases.length, 1);
  const out = sub.cases[0];
  assert.equal(out.id, 'einverstanden-gegenlesart-buddha-2026-12-12');
  assert.equal(file.name, `${out.id}.json`);
  assert.equal(out.hits[k].level, other);
  assert.equal(out.hits[k].de, 'Meine Begründung.');
  for (const x of KS.filter(x => x !== k)) assert.deepEqual(out.hits[x], theCase.hits[x]);
  assert.ok(out.de.name.endsWith('(Gegenlesart)') && out.en.name.endsWith('(counter-reading)'));
  assert.deepEqual(out.points, theCase.points);
  assert.ok(faelle.cases.every(c => c.id !== out.id), 'neue id, damit nichts überschrieben wird');
});

await test('Berührte Einträge der gewählten Karte', async () => {
  const t = touchedEntries(theCase, maps.buddha, 'buddha');
  assert.equal(t.length, (theCase.points.buddha || []).length);
  assert.ok(t.every(e => e.label.de && e.label.en));
});

console.log(`\n${passed}/${passed + failed} bestanden.`);
process.exit(failed ? 1 : 0);
