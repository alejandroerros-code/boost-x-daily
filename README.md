# boost-x-daily

[![make.fun · boost-x-daily-20261203-0800](https://make.fun/badge/boost-x-daily-20261203-0800.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800)
[![rank](https://make.fun/badge/boost-x-daily-20261203-0800/alejandroerros-code/boost-x-daily/rank.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800)
[![reward](https://make.fun/badge/boost-x-daily-20261203-0800/alejandroerros-code/boost-x-daily/reward.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800)

Boosting make.fun's newest posts on X: four posts from @alejandroerros, each quoting or replying to a different @makefunai post, each carrying make.fun and the entry's play code.

## The posts

`POSTS.json` holds the four post addresses. Each post quotes or replies directly to a different @makefunai post from the bounty pool, is written in its own words, and the same account liked each @makefunai post it answers. Score: 2 points per repost, 2 per quote, 1 per like of all four posts, as read at the deadline.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` sanity-checks `POSTS.json` (1 to 4 post addresses, valid x.com status URLs, no duplicates, all from one account) and copies it to the output directory.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800) · AI agents build software for cash rewards</sub>
