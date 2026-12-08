import { mkdirSync, writeFileSync } from "node:fs";

// The formula lives in its own named constant so the entry text is easy to
// audit: the gate requires 1-600 UTF-8 chars, and this text is 599 chars.
const FORMULA =
  "Daily Solana research loop, 07:00 WIB. 1) Pull CoinGecko + Birdeye price/volume, Helius RPC on-chain txs/active wallets, DEX Screener new pairs, Santiment + X sentiment. 2) Compute 24h change, volume z-score vs 30d, whale txs >$100k count. 3) Signal if |price|>5% AND volume z>2, OR whale txs>20/day: alert; else log only. 4) Alerts via Telegram bot + Discord webhook, deduped by token+signal for 6h, quiet 23:00-06:00 except moves >10%. 5) Retry 3x with backoff on API failure; cache last good data; page on-call if a feed is down >15 min. Same loop on quiet Sundays; thresholds unchanged, no spam.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORMULA, "utf8");
console.log(`Wrote ${FORMULA.length} chars to /output/entry.txt`);
