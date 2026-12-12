# "near-misses" Repo 
- 4 interactive maps of Near Misses
- Editor to change existing maps and to create your own map
- Cases laid over all four maps: a case (e.g. gratitude) is checked against the seven test questions A–G and highlights the points it touches (`map-editor/maps/faelle.json`)
- Case exercise (prototype, `dialog.html`): assess a case yourself, class by class, through the lens of one map, then compare with the map’s assessment; disagreements can be submitted as a counter-reading

## A near miss is still a miss.
Some views lie so close to real insight that you can hardly tell them apart. That is exactly why they lead astray. These maps show 89 such near misses from Buddhism, Christianity, Islam and today’s nonduality, each with the real thing it imitates.



## Updating
Before every commit that changes files the site serves, run `python3 bump-version.py`. It raises `VERSION` in `sw.js` and `version` in `manifest.webmanifest` together, so installed apps and browsers fetch the new files. After changing anything in `map-editor/maps/`, also run `python3 map-editor/embed-maps.py`. The old single pages `map-*.html` carry their own copy of the entries; keep them in step with `map-editor/maps/*.json`.

## Case exercise
`dialog.html` builds a Socratic dialogue from each case in `map-editor/maps/faelle.json` (`dialog/fallubung.js`) and runs it on the engine of [mkaul/fessel-dialog](https://github.com/mkaul/fessel-dialog), copied unchanged into `dialog/` (see `dialog/VENDOR.md`). New cases appear in the exercise automatically. The answers are compared with the map, not graded. Run `node dialog/test.mjs` after changing cases or the generator: it builds every case with every map, validates the dialogue graph and walks it at random.

## Submissions
Visitors can propose their own cases (`case-form.html`, button “Eigenen Fall hinzufügen” under Anwendungen) and maps (map editor, “Karte einreichen”). Drafts of cases are kept in the browser’s IndexedDB. Submitting opens GitHub, which turns the file into a fork and a pull request against `submissions/`; only a GitHub account is needed. After merging such a PR, run `python3 merge-submissions.py` to move the submissions into the maps. See `submissions/README.md`.
