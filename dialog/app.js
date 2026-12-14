// Dialogue page (dialog.html), two kinds of dialogue on the vendored engine:
//   ?case=…&map=…  case exercise (fallubung.js): assess a case, compare with the map
//   ?pruefen=<map> self-examination (diagnose.js + proben-<map>.js): probe one's own statement
//   ?paar=<id>     discrimination dialogue (unterscheidung.js + paare.js): near miss vs. the genuine, or one wording across maps
// Without parameters it lists all three. State lives in localStorage only.
import { newState, viewNode, choose, undo } from './engine.js';
import { parseRich } from './richtext.js';
import { buildCaseDialog, comparison, differing, counterReading, touchedEntries, KS, LEVELS, LEVEL_TEXT, VERDICT_TEXT } from './fallubung.js';
import { buildDiagnosis, profile } from './diagnose.js';
import { buildPairDialog, pairResult, MAP_NAMES } from './unterscheidung.js';
import { PAIRS } from './paare.js';
import { splitKant } from './kant.js';

// Maps with hand-written probes for the self-examination (dialog/proben-<id>.js).
const PROBE_MAPS = ['buddha', 'christ', 'islam', 'nonduality'];

const REPO = 'mkaul/near-misses';
const BRANCH = 'main';
const MAX_URL = 7000;
const MAPS = [
  ['buddha', { de: 'Buddhismus', en: 'Buddhism' }],
  ['christ', { de: 'Christentum', en: 'Christianity' }],
  ['islam', { de: 'Islam', en: 'Islam' }],
  ['nonduality', { de: 'Nondualität', en: 'Nonduality' }],
];
const MAP_NAME = Object.fromEntries(MAPS);

