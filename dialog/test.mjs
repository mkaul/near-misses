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

// ── Selbstprüfung ───────────────────────────────────────────────────────────
const { buildDiagnosis, profile } = await import('./diagnose.js');
for (const id of ['buddha', 'christ', 'islam', 'nonduality']) {
  const probes = (await import(`./proben-${id}.js`)).default;
  const d = buildDiagnosis(probes, maps[id], { id, name: NAMES[id] });

  await test(`Selbstprüfung ${id}: Proben vollständig (DE/EN, Gewichte, Gegenprüfung)`, async () => {
    for (const k of KS) {
      const c = probes.classes[k];
      for (const pr of [c.s, c.p]) {
        assert.ok(pr.de && pr.en, `${k}: Frage ohne de/en`);
        // A class with two sides (cold / overheated) may have two clear signals.
        const w = pr.options.map(o => o.w).sort();
        assert.deepEqual(w.slice(0, 3), [0, 1, 2], `${k}: Gewichte 0 und 1 je einmal, 2 mindestens einmal`);
        assert.ok(w.slice(3).every(x => x === 2));
        assert.equal(new Set(pr.options.map(o => o.id)).size, pr.options.length, `${k}: ids eindeutig`);
        assert.ok(pr.options.every(o => o.de && o.en && o.id));
      }
      assert.ok(KS.includes(c.g.to), `${k}: Ziel der Gegenprüfung`);
      assert.ok(c.g.text.de && c.g.text.en && c.g.q.de && c.g.q.en);
      assert.ok(c.g.options.some(o => o.kipp === 2) && c.g.options.some(o => o.kipp === 0));
      assert.ok(c.g.options.every(o => o.fb.de && o.fb.en));
    }
  });

  await test(`Selbstprüfung ${id}: gültiger Dialog, alle Knoten erreichbar, Läufe enden`, async () => {
    const { errors, warnings } = validateDialog(d);
    assert.deepEqual(errors, []);
    assert.deepEqual(warnings, []);
    const seen = new Set();
    for (let seed = 1; seed <= 300; seed++) {
      const r = rng(seed);
      const { state, seen: views } = walk(d, v => v.options[Math.floor(r() * v.options.length)].id);
      assert.ok(state.finished);
      views.forEach(v => seen.add(v.id));
    }
    assert.deepEqual(Object.keys(d.nodes).filter(n => n !== 'profil' && !seen.has(n)), []);
  });

  await test(`Selbstprüfung ${id}: ohne Signal kurz, mit Signal Vertiefung und Gegenprüfung`, async () => {
    const zero = k => probes.classes[k].s.options.find(o => o.w === 0).id;
    // No signals anywhere, "no" to every test question: only the screening and the test questions.
    let { state, seen } = walk(d, v => (v.id.startsWith('s-') ? zero(v.section) : 'no'));
    assert.deepEqual(seen.filter(v => v.kind === 'question').map(v => v.id), [...KS.map(k => `s-${k}`), ...KS.map(k => `q-${k}`)]);
    assert.ok(Object.values(profile(d, state)).every(p => p.level === 'none'));
    // A clear signal for A only, then tip over in the counter-check.
    const strongA = probes.classes.A.s.options.find(o => o.w === 2).id;
    const tipA = probes.classes.A.g.options.find(o => o.kipp === 2).id;
    ({ state, seen } = walk(d, v => {
      if (v.id === 's-A') return strongA;
      if (v.id.startsWith('s-')) return zero(v.section);
      if (v.id === 'p-A') return probes.classes.A.p.options.find(o => o.w === 2).id;
      if (v.id === 'g-A') return tipA;
      if (v.id.startsWith('g-')) return probes.classes[v.section].g.options.find(o => !o.kipp).id;
      if (v.id.startsWith('p-')) return probes.classes[v.section].p.options.find(o => o.w === 0).id;
      return 'no';
    }));
    const ids = seen.map(v => v.id);
    assert.ok(['p-A', 'q-A', 'e-A', 'g-A'].every(n => ids.includes(n)));
    const to = probes.classes.A.g.to;
    assert.ok(ids.includes(`p-${to}`), 'die Zielklasse des Kippens wird vertieft');
    assert.ok(seen.find(v => v.id === 'q-A').lead, 'Prüffrage mit Hinweis auf die Proben');
    assert.match(seen.find(v => v.id === 'e-A').text, /blinder Fleck/);
    const p = profile(d, state);
    assert.equal(p.A.level, 'strong');
    assert.ok(p.A.blind);
    assert.deepEqual(p[to].tippedFrom, ['A']);
  });
}

