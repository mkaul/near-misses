// Fallübung (case exercise): builds a Socratic dialogue from one case of
// map-editor/maps/faelle.json, seen through the classes of one map.
// Pure, no DOM; the result is in the format `fessel-dialog/1` and runs on
// the vendored engine (engine.js). Tested by dialog/test.mjs.
//
// Flow per class A–G: the class with its mechanism and test question →
// "Does the case fall under it?" (applies / partly / does not apply) →
// comparison with the map's own assessment and reasoning. Where the two
// are far apart (applies vs. does not apply) a follow-up question asks
// how to deal with it: convinced / read again (loop back, the question
// returns with a mirror) / disagree. Disagreements can be exported as a
// counter-reading in the submission format `landkarte-faelle/1`.

export const KS = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];
export const LEVELS = ['yes', 'part', 'no'];
export const LANGS = ['de', 'en'];

const L = (de, en) => ({ de, en });
const both = (obj, f) => ({ de: f(obj?.de ?? {}, 'de'), en: f(obj?.en ?? obj?.de ?? {}, 'en') });

export const LEVEL_TEXT = {
  yes: L('trifft', 'applies'),
  part: L('teils', 'partly'),
  no: L('trifft nicht', 'does not apply'),
};

const OPTION_TEXT = {
  yes: L('Trifft: Der Fall fällt deutlich unter diese Klasse', 'Applies: the case clearly falls under this class'),
  part: L('Teils: Ein Aspekt des Falls gehört hierher, nicht der Kern', 'Partly: one aspect of the case belongs here, not its core'),
  no: L('Trifft nicht: Diese Klasse erfasst den Fall nicht', 'Does not apply: this class does not capture the case'),
};

export const VERDICT_TEXT = {
  match: L('Wie die Karte', 'Same as the map'),
  near: L('Nah an der Karte', 'Close to the map'),
  far: L('Andere Sicht', 'Different view'),
};

export function distance(a, b) {
  return Math.abs(LEVELS.indexOf(a) - LEVELS.indexOf(b));
}
const verdictFor = (mine, map) => ['match', 'near', 'far'][distance(mine, map)];

// Node ids
const kId = k => `k-${k}`;
const rId = k => `r-${k}`;
const after = k => (k === 'G' ? 'kern' : kId(KS[KS.indexOf(k) + 1]));

/**
 * @param {object} theCase one entry of faelle.json `cases`
 * @param {object} map     one map file (classes, entries)
 * @param {object} meta    { id, name: { de, en } } of the map
 */
