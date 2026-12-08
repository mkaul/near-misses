# Submissions / Einreichungen

Proposals from visitors arrive here as pull requests.

- `cases/*.json` come from the form “Eigenen Fall hinzufügen” (`case-form.html`). Each file holds one case in the format `landkarte-faelle/1`.
- `maps/*.json` come from the map editor (“Karte einreichen”). Each file is a whole map in the format `landkarte/1`.

After merging a submission, run

    python3 merge-submissions.py

It appends new cases to `map-editor/maps/faelle.json`, adds new maps to `map-editor/maps/` and `index.json`, regenerates `maps-embedded.js`, raises the app version and deletes the merged files from this folder. A case or map whose id already exists is skipped with a message, so it can be renamed or merged by hand.

---

Vorschläge von Besucherinnen und Besuchern kommen hier als Pull Request an. Nach dem Merge übernimmt `python3 merge-submissions.py` sie in die Karten.
