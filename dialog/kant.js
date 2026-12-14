// Kant references in the Akademie-Ausgabe, written "AA Band:Seite.Zeile"
// (e.g. AA 3:108.19), link to Kant Atlas: https://kantatlas.com/3:108.19
// Pure, no DOM; used by dialog/app.js and tested in dialog/test.mjs.
// The same pattern is a linking rule in the map files (map editor) and is
// repeated in index.html for the case cards.

export const KANT_RX = /(?<![\p{L}\d])AA (\d{1,2}):(\d{1,4})(?:\.(\d{1,3}))?(?![\p{L}\d])/gu;

export const kantURL = (band, seite, zeile) =>
  `https://kantatlas.com/${band}:${seite}${zeile ? `.${zeile}` : ''}`;

/** Split text into plain strings and { text, href } link parts. */
export function splitKant(text) {
  const out = [];
  let last = 0;
  for (const m of String(text).matchAll(KANT_RX)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push({ text: m[0], href: kantURL(m[1], m[2], m[3]) });
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}
