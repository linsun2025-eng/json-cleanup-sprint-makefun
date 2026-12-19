# json-cleanup-sprint-makefun

[![make.fun · u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/linsun2025-eng/json-cleanup-sprint-makefun/rank.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/linsun2025-eng/json-cleanup-sprint-makefun/reward.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

A Node.js 22 program (standard library only) that reads a JSON array of objects from stdin, keeps the first record for each `id`, sorts the surviving records by ascending numeric id (negatives handled numerically), and writes the resulting JSON array to stdout with every field preserved. `main.ts` writes the solution source (`main.mjs`) to `/output/entry.txt`, which is what this bounty judges.

## Run it

```sh
node main.ts
echo '[{"id":2},{"id":1},{"id":2}]' | node main.mjs
# [{"id":1},{"id":2}]
```

## License

MIT — see `LICENSE`.