export function buildCaseDialog(theCase, map, meta) {
  const cls = Object.fromEntries(map.classes.map(c => [c.id, c]));
  const caseName = both(theCase, t => t.name || theCase.id);
  const mapName = meta.name;

  const sections = {};
  const classes = {};
  const tags = {};
  const nodes = {};

  for (const k of KS) {
    const c = cls[k] || { de: { name: k, q: '' }, en: { name: k, q: '' } };
    sections[k] = { name: both(c, t => `${k} · ${t.name || ''}`) };
    classes[k] = { name: both(c, t => t.name || k), q: both(c, t => t.q || '') };
  }

  // ── Start ──
  nodes.start = {
    kind: 'info',
    title: L(`Fallübung: ${caseName.de}`, `Case exercise: ${caseName.en}`),
    text: both(theCase, (t, l) => [
      t.desc || '',
      l === 'de'
        ? `Du prüfst den Fall mit den sieben Klassen der Karte **${mapName.de}**. Bei jeder Klasse schätzt du zuerst selbst ein, ob der Fall darunter fällt. Danach siehst du, wie die Karte ihn einschätzt und warum.

Es gibt hier kein Richtig oder Falsch: Die Einschätzungen der Karte sind Deutung, keine Lehre. Wenn du begründet anders siehst, kannst du deinen Widerspruch am Ende als Gegenlesart einreichen.`
        : `You test the case with the seven classes of the **${mapName.en}** map. For each class you first judge for yourself whether the case falls under it. Then you see how the map assesses it and why.

There is no right or wrong here: the map’s assessments are interpretation, not doctrine. If you see it differently for good reasons, you can submit your disagreement as a counter-reading at the end.`,
    ].filter(Boolean).join('\n\n')),
    next: kId('A'),
  };

  for (const k of KS) {
    const c = cls[k] || {};
    const hit = theCase.hits?.[k] || { level: 'no' };
    const mapLevel = LEVELS.includes(hit.level) ? hit.level : 'no';
    const reasoning = both(hit, (_t, l) => hit[l] || hit.de || '');

    for (const lv of LEVELS) {
      tags[`mine-${k}-${lv}`] = { section: k, kind: 'open', label: L(`Deine Sicht: ${LEVEL_TEXT[lv].de}`, `Your view: ${LEVEL_TEXT[lv].en}`) };
    }

    nodes[kId(k)] = {
      section: k, kind: 'question',
      title: both(c, t => `${k} · ${t.name || k}`),
      text: both(c, (t, l) => [
        t.sub ? `*${t.sub}*` : '',
        t.mech || '',
        t.q ? (l === 'de' ? `**Prüffrage:** ${t.q}` : `**Test question:** ${t.q}`) : '',
      ].filter(Boolean).join('\n\n')),
      q: L(`Fällt „${caseName.de}“ unter diese Klasse?`, `Does “${caseName.en}” fall under this class?`),
      variants: [
        { when: { visit: 2 },
          lead: L(
            `Zweiter Blick auf Klasse ${k}. Beim letzten Mal: „{last}“. Die Karte sagt: ${LEVEL_TEXT[mapLevel].de}. Lies die Prüffrage noch einmal langsam und frag dich, worauf sie zielt, bevor du antwortest.`,
            `A second look at class ${k}. Last time: “{last}”. The map says: ${LEVEL_TEXT[mapLevel].en}. Read the test question again slowly and ask what it is aiming at before you answer.`) },
      ],
      exit: after(k),
      options: LEVELS.map(lv => {
        const v = verdictFor(lv, mapLevel);
        return {
          id: lv, verdict: v, tags: [`mine-${k}-${lv}`],
          text: OPTION_TEXT[lv],
          fb: {
            de: `Die Karte sagt: **${LEVEL_TEXT[mapLevel].de}**. ${reasoning.de}`,
            en: `The map says: **${LEVEL_TEXT[mapLevel].en}**. ${reasoning.en}`,
          },
          next: v === 'far' ? rId(k) : after(k),
        };
      }),
    };

    // A follow-up only exists where one can be "far" from the map, i.e.
    // where the map says "applies" or "does not apply".
    if (mapLevel === 'part') continue;

    tags[`conv-${k}`] = { section: k, kind: 'open', label: L('Begründung der Karte überzeugt', 'The map’s reasoning convinces') };
    tags[`reread-${k}`] = { section: k, kind: 'open', label: L('Prüffrage noch einmal gelesen', 'Read the test question again') };
    tags[`dissent-${k}`] = { section: k, kind: 'open', label: L('Widerspruch zur Karte', 'Disagreement with the map') };

    nodes[rId(k)] = {
      section: k, kind: 'question',
      title: L(`${k} · Weit auseinander`, `${k} · Far apart`),
      text: L(
        `Du und die Karte liegen bei dieser Klasse an entgegengesetzten Enden. Das ist kein Fehler. Es ist der Punkt, an dem sich eine Sicht schärfen kann, deine oder die der Karte.`,
        `You and the map are at opposite ends for this class. That is not a mistake. It is the point where a view can sharpen, yours or the map’s.`),
      q: L('Wie gehst du damit um?', 'How do you deal with this?'),
      variants: [
        { when: { visit: 2 },
          lead: L(`Ihr liegt auch beim zweiten Lesen weit auseinander.`, `You are still far apart after reading it again.`) },
      ],
      exit: after(k),
      options: [
        { id: 'conv', verdict: 'open', tags: [`conv-${k}`], next: after(k),
          text: L('Die Begründung der Karte überzeugt mich.', 'The map’s reasoning convinces me.'),
          fb: L(`Dann lohnt es sich, kurz festzuhalten, was du zuerst übersehen hattest. Genau dort liegt oft der blinde Fleck, den die Klasse beschreibt.`,
                `Then it is worth noting briefly what you had overlooked at first. That is often exactly the blind spot the class describes.`) },
        { id: 'reread', verdict: 'open', tags: [`reread-${k}`], next: kId(k),
          text: L('Ich lese die Prüffrage noch einmal.', 'I’ll read the test question again.'),
          fb: L(`Gut. Die Frage kommt noch einmal, diesmal mit deiner ersten Antwort daneben.`,
                `Good. The question comes again, this time with your first answer beside it.`) },
        { id: 'dissent', verdict: 'open', tags: [`dissent-${k}`], next: after(k),
          text: L('Ich sehe es anders und widerspreche der Karte.', 'I see it differently and disagree with the map.'),
          fb: L(`Notiert. Am Ende kannst du deine Begründung aufschreiben und als Gegenlesart einreichen. Eine Karte, die Widerspruch nicht aufnehmen kann, wäre selbst ein Near Miss.`,
                `Noted. At the end you can write down your reasoning and submit it as a counter-reading. A map that cannot take in disagreement would itself be a near miss.`) },
      ],
    };
  }

  nodes.kern = {
    kind: 'info',
    title: L('Das Körnchen Wahrheit', 'The grain of truth'),
    text: both(theCase, (t, l) => (t.kern
      ? `${t.kern}\n\n${l === 'de' ? 'Jeder Near Miss lebt von etwas Echtem. Wer nur die Fehlform sieht, verwirft auch das.' : 'Every near miss lives off something real. Whoever sees only the distortion throws that away too.'}`
      : (l === 'de' ? 'Für diesen Fall ist kein Körnchen Wahrheit hinterlegt.' : 'No grain of truth is recorded for this case.'))),
    next: 'offen',
  };

  nodes.offen = {
    kind: 'info',
    title: L('Was offen bleibt', 'What remains open'),
    text: both(theCase, (t, l) => t.open || (l === 'de' ? 'Für diesen Fall ist keine offene Frage hinterlegt.' : 'No open question is recorded for this case.')),
    next: 'ende',
  };

  nodes.ende = {
    kind: 'end',
    title: L('Dein Vergleich mit der Karte', 'Your comparison with the map'),
    text: L(
      `Unten stehen deine Einschätzungen neben denen der Karte. Wo du widersprochen hast, kannst du eine Begründung schreiben und sie als Gegenlesart einreichen.`,
      `Below are your assessments next to the map’s. Where you disagreed, you can write a reasoning and submit it as a counter-reading.`),
  };

  return {
    format: 'fessel-dialog/1',
    version: 1,
    langs: LANGS,
    start: 'start',
    caseId: theCase.id,
    mapId: meta.id,
    sections,
    classes,
    verdicts: ['match', 'near', 'far'],
    tags,
    nodes,
  };
}