await test('Selbstprüfung nonduality: F erkennt beide Seiten, kalt und überhitzt', async () => {
  const probes = (await import('./proben-nonduality.js')).default;
  const d = buildDiagnosis(probes, maps.nonduality, { id: 'nonduality', name: NAMES.nonduality });
  const run = (s, p, g) => walk(d, v => {
    if (v.id === 's-F') return s;
    if (v.id === 'p-F') return p;
    if (v.id === 'g-F') return g;
    if (v.id.startsWith('s-')) return probes.classes[v.section].s.options.find(o => o.w === 0).id;
    return 'no';
  });
  for (const [s, p, tip] of [['kaum', 'weiter', 'untergehen'], ['raus', 'abbekommen', 'schlucken']]) {
    const held = profile(d, run(s, p, 'sagen').state);
    const tipped = profile(d, run(s, p, tip).state);
    assert.ok(held.F.blind && held.F.probe > 0 && held.F.tipsIn === 0, s);
    assert.deepEqual(tipped.F.tippedFrom, ['F'], tip);
    assert.ok(KS.filter(k => k !== 'F').every(k => tipped[k].level === 'none'), s);
  }
});

// ── Unterscheiden ───────────────────────────────────────────────────────────
const { buildPairDialog, pairResult, SAME } = await import('./unterscheidung.js');
const { PAIRS } = await import('./paare.js');

await test('Paare: Auswahl und Daten vollständig', async () => {
  assert.equal(PAIRS.filter(p => p.kind === 'innen').length, 10);
  assert.equal(PAIRS.filter(p => p.kind === 'quer').length, 4);
  assert.equal(PAIRS.filter(p => p.kind === 'schutz').length, 1);
  assert.equal(new Set(PAIRS.map(p => p.id)).size, PAIRS.length, 'ids eindeutig');
  for (const p of PAIRS) {
    if (p.kind === 'innen' || p.kind === 'schutz') {
      if (p.kind === 'innen') assert.ok(maps[p.map].entries.some(e => e.id === p.entry), `${p.id}: Eintrag fehlt`);
      else {
        for (const [m, id] of p.links) assert.ok(maps[m].entries.some(e => e.id === id), `${p.id}: ${m}#${id} fehlt`);
        for (const x of [p.title, p.labels.miss, p.labels.real, p.help, p.end]) assert.ok(x.de && x.en, `${p.id}: de/en`);
      }
      const is = p.items.map(i => i.is);
      assert.ok(is.includes('miss') && is.includes('real') && is.includes('open'), `${p.id}: miss, real und open nötig`);
      assert.equal(p.crit.options.filter(o => o.right).length, 1, `${p.id}: genau ein Kriterium`);
      for (const x of [p.real || p.title, p.intro, p.source, p.crit.q, ...p.items.map(i => i.fb), ...p.crit.options.map(o => o.fb)]) assert.ok(x.de && x.en, `${p.id}: de/en`);
      assert.ok(p.items.every(i => i.de && i.en));
    } else {
      assert.ok(SAME.some(o => o.id === p.answer), `${p.id}: answer`);
      assert.ok(p.sentences.length >= 4 && new Set(p.sentences.map(x => x.map)).size === 4, `${p.id}: alle vier Karten`);
      for (const x of p.sentences) {
        assert.ok(maps[x.map].entries.some(e => e.id === x.entry), `${p.id}: ${x.map}#${x.entry} fehlt`);
        assert.ok(p.kinds.some(k => k.id === x.right) && (x.half || []).every(hh => p.kinds.some(k => k.id === hh)));
        assert.ok(x.fb.de && x.fb.en);
      }
      assert.ok(p.close.de && p.close.en && p.title.de && p.title.en);
    }
  }
});

for (const p of PAIRS) {
  await test(`Paar ${p.id}: gültiger Dialog, alle Knoten erreichbar, Läufe enden`, async () => {
    const d = buildPairDialog(p, maps);
    const { errors, warnings } = validateDialog(d);
    assert.deepEqual(errors, []);
    assert.deepEqual(warnings, []);
    const seen = new Set();
    for (let seed = 1; seed <= 120; seed++) {
      const r = rng(seed);
      const { state, seen: views } = walk(d, v => v.options[Math.floor(r() * v.options.length)].id);
      assert.ok(state.finished);
      views.forEach(v => seen.add(v.id));
    }
    assert.deepEqual(Object.keys(d.nodes).filter(n => n !== 'ende' && !seen.has(n)), []);
  });
}

await test('Paar innen: falsches Kriterium kehrt mit Spiegel zurück, richtige Antworten werden erkannt', async () => {
  const p = PAIRS.find(x => x.id === 'zeuge');
  const d = buildPairDialog(p, maps);
  const wrong = p.crit.options.find(o => !o.right).id;
  const right = p.crit.options.find(o => o.right).id;
  let visits = 0;
  const { state, seen } = walk(d, v => {
    if (v.id.startsWith('i-')) return p.items.find(i => `i-${i.id}` === v.id).is;
    if (v.id === 'krit') return ++visits === 1 ? wrong : right;
    return v.options[0].id;
  });
  const second = seen.filter(v => v.id === 'krit')[1];
  assert.ok(second.lead.includes('Zweiter Versuch'));
  const res = pairResult(d, state);
  assert.ok(res.filter(r => r.id.startsWith('i-')).every(r => r.verdict === 'right'));
  assert.equal(res.find(r => r.id === 'krit').verdict, 'right');
  assert.ok(seen.some(v => v.id === 'quelle'));
});

