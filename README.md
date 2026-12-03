# The World Today — Thursday, 3 December 2026

[![make.fun · news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/ffyhere-dot/news-image-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/ffyhere-dot/news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)

A one-image summary of Thursday 3 December 2026's world news, drawn as a
newspaper front page. The program (`main.ts`) copies the finished picture,
`entry.png`, to the output directory; the picture itself was drawn
programmatically with Pillow (flat vector-style icons and real typeset text, so
every headline is crisp and legible), from news verified against Reuters, AP,
AFP, Yonhap and ABP Live on the morning of 3 December 2026.

## The five stories

1. **Kim heads home after first state visit to China** (Asia) — Kim Jong Un
   ends a two-day state visit; Xi Jinping pledges closer ties, more trade and
   high-level exchanges. Reported early Thursday by Yonhap.
2. **Senate passes Epstein files bill** (United States) — the Senate passed
   the Epstein Files Transparency Act II, letting victims, states and lawmakers
   sue the Justice Department to force release of withheld files; the bill goes
   to President Trump. Passed 2 December in Washington, 3 December in Asia
   (AP).
3. **Trump clears Syria for military aid** (Middle East) — a presidential
   determination published in the Federal Register makes Damascus eligible for
   US military assistance, defence articles and services (Reuters / AFP).
4. **Deadly storm floods California** (Weather) — at least two killed and
   dozens rescued as floods and mudslides swamp Los Angeles after a powerful
   storm (AP).
5. **India votes on 850-seat plan** (India) — the Rajya Sabha takes up bills to
   expand the Lok Sabha to 850 seats and reserve a third of seats for women
   (ABP Live).

Stories that looked like 3 December news but were not used: Warren Buffett and
Michael Caine both died on 1 December, India's Lok Sabha passed the
delimitation bills on 1 December, Oxford named "slopaganda" its word of the
year on 1 December, and the UN's Lebanon war-crimes report was published on
1 December. Only events of 3 December (in any time zone) are shown.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Node 22, standard library only, no network. Two runs write identical bytes.

## License

MIT — see `LICENSE`.