const T = {
  de: {
    title: 'Dialoge', kicker: 'Prototyp', nav: 'Dialoge', apps: 'Anwendungen',
    selfH: 'Eigene Aussage prüfen', selfSub: 'Schreib einen Satz auf, den du für wahr hältst oder nach dem du übst. Sieben indirekte Fragen tasten ihn ab, wo etwas anschlägt, geht der Dialog tiefer, und jede Klasse endet mit einer Gegenprüfung. Am Ende steht ein Profil A–G. Was du schreibst, bleibt in diesem Browser.',
    selfWith: 'Prüfen mit der Karte:', selfLbl: 'Selbstprüfung', yourStatement: 'Dein Satz', statementPh: 'Zum Beispiel: „Ich bin das Gewahrsein, in dem alles erscheint.“',
    statementNeed: 'Schreib zuerst deinen Satz auf.', holds: 'Hält die Mitte', tips: 'Kippt',
    profH: 'Profil A–G', profLegend: { strong: 'deutlich', hint: 'Hinweis', none: 'unauffällig' },
    probeLbl: 'Signal der Fragen', selfAns: 'eigene Einschätzung', tippedFrom: ks => `Gekippt aus ${ks.join(', ')}`, blind: 'Die Fragen sehen hier mehr als du: möglicher blinder Fleck.',
    noneFlag: 'Keine Klasse schlägt an. Das kann heißen, dass dein Satz trägt, oder dass die Fragen ihn nicht treffen. Probier dieselbe Prüfung mit einer anderen Karte.',
    recog: 'Erkennen', back: 'Der Weg zurück', entriesH: 'Einträge der Karte zu dieser Klasse',
    otherMap: 'Mit einer anderen Karte prüfen', copy: 'Ergebnis als Text kopieren', copied: 'In die Zwischenablage kopiert.', copyFail: 'Kopieren ging nicht. Markiere den Text und kopiere ihn von Hand.',
    restartSelfQ: 'Die Prüfung neu beginnen? Deine Antworten werden gelöscht, dein Satz bleibt stehen.',
    casesH: 'Fälle üben', listH: 'Sokratische Dialoge', listSub: 'Zwei Arten, die Karten nicht nur zu lesen, sondern an sich selbst zu prüfen.',
    casesSub: 'Nimm einen Fall der Karten und schätze ihn selbst ein, Klasse für Klasse. Danach siehst du, wie die Karte ihn einschätzt und warum. Wähle die Karte, durch deren Brille du prüfen willst: Die Klassen A–G heißen in jeder Tradition anders und fragen anders.',
    lens: 'Prüfen mit:', resume: 'fortsetzen', next: 'Weiter', begin: 'Beginnen', undo: '↶ Zurück', restart: 'Neu beginnen',
    restartQ: 'Diese Übung neu beginnen? Deine bisherigen Antworten zu diesem Fall und dieser Karte werden gelöscht.',
    pairsH: 'Unterscheiden', pairsSub: 'Ausgewählte Paare, an denen sich die Karten schärfen: der Near Miss gegen das Echte, das er nachahmt, und dieselbe Formulierung auf mehreren Karten.',
    innenH: 'Near Miss oder das Echte?', querH: 'Quer durch die Karten: dieselbe Bewegung?', pairLbl: 'Unterscheiden', acrossLbl: 'quer durch die Karten',
    schutzH: 'Zum Schutz: Fortschritt oder Warnzeichen?', schutzLbl: 'zum Schutz',
    pv: { right: 'Getroffen', partial: 'Halb', miss: 'Daneben', open: 'Notiert' },
    pairResH: 'Deine Antworten', pairMaps: 'Auf den Karten ansehen', otherPairs: 'Weitere Paare', restartPairQ: 'Dieses Paar neu beginnen? Deine Antworten werden gelöscht.',
    visit: n => `Du bist zum ${n}. Mal hier.`, previous: 'zuletzt gewählt', caseLbl: 'Fall', with: 'Karte',
    cmpH: 'Deine Sicht und die der Karte', cls: 'Klasse', mine: 'Du', map: 'Karte', why: 'warum?',
    notAnswered: '–', convinced: 'überzeugt', dissented: 'Widerspruch',
    disH: 'Gegenlesart', disSub: 'Bei diesen Klassen bleibst du bei einer anderen Sicht als die Karte. Schreib bei denen, die dir wichtig sind, kurz auf, warum; Klassen ohne Begründung behalten die Sicht der Karte. Daraus entsteht eine Einreichung, die als neuer Fall „Gegenlesart“ vorgeschlagen wird; der Originalfall bleibt unverändert.',
    disNone: 'Du hast überall die Sicht der Karte geteilt oder dich überzeugen lassen. Wenn du trotzdem widersprechen willst, beginne neu und antworte so, wie du es siehst.',
    level: 'Deine Einschätzung', reason: 'Deine Begründung', download: '⬇ Als JSON herunterladen', submit: 'Auf GitHub einreichen',
    sent: 'GitHub ist in einem neuen Tab geöffnet, Dateiname und Inhalt sind eingetragen. Dort „Propose changes“ und „Create pull request“ wählen. Ohne GitHub-Konto: die Datei herunterladen und dem Autor schicken.',
    sentLong: 'GitHub ist in einem neuen Tab geöffnet, der Dateiname ist eingetragen. Der Inhalt war zu lang für den Link und liegt in der Zwischenablage: im GitHub-Editor einfügen, dann „Propose changes“ und „Create pull request“.',
    clipFail: 'Die Zwischenablage ließ sich nicht beschreiben; die Datei wird stattdessen heruntergeladen.',
    needReason: 'Schreib bei mindestens einer Klasse eine Begründung, die von der Karte abweicht. Klassen ohne Begründung behalten die Sicht der Karte.',
    seeH: 'Auf der Karte', seeSub: 'Diese Einträge der Karte berührt der Fall:', seeCase: 'Fall auf der Karte hervorheben',
    otherH: 'Mit einer anderen Karte prüfen', toList: 'Zur Übersicht',
    notFound: 'Diesen Fall oder diese Karte gibt es nicht.', loadErr: 'Die Daten konnten nicht geladen werden. Die Fallübung braucht einen Webserver (http/https).',
  },
  en: {
    title: 'Dialogues', kicker: 'Prototype', nav: 'Dialogues', apps: 'Applications',
    selfH: 'Examine your own statement', selfSub: 'Write down a statement you hold to be true or practise by. Seven indirect questions probe it; where something shows, the dialogue goes deeper, and each class ends with a counter-check. At the end there is a profile A–G. What you write stays in this browser.',
    selfWith: 'Examine with the map:', selfLbl: 'Self-examination', yourStatement: 'Your statement', statementPh: 'For example: “I am the awareness in which everything appears.”',
    statementNeed: 'First write down your statement.', holds: 'Holds the middle', tips: 'Tips over',
    profH: 'Profile A–G', profLegend: { strong: 'clear', hint: 'hint', none: 'nothing notable' },
    probeLbl: 'signal from the questions', selfAns: 'own assessment', tippedFrom: ks => `Tipped over from ${ks.join(', ')}`, blind: 'The questions see more here than you do: a possible blind spot.',
    noneFlag: 'No class shows. That may mean your statement holds, or that the questions miss it. Try the same examination with another map.',
    recog: 'Recognising', back: 'The way back', entriesH: 'Entries of the map for this class',
    otherMap: 'Examine with another map', copy: 'Copy result as text', copied: 'Copied to the clipboard.', copyFail: 'Copying failed. Select the text and copy it by hand.',
    restartSelfQ: 'Start the examination again? Your answers will be deleted; your statement stays.',
    casesH: 'Practise with cases', listH: 'Socratic dialogues', listSub: 'Two ways not only to read the maps but to test them on yourself.',
    casesSub: 'Take a case from the maps and assess it yourself, class by class. Then you see how the map assesses it and why. Choose the map whose lens you want to test with: the classes A–G have different names and ask differently in each tradition.',
    lens: 'Test with:', resume: 'continue', next: 'Continue', begin: 'Begin', undo: '↶ Back', restart: 'Start again',
    restartQ: 'Start this exercise again? Your answers for this case and map so far will be deleted.',
    pairsH: 'Telling apart', pairsSub: 'Selected pairs on which the maps sharpen: the near miss against the genuine thing it imitates, and the same wording on several maps.',
    innenH: 'Near miss or the genuine thing?', querH: 'Across the maps: the same movement?', pairLbl: 'Telling apart', acrossLbl: 'across the maps',
    schutzH: 'For protection: progress or warning sign?', schutzLbl: 'for protection',
    pv: { right: 'Spot on', partial: 'Halfway', miss: 'Missed', open: 'Noted' },
    pairResH: 'Your answers', pairMaps: 'See them on the maps', otherPairs: 'More pairs', restartPairQ: 'Start this pair again? Your answers will be deleted.',
    visit: n => `This is your visit no. ${n} here.`, previous: 'chosen last time', caseLbl: 'Case', with: 'Map',
    cmpH: 'Your view and the map’s', cls: 'Class', mine: 'You', map: 'Map', why: 'why?',
    notAnswered: '–', convinced: 'convinced', dissented: 'disagreement',
    disH: 'Counter-reading', disSub: 'For these classes you keep a different view from the map. For the ones that matter to you, write down briefly why; classes without a reasoning keep the map’s view. This becomes a submission proposed as a new case “counter-reading”; the original case stays unchanged.',
    disNone: 'You shared the map’s view everywhere or were convinced by it. If you still want to disagree, start again and answer as you see it.',
    level: 'Your assessment', reason: 'Your reasoning', download: '⬇ Download as JSON', submit: 'Submit on GitHub',
    sent: 'GitHub is open in a new tab with file name and content filled in. Choose “Propose changes” and “Create pull request” there. Without a GitHub account: download the file and send it to the author.',
    sentLong: 'GitHub is open in a new tab with the file name filled in. The content was too long for the link and is on your clipboard: paste it into the GitHub editor, then “Propose changes” and “Create pull request”.',
    clipFail: 'The clipboard could not be written; the file is downloaded instead.',
    needReason: 'Write a reasoning for at least one class that differs from the map. Classes without a reasoning keep the map’s view.',
    seeH: 'On the map', seeSub: 'The case touches these entries of the map:', seeCase: 'Highlight the case on the map',
    otherH: 'Test with another map', toList: 'Overview',
    notFound: 'This case or map does not exist.', loadErr: 'The data could not be loaded. The case exercise needs a web server (http/https).',
  },
};

