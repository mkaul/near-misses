# "near-misses" Repo 
- 4 interactive maps of Near Misses
- Editor to change existing maps and to create your own map
- Cases laid over all four maps: a case (e.g. gratitude) is checked against the seven test questions A–G and highlights the points it touches (`map-editor/maps/faelle.json`)
- Self-examination (prototype, `dialog.html?pruefen=buddha|christ|islam|nonduality`): write down a statement you hold, answer indirect probes; where something shows, the dialogue deepens with the map's test question and a counter-check; result is a profile A–G
- Case exercise (prototype, `dialog.html`): assess a case yourself, class by class, through the lens of one map, then compare with the map’s assessment; disagreements can be submitted as a counter-reading

## A near miss is still a miss.
Some views lie so close to real insight that you can hardly tell them apart. That is exactly why they lead astray. These maps show 90 such near misses from Buddhism, Christianity, Islam and today’s nonduality, each with the real thing it imitates.



## Updating
Before every commit that changes files the site serves, run `python3 bump-version.py`. It raises `VERSION` in `sw.js` and `version` in `manifest.webmanifest` together, so installed apps and browsers fetch the new files. After changing anything in `map-editor/maps/`, also run `python3 map-editor/embed-maps.py`. The old single pages `map-*.html` carry their own copy of the entries; keep them in step with `map-editor/maps/*.json`.

## Case exercise
`dialog.html` builds a Socratic dialogue from each case in `map-editor/maps/faelle.json` (`dialog/fallubung.js`) and runs it on the engine of [mkaul/fessel-dialog](https://github.com/mkaul/fessel-dialog), copied unchanged into `dialog/` (see `dialog/VENDOR.md`). New cases appear in the exercise automatically. The answers are compared with the map, not graded. Run `node dialog/test.mjs` after changing cases or the generator: it builds every case with every map, validates the dialogue graph and walks it at random.

## Self-examination
`dialog/diagnose.js` builds the dialogue from hand-written probes per map (`dialog/proben-buddha.js`, `dialog/proben-christ.js`, `dialog/proben-islam.js`, `dialog/proben-nonduality.js`): per class one screening probe, a second probe (only where the first one shows something), the map's own test question, a reading made from the class's "recognising" and "way back", and a counter-check that asks whether correcting the error tips over into another class. A new map gets the self-examination by adding `dialog/proben-<map>.js` and its id in `PROBE_MAPS` (`dialog/app.js`). The statement and answers stay in the browser's localStorage.

## Telling apart
`dialog/paare.js` holds 14 hand-written pairs, plus one protective pair (see below), `dialog/unterscheidung.js` turns each into a dialogue (`dialog.html?paar=<id>`). Ten pairs set a near miss against the genuine thing it imitates within one tradition: statements to sort (near miss, genuine, or undecidable without more context), the deciding criterion (a wrong answer returns once, mirrored), and the source behind it. Four pairs put the same wording on all four maps and ask whether it is the same movement; each sentence is read on its own map, and the first answer is mirrored at the end. Sentences, labels and classes are read from the map files, so pairs and maps cannot drift apart; `node dialog/test.mjs` checks that every referenced entry exists.

## Protection and criteria
One pair is protective (`kind: 'schutz'`): depersonalisation and not-self. It does not ask “progress or illness?”, because the two are not mutually exclusive, but which criteria call for support (Lindahl & Britton 2019; Lindahl et al. 2020), and every path through it ends on a page with where to find help. Kant is used as a source of criteria, not as a fifth map: the formal “I think” against the experienced self (AA 3:108.19, 3:265), the second maxim of thinking (AA 5:294.16), and the common world of those awake (AA 2:342.4). The case “Thinking for oneself without a counter-check” applies his three maxims to a pattern found in every camp.

## Submissions
Visitors can propose their own cases (`case-form.html`, button “Eigenen Fall hinzufügen” under Anwendungen) and maps (map editor, “Karte einreichen”). Drafts of cases are kept in the browser’s IndexedDB. Submitting opens GitHub, which turns the file into a fork and a pull request against `submissions/`; only a GitHub account is needed. After merging such a PR, run `python3 merge-submissions.py` to move the submissions into the maps. See `submissions/README.md`.
