#!/usr/bin/env python3
"""Take merged submissions into the maps.
  submissions/cases/*.json  -> appended to map-editor/maps/faelle.json
  submissions/maps/*.json   -> map-editor/maps/<id>.json + entry in index.json
Then regenerates maps-embedded.js, raises the app version and deletes the merged files.
Run from anywhere:  python3 merge-submissions.py   (add --dry-run to only report)"""
import json, os, re, subprocess, sys
ROOT = os.path.dirname(os.path.abspath(__file__))
ED = os.path.join(ROOT, "map-editor")
DRY = "--dry-run" in sys.argv
ID_OK = re.compile(r"^[a-z0-9][a-z0-9-]*$")

def load(p):
    with open(p, encoding="utf8") as f:
        return json.load(f)

def dump(p, d):
    if not DRY:
        with open(p, "w", encoding="utf8") as f:
            f.write(json.dumps(d, ensure_ascii=False, indent=2) + "\n")

def files(sub):
    d = os.path.join(ROOT, "submissions", sub)
    return sorted(os.path.join(d, n) for n in os.listdir(d) if n.endswith(".json")) if os.path.isdir(d) else []

index_p = os.path.join(ED, "maps", "index.json")
index = load(index_p)
map_ids = {m["id"] for m in index}
entries = {m["id"]: {e["id"] for e in load(os.path.join(ED, m["file"]))["entries"]} for m in index}

changed, done = False, []

# maps first, so cases can refer to new maps
for p in files("maps"):
    try:
        d = load(p)
    except ValueError as e:
        print(f"skip {p}: not JSON ({e})"); continue
    mid = d.get("id", "")
    if d.get("format") != "landkarte/1" or not isinstance(d.get("entries"), list) or not ID_OK.match(mid):
        print(f"skip {p}: not a landkarte/1 map with a valid id"); continue
    if mid in map_ids:
        print(f"skip {p}: map id '{mid}' exists already (rename the id or merge by hand)"); continue
    title = (d.get("page") or {})
    index.append({"id": mid, "file": f"maps/{mid}.json",
                  "title": {l: ((title.get(l) or {}).get("title") or mid) for l in d.get("langs", ["de", "en"])}})
    dump(os.path.join(ED, "maps", f"{mid}.json"), d)
    map_ids.add(mid); entries[mid] = {e.get("id") for e in d["entries"]}
    print(f"map  + {mid}"); changed = True; done.append(p)

cases_p = os.path.join(ED, "maps", "faelle.json")
cases = load(cases_p)
case_ids = {c["id"] for c in cases["cases"]}
for p in files("cases"):
    try:
        d = load(p)
    except ValueError as e:
        print(f"skip {p}: not JSON ({e})"); continue
    if d.get("format") != "landkarte-faelle/1" or not isinstance(d.get("cases"), list):
        print(f"skip {p}: not a landkarte-faelle/1 file"); continue
    ok = True
    for c in d["cases"]:
        cid = c.get("id", "")
        if not ID_OK.match(cid) or cid in case_ids:
            print(f"skip {p}: case id '{cid}' is invalid or exists already (rename it in the file)"); ok = False; break
        for m, pts in (c.get("points") or {}).items():
            unknown = [x for x in pts if x not in entries.get(m, set())]
            if unknown:
                print(f"note {p}: points not on map '{m}': {', '.join(unknown)} (dropped)")
                c["points"][m] = [x for x in pts if x in entries.get(m, set())]
    if not ok:
        continue
    for c in d["cases"]:
        cases["cases"].append(c); case_ids.add(c["id"]); print(f"case + {c['id']}")
    changed = True; done.append(p)

if not changed:
    print("nothing to merge"); sys.exit(0)
if DRY:
    print("dry run: nothing written"); sys.exit(0)

from datetime import date
cases["version"] = int(cases.get("version", 0)) + 1
cases["modified"] = date.today().isoformat()
dump(cases_p, cases)
dump(index_p, index)
for p in done:
    os.remove(p)
subprocess.run([sys.executable, os.path.join(ED, "embed-maps.py")], check=True)
subprocess.run([sys.executable, os.path.join(ROOT, "bump-version.py")], check=True)
print("done: check the diff, then commit")