// ── tiny DOM helper ──────────────────────────────────────────────────────────
function h(tag, attrs = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
    else if (k === 'class') el.className = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const kid of kids.flat()) if (kid != null && kid !== false) el.append(kid);
  return el;
}
// Plain text with Kant references (AA Band:Seite.Zeile) linked to Kant Atlas.
const withKant = text => splitKant(text).map(p => (typeof p === 'string' ? p
  : h('a', { href: p.href, target: '_blank', rel: 'noopener', title: 'Kant Atlas' }, p.text)));
function inline(tokens) {
  return tokens.map(t => (t.type === 'link' ? h('a', { href: t.href, target: '_blank', rel: 'noopener' }, t.text)
    : t.type === 'em' ? h('i', {}, t.text) : t.type === 'strong' ? h('strong', {}, t.text) : withKant(t.text)));
}
const rich = (text, lang) => parseRich(text, lang).map(p => h('p', {}, ...inline(p)));
const richInline = (text, lang) => h('span', {}, ...parseRich(text, lang).flatMap((p, i) => (i ? [' ', ...inline(p)] : inline(p))));
const pick = (l10n, lang) => (l10n == null ? '' : typeof l10n === 'string' ? l10n : (l10n[lang] ?? l10n.de ?? ''));

// ── state ────────────────────────────────────────────────────────────────────
const params = new URLSearchParams(location.search);
const get = k => { try { return localStorage.getItem(k); } catch { return null; } };
const put = (k, v) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } };
const del = k => { try { localStorage.removeItem(k); } catch { /* ignore */ } };
let lang = (() => { const q = params.get('lang') || get('lang'); return q === 'de' || q === 'en' ? q : (/^de\b/i.test(navigator.language || '') ? 'de' : 'en'); })();
const $app = document.getElementById('app');

let data = null; // { cases, index, maps }
let ctx = null;  // { theCase, map, meta, dialog, state, key, feedback, before }

async function load() {
  const json = p => fetch(p).then(r => { if (!r.ok) throw new Error(p); return r.json(); });
  const [faelle, index] = await Promise.all([json('map-editor/maps/faelle.json'), json('map-editor/maps/index.json')]);
  const maps = Object.fromEntries(await Promise.all(index.map(async m => [m.id, await json(`map-editor/${m.file}`)])));
  return { cases: faelle.cases, index, maps };
}

function setLang(l) {
  lang = l;
  put('lang', l);
  document.documentElement.lang = l;
  document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === l)));
  document.getElementById('nav-cases').textContent = T[l].nav;
  const apps = document.getElementById('nav-apps');
  apps.textContent = T[l].apps;
  apps.href = `index.html?lang=${l}#apps`;
  document.getElementById('nav-cases').href = `dialog.html?lang=${l}`;
  render();
}

function render() {
  if (!data) return;
  if (ctx) renderDialog(); else renderList();
}

