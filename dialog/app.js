// Case exercise page (dialog.html). Without ?case= it lists the cases;
// with ?case=…&map=… it runs the dialogue built by fallubung.js on the
// vendored engine. State is kept per case and map in localStorage.
import { newState, viewNode, choose, undo } from './engine.js';
import { parseRich } from './richtext.js';
import { buildCaseDialog, comparison, differing, counterReading, touchedEntries, KS, LEVELS, LEVEL_TEXT, VERDICT_TEXT } from './fallubung.js';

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
    title: 'Fallübung', kicker: 'Prototyp', nav: 'Fallübung', apps: 'Anwendungen',
    listH: 'Fallübung', listSub: 'Nimm einen Fall der Karten und schätze ihn selbst ein, Klasse für Klasse. Danach siehst du, wie die Karte ihn einschätzt und warum. Wähle die Karte, durch deren Brille du prüfen willst: Die Klassen A–G heißen in jeder Tradition anders und fragen anders.',
    lens: 'Prüfen mit:', resume: 'fortsetzen', next: 'Weiter', begin: 'Beginnen', undo: '↶ Zurück', restart: 'Neu beginnen',
    restartQ: 'Diese Übung neu beginnen? Deine bisherigen Antworten zu diesem Fall und dieser Karte werden gelöscht.',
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
    otherH: 'Mit einer anderen Karte prüfen', toList: 'Alle Fälle',
    notFound: 'Diesen Fall oder diese Karte gibt es nicht.', loadErr: 'Die Daten konnten nicht geladen werden. Die Fallübung braucht einen Webserver (http/https).',
  },
  en: {
    title: 'Case exercise', kicker: 'Prototype', nav: 'Case exercise', apps: 'Applications',
    listH: 'Case exercise', listSub: 'Take a case from the maps and assess it yourself, class by class. Then you see how the map assesses it and why. Choose the map whose lens you want to test with: the classes A–G have different names and ask differently in each tradition.',
    lens: 'Test with:', resume: 'continue', next: 'Continue', begin: 'Begin', undo: '↶ Back', restart: 'Start again',
    restartQ: 'Start this exercise again? Your answers for this case and map so far will be deleted.',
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
    otherH: 'Test with another map', toList: 'All cases',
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
function inline(tokens) {
  return tokens.map(t => (t.type === 'link' ? h('a', { href: t.href, target: '_blank', rel: 'noopener' }, t.text)
    : t.type === 'em' ? h('i', {}, t.text) : t.type === 'strong' ? h('strong', {}, t.text) : t.text));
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

function save() { put(ctx.key, JSON.stringify(ctx.state)); }

function renderSteps(view) {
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
  const caseName = pick({ de: ctx.theCase.de?.name, en: ctx.theCase.en?.name || ctx.theCase.de?.name }, lang);
  document.title = `${view.title} · ${t.title}`;

  const card = h('article', { class: 'card node' },
    h('p', { class: 'eyebrow' }, `${t.caseLbl}: ${caseName} · ${t.with}: ${ctx.meta.name[lang]}`),
    h('h1', { tabindex: '-1' }, view.title));

  if (view.mirror || view.lead) {
    card.append(h('aside', { class: 'mirror' },
      view.mirror ? h('p', { class: 'visit' }, t.visit(view.mirror.visit)) : null,
      view.lead ? h('div', { class: 'lead' }, ...rich(view.lead, lang)) : null));
  }
  if (view.text) card.append(h('div', { class: 'text' }, ...rich(view.text, lang)));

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
        h('span', { class: `badge ${v}` }, pick(VERDICT_TEXT[v], lang) || (lang === 'de' ? 'Notiert' : 'Noted')),
        ...rich(pick(ctx.dialog.nodes[view.id].options.find(o => o.id === chosen)?.fb, lang), lang)));
    }
  }

  const nodes = [renderSteps(view), card];
  if (view.kind === 'end') nodes.push(...renderEnd());

  const actions = h('div', { class: 'actions' });
  if (ctx.feedback) actions.append(h('button', { type: 'button', class: 'btn pri', id: 'btn-next', onclick: () => { ctx.feedback = null; ctx.before = null; renderDialog(); focusTitle(); } }, t.next));
  else if (view.kind === 'info') actions.append(h('button', { type: 'button', class: 'btn pri', id: 'btn-next', onclick: () => answer('next') }, view.id === 'start' ? t.begin : t.next));
  if (!ctx.feedback && ctx.state.history.length) actions.append(h('button', { type: 'button', class: 'btn quiet', onclick: back }, t.undo));
  if (view.kind === 'end') actions.append(h('a', { class: 'btn', href: `dialog.html?lang=${lang}` }, t.toList));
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
  if (r.feedback) {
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
  if (!confirm(T[lang].restartQ)) return;
  del(ctx.key);
  ctx.state = newState(ctx.dialog);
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
  if (caseId && !openCase(caseId, mapId)) {
    $app.replaceChildren(h('p', {}, T[lang].notFound), h('a', { class: 'btn', href: 'dialog.html' }, T[lang].toList));
  } else {
    setLang(lang);
  }
} catch (err) {
  console.error(err);
  $app.replaceChildren(h('p', {}, T[lang].loadErr));
}