await test('Paar quer: Schlussfrage spiegelt die erste Antwort', async () => {
  const p = PAIRS.find(x => x.id === 'ichbin');
  const d = buildPairDialog(p, maps);
  const { seen, state } = walk(d, v => (v.id === 'erst' ? 'gleich' : v.id === 'zweit' ? p.answer : v.options[0].id));
  const z = seen.find(v => v.id === 'zweit');
  assert.ok(z.lead.includes(SAME.find(o => o.id === 'gleich').de));
  assert.equal(pairResult(d, state).find(r => r.id === 'zweit').verdict, 'right');
  assert.equal(d.entries.length, 5);
});

await test('Schutzpaar: jeder Weg führt über die Hilfe-Seite, Links auf beide Karten', async () => {
  const p = PAIRS.find(x => x.kind === 'schutz');
  const d = buildPairDialog(p, maps);
  for (let seed = 1; seed <= 60; seed++) {
    const r = rng(seed);
    const { seen } = walk(d, v => v.options[Math.floor(r() * v.options.length)].id);
    assert.ok(seen.some(v => v.id === 'hilfe'), 'Hilfe-Seite fehlt in einem Lauf');
  }
  assert.deepEqual([...new Set(d.entries.map(e => e.map))].sort(), ['buddha', 'nonduality']);
  assert.match(d.nodes.hilfe.text.de, /cheetahhouse\.org/);
  assert.match(d.nodes.hilfe.text.de, /0800 111 0 111/);
});

await test('Fall „Selbstdenken“: Kants drei Maximen, gültige Punkte, Fallübung auf allen Karten', async () => {
  const c = faelle.cases.find(x => x.id === 'selbstdenken');
  assert.ok(c, 'Fall fehlt');
  assert.match(c.de.open, /An der Stelle jedes andern denken/);
  assert.match(c.de.open, /AA 5:294/);
  for (const [m, ids] of Object.entries(c.points)) for (const id of ids) assert.ok(maps[m].entries.some(e => e.id === id), `${m}#${id}`);
  assert.equal(c.hits.G.level, 'yes');
});

await test('Alle Fälle: DE und EN vollständig, sieben Klassen, gültige Punkte', async () => {
  for (const c of faelle.cases) {
    for (const l of ['de', 'en']) for (const f of ['name', 'desc', 'kern', 'open']) assert.ok(c[l]?.[f], `${c.id}: ${l}.${f} fehlt`);
    for (const k of 'ABCDEFG') {
      assert.ok(['yes', 'part', 'no'].includes(c.hits[k]?.level), `${c.id}: Klasse ${k}`);
      assert.ok(c.hits[k].de && c.hits[k].en, `${c.id}: Text zu Klasse ${k}`);
    }
    for (const [m, ids] of Object.entries(c.points)) for (const id of ids) assert.ok(maps[m].entries.some(e => e.id === id), `${c.id}: ${m}#${id}`);
  }
});

// ── Kant Atlas ──────────────────────────────────────────────────────────────
const { splitKant, kantURL } = await import('./kant.js');

await test('Kant-Verweise: Format AA Band:Seite.Zeile wird zu Kant Atlas', async () => {
  assert.equal(kantURL('8', '134', '27'), 'https://kantatlas.com/8:134.27');
  const parts = splitKant('Kant (AA 3:108.19) und AA 5:294.16. Nicht: BAA 3:1, AA 3:108x');
  const links = parts.filter(x => typeof x !== 'string');
  assert.deepEqual(links.map(l => l.href), ['https://kantatlas.com/3:108.19', 'https://kantatlas.com/5:294.16']);
  assert.equal(parts.map(x => (typeof x === 'string' ? x : x.text)).join(''), 'Kant (AA 3:108.19) und AA 5:294.16. Nicht: BAA 3:1, AA 3:108x');
});

await test('Kant-Verweise in Paaren und Fällen haben alle eine Zeilennummer', async () => {
  const texts = [JSON.stringify(PAIRS), JSON.stringify(faelle)];
  for (const p of PAIRS) texts.push(JSON.stringify(buildPairDialog(p, maps).nodes));
  const refs = texts.flatMap(t => [...t.matchAll(/AA \d+:\d+(\.\d+)?/g)]);
  assert.ok(refs.length > 10);
  assert.deepEqual(refs.filter(m => !m[1]).map(m => m[0]), []);
});

await test('Kartendateien: Verlinkungsregel für Kant Atlas', async () => {
  for (const m of index) {
    const rule = maps[m.id].linking.rules.find(r => r.url.startsWith('https://kantatlas.com/'));
    assert.ok(rule, `${m.id}: Regel fehlt`);
    const rx = new RegExp(rule.pattern, 'gu');
    const hit = rx.exec('siehe AA 7:133.19.');
    assert.deepEqual([hit[1], hit[2], hit[3]], ['7', '133', '19']);
  }
});

console.log(`\n${passed}/${passed + failed} bestanden.`);
process.exit(failed ? 1 : 0);