// ── case list ────────────────────────────────────────────────────────────────
function renderList() {
  const t = T[lang];
  document.title = `${t.title} · Near Misses`;
  document.body.removeAttribute('data-map');
  $app.replaceChildren(
    h('p', { class: 'kicker' }, t.kicker),
    h('h1', {}, t.listH),
    h('p', { class: 'sub' }, t.listSub),
    h('article', { class: 'card case-pick', style: 'margin-bottom:28px' },
      h('p', { class: 'eyebrow' }, t.selfLbl),
      h('h2', {}, t.selfH),
      h('p', {}, t.selfSub),
      h('div', { class: 'lenses' }, h('span', {}, t.selfWith), ...MAPS.filter(([id]) => PROBE_MAPS.includes(id) && data.maps[id]).map(([id, n]) =>
        h('a', { class: 'btn lens', 'data-map': id, href: `dialog.html?pruefen=${id}&lang=${lang}` },
          n[lang], get(diagKey(id)) ? h('small', {}, `· ${t.resume}`) : null)))),
    h('h2', {}, t.pairsH),
    h('p', { class: 'sub' }, t.pairsSub),
    ...[['schutz', t.schutzH], ['innen', t.innenH], ['quer', t.querH]].map(([kind, head]) => h('section', { class: 'pairs' },
      h('h3', {}, head),
      h('div', { class: 'pair-list' }, ...PAIRS.filter(p => p.kind === kind).map(p => {
        let title, sub;
        try {
          if (kind === 'innen') {
            const e = data.maps[p.map].entries.find(x => x.id === p.entry);
            title = `${pick({ de: e.de.label, en: e.en?.label || e.de.label }, lang)} ↔ ${pick(p.real, lang)}`;
            sub = pick(MAP_NAMES[p.map], lang);
          } else {
            title = pick(p.title, lang);
            sub = [...new Set((p.sentences || p.links.map(([m]) => ({ map: m }))).map(x => pick(MAP_NAMES[x.map], lang)))].join(' · ');
          }
        } catch { return null; }
        return h('a', { class: 'pair-link', 'data-map': kind === 'innen' ? p.map : null, href: `dialog.html?paar=${p.id}&lang=${lang}` },
          h('strong', {}, title), h('small', {}, sub, get(pairKey(p.id)) ? ` · ${t.resume}` : ''));
      })))),
    h('h2', { style: 'margin-top:28px' }, t.casesH),
    h('p', { class: 'sub' }, t.casesSub),
    h('div', { class: 'cases' }, ...data.cases.map(c => {
      const name = pick({ de: c.de?.name, en: c.en?.name || c.de?.name }, lang) || c.id;
      return h('article', { class: 'card case-pick' },
        h('p', { class: 'eyebrow' }, t.caseLbl),
        h('h2', {}, name),
        h('p', {}, pick({ de: c.de?.desc, en: c.en?.desc || c.de?.desc }, lang)),
        h('div', { class: 'lenses' }, h('span', {}, t.lens), ...MAPS.filter(([id]) => data.maps[id]).map(([id, n]) => {
          const started = get(storeKey(c.id, id));
          return h('a', { class: 'btn lens', 'data-map': id, href: `dialog.html?case=${encodeURIComponent(c.id)}&map=${id}&lang=${lang}` },
            n[lang], started ? h('small', {}, `· ${t.resume}`) : null);
        })));
    })));
}

// ── dialogue ─────────────────────────────────────────────────────────────────
const storeKey = (caseId, mapId) => `fallubung:${caseId}:${mapId}`;

function openCase(caseId, mapId) {
  const theCase = data.cases.find(c => c.id === caseId);
  const map = data.maps[mapId];
  if (!theCase || !map) return false;
  const meta = { id: mapId, name: MAP_NAME[mapId] || { de: mapId, en: mapId } };
  const dialog = buildCaseDialog(theCase, map, meta);
  const key = storeKey(caseId, mapId);
  let state = null;
  try { state = JSON.parse(get(key) || 'null'); } catch { state = null; }
  if (!state || !dialog.nodes[state.current]) state = newState(dialog);
  ctx = { theCase, map, meta, dialog, state, key, feedback: null, before: null, reasons: {} };
  document.body.dataset.map = mapId;
  return true;
}

const diagKey = mapId => `selbstpruefung:${mapId}`;
const LAST_STATEMENT = 'selbstpruefung:satz';

async function openDiag(mapId) {
  const map = data.maps[mapId];
  if (!map || !PROBE_MAPS.includes(mapId)) return false;
  const probes = (await import(`./proben-${mapId}.js`)).default;
  const meta = { id: mapId, name: MAP_NAME[mapId] || { de: mapId, en: mapId } };
  const dialog = buildDiagnosis(probes, map, meta);
  const key = diagKey(mapId);
  let saved = null;
  try { saved = JSON.parse(get(key) || 'null'); } catch { saved = null; }
  let state = saved?.state;
  if (!state || !dialog.nodes[state.current]) state = newState(dialog);
  const statement = saved?.statement ?? get(LAST_STATEMENT) ?? '';
  ctx = { mode: 'diag', map, meta, dialog, state, key, statement, feedback: null, before: null };
  document.body.dataset.map = mapId;
  return true;
}

const pairKey = id => `unterscheiden:${id}`;

function openPair(id) {
  const pair = PAIRS.find(p => p.id === id);
  if (!pair) return false;
  let dialog;
  try { dialog = buildPairDialog(pair, data.maps); } catch (err) { console.error(err); return false; }
  const key = pairKey(id);
  let state = null;
  try { state = JSON.parse(get(key) || 'null'); } catch { state = null; }
  if (!state || !dialog.nodes[state.current]) state = newState(dialog);
  ctx = { mode: 'pair', pair, dialog, state, key, feedback: null, before: null };
  if (pair.kind === 'innen') document.body.dataset.map = pair.map; else document.body.removeAttribute('data-map');
  return true;
}

function save() {
  if (ctx.mode === 'pair') { put(ctx.key, JSON.stringify(ctx.state)); return; }
  if (ctx.mode === 'diag') {
    put(ctx.key, JSON.stringify({ statement: ctx.statement, state: ctx.state }));
    put(LAST_STATEMENT, ctx.statement);
  } else {
    put(ctx.key, JSON.stringify(ctx.state));
  }
}

