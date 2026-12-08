#!/usr/bin/env python3
"""Increase the app version in sw.js and manifest.webmanifest together.
Run before every commit that changes files the site serves:  python3 bump-version.py
A new sw.js makes browsers install the new service worker, which drops the old cache."""
import json, os, re
os.chdir(os.path.dirname(os.path.abspath(__file__)))
sw = open("sw.js", encoding="utf8").read()
n = int(re.search(r'const VERSION = "v(\d+)";', sw).group(1)) + 1
open("sw.js", "w", encoding="utf8").write(re.sub(r'const VERSION = "v\d+";', f'const VERSION = "v{n}";', sw))
m = open("manifest.webmanifest", encoding="utf8").read()
if '"version"' in m:
    m = re.sub(r'"version": "\d+"', f'"version": "{n}"', m)
else:
    m = m.replace('"name":', f'"version": "{n}",\n  "name":', 1)
json.loads(m)  # still valid JSON
open("manifest.webmanifest", "w", encoding="utf8").write(m)
print(f"version {n}")
