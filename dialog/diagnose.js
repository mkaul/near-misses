// Selbstprüfung (self-examination): a Socratic dialogue about one statement
// the user holds to be true or practises by, seen through the classes A–G
// of one map. Pure, no DOM; output in the format `fessel-dialog/1`.
//
// Flow
//   start     the user writes the statement (the page keeps it, not the engine)
//   s-A…s-G   screening: one indirect probe per class, class names hidden
//   mitte     short transition
//   per class, in order A…G:
//     p-K     second indirect probe — only if the class has a signal
//     q-K     the map's own test question (always), with a lead that says
//             what the probes showed
//     e-K     reading: probes vs. own assessment, then the map's
//             "recognising" and "way back" — only if anything showed
//     g-K     counter-check: does correcting this tip over into another
//             class? An answer that tips counts for the target class.
//   profil    end: profile A–G (rendered by the page)
//
// The probes and counter-checks are written by hand per map
// (dialog/proben-<map>.js); everything else comes from the map itself.

export const KS = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];
const L = (de, en) => ({ de, en });
const loc = (obj, l) => obj?.[l] ?? obj?.de ?? '';
const clsText = (c, l, f) => loc(c?.[l] ? c : { de: c?.de }, l)?.[f] ?? c?.de?.[f] ?? '';

const NA = L('Die Frage passt nicht zu meinem Satz', 'The question does not fit my statement');
const SELF = {
  yes: L('Ja, das trifft auf meinen Satz zu', 'Yes, that applies to my statement'),
  part: L('Teilweise', 'Partly'),
  no: L('Nein', 'No'),
};

// Signal weights of a probe answer: 2 = clear signal, 1 = hint, 0 = none.
function probeTags(k, w) {
  if (w >= 2) return [`sig-${k}`, `sig-${k}`];
  if (w === 1) return [`hint-${k}`];
  return [`clear-${k}`];
}

function entryOf(i) {
  if (i >= KS.length) return 'profil';
  return [{ when: { classMin: { [KS[i]]: 1 } }, to: `p-${KS[i]}` }, { to: `q-${KS[i]}` }];
}
// `next` cannot point at a list, so the branches of the following class are
// inlined after the branches of the current node.
function then(i, before = []) {
  const e = entryOf(i);
  return typeof e === 'string' ? (before.length ? [...before, { to: e }] : e) : [...before, ...e];
}

function readText(c, l, kind, k) {
  const name = clsText(c, l, 'name');
  const head = {
    both: l === 'de'
      ? `Die Proben und deine eigene Einschätzung zeigen beide in Richtung ${k} · ${name}.`
      : `The probes and your own assessment both point towards ${k} · ${name}.`,
    blind: l === 'de'
      ? `Deine Antworten zeigen in Richtung ${k} · ${name}, du selbst siehst es nicht so. Das kann ein blinder Fleck sein, oder die Proben treffen deinen Satz schlecht. Nur du kannst das unterscheiden. Geh noch einmal zurück zu der Antwort, die den Ausschlag gab, und frag dich, ob sie stimmt.`
      : `Your answers point towards ${k} · ${name}, but you do not see it that way. That may be a blind spot, or the probes may fit your statement badly. Only you can tell. Go back to the answer that tipped the balance and ask whether it is true.`,
    strict: l === 'de'
      ? `Die Proben zeigten hier nichts, aber du selbst erkennst dich in ${k} · ${name} wieder. Dein Blick ist hier genauer als die Proben.`
      : `The probes showed nothing here, but you recognise yourself in ${k} · ${name}. Your view is sharper here than the probes.`,
  }[kind];
  const erk = clsText(c, l, 'erk');
  const bew = clsText(c, l, 'bew');
  return [
    head,
    erk ? `**${l === 'de' ? 'Erkennen' : 'Recognising'}:** ${erk}` : '',
    bew ? `**${l === 'de' ? 'Der Weg zurück' : 'The way back'}:** ${bew}` : '',
  ].filter(Boolean).join('\n\n');
}

/**
 * @param {object} probes  hand-written probes: { classes: { A: { s, p, g } } }
 * @param {object} map     map file (classes, entries)
 * @param {object} meta    { id, name: { de, en } }
 */