// The latest answer per class: { A: { mine, map, verdict, dissent, convinced, rereads }, … }
export function comparison(theCase, state) {
  const out = {};
  for (const k of KS) {
    const mapLevel = LEVELS.includes(theCase.hits?.[k]?.level) ? theCase.hits[k].level : 'no';
    let mine = null;
    let dissent = false;
    let convinced = false;
    let rereads = 0;
    for (const step of state.history) {
      if (step.node === kId(k)) { mine = step.option; dissent = false; convinced = false; }
      if (step.node === rId(k)) {
        if (step.option === 'dissent') dissent = true;
        if (step.option === 'conv') convinced = true;
        if (step.option === 'reread') rereads++;
      }
    }
    out[k] = { mine, map: mapLevel, verdict: mine ? verdictFor(mine, mapLevel) : null, dissent, convinced, rereads };
  }
  return out;
}

// Classes where one's own view differs from the map and was not given up:
// explicit disagreement, or any difference without "the map convinces me".
export function differing(cmp) {
  return KS.filter(k => cmp[k].mine && cmp[k].mine !== cmp[k].map && !cmp[k].convinced);
}

function slug(s) {
  return String(s || '').toLowerCase()
    .replace(/[äöüß]/g, ch => ({ ä: 'ae', ö: 'oe', ü: 'ue', ß: 'ss' })[ch])
    .normalize('NFKD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);
}

/**
 * Counter-reading as a submission (`landkarte-faelle/1`, like case-form.html).
 * Classes listed in `reasons` get one's own level and reasoning; all others
 * keep the map's. The id is new, so merge-submissions.py adds it as a new
 * case instead of overwriting the original; the author decides.
 * @param {object} reasons { A: { level, text }, … }
 */
export function counterReading(theCase, map, meta, reasons, lang = 'de', today = new Date()) {
  const date = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  const id = slug(`${theCase.id}-gegenlesart-${meta.id}-${date}`);
  const out = { id };
  for (const l of LANGS) {
    const t = theCase[l];
    if (!t?.name) continue;
    const ks = Object.keys(reasons).join(', ');
    out[l] = {
      name: l === 'de' ? `${t.name} (Gegenlesart)` : `${t.name} (counter-reading)`,
      ...(t.desc ? { desc: t.desc } : {}),
      ...(t.kern ? { kern: t.kern } : {}),
      open: l === 'de'
        ? `Gegenlesart zum Fall „${t.name}“, geprüft mit der Karte ${meta.name.de}. Abweichend eingeschätzt: ${ks}.${t.open ? `\n\n${t.open}` : ''}`
        : `Counter-reading of the case “${t.name}”, tested with the ${meta.name.en} map. Assessed differently: ${ks}.${t.open ? `\n\n${t.open}` : ''}`,
    };
  }
  out.hits = {};
  for (const k of KS) {
    const orig = theCase.hits?.[k] || { level: 'no' };
    const r = reasons[k];
    if (r) {
      const text = String(r.text || '').trim();
      out.hits[k] = { level: r.level, [lang]: text || (lang === 'de' ? '(ohne Begründung)' : '(no reasoning given)') };
    } else {
      out.hits[k] = { ...orig };
    }
  }
  out.points = structuredClone(theCase.points || {});
  return {
    name: `${id}.json`,
    text: JSON.stringify({
      format: 'landkarte-faelle/1', id: 'einreichung', version: 1, modified: date,
      langs: LANGS.filter(l => out[l]), cases: [out],
    }, null, 2) + '\n',
  };
}

// Entries of the chosen map that the case touches (for links at the end).
export function touchedEntries(theCase, map, mapId) {
  const ids = new Set(theCase.points?.[mapId] || []);
  return map.entries.filter(e => ids.has(e.id)).map(e => ({ id: e.id, k: e.k, label: both(e, t => t.label || t.name || e.id) }));
}
