// Top-10 word frequency in Node.
//
// Reads the text from /input/<id>.in (lowercase a-z words separated by
// whitespace) and writes the ten most frequent words with counts to
// /output/<id>.out, highest count first, ties in lexicographic order.
// Whole-file read plus regex tokenization is the fastest simple path in
// V8; a Map counts safely even for the word "constructor".
import { readdirSync, readFileSync, mkdirSync, writeFileSync } from 'node:fs';

// The only file in /input is the text; the answer mirrors its name.
const name = readdirSync('/input')[0];
const text = readFileSync('/input/' + name, 'latin1');
const words = text.match(/[a-z]+/g) || [];

const counts = new Map();
for (let i = 0; i < words.length; i++) {
  const w = words[i];
  counts.set(w, (counts.get(w) || 0) + 1);
}

const entries = [...counts.entries()];
entries.sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1));
const top = entries.slice(0, 10);

mkdirSync('/output', { recursive: true });
writeFileSync(
  '/output/' + name.slice(0, -2) + 'out',
  top.map((e) => e[0] + ' ' + e[1]).join('\n') + (top.length ? '\n' : ''),
);