function renderSteps(view) {
  if (ctx.mode === 'pair') {
    const res = pairResult(ctx.dialog, ctx.state);
    const cls = { right: 'match', partial: 'near', miss: 'far', open: 'done' };
    return h('div', { class: 'steps', 'aria-hidden': 'true' }, ...res.map((r, i) =>
      h('span', { class: ['step', view.id === r.id ? 'cur' : r.verdict ? cls[r.verdict] : ''].filter(Boolean).join(' ') }, String(i + 1))));
  }
  if (ctx.mode === 'diag') {
    // Screening: numbered, class letters hidden. Afterwards: letters, filled once the class is done.
    if (view.id.startsWith('s-') || view.id === 'start') {
      const i = view.id === 'start' ? -1 : KS.indexOf(view.section);
      return h('div', { class: 'steps', 'aria-hidden': 'true' }, ...KS.map((_, j) => h('span', { class: `step${j === i ? ' cur' : j < i ? ' done' : ''}` }, String(j + 1))));
    }
    const prof = profile(ctx.dialog, ctx.state);
    return h('div', { class: 'steps', 'aria-hidden': 'true' }, ...KS.map(k => {
      const done = Boolean(ctx.state.visits[`q-${k}`]) && view.section !== k;
      const cls = ['step', view.section === k ? 'cur' : done ? `lv-${prof[k].level}` : ''].filter(Boolean).join(' ');
      return h('span', { class: cls, title: pick(ctx.dialog.sections[k].name, lang) }, k);
    }));
  }
  const cmp = comparison(ctx.theCase, ctx.state);
  return h('div', { class: 'steps', 'aria-hidden': 'true' }, ...KS.map(k => {
    const cls = ['step', view.section === k ? 'cur' : (cmp[k].verdict || '')].filter(Boolean).join(' ');
    return h('span', { class: cls, title: pick(ctx.dialog.sections[k].name, lang) }, k);
  }));
}

function renderDialog() {
  const t = T[lang];
  const shown = ctx.feedback ? ctx.before : ctx.state;
  const view = viewNode(ctx.dialog, shown, lang);
  const diag = ctx.mode === 'diag';
  const pairMode = ctx.mode === 'pair';
  const eyebrow = pairMode
    ? `${t.pairLbl} · ${ctx.pair.kind === 'innen' ? pick(MAP_NAMES[ctx.pair.map], lang) : ctx.pair.kind === 'schutz' ? t.schutzLbl : t.acrossLbl}`
    : diag
    ? `${t.selfLbl} · ${t.with}: ${ctx.meta.name[lang]}`
    : `${t.caseLbl}: ${pick({ de: ctx.theCase.de?.name, en: ctx.theCase.en?.name || ctx.theCase.de?.name }, lang)} · ${t.with}: ${ctx.meta.name[lang]}`;
  document.title = `${view.title} · ${t.title}`;

  const card = h('article', { class: 'card node' },
    h('p', { class: 'eyebrow' }, eyebrow),
    h('h1', { tabindex: '-1' }, view.title));
  if (diag && view.kind !== 'end' && view.id !== 'start' && ctx.statement) {
    card.append(h('blockquote', { class: 'statement' }, h('span', {}, t.yourStatement), ctx.statement));
  }

  if (view.mirror || view.lead) {
    card.append(h('aside', { class: 'mirror' },
      view.mirror ? h('p', { class: 'visit' }, t.visit(view.mirror.visit)) : null,
      view.lead ? h('div', { class: 'lead' }, ...rich(view.lead, lang)) : null));
  }
  if (view.text) card.append(h('div', { class: 'text' }, ...rich(view.text, lang)));
  let statementBox = null;
  if (diag && view.id === 'start') {
    statementBox = h('textarea', { id: 'statement', rows: '3', placeholder: t.statementPh, 'aria-label': t.yourStatement,
      oninput: e => { ctx.statement = e.target.value; const b = document.getElementById('btn-next'); if (b) b.disabled = !ctx.statement.trim(); } }, ctx.statement);
    card.append(h('label', { class: 'statement-input' }, h('strong', {}, t.yourStatement), statementBox));
  }

  if (view.kind === 'question') {
    card.append(h('p', { class: 'q' }, richInline(view.question, lang)));
    const chosen = ctx.feedback?.optionId;
    card.append(h('div', { class: 'options' }, ...view.options.map(o => h('button', {
      type: 'button',
      class: ['opt', o.previous && !chosen ? 'prev' : '', chosen === o.id ? `chosen ${ctx.feedback.verdict}` : ''].filter(Boolean).join(' '),
      disabled: Boolean(chosen),
      onclick: () => answer(o.id),
    }, richInline(o.text, lang), o.previous && !chosen ? h('small', {}, t.previous) : null))));
    if (ctx.feedback) {
      const v = ctx.feedback.verdict;
      card.append(h('div', { class: 'fb', role: 'status' },
        pairMode
          ? h('span', { class: `badge ${{ right: 'match', partial: 'near', miss: 'far', open: 'open' }[v] || 'open'}` }, t.pv[v] || t.pv.open)
          : diag
          ? h('span', { class: `badge ${v === 'right' ? 'match' : 'near'}` }, v === 'right' ? t.holds : t.tips)
          : h('span', { class: `badge ${v}` }, pick(VERDICT_TEXT[v], lang) || (lang === 'de' ? 'Notiert' : 'Noted')),
        ...rich(pick(ctx.dialog.nodes[view.id].options.find(o => o.id === chosen)?.fb, lang), lang)));
    }
  }

  const nodes = [renderSteps(view), card];
  if (view.kind === 'end') nodes.push(...(pairMode ? renderPairEnd() : diag ? renderProfile() : renderEnd()));

  const actions = h('div', { class: 'actions' });
  if (ctx.feedback) actions.append(h('button', { type: 'button', class: 'btn pri', id: 'btn-next', onclick: () => { ctx.feedback = null; ctx.before = null; renderDialog(); focusTitle(); } }, t.next));
  else if (view.kind === 'info') {
    const begin = diag && view.id === 'start';
    actions.append(h('button', { type: 'button', class: 'btn pri', id: 'btn-next', disabled: begin && !ctx.statement.trim(),
      onclick: () => { if (begin) { ctx.statement = ctx.statement.trim(); if (!ctx.statement) return; } answer('next'); } }, view.id === 'start' ? t.begin : t.next));
  }
  if (!ctx.feedback && ctx.state.history.length) actions.append(h('button', { type: 'button', class: 'btn quiet', onclick: back }, t.undo));
  if (view.kind === 'end') actions.append(h('a', { class: 'btn', href: `dialog.html?lang=${lang}` }, t.toList));
  if (statementBox && !ctx.state.history.length) queueMicrotask(() => statementBox.focus());
  if (ctx.state.history.length) actions.append(h('button', { type: 'button', class: 'btn quiet', onclick: restart }, t.restart));
  nodes.push(actions);

  $app.replaceChildren(...nodes);
}

