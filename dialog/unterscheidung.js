// Unterscheidungsdialoge (discrimination dialogues): build a `fessel-dialog/1`
// dialogue from one pair in dialog/paare.js plus the map files. Pure, no DOM.
//
// kind 'innen' (within one tradition)
//   start    the near miss (from the map) and the genuine thing, what they share
//   i-…      sort statements: near miss / genuine / cannot be decided
//   krit     the deciding criterion; a wrong answer loops back once (mirror)
//   quelle   the source that carries the criterion
//   ende
// kind 'schutz' (protective pair): like 'innen', with its own labels, several
//   linked entries and a 'hilfe' node (where to get help) before the end
// kind 'quer' (across traditions)
//   start    the sentences from the maps
//   erst     "same movement or same wording?" — held, not graded
//   s-…      read each sentence: which movement is it on its map?
//   zweit    the first question again, mirrored with the first answer
//   ende

const L = (de, en) => ({ de, en });
// Quote a sentence once: the maps' own sentences already carry quotation marks.
const bare = x => String(x ?? '').trim().replace(/^[„“”"‚‘’']+|[„“”"‚‘’']+$/g, '');
const qt = (x, l) => (l === 'de' ? `„${bare(x)}“` : `“${bare(x)}”`);

export const MAP_NAMES = {
  buddha: L('Buddhismus', 'Buddhism'),
  christ: L('Christentum', 'Christianity'),
  islam: L('Islam', 'Islam'),
  nonduality: L('Nondualität', 'Nonduality'),
};

export const SAME = [
  { id: 'gleich', de: 'Dieselbe Bewegung, nur in anderen Worten', en: 'The same movement, only in other words' },
  { id: 'worte', de: 'Nur ähnliche Worte, verschiedene Bewegungen', en: 'Only similar words, different movements' },
  { id: 'teils', de: 'Teils, teils', en: 'Partly one, partly the other' },
];

/** Look up an entry of a map; returns label, sentence, genuine core and class. */
export function entryOf(maps, mapId, entryId) {
  const map = maps[mapId];
  const e = map?.entries.find(x => x.id === entryId);
  if (!e) throw new Error(`Eintrag ${mapId}#${entryId} fehlt`);
  const cls = map.classes.find(c => c.id === e.k);
  const pickL = f => L(e.de?.[f] ?? '', e.en?.[f] ?? e.de?.[f] ?? '');
  return {
    map: mapId, id: e.id, k: e.k,
    label: pickL('label'),
    // Nonduality, Christianity, Islam: say; Buddhism: beh (what is claimed)
    say: e.de?.say ? pickL('say') : pickL('beh'),
    core: e.de?.wahr ? pickL('wahr') : pickL('feind'),
    className: L(cls?.de?.name ?? e.k, cls?.en?.name ?? cls?.de?.name ?? e.k),
  };
}

export function buildPairDialog(pair, maps) {
  return pair.kind === 'quer' ? buildCross(pair, maps) : buildInner(pair, maps);
}

function verdictFor(is, chosen) {
  if (is === chosen) return 'right';
  return is === 'open' || chosen === 'open' ? 'partial' : 'miss';
}

function buildInner(pair, maps) {
  const schutz = pair.kind === 'schutz';
  const e = schutz ? null : entryOf(maps, pair.map, pair.entry);
  const links = schutz ? pair.links.map(([m, id]) => entryOf(maps, m, id)) : [e];
  const mapName = schutz ? null : MAP_NAMES[pair.map];
  const nodes = {};
  const order = [];
  const tags = {};
  for (const v of ['right', 'partial', 'miss']) tags[`item-${v}`] = { kind: v === 'right' ? 'insight' : v === 'miss' ? 'miss' : 'partial', label: L(`Aussage: ${v}`, `Statement: ${v}`) };
  tags['krit-right'] = { kind: 'insight', label: L('Kriterium getroffen', 'Criterion found') };
  tags['krit-miss'] = { kind: 'miss', label: L('Kriterium verfehlt', 'Criterion missed') };

  const both = (de, en) => L(de, en);
  // The Buddhism map's field only names what the entry imitates ("near enemy of …").
  // Show the map's words only where they add something to the name of the genuine thing.
  const norm = x => String(x).toLowerCase().replace(/[.\s]+$/, '');
  const realLine = l => {
    if (schutz) return '';
    const r = pair.real[l]; const core = e.core[l];
    if (!core) return `${r}.`;
    if (norm(core).includes(norm(r))) return core.replace(/\.?$/, '.');
    return l === 'de' ? `${r}. Die Karte sagt dazu: ${core}` : `${r}. The map says: ${core}`;
  };
  nodes.start = schutz ? {
    kind: 'info',
    title: pair.title,
    text: both(
      `${pair.intro.de}\n\nGleich kommen ${pair.items.length} Aussagen. Ordne jede zu: ${pair.labels.miss.de}, ${pair.labels.real.de}, oder ohne mehr zu wissen nicht zu entscheiden.`,
      `${pair.intro.en}\n\nNext come ${pair.items.length} statements. Sort each one: ${pair.labels.miss.en}, ${pair.labels.real.en}, or cannot be decided without knowing more.`),
    next: `i-${pair.items[0].id}`,
  } : {
    kind: 'info',
    title: both(`${e.label.de} oder ${pair.real.de}?`, `${e.label.en} or ${pair.real.en}?`),
    text: both(
      `**Near Miss** (Karte ${mapName.de}, Klasse ${e.k} · ${e.className.de}): ${qt(e.say.de, 'de')}\n\n**Das Echte:** ${realLine('de')}\n\n${pair.intro.de}\n\nGleich kommen ${pair.items.length} Aussagen. Ordne jede zu: Near Miss, das Echte, oder ohne mehr zu wissen nicht zu entscheiden.`,
      `**Near miss** (${mapName.en} map, class ${e.k} · ${e.className.en}): ${qt(e.say.en, 'en')}\n\n**The genuine thing:** ${realLine('en')}\n\n${pair.intro.en}\n\nNext come ${pair.items.length} statements. Sort each one: near miss, the genuine thing, or cannot be decided without knowing more.`),
    next: `i-${pair.items[0].id}`,
  };

  pair.items.forEach((item, n) => {
    const id = `i-${item.id}`;
    order.push(id);
    const next = n + 1 < pair.items.length ? `i-${pair.items[n + 1].id}` : 'krit';
    nodes[id] = {
      kind: 'question',
      title: both(`Aussage ${n + 1} von ${pair.items.length}`, `Statement ${n + 1} of ${pair.items.length}`),
      text: both(qt(item.de, 'de'), qt(item.en, 'en')),
      q: both('Was ist das?', 'What is this?'),
      options: [
        { id: 'miss', text: schutz ? pair.labels.miss : both(`Near Miss: ${e.label.de}`, `Near miss: ${e.label.en}`) },
        { id: 'real', text: schutz ? pair.labels.real : both(`Das Echte: ${pair.real.de}`, `The genuine thing: ${pair.real.en}`) },
        { id: 'open', text: both('Ohne mehr zu wissen nicht zu entscheiden', 'Cannot be decided without knowing more') },
      ].map(o => {
        const v = verdictFor(item.is, o.id);
        return { ...o, verdict: v, tags: [`item-${v}`], fb: item.fb, next };
      }),
    };
  });

  order.push('krit');
  nodes.krit = {
    kind: 'question',
    title: both('Das Kriterium', 'The criterion'),
    text: both('Du hast die Aussagen eingeordnet. Jetzt die Frage dahinter.', 'You have sorted the statements. Now the question behind them.'),
    q: pair.crit.q,
    variants: [
      { when: { visit: 2 }, lead: both(
        'Zweiter Versuch. Zuletzt hast du gewählt: „{last}“ Schau noch einmal auf die Aussagen, die zum Echten gehörten: Was hatten sie, das den anderen fehlte?',
        'Second attempt. Last time you chose: “{last}” Look again at the statements that belonged to the genuine thing: what did they have that the others lacked?') },
    ],
    exit: 'quelle',
    options: pair.crit.options.map(o => ({
      id: o.id, verdict: o.right ? 'right' : 'miss', tags: [o.right ? 'krit-right' : 'krit-miss'],
      text: L(o.de, o.en), fb: o.fb, next: o.right ? 'quelle' : 'krit',
    })),
  };

  nodes.quelle = {
    kind: 'info',
    title: both('Woher das Kriterium kommt', 'Where the criterion comes from'),
    text: pair.source,
    next: schutz ? 'hilfe' : 'ende',
  };
  if (schutz) {
    nodes.hilfe = {
      kind: 'info',
      title: both('Wo du Unterstützung findest', 'Where to find support'),
      text: pair.help,
      next: 'ende',
    };
  }
  nodes.ende = {
    kind: 'end',
    title: both('Unterschieden', 'Told apart'),
    text: pair.end ?? both(
      'Der Near Miss lebt von dem Echten, das er nachahmt. Darum sieht er ihm so ähnlich, und darum hilft kein Verbot, sondern nur ein Kriterium.',
      'The near miss lives off the genuine thing it imitates. That is why it looks so similar, and why no prohibition helps, only a criterion.'),
  };

  return {
    format: 'fessel-dialog/1', version: 1, langs: ['de', 'en'], start: 'start',
    pairId: pair.id, kind: pair.kind, order, sections: {}, classes: {}, verdicts: [], tags, nodes,
    entries: links,
  };
}

function buildCross(pair, maps) {
  const ents = pair.sentences.map(s => entryOf(maps, s.map, s.entry));
  const nodes = {};
  const order = [];
  const tags = {};
  for (const o of SAME) {
    tags[`erst-${o.id}`] = { kind: 'open', label: L(`Zuerst: ${o.de}`, `First: ${o.en}`) };
    tags[`zweit-${o.id}`] = { kind: 'open', label: L(`Zuletzt: ${o.de}`, `Finally: ${o.en}`) };
  }
  for (const v of ['right', 'partial', 'miss']) tags[`satz-${v}`] = { kind: v === 'right' ? 'insight' : v === 'miss' ? 'miss' : 'partial', label: L(`Satz: ${v}`, `Sentence: ${v}`) };

  const line = (e, l) => `**${MAP_NAMES[e.map][l]} · ${e.k} · ${e.label[l]}:** ${qt(e.say[l], l)}`;
  nodes.start = {
    kind: 'info',
    title: L(`Quer durch die Karten: ${pair.title.de}`, `Across the maps: ${pair.title.en}`),
    text: L(
      `${pair.intro.de}\n\n${ents.map(e => line(e, 'de')).join('\n\n')}`,
      `${pair.intro.en}\n\n${ents.map(e => line(e, 'en')).join('\n\n')}`),
    next: 'erst',
  };
  order.push('erst');
  nodes.erst = {
    kind: 'question',
    title: L('Dein erster Eindruck', 'Your first impression'),
    text: L('Bevor wir die Sätze einzeln ansehen: Wie liest du sie zusammen?', 'Before looking at the sentences one by one: how do you read them together?'),
    q: L('Ist das dieselbe Bewegung, oder nur dieselbe Formulierung?', 'Is this the same movement, or only the same wording?'),
    options: SAME.map(o => ({
      id: o.id, verdict: 'open', tags: [`erst-${o.id}`], text: L(o.de, o.en),
      fb: L('Halte die Antwort fest. Am Ende kommt die Frage noch einmal.', 'Hold on to the answer. The question comes again at the end.'),
      next: `s-${ents[0].map}-${ents[0].id}`,
    })),
  };

  pair.sentences.forEach((s, n) => {
    const e = ents[n];
    const id = `s-${e.map}-${e.id}`;
    order.push(id);
    const next = n + 1 < ents.length ? `s-${ents[n + 1].map}-${ents[n + 1].id}` : 'zweit';
    nodes[id] = {
      kind: 'question',
      title: L(`${MAP_NAMES[e.map].de}: ${e.label.de}`, `${MAP_NAMES[e.map].en}: ${e.label.en}`),
      text: L(`${qt(e.say.de, 'de')}\n\nDie Karte sieht darin etwas Wahres: ${e.core.de}`, `${qt(e.say.en, 'en')}\n\nThe map sees something true in it: ${e.core.en}`),
      q: L('Was tut der Satz auf dieser Karte?', 'What does the sentence do on this map?'),
      options: pair.kinds.map(kd => {
        const v = kd.id === s.right ? 'right' : (s.half || []).includes(kd.id) ? 'partial' : 'miss';
        return { id: kd.id, verdict: v, tags: [`satz-${v}`], text: L(kd.de, kd.en), fb: s.fb, next };
      }),
    };
  });

  order.push('zweit');
  const lead = o => ({ when: { has: [`erst-${o.id}`] }, lead: L(`Am Anfang hast du gesagt: „${o.de}“. Und jetzt?`, `At the start you said: “${o.en}”. And now?`) });
  nodes.zweit = {
    kind: 'question',
    title: L('Noch einmal: dieselbe Bewegung?', 'Once more: the same movement?'),
    variants: SAME.map(lead),
    text: L('Du hast jeden Satz auf seiner Karte gelesen.', 'You have read each sentence on its map.'),
    q: L('Ist das dieselbe Bewegung, oder nur dieselbe Formulierung?', 'Is this the same movement, or only the same wording?'),
    options: SAME.map(o => ({
      id: o.id, verdict: o.id === pair.answer ? 'right' : 'partial', tags: [`zweit-${o.id}`],
      text: L(o.de, o.en), fb: pair.close, next: 'ende',
    })),
  };
  nodes.ende = {
    kind: 'end',
    title: L('Bewegung und Formulierung', 'Movement and wording'),
    text: L(
      'Gleiche Worte beweisen nicht dieselbe Bewegung, und verschiedene Worte schließen sie nicht aus. Vergleichen heißt hier nicht gleichsetzen. Das ist selbst ein Near Miss, den die Karten als „Alle Wege sind gleich“ führen.\n\nKant gibt für alle diese Paare ein Kriterium. Er stellt die „Träumer der Vernunft“ neben die „Träumer der Empfindung“ und prüft beide an einem Satz, den er Aristoteles zuschreibt und der auf Heraklit zurückgeht: Wenn wir wachen, haben wir eine gemeinschaftliche Welt, träumen wir, hat jeder seine eigene (AA 2:342.4). Welche Lesart eines Satzes in die gemeinsame Welt führt und welche in eine eigene, ist eine Frage, die auf jeder Karte gestellt werden kann.',
      'The same words do not prove the same movement, and different words do not exclude it. Comparing here does not mean equating. That itself is a near miss the maps list as “All paths are the same”.\n\nKant gives a criterion for all these pairs. He puts the “dreamers of reason” beside the “dreamers of sensation” and tests both by a saying he attributes to Aristotle and which goes back to Heraclitus: when we are awake we have a common world; when we dream, each has his own (AA 2:342.4). Which reading of a sentence leads into the common world and which into a world of one’s own is a question that can be asked on every map.'),
  };

  return {
    format: 'fessel-dialog/1', version: 1, langs: ['de', 'en'], start: 'start',
    pairId: pair.id, kind: 'quer', answer: pair.answer, order, sections: {}, classes: {}, verdicts: [], tags, nodes,
    entries: ents,
  };
}

/** The answers given, per question node, for the end view. */
export function pairResult(dialog, state) {
  const last = {};
  for (const step of state.history) last[step.node] = step.option;
  return dialog.order.map(id => {
    const opt = dialog.nodes[id].options.find(o => o.id === last[id]);
    return { id, option: last[id] ?? null, verdict: opt?.verdict ?? null };
  });
}
