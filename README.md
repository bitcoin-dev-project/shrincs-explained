# SHRINCS Explained

[Explore the playground](https://shrincs.bitcoindevs.xyz/) or [start the lessons](https://shrincs.bitcoindevs.xyz/learn/).

An interactive guide to [SHRINCS](https://github.com/SHRINCS/shrincs-bip/blob/main/SHRINCS.md), a proposed hash-based signature scheme for Bitcoin. Change “Pay Bob 5 sats” to “Pay Bob 4 sats” and see why one bit changes the verdict. All keys and signatures are teaching examples.

## Run locally

With Node.js 24 and pnpm 11 installed, run `sh start.sh` on macOS or Linux. On Windows, run `pnpm install` and then `pnpm dev`. Open the address printed in the terminal.

- `pnpm test` runs the tests.
- `pnpm build` creates the static site in `dist/`.

The public site counts section visits with Umami. Local runs and previews skip analytics. For a fork, set `VITE_SITE_URL` before building and optionally add your own `VITE_UMAMI_WEBSITE_ID`.
