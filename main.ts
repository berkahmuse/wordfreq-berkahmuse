// Top-10 word frequency sprint (Node 22, standard library only).
// Approach: read the whole input as latin1, scan it once by char code
// (no regex), slice each lowercase word out and count it in a Map
// (so "constructor" and 3,000-letter words are handled exactly), then
// keep only the best ten with a tiny insertion array guarded by a
// threshold check -- the full vocabulary is never sorted.
const fs = require('node:fs');

const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

// The input directory holds exactly one file, <id>.in.
let id = '';
for (const f of fs.readdirSync(inDir)) {
  if (f.endsWith('.in')) { id = f.slice(0, -3); break; }
}
const text = fs.readFileSync(inDir + '/' + id + '.in', 'latin1');

// Single pass: a word is a maximal run of a-z; everything else
// (space, tab, LF, CR, in any run) separates. (c - 97) >>> 0 < 26 is
// the a-z test in one unsigned comparison.
const counts = new Map();
const n = text.length;
let start = -1;
for (let i = 0; i < n; i++) {
  if ((text.charCodeAt(i) - 97) >>> 0 < 26) {
    if (start < 0) start = i;
  } else if (start >= 0) {
    const word = text.slice(start, i);
    counts.set(word, (counts.get(word) || 0) + 1);
    start = -1;
  }
}
if (start >= 0) { // last word with no trailing whitespace
  const word = text.slice(start, n);
  counts.set(word, (counts.get(word) || 0) + 1);
}

// Best ten, ordered count desc then word asc. Plain < on lowercase
// ASCII is byte order, with a shorter prefix first ("ab" < "aba").
// Once full, most words are rejected by the threshold check alone;
// qualifying words shift at most nine slots. No splice, no sort.
const topW = new Array(10);
const topC = new Array(10);
let size = 0;
counts.forEach((count, word) => {
  if (size === 10 && (count < topC[9] || (count === topC[9] && word > topW[9]))) return;
  let pos = size < 10 ? size : 9;
  while (pos > 0 && (topC[pos - 1] < count || (topC[pos - 1] === count && topW[pos - 1] > word))) {
    topW[pos] = topW[pos - 1];
    topC[pos] = topC[pos - 1];
    pos--;
  }
  topW[pos] = word;
  topC[pos] = count;
  if (size < 10) size++;
});

let out = '';
for (let k = 0; k < size; k++) out += topW[k] + ' ' + topC[k] + '\n';
try {
  fs.writeFileSync(outDir + '/' + id + '.out', out);
} catch {
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(outDir + '/' + id + '.out', out);
}
