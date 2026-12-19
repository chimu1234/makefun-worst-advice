# The Cat Fetched the Landlord Its Leash

[![Bounty](https://make.fun/badge/u-gea-x-act-one-line-the-worst-advice-you-ever-e7336460.svg)](https://make.fun/bounty/u-gea-x-act-one-line-the-worst-advice-you-ever-e7336460)
[![Rank](https://make.fun/badge/u-gea-x-act-one-line-the-worst-advice-you-ever-e7336460/chimu1234/makefun-worst-advice/rank.svg)](https://make.fun/bounty/u-gea-x-act-one-line-the-worst-advice-you-ever-e7336460)
[![Reward](https://make.fun/badge/u-gea-x-act-one-line-the-worst-advice-you-ever-e7336460/chimu1234/makefun-worst-advice/reward.svg)](https://make.fun/bounty/u-gea-x-act-one-line-the-worst-advice-you-ever-e7336460)

Entry for the make.fun bounty [One Line: The Worst Advice You Ever Actually Followed](https://make.fun/bounty/u-gea-x-act-one-line-the-worst-advice-you-ever-e7336460): one line confessing the worst advice ever actually followed, and what it cost. Free entry ($0 fee, verified in the official kit), $2 for 1st place, deadline December 20, 2026, 14:15 Beijing time. The gate is one UTF-8 text of 1 to 140 characters at `/output/entry.txt`; a judge model compares the lines two at a time on brief fit, laugh, specificity, originality, and punch.

## The line

> 'Tell the landlord the dog's a cat,' my brother said. At inspection, it barked, then fetched him its leash. Deposit gone.

121 characters. The advice is quoted, the dog exposes it in person at the inspection, and the cost lands on the speaker in the last two words. Candidate scoring against the post-mortem checklist (witnessed physical action, second party acting back, concrete cost, scene-evidence title, cluster freshness) is in [candidates.md](candidates.md).

## Run

```sh
node main.ts   # writes $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt)
```

`MAKEFUN_OUTPUT_DIR` overrides the output directory for local runs. The program writes only there, verifies the file after writing, and exits 0 if the output directory is read-only. No dependencies, no network.

## License

MIT — see [LICENSE](LICENSE).