export function buildDiagnosis(probes, map, meta) {
  const cls = Object.fromEntries(map.classes.map(c => [c.id, c]));
  const sections = {};
  const classes = {};
  const tags = {};
  const nodes = {};

  for (const k of KS) {
    const c = cls[k];
    sections[k] = { name: L(`${k} · ${clsText(c, 'de', 'name')}`, `${k} · ${clsText(c, 'en', 'name')}`) };
    classes[k] = { name: L(clsText(c, 'de', 'name'), clsText(c, 'en', 'name')), q: L(clsText(c, 'de', 'q'), clsText(c, 'en', 'q')) };
    tags[`sig-${k}`] = { class: k, section: k, kind: 'miss', label: L(`Deutliches Signal für ${k}`, `Clear signal for ${k}`) };
    tags[`hint-${k}`] = { class: k, section: k, kind: 'partial', label: L(`Hinweis auf ${k}`, `Hint at ${k}`) };
    tags[`clear-${k}`] = { section: k, kind: 'insight', label: L(`Kein Signal für ${k}`, `No signal for ${k}`) };
    tags[`na-${k}`] = { section: k, kind: 'open', label: L('Frage passt nicht', 'Question does not fit') };
    for (const v of ['yes', 'part', 'no']) {
      tags[`self-${k}-${v}`] = { section: k, kind: 'open', label: L(`Eigene Einschätzung ${k}: ${SELF[v].de}`, `Own assessment ${k}: ${SELF[v].en}`) };
    }
  }

  nodes.start = {
    kind: 'info',
    title: L(`Selbstprüfung: ${meta.name.de}`, `Self-examination: ${meta.name.en}`),
    text: L(
      `Schreib einen Satz auf, den du für wahr hältst oder nach dem du übst. Zum Beispiel etwas, das dir in der Übung aufgegangen ist, oder einen Satz eines Lehrers, der dich trägt.

Danach kommen sieben kurze Fragen. Sie fragen nicht direkt nach den Klassen der Karte, sondern danach, was dein Satz im Leben tut. Wo eine Antwort aufhorchen lässt, geht der Dialog tiefer. Am Ende steht ein Profil A–G.

Das Profil ist keine Diagnose. Es ist ein Spiegel deiner eigenen Antworten. Was du schreibst, bleibt in diesem Browser.`,
      `Write down a statement you hold to be true or practise by. For example something that became clear to you in practice, or a teacher’s sentence that carries you.

Then come seven short questions. They do not ask about the classes of the map directly but about what your statement does in your life. Where an answer gives pause, the dialogue goes deeper. At the end there is a profile A–G.

The profile is not a diagnosis. It is a mirror of your own answers. What you write stays in this browser.`),
    next: 's-A',
  };

  KS.forEach((k, i) => {
    const pr = probes.classes[k];
    const c = cls[k];
    if (!pr) throw new Error(`Proben für Klasse ${k} fehlen`);
    const probeOptions = (probe, kind) => [
      ...probe.options.map(o => ({ id: o.id, verdict: 'open', tags: probeTags(k, o.w), text: L(o.de, o.en) })),
      { id: 'na', verdict: 'open', tags: [`na-${k}`], text: NA },
    ].map(o => ({ ...o, kind }));

    // Screening probe: class name hidden.
    nodes[`s-${k}`] = {
      section: k, kind: 'question', hideSection: true,
      title: L(`Frage ${i + 1} von 7`, `Question ${i + 1} of 7`),
      q: L(pr.s.de, pr.s.en),
      options: probeOptions(pr.s).map(({ kind, ...o }) => ({ ...o, next: i + 1 < KS.length ? `s-${KS[i + 1]}` : 'mitte' })),
    };

    // Second probe.
    nodes[`p-${k}`] = {
      section: k, kind: 'question',
      title: L(`${k} · ${clsText(c, 'de', 'name')}: noch eine Frage`, `${k} · ${clsText(c, 'en', 'name')}: one more question`),
      text: L(
        `Eine deiner Antworten hat hier aufhorchen lassen. Noch eine Frage, bevor die Karte selbst fragt.`,
        `One of your answers gave pause here. One more question before the map itself asks.`),
      q: L(pr.p.de, pr.p.en),
      options: probeOptions(pr.p).map(({ kind, ...o }) => ({ ...o, next: `q-${k}` })),
    };

    // The map's own test question.
    nodes[`q-${k}`] = {
      section: k, kind: 'question',
      title: L(`${k} · ${clsText(c, 'de', 'name')}`, `${k} · ${clsText(c, 'en', 'name')}`),
      text: L(
        [clsText(c, 'de', 'sub') ? `*${clsText(c, 'de', 'sub')}*` : '', clsText(c, 'de', 'mech')].filter(Boolean).join('\n\n'),
        [clsText(c, 'en', 'sub') ? `*${clsText(c, 'en', 'sub')}*` : '', clsText(c, 'en', 'mech')].filter(Boolean).join('\n\n')),
      q: L(clsText(c, 'de', 'q'), clsText(c, 'en', 'q')),
      variants: [
        { when: { classMin: { [k]: 2 } },
          lead: L('Deine Antworten zeigen deutlich in diese Richtung. Jetzt fragt die Karte direkt:', 'Your answers point clearly in this direction. Now the map asks directly:') },
        { when: { classMin: { [k]: 1 } },
          lead: L('Deine Antworten deuten leise in diese Richtung. Jetzt fragt die Karte direkt:', 'Your answers hint quietly in this direction. Now the map asks directly:') },
        { lead: L('Die erste Frage zeigte hier nichts. Zur Kontrolle fragt die Karte direkt:', 'The first question showed nothing here. As a check, the map asks directly:') },
      ],
      options: ['yes', 'part', 'no'].map(v => ({
        id: v, verdict: 'open', tags: [`self-${k}-${v}`], text: SELF[v],
        next: then(i + 1, [
          { when: { any: [`self-${k}-yes`, `self-${k}-part`] }, to: `e-${k}` },
          { when: { classMin: { [k]: 1 } }, to: `e-${k}` },
        ]),
      })),
    };

    // Reading.
    nodes[`e-${k}`] = {
      section: k, kind: 'info',
      title: L(`${k} · Was deine Antworten zeigen`, `${k} · What your answers show`),
      text: L(readText(c, 'de', 'both', k), readText(c, 'en', 'both', k)),
      variants: [
        { when: { classMin: { [k]: 1 }, any: [`self-${k}-yes`, `self-${k}-part`] }, text: L(readText(c, 'de', 'both', k), readText(c, 'en', 'both', k)) },
        { when: { classMin: { [k]: 1 } }, text: L(readText(c, 'de', 'blind', k), readText(c, 'en', 'blind', k)) },
        { text: L(readText(c, 'de', 'strict', k), readText(c, 'en', 'strict', k)) },
      ],
      next: `g-${k}`,
    };

    // Counter-check.
    const g = pr.g;
    const target = g.to || k;
    tags[`kipp-${k}`] = { class: target, section: k, kind: 'partial',
      label: L(`Kippt beim Korrigieren von ${k} nach ${target}`, `Tips over from ${k} into ${target} when correcting`) };
    if (g.options.some(x => x.kipp === 1)) {
      tags[`kipp-${k}-half`] = { class: target, section: k, kind: 'partial',
        label: L(`Neigt beim Korrigieren von ${k} nach ${target}`, `Leans from ${k} towards ${target} when correcting`) };
    }
    tags[`steady-${k}`] = { section: k, kind: 'insight', label: L(`Gegenprüfung ${k} gehalten`, `Counter-check ${k} held`) };
    nodes[`g-${k}`] = {
      section: k, kind: 'question',
      title: L(`${k} · Gegenprüfung`, `${k} · Counter-check`),
      text: L(g.text.de, g.text.en),
      q: L(g.q.de, g.q.en),
      options: g.options.map(o => ({
        id: o.id,
        verdict: o.kipp ? 'partial' : 'right',
        tags: o.kipp >= 2 ? [`kipp-${k}`] : o.kipp === 1 ? [`kipp-${k}-half`] : [`steady-${k}`],
        text: L(o.de, o.en),
        fb: L(o.fb.de, o.fb.en),
        next: then(i + 1),
      })),
    };
  });

  nodes.mitte = {
    kind: 'info',
    title: L('Erste Runde geschafft', 'First round done'),
    text: L(
      `Jetzt geht es Klasse für Klasse weiter, mit den Namen der Karte ${meta.name.de}. Wo eine Antwort aufhorchen ließ, kommt zuerst noch eine Frage. Dann fragt die Karte selbst mit ihrer Prüffrage, auch dort, wo nichts auffiel.

Wo etwas anschlägt, folgt eine Gegenprüfung. Wer einen Fehler korrigiert, landet leicht im entgegengesetzten.`,
      `Now we go class by class, with the names of the ${meta.name.en} map. Where an answer gave pause, one more question comes first. Then the map asks its own test question, also where nothing showed.

Where something shows, a counter-check follows. Whoever corrects one error easily lands in the opposite one.`),
    next: then(0),
  };

  nodes.profil = {
    kind: 'end',
    title: L('Dein Profil', 'Your profile'),
    text: L(
      `Das Profil zeigt, wohin deine Antworten weisen. Es ist ein Spiegel, kein Urteil, und es kann irren: Die Fragen sind allgemein, dein Satz ist es nicht.`,
      `The profile shows where your answers point. It is a mirror, not a verdict, and it can be wrong: the questions are general, your statement is not.`),
  };

  return {
    format: 'fessel-dialog/1', version: 1, langs: ['de', 'en'], start: 'start',
    mapId: meta.id, sections, classes, verdicts: [], tags, nodes,
  };
}

/** Profile per class from a finished (or partial) run. */
export function profile(dialog, state) {
  const n = t => state.tags[t] || 0;
  const out = {};
  for (const k of KS) {
    const probe = n(`sig-${k}`) + n(`hint-${k}`);
    const self = ['yes', 'part', 'no'].find(v => n(`self-${k}-${v}`)) || null;
    // Tips from the counter-checks of other classes into this one.
    let tipsIn = 0;
    const tippedFrom = [];
    for (const j of KS) {
      const tag = dialog.tags[`kipp-${j}`];
      if (tag?.class !== k) continue;
      const v = 2 * n(`kipp-${j}`) + n(`kipp-${j}-half`);
      if (v) { tipsIn += v; tippedFrom.push(j); }
    }
    const score = probe + tipsIn + (self === 'yes' ? 2 : self === 'part' ? 1 : 0);
    const level = score >= 3 ? 'strong' : score >= 1 ? 'hint' : 'none';
    out[k] = { probe, self, tipsIn, tippedFrom, score, level, deep: Boolean(state.visits[`p-${k}`]), blind: probe > 0 && self === 'no' };
  }
  return out;
}