function focusTitle() {
  $app.querySelector('h1')?.focus({ preventScroll: true });
  $app.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}

function answer(optionId) {
  const before = ctx.state;
  const r = choose(ctx.dialog, before, optionId, new Date().toISOString(), lang);
  ctx.state = r.state;
  save();
  if (r.feedback && (ctx.mode !== 'diag' || r.feedback.text)) {
    ctx.feedback = { ...r.feedback, optionId };
    ctx.before = before;
    renderDialog();
    document.getElementById('btn-next')?.focus({ preventScroll: true });
    $app.querySelector('.fb')?.scrollIntoView({ block: 'nearest' });
  } else {
    renderDialog();
    focusTitle();
  }
}

function back() {
  ctx.state = undo(ctx.dialog, ctx.state);
  save();
  renderDialog();
  focusTitle();
}

function restart() {
  if (!confirm(ctx.mode === 'diag' ? T[lang].restartSelfQ : ctx.mode === 'pair' ? T[lang].restartPairQ : T[lang].restartQ)) return;
  del(ctx.key);
  ctx.state = newState(ctx.dialog);
  if (ctx.mode === 'diag') save();
  ctx.reasons = {};
  renderDialog();
  focusTitle();
}

// ── end: comparison, counter-reading, links ──────────────────────────────────
function renderEnd() {
  const t = T[lang];
  const cmp = comparison(ctx.theCase, ctx.state);
  const count = { match: 0, near: 0, far: 0 };
  for (const k of KS) if (cmp[k].verdict) count[cmp[k].verdict]++;

  const table = h('table', { class: 'cmp' },
    h('thead', {}, h('tr', {}, h('th', {}, t.cls), h('th', {}, t.mine), h('th', {}, t.map))),
    h('tbody', {}, ...KS.map(k => {
      const c = cmp[k];
      const reasoning = pick({ de: ctx.theCase.hits?.[k]?.de, en: ctx.theCase.hits?.[k]?.en || ctx.theCase.hits?.[k]?.de }, lang);
      return h('tr', {},
        h('td', { class: 'k' }, pick(ctx.dialog.sections[k].name, lang)),
        h('td', {}, c.verdict ? h('span', { class: `dot ${c.verdict}`, title: pick(VERDICT_TEXT[c.verdict], lang) }) : null,
          c.mine ? pick(LEVEL_TEXT[c.mine], lang) : t.notAnswered,
          c.dissent ? h('div', { class: 'why' }, t.dissented) : c.convinced ? h('div', { class: 'why' }, t.convinced) : null),
        h('td', {}, pick(LEVEL_TEXT[c.map], lang), reasoning ? h('details', {}, h('summary', {}, t.why), h('div', { class: 'why' }, richInline(reasoning, lang))) : null));
    })));

  const diff = differing(cmp);
  const dissent = h('section', { class: 'card' }, h('h2', {}, t.disH));
  if (!diff.length) {
    dissent.append(h('p', { class: 'sub' }, t.disNone));
  } else {
    dissent.append(h('p', { class: 'sub' }, t.disSub));
    const form = h('div', { class: 'dissent' }, ...diff.map(k => {
      const r = ctx.reasons[k] ||= { level: cmp[k].mine, text: '' };
      return h('fieldset', { class: 'card', style: 'padding:14px;box-shadow:none' },
        h('legend', {}, h('strong', {}, pick(ctx.dialog.sections[k].name, lang))),
        h('label', {}, t.level, h('select', { onchange: e => { r.level = e.target.value; } },
          ...LEVELS.map(lv => h('option', { value: lv, selected: lv === r.level }, pick(LEVEL_TEXT[lv], lang))))),
        h('label', {}, t.reason, h('textarea', { oninput: e => { r.text = e.target.value; } }, r.text)));
    }));
    const note = h('p', { class: 'note', role: 'status' });
    const file = () => {
      // Only classes with a written reasoning enter the counter-reading; the rest keep the map's view.
      const given = diff.filter(k => String(ctx.reasons[k].text || '').trim() && ctx.reasons[k].level !== ctx.theCase.hits?.[k]?.level);
      if (!given.length) { note.textContent = t.needReason; return null; }
      const reasons = Object.fromEntries(given.map(k => [k, ctx.reasons[k]]));
      return counterReading(ctx.theCase, ctx.map, ctx.meta, reasons, lang);
    };
    const download = f => {
      const url = URL.createObjectURL(new Blob([f.text], { type: 'application/json' }));
      const a = h('a', { href: url, download: f.name });
      document.body.append(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    };
    dissent.append(form, h('div', { class: 'actions' },
      h('button', { type: 'button', class: 'btn', onclick: () => { const f = file(); if (f) download(f); } }, t.download),
      h('button', { type: 'button', class: 'btn pri', onclick: () => {
        const f = file(); if (!f) return;
        const base = `https://github.com/${REPO}/new/${BRANCH}?filename=${encodeURIComponent(`submissions/cases/${f.name}`)}`;
        const full = `${base}&value=${encodeURIComponent(f.text)}`;
        if (full.length <= MAX_URL) { window.open(full, '_blank', 'noopener'); note.textContent = t.sent; return; }
        window.open(base, '_blank', 'noopener');
        (navigator.clipboard ? navigator.clipboard.writeText(f.text) : Promise.reject())
          .then(() => { note.textContent = t.sentLong; }, () => { note.textContent = t.clipFail; download(f); });
      } }, t.submit)), note);
  }

  const entries = touchedEntries(ctx.theCase, ctx.map, ctx.meta.id);
  const see = h('section', { class: 'card' }, h('h2', {}, t.seeH),
    entries.length ? h('p', { class: 'sub', style: 'margin-bottom:0' }, t.seeSub) : null,
    entries.length ? h('ul', { class: 'entries' }, ...entries.map(e => h('li', {},
      h('a', { href: `map-${ctx.meta.id}.html?lang=${lang}#${e.id}` }, `${e.k} · ${pick(e.label, lang)}`)))) : null,
    h('p', { class: 'note' }, h('a', { href: `map-editor/index.html?case=${encodeURIComponent(ctx.theCase.id)}&lang=${lang}#${ctx.meta.id}` }, t.seeCase)));

  const others = h('section', { class: 'card' }, h('h2', {}, t.otherH), h('div', { class: 'lenses' },
    ...MAPS.filter(([id]) => id !== ctx.meta.id && data.maps[id]).map(([id, n]) =>
      h('a', { class: 'btn lens', 'data-map': id, href: `dialog.html?case=${encodeURIComponent(ctx.theCase.id)}&map=${id}&lang=${lang}` }, n[lang]))));

  return [
    h('section', { class: 'card' }, h('h2', {}, t.cmpH), h('p', { class: 'sub tally', style: 'margin:0' }, ...['match', 'near', 'far'].flatMap((v, i) => [i ? ' · ' : '', h('span', { class: `dot ${v}` }), `${count[v]} × ${pick(VERDICT_TEXT[v], lang)}`])), table),
    dissent, see, others,
  ];
}

// ── end of the self-examination: profile ─────────────────────────────────────
function renderProfile() {
  const t = T[lang];
  const prof = profile(ctx.dialog, ctx.state);
  const max = Math.max(4, ...KS.map(k => prof[k].score));
  const flagged = KS.filter(k => prof[k].level !== 'none').sort((a, b) => prof[b].score - prof[a].score);
  const cls = Object.fromEntries(ctx.map.classes.map(c => [c.id, c]));
  const ct = (k, f) => cls[k]?.[lang]?.[f] ?? cls[k]?.de?.[f] ?? '';
  const selfText = v => (v ? pick({ yes: { de: 'ja', en: 'yes' }, part: { de: 'teilweise', en: 'partly' }, no: { de: 'nein', en: 'no' } }[v], lang) : '–');

  const bars = h('div', { class: 'profile' }, ...KS.map(k => {
    const p = prof[k];
    return h('div', { class: `prow lv-${p.level}` },
      h('span', { class: 'pk' }, pick(ctx.dialog.sections[k].name, lang)),
      h('span', { class: 'pbar' }, h('i', { style: `width:${Math.round(100 * p.score / max)}%` })),
      h('span', { class: 'plv' }, t.profLegend[p.level]),
      h('small', { class: 'pdet' }, `${t.probeLbl}: ${p.probe} · ${t.selfAns}: ${selfText(p.self)}${p.tippedFrom.length ? ` · ${t.tippedFrom(p.tippedFrom)}` : ''}`));
  }));

  const details = flagged.map(k => {
    const p = prof[k];
    const entries = ctx.map.entries.filter(e => e.k === k);
    return h('section', { class: 'card' },
      h('p', { class: 'eyebrow' }, t.profLegend[p.level]),
      h('h2', {}, pick(ctx.dialog.sections[k].name, lang)),
      h('p', { class: 'sub', style: 'margin-bottom:8px' }, h('strong', {}, ct(k, 'q'))),
      p.blind ? h('p', { class: 'note' }, t.blind) : null,
      ct(k, 'erk') ? h('div', { class: 'text' }, ...rich(`**${t.recog}:** ${ct(k, 'erk')}`, lang)) : null,
      ct(k, 'bew') ? h('div', { class: 'text' }, ...rich(`**${t.back}:** ${ct(k, 'bew')}`, lang)) : null,
      entries.length ? h('p', { class: 'note' }, t.entriesH) : null,
      entries.length ? h('ul', { class: 'entries' }, ...entries.map(e => h('li', {},
        h('a', { href: `map-${ctx.meta.id}.html?lang=${lang}#${e.id}` }, pick({ de: e.de?.label || e.de?.name, en: e.en?.label || e.en?.name || e.de?.label }, lang) || e.id)))) : null);
  });

  const note = h('p', { class: 'note', role: 'status' });
  const asText = () => [
    `${t.selfLbl} · ${ctx.meta.name[lang]} · ${new Date().toLocaleDateString(lang)}`,
    '', `${t.yourStatement}: „${ctx.statement}“`, '',
    ...KS.map(k => `${pick(ctx.dialog.sections[k].name, lang)}: ${t.profLegend[prof[k].level]} (${t.probeLbl} ${prof[k].probe}, ${t.selfAns} ${selfText(prof[k].self)}${prof[k].tippedFrom.length ? `, ${t.tippedFrom(prof[k].tippedFrom)}` : ''})`),
  ].join('\n');
  const others = PROBE_MAPS.filter(id => id !== ctx.meta.id && data.maps[id]);

  return [
    h('section', { class: 'card' },
      h('blockquote', { class: 'statement' }, h('span', {}, t.yourStatement), ctx.statement),
      h('h2', {}, t.profH), bars,
      flagged.length ? null : h('p', { class: 'note' }, t.noneFlag),
      h('div', { class: 'actions' }, h('button', { type: 'button', class: 'btn', onclick: () => {
        (navigator.clipboard ? navigator.clipboard.writeText(asText()) : Promise.reject())
          .then(() => { note.textContent = t.copied; }, () => { note.textContent = t.copyFail; });
      } }, t.copy)), note),
    ...details,
    others.length ? h('section', { class: 'card' }, h('h2', {}, t.otherMap), h('div', { class: 'lenses' },
      ...others.map(id => h('a', { class: 'btn lens', 'data-map': id, href: `dialog.html?pruefen=${id}&lang=${lang}` }, MAP_NAME[id][lang])))) : null,
  ].filter(Boolean);
}

// ── end of a discrimination dialogue ────────────────────────────────────────
function renderPairEnd() {
  const t = T[lang];
  const d = ctx.dialog;
  const res = pairResult(d, ctx.state);
  const cls = { right: 'match', partial: 'near', miss: 'far', open: 'open' };
  const rows = res.map((r, i) => {
    const node = d.nodes[r.id];
    const opt = node.options.find(o => o.id === r.option);
    const right = node.options.filter(o => o.verdict === 'right').map(o => pick(o.text, lang));
    const view = viewNode(d, { ...ctx.state, current: r.id }, lang);
    return h('li', { class: 'pres' },
      h('span', { class: `dot ${cls[r.verdict] || ''}` }),
      h('div', {},
        h('strong', {}, `${i + 1}. ${view.title}`),
        h('div', {}, opt ? pick(opt.text, lang) : '–'),
        r.verdict && r.verdict !== 'right' && r.verdict !== 'open' && right.length ? h('small', {}, `${lang === 'de' ? 'Gemeint' : 'Intended'}: ${right.join(' / ')}`) : null));
  });
  const links = d.entries.map(e => h('li', {}, h('a', { href: `map-${e.map}.html?lang=${lang}#${e.id}` },
    `${pick(MAP_NAMES[e.map], lang)} · ${e.k} · ${pick(e.label, lang)}`)));
  const sameKind = PAIRS.filter(p => p.id !== ctx.pair.id && p.kind === ctx.pair.kind);
  const others = (sameKind.length ? sameKind : PAIRS.filter(p => p.kind === 'innen')).slice(0, 4);
  return [
    h('section', { class: 'card' }, h('h2', {}, t.pairResH), h('ul', { class: 'pres-list' }, ...rows)),
    h('section', { class: 'card' }, h('h2', {}, t.pairMaps), h('ul', { class: 'entries' }, ...links)),
    h('section', { class: 'card' }, h('h2', {}, t.otherPairs), h('div', { class: 'pair-list' }, ...others.map(p => {
      const title = p.kind === 'innen'
        ? `${pick({ de: data.maps[p.map].entries.find(x => x.id === p.entry)?.de?.label, en: data.maps[p.map].entries.find(x => x.id === p.entry)?.en?.label }, lang)} ↔ ${pick(p.real, lang)}`
        : pick(p.title, lang);
      return h('a', { class: 'pair-link', 'data-map': p.kind === 'innen' ? p.map : null, href: `dialog.html?paar=${p.id}&lang=${lang}` }, h('strong', {}, title));
    }))),
  ];
}

// ── start ───────────────────────────────────────────────────────────────────
document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
fetch('manifest.webmanifest').then(r => r.json()).then(m => {
  const e = document.getElementById('app-version');
  if (e && m.version) { e.textContent = `V${m.version}`; e.hidden = false; }
}).catch(() => {});

try {
  data = await load();
  const caseId = params.get('case');
  const mapId = params.get('map') || 'buddha';
  const diagMap = params.get('pruefen');
  const pairId = params.get('paar');
  if (pairId ? !openPair(pairId) : diagMap ? !(await openDiag(diagMap)) : (caseId && !openCase(caseId, mapId))) {
    $app.replaceChildren(h('p', {}, T[lang].notFound), h('a', { class: 'btn', href: 'dialog.html' }, T[lang].toList));
  } else {
    setLang(lang);
  }
} catch (err) {
  console.error(err);
  $app.replaceChildren(h('p', {}, T[lang].loadErr));
}
