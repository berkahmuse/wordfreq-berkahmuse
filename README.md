# Fastest Top-10 Word Frequency Sprint

![make.fun bounty](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636.svg)
![rank](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/berkahmuse/wordfreq-berkahmuse/rank.svg)
![reward](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/berkahmuse/wordfreq-berkahmuse/reward.svg)

Entry for the make.fun bounty
[Fastest Top-10 Word Frequency Sprint in Node](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636):
read the single `<id>.in` file from the input directory, write the ten most
frequent lowercase words with their counts to `<id>.out`, count descending,
ties in ascending byte (lexicographic) order.

## Approach

`main.ts` (plain JavaScript, Node 22 standard library only):

- Reads the whole input as latin1 and scans it once by char code — no regex.
  A word is a maximal run of `a`–`z` (`(c - 97) >>> 0 < 26`); spaces, tabs,
  LFs and CRs in any run separate words, and a final word with no trailing
  whitespace is still counted.
- Each word is sliced out and counted in a `Map`, so `constructor`,
  3,000-letter words and counts past 65,535 are all exact.
- The top ten are kept in a fixed 10-slot insertion array: once full, most
  words are rejected by a single threshold comparison against the current
  10th place (count, then word order for ties), and a qualifying word shifts
  at most nine slots. The full vocabulary is never sorted.
- Input/output directories come from `MAKEFUN_INPUT_DIR` / `MAKEFUN_OUTPUT_DIR`,
  defaulting to `/input` and `/output`.

## Local benchmark

Measured on a shared, loaded VM (wall time per whole run, Node startup
included; a do-nothing `node -e ""` took best 135.9 ms / avg 166.6 ms there,
so these numbers are dominated by machine load, not the algorithm):

- Practice example (1.37 MB, 209,644 words): best 299.7 ms, avg 476.5 ms over 7 runs.
- Synthetic ~4.6 MB text (650,000 words, 20,000-word vocabulary):
  best 608.1 ms, avg 947.9 ms over 9 runs.

Correctness: all 4 kit examples match `examples/reference/*.out` byte for
byte, plus hand-made cases for fewer than ten distinct words, prefix ties
(`ab` before `aba`), 3,000-letter words differing in the last letter,
`constructor`, tab/CR/CRLF whitespace runs, no trailing newline, and
whitespace-only input (empty output).

## License

MIT — see [LICENSE](LICENSE).
