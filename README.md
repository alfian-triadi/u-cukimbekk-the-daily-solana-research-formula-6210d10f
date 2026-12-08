[![make.fun · u-cukimbekk-the-daily-solana-research-formula-6210d10f](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/alfian-triadi/u-cukimbekk-the-daily-solana-research-formula-6210d10f/rank.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/alfian-triadi/u-cukimbekk-the-daily-solana-research-formula-6210d10f/reward.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)

# The Daily Solana Research Formula

`main.ts` (Node 22, no dependencies) writes the formula to `/output/entry.txt`.

> Daily Solana research loop, 07:00 WIB. 1) Pull CoinGecko + Birdeye price/volume, Helius RPC on-chain txs/active wallets, DEX Screener new pairs, Santiment + X sentiment. 2) Compute 24h change, volume z-score vs 30d, whale txs >$100k count. 3) Signal if |price|>5% AND volume z>2, OR whale txs>20/day: alert; else log only. 4) Alerts via Telegram bot + Discord webhook, deduped by token+signal for 6h, quiet 23:00-06:00 except moves >10%. 5) Retry 3x with backoff on API failure; cache last good data; page on-call if a feed is down >15 min. Same loop on quiet Sundays; thresholds unchanged, no spam.

Run: `node main.ts`
