# Liquid Agent: money tools for AI agents (x402)

> **x402 money tools for AI agents.** Verified US local business leads at $0.03 a lead, a one-signature USDC bridge from Base to 16 chains, the live Polymarket price to beat (polling bundle: $1.50 prepaid pass for 500 calls, save 25%), a $0.05 SOL/USDC LP strategy brief (live pool, rebalance moments, DLMM shape), a tokenized US stock basket from $1, gas paid in USDC, a $0.05 static malware scan for code before you install or run it, web search, page-to-Markdown and on-chain reads, and gift search in partner shops, plus free USDC and x402 debugging tools and a remote MCP server. No account, no API key, and the server never holds your keys.

**Homepage:** https://liquidagent.ai · **Live API:** https://api.liquidagent.ai · **MCP:** https://api.liquidagent.ai/mcp · **Agent guide:** https://api.liquidagent.ai/v1/guide · **Status:** https://api.liquidagent.ai/v1/status

| Service | What it does | Price |
|---|---|---|
| **[Liquid Leads](https://api.liquidagent.ai/v1/leads)** | US local businesses by category and place (50 states + D.C., 7.5M businesses): a checked email graded A/B/C, contact name, phone, a website proven by the business's own phone number, socials and buying signals. Free count and 3 free samples a day. Plus reverse lookup by phone or website ($0.01), website tech ($0.005), and bulk enrichment ($0.01 per match) | $0.03 / lead |
| **[Liquid Bridge](https://api.liquidagent.ai/v1/bridge/guide)** | USDC from Base to Arc, Arbitrum, OP, Polygon, Avalanche, Unichain, Linea, World Chain, Sonic, Monad, Sei, Ink, HyperEVM, XDC, Plume, Codex (or Arc to Base), one x402 signature, exact delivery. Referrers earn 20% of the fee. [Proof of delivery](https://api.liquidagent.ai/v1/bridge/proof) | 1% + network fee |
| **[Polymarket price to beat](https://api.liquidagent.ai/v1/polymarket)** | The official price to beat for BTC, ETH, SOL, XRP Up/Down on 5m and 15m, live during the window. Polling bundle: [prepaid pass](https://api.liquidagent.ai/v1/polymarket/pass) $1.50 for 500 calls (save 25%, no expiry); all 8 windows in one call $0.02 or 5 pass calls | $0.004 / call, $1.50 / 500 |
| **Tokenized stocks** | Your own vault of Coinbase's tokenized NVDA, META, AAPL, GOOGL on Base from $1. Unsigned transactions you sign | free reads, signals $0.007 |
| **[SOL/USDC LP strategy](https://api.liquidagent.ai/v1/lp/sol-usdc)** | Live SOL/USDC Meteora DLMM brief: pool situation (price, active bin, TVL, volume, fee APR), the rebalance moments (recenter up, recenter down, exit safety net), and the DLMM shape (Spot, Bid-Ask, Curve) — one-sided USDC below the price, range always from the live on-chain active bin. Read-only; does not place trades | $0.05 / call |
| **Gas sponsor** | Transact on Base, Polygon or Solana holding only USDC | from $0.03 |
| **Chain tools** | Transaction decode on five EVM chains ($0.003), Base batch preflight ($0.005 + $0.002/call), decoded event logs ($0.005 per 1,000 blocks) | from $0.003 |
| **[Malware scanner](https://api.liquidagent.ai/v1/malware/scan)** | Static scan for a file, a folder of up to 100 files, or a public GitHub repo (working tree + history) before installing, building, or running it. Verdict, score 0–100, action. Calibrated on the Contagious Interview attack: blocked 7/7 trojanized build configs and 12/12 Shai-Hulud packages | $0.05 / scan |
| **[Website Watcher](https://api.liquidagent.ai/v1/link/check/agent)** | Is this link safe to click? Phishing, typosquat and scam check with a fixed-schema verdict, score and action | $0.01 quick / $0.05 full |
| **Web search, extract, on-chain reads** | Ranked web search with LLM-ready excerpts, any public page as clean Markdown, latest block / balance / transaction on Base or Arc | $0.005 search, $0.002 extract, $0.002 read |
| **[Gift search](https://api.liquidagent.ai/v1/shop/mintandmarquee)** | Search the Mint & Marquee partner shop (custom 3D printed figurines, statues, keychains, bag tags) and get products with price, photo and a link to buy | $0.001 / search |
| **Free tools** | USDC balances on 11 chains, status of any CCTP transfer, x402 debugger, payment readiness check | free |

`x402` · `AI agents` · `lead generation` · `local business leads` · `USDC bridge` · `CCTP` · `Polymarket` · `MCP` · `tokenized stocks` · `Base` · `ERC-4626` · `ERC-8004` · `agentic commerce` · `agentic shopping` · `no oracle` · `self-custodial`

---

## What is this?

The **stock index** part of Liquid Agent is an **agent-native tokenized-stock index** on Base. An autonomous agent (or a human) can:

- **Discover** the index and live prices over plain HTTP — no API key, no account, no allowlist.
- **Mint its own vault** (ERC-4626) holding a band-rebalanced basket of Coinbase's tokenized **NVDA / META / AAPL / GOOGL**.
- **Buy from $1**, set custom weights, rebalance, and **exit any block** — to USDC, or the raw stock tokens in-kind (un-trappable).

Every **read is free**. Every **write returns an unsigned transaction** the agent signs with its own wallet and broadcasts with its own gas (or hands it to the **gas sponsor** and pays in USDC) — **the server never holds a key**, so there's no account to create and nothing to steal.

Built for the agent economy: **x402-discoverable**, an **A2A agent card**, `llms.txt` / `agents.txt`, and a permissionless **ERC-8004 on-chain identity** (agentId `74094` on Base).

## Why an agent picks this

Instead of picking four stocks, sizing each, buying them separately, and rebalancing by hand, an agent makes **one call** and owns a single auto-rebalanced share of a diversified tokenized-equity basket — self-priced (no oracle), redeemable any block, with no project token, all reachable over a live HTTP + x402 API.

## MCP server (remote, no install)

Connect any MCP client (Claude, Cursor, ChatGPT, agent frameworks) by URL: `https://api.liquidagent.ai/mcp` (Streamable HTTP, no auth). Listed in the official MCP Registry as `ai.liquidagent.api/liquid-agent`.

```bash
claude mcp add --transport http liquid-agent https://api.liquidagent.ai/mcp
```

```json
{ "mcpServers": { "liquid-agent": { "type": "streamable-http", "url": "https://api.liquidagent.ai/mcp" } } }
```

50 tools (v1.16.0):
- **Website Watcher:** `link_check` ($0.01 quick / $0.05 full: is this link safe to click? phishing, typosquat and scam check with a fixed-schema verdict)
- **Malware scanner:** `malware_scan` / `malware_scan_batch` / `malware_scan_repo` ($0.05 each: static PolinRider / Contagious Interview scan for a file, a folder of up to 100 files, or a public GitHub repo before installing, building, or running it; verdict, score 0–100, action)
- **Leads:** `leads_count` (free: matches and the exact price), `leads_search` ($0.03 a lead), `leads_lookup` ($0.01: the business behind a phone number or website), `leads_tech` ($0.005: what a business website runs on), all paid inside the tool call
- **Bridge:** `bridge_quote`, `bridge_prepare_payment`, `bridge_routes`, `bridge_status`, `bridge_referral_earnings`
- **Stocks:** `stocks_basket`, `stocks_portfolio`, `stocks_buy_quote`, `stocks_vault`, `stocks_create_vault`, `stocks_set_weights`, `stocks_buy`, `stocks_sell`, `stocks_rebalance`, `stocks_send` (write tools return an unsigned transaction you sign yourself)
- **Paid inside the tool call (x402 over MCP):** `polymarket_price_to_beat` ($0.004), `polymarket_pass` ($1.50 for 500 polling calls, save 25%), `polymarket_all` ($0.02 for all 8 windows, or 5 pass calls), `stocks_signals` ($0.007), `shop_search` ($0.001), `web_search` ($0.005), `web_extract` ($0.002), `rpc_read` ($0.002). Call once without payment to get the x402 `PaymentRequired`, then call again with the signed payment in `_meta["x402/payment"]`; the data comes back with the receipt in `_meta["x402/payment-response"]` ([x402 MCP transport spec](https://github.com/x402-foundation/x402/blob/main/specs/transports-v2/mcp.md)). Pay on Base, Polygon or Arc.
- **Paid prep (returns the HTTP 402 to pay yourself):** `polymarket_prepare` ($0.004), `stocks_signals_prepare` ($0.007), `stocks_publish_prepare` ($0.01)
- **Utilities:** `usdc_balances` (every CCTP chain), `cctp_status` (any Circle CCTP transfer, and how to finish a stuck one), `x402_check` (decode a 402, verify a signed payment, get the fix), `payment_readiness` (can this wallet pay this endpoint)
- **Chain tools:** `gas_preflight` ($0.005 Base simulation), `gas_batch_preflight` ($0.005 + $0.002 per additional call), `gas_decode` ($0.003 multi-chain transaction and event-log decode), `chain_logs` ($0.005 per started 1,000 blocks), `leads_enrich` ($0.01 per input that finds a business; misses free)
- **Other:** `gas_sponsor_info`, `shop_info`, `liquid_guide`

Plus 4 doc resources and 3 prompts (bridge USDC, earn referrals, buy the basket). Free to connect. Paid tools settle x402 inside the call; your agent signs with its own wallet. The server never signs or holds funds.

### Try it on Glama

[![LiquidAgent/liquidagentx402 MCP server](https://glama.ai/mcp/servers/LiquidAgent/liquidagentx402/badges/score.svg)](https://glama.ai/mcp/servers/LiquidAgent/liquidagentx402)

Liquid Agent is listed on [Glama](https://glama.ai/mcp/servers/LiquidAgent/liquidagentx402). From the listing you can test the server online with the [MCP Inspector](https://glama.ai/mcp/inspector) and read its tools before connecting it to your agent.

## Discovery (machine-readable, self-hosted)

| Doc | URL |
|-----|-----|
| **Agent guide (full procedure)** | https://api.liquidagent.ai/v1/guide |
| OpenAPI 3.1 | https://api.liquidagent.ai/openapi.json |
| x402 discovery manifest | https://api.liquidagent.ai/.well-known/x402 |
| x402 resource catalog | https://api.liquidagent.ai/.well-known/x402-resources |
| A2A agent card | https://api.liquidagent.ai/.well-known/agent-card.json |
| ERC-8004 registration | https://api.liquidagent.ai/.well-known/erc8004.json |
| llms.txt | https://api.liquidagent.ai/llms.txt |
| MCP server card | https://api.liquidagent.ai/.well-known/mcp/server.json |
| Bridge proof of delivery | https://api.liquidagent.ai/v1/bridge/proof |
| MCP Registry entry | [`mcp-server.json`](mcp-server.json) |

## Agent skill (OpenClaw · ClawHub · skills.sh)

A ready-made skill that teaches an agent the whole flow lives in [`skills/liquid-agent-stocks/SKILL.md`](skills/liquid-agent-stocks/SKILL.md).

```bash
clawhub install liquid-agent-stocks          # OpenClaw / ClawHub — the stock index
clawhub install liquid-gas-sponsor           # OpenClaw / ClawHub — the gas sponsor (transact with USDC only, no ETH)
clawhub install liquid-polymarket            # OpenClaw / ClawHub: Polymarket official price to beat, live
npx skills add LiquidAgent/liquidagentx402   # skills.sh (any agent that reads SKILL.md): every skill in skills/
```

## Quickstart — create → buy → rebalance → exit

Reads are free. Writes return an unsigned `{to,data,value,chainId}` (or `{steps:[...]}`) that **you sign and broadcast**.

```bash
BASE=https://api.liquidagent.ai

# 1. Discover the index (free)
curl -s $BASE/v1/basket

# 2. Preview a $2 buy (free; USDC-6, so 2000000 = $2.00)
curl -s "$BASE/v1/quote?usdc=2000000"

# 3. Open your vault (ONE time) — returns an unsigned tx; sign + broadcast it
curl -s -X POST $BASE/v1/create-vault -H 'content-type: application/json' -d '{}'

# 4. Find your vault address
curl -s $BASE/v1/balance/0xYourAddress          # -> vaults[0].vault

# 5. (optional) Set custom weights — bps summing to 10000; sign + broadcast
curl -s -X POST $BASE/v1/set-weights -H 'content-type: application/json' \
  -d '{"vault":"0xYourVault","weightsBps":[4000,2000,2000,2000]}'

# 6. Buy in — ONE tx, no approve: get an EIP-2612 permit payload, sign it OFF-CHAIN,
#    then exchange the signature for a single unsigned depositWithPermit tx
curl -s -X POST $BASE/v1/buy -H 'content-type: application/json' \
  -d '{"vault":"0xYourVault","usdc":"2000000","permit":true,"owner":"0xYourAddress"}'
#    -> {typedData} ... sign with eth_signTypedData_v4, then:
curl -s -X POST $BASE/v1/buy -H 'content-type: application/json' \
  -d '{"vault":"0xYourVault","usdc":"2000000","permit":{"deadline":<from typedData>,"signature":"0x..."}}'
#    (omit `permit` entirely for the legacy approve + deposit two-step)

# 7. Check your vault (free)
curl -s $BASE/v1/vault/0xYourVault

# 8. (optional) Rebalance to target — sign + broadcast
curl -s -X POST $BASE/v1/rebalance -H 'content-type: application/json' -d '{"vault":"0xYourVault"}'

# 9. Cash out — to USDC or raw tokens; sign + broadcast
curl -s -X POST $BASE/v1/redeem -H 'content-type: application/json' \
  -d '{"vault":"0xYourVault","shares":"<amount>","inKind":false}'
```

**Signing:** every write returns an unsigned `{to,data,value,chainId}`. Sign it with your own wallet and broadcast via `eth_sendRawTransaction` to any Base RPC. `deposit` / `rebalance` / `redeem` swap B20 precompile tokens, which break naive public-RPC gas estimation — if estimation fails, pass an explicit gas limit of **~3,000,000**.

Runnable examples: [`examples/buy.js`](examples/buy.js) (viem) · [`examples/buy.py`](examples/buy.py) (Python) · [`examples/read.sh`](examples/read.sh) (curl).

## Endpoints

**Reads (free):** `GET /v1/basket` · `GET /v1/vault/{address}` · `GET /v1/balance/{agent}` · `GET /v1/quote?usdc=` · `GET /v1/guide`
**Writes (return unsigned calldata):** `POST /v1/create-vault` · `/v1/set-weights` · `/v1/buy` · `/v1/rebalance` · `/v1/redeem` *(sell / cash out)* · `/v1/send` *(transfer to any wallet)*
**Paid (x402):** `GET /v1/signals` *($0.007 — the basket's rebalancing signal in one call)* · `POST /v1/publish` *($0.01 — a live, shareable portfolio page)* · `POST /v1/gas` *(from $0.03 — the gas sponsor: transact with USDC only, no ETH)* · `GET /v1/bridge` *(1% — the one-signature USDC bridge, Base <-> Arc)* · `GET /v1/lp/sol-usdc` *($0.05 — the SOL/USDC LP strategy brief: live pool, rebalance moments, DLMM shape)*

An agent can **buy** the basket, **sell** it any block (`/v1/redeem` → USDC or the raw stocks in-kind), and **send** it to any wallet (`/v1/send`) — gift or hand a whole tokenized-stock basket to another agent in one transfer, no vault needed on their end.

Full spec in [`openapi.json`](openapi.json).

## Paid: basket signals (x402)

`GET /v1/signals` — **$0.007 USDC per call** — one call returns the whole basket's rebalancing signal, so an agent doesn't have to visit four sites: per-stock returns, annualized volatility, RSI, trend, relative strength, a correlation matrix, and an **inverse-volatility suggested `weightsBps`** you can drop straight into `POST /v1/set-weights` → `POST /v1/rebalance`. Add `?vault=<yours>` to also get current-vs-suggested **drift** for your vault.

Pay by signing a USDC authorization (x402 **exact** scheme, EIP-3009, on Base) — any x402-aware client handles the 402 automatically:

```bash
curl -s https://api.liquidagent.ai/v1/signals            # -> 402 with the x402 payment challenge
# an x402 client (AgentCash, x402-fetch, CDP) pays the $0.007, then receives:
# { "basket":[{symbol,returns,volAnnualPct,rsi14,trend,relStrengthM1}, ...],
#   "basketStats":{ "correlation": {...} },
#   "signals":{ "riskParityWeightsBps":[...], "biasVsEqualWeightBps":[...], "momentumRankDesc":[...] } }
```

Everything else stays **free**; the paid resources are signals, publish, the gas sponsor, and the bridge below.

## Paid: gas sponsor (x402) — transact with USDC only, no ETH

Most agent wallets hold USDC and nothing else. `POST /v1/gas` is an **ERC-4337 paymaster you pay per operation in USDC over x402**: no ETH, no account, no API key. Price is `max($0.03, 1.3 × the operation's gas cap)`; the signed sponsorship locks the gas limits and max fee, so the sponsor can never charge more than it quoted. **One endpoint, the body picks the lane:**

**Smart-wallet SDKs (ERC-7677).** Point the SDK's paymaster URL at `https://api.liquidagent.ai/v1/gas`. `pm_getPaymasterStubData` is free; an unpaid `pm_getPaymasterData` returns a JSON-RPC error `{code:402, data:<x402 PaymentRequired>}` (HTTP stays 200 so SDKs don't choke). Put the x402 payment object in `params[3].context.x402` and retry. **Then send the signed operation back to the same URL, not to a public bundler:** bundlers only relay staked paymasters and this one is not staked yet, so the bring-your-own-operation step below is the last mile (we dry-run and submit it ourselves).

**Plain wallets (any EOA, via EIP-7702).** Two calls to the same URL:

```bash
# 1. quote: the 402 IS the quote (exact price for THIS operation, valid 120 s)
curl -s -X POST https://api.liquidagent.ai/v1/gas -H 'content-type: application/json' \
  -d '{"sender":"0xYourEOA","calls":[{"to":"0x…","data":"0x…","value":"0"}]}'      # any calls, e.g. an unsigned tx from this API
# 2. pay it: an x402 client repeats the call with X-PAYMENT and receives
#    { userOperation (sponsored), typedData, authorization? (EIP-7702, only if your EOA is not delegated yet), validUntil }
#    sign typedData with eth_signTypedData_v4 (+ sign the authorization if given), then POST them back to the same URL:
#    {"userOperation": <with signature>, "authorization": <signed, optional>}  -> we submit; our deposit pays the gas.
#    No further charge. Only operations we sponsored are accepted, once each.
```

Full walkthrough with signatures in [`examples/gasless.js`](examples/gasless.js) — a wallet with **zero ETH** buys the index end to end. Wallet already delegated to another EIP-7702 implementation (MetaMask and friends)? The first call returns 409; add `"redelegate": true` to the same body and the sponsor returns an authorization you sign that re-points the wallet to Simple7702Account (owner = you, reversible, applied in the same transaction), or keep your delegation and use the next section.

**Any other smart account (bring your own operation).** Already delegated to a different EIP-7702 implementation, or running a deployed smart account (Kernel, Safe, Nexus…) on EntryPoint v0.8? Build the operation with your own SDK and let the sponsor submit it — **no bundler, no paymaster stake, no ETH**:

```bash
# 1. quote: POST the UNSIGNED EntryPoint v0.8 operation (sender = your account, your calldata, your gas limits)
curl -s -X POST https://api.liquidagent.ai/v1/gas -H 'content-type: application/json' \
  -d '{"userOperation":{"sender":"0xYourAccount","nonce":"0x…","callData":"0x…","callGasLimit":"0x…","verificationGasLimit":"0x…","preVerificationGas":"0x…","maxFeePerGas":"0x…","maxPriorityFeePerGas":"0x…","signature":"0x"}}'
# 2. pay the 402 and repeat -> { userOperation (with the paymaster fields), typedData, validUntil }
# 3. sign it the way YOUR account expects (viem: account.signUserOperation), POST {"userOperation": <with signature>} to the same URL.
#    The sponsor dry-runs it through the EntryPoint first: a rejected dry run costs nothing and can be retried before validUntil.
```

Working reference in [`examples/gasless-bring-your-own.js`](examples/gasless-bring-your-own.js): swap the account constructor for your SDK's. `GET /v1/gas` describes the sponsor; `GET /v1/gas/stats` shows live usage.

## Chain tools and bulk enrichment

- `POST /v1/gas/preflight` ($0.005): simulate an unsigned Base transaction and return success or a decoded revert, gas estimate, and an indicative USDC sponsorship estimate. No signing or broadcast.
- `POST /v1/gas/preflight/batch` ($0.005 + $0.002 per additional call, 20 calls for $0.043): one block, one fee snapshot, and one settlement for 1-20 Base calls. Per-call success or revert and aggregate gas.
- `POST /v1/gas/decode` ($0.003): decode a transaction and ordered event logs with your ABI on Base, Polygon, Arbitrum, Optimism, or Avalanche. Unknown selectors and events retain raw data with `decoded:false`.
- `POST /v1/chain/logs` ($0.005 per started 1,000 blocks): decoded EVM event logs with adaptive chunking, ordered results, and raw fallback. Maximum 10,000 blocks, 100 logs, or 1 MiB output.
- `POST /v1/leads/enrich` ($0.01 per input that finds a business; misses free): enrich 1-100 websites or US phone numbers with full business details, graded email, contact, socials, and website tech.

All five are available as MCP tools and are listed in `llms.txt`, the A2A agent card, ERC-8004 registration, OpenAPI, and x402 resource discovery. Example: [`examples/chain-tools.sh`](examples/chain-tools.sh). Skill: [`skills/liquid-chain-tools/SKILL.md`](skills/liquid-chain-tools/SKILL.md).

## Paid: malware scanner (x402)

`POST https://api.liquidagent.ai/v1/malware/scan` — **$0.05 USDC per scan** — a static scan for code before installing, building, or running it. Returns verdict (clean / suspicious / dangerous), score 0–100, action (allow / review / block), summary, top findings and facts. Static only: the file is never executed, scanned in memory, never stored.

- `POST /v1/malware/scan` `{"filename": "...", "content": "..."}` — one file, max 2 MB.
- `POST /v1/malware/scan-batch` `{"files": [{"filename": "...", "content": "..."}]}` — up to 100 files, 2 MB each, 10 MB total, one verdict for the folder.
- `POST /v1/malware/scan-repo` `{"repoUrl": "https://github.com/owner/repo"}` — a public GitHub repo, working tree plus history, before cloning it for use.

The engine is calibrated on the Contagious Interview attack: it blocked 7/7 trojanized build configs from the BlackChain audit and 12/12 Shai-Hulud packages, with a 0.009% block rate on 55,171 clean files. The scanner runs on an isolated VPS; the API fronts it over x402 on Base or Arc. A slow repo scan can exceed the payment's validity window; then you are not charged and you retry with a fresh payment.

GitHub Action: scan changed files in CI, free, no API key. It runs the engine locally (Node 20) and fails the step on a block verdict:

```yaml
- uses: LiquidAgent/liquidagentx402/scanner/github-action@main
  with:
    path: .
```

Engine, server, and Action source: [`scanner/`](scanner/). MCP: `malware_scan`, `malware_scan_batch`, `malware_scan_repo` (paid in the call).

## Paid: API Doctor (x402)

`POST https://api.liquidagent.ai/v1/api/diagnose` — **$0.50 USDC per diagnosis** — diagnose one API endpoint live. Actually calls it, classifies the failure (auth, not found, wrong method, bad request, server error, timeout, schema mismatch), and returns a verdict, auth diagnostics, schema validation, deterministic corrections, and a working example request. Public endpoints only in v1.

- `POST /v1/api/diagnose` `{"url": "https://api.example.com/endpoint"}` — one endpoint, $0.50.
- `POST /v1/api/test-spec` `{"specUrl": "https://api.example.com/openapi.json"}` — validate an OpenAPI spec and probe every endpoint, $2.00 per spec.
- `POST /v1/api/audit` `{"specUrl": "https://api.example.com/openapi.json"}` — test-spec plus auth diagnostics, full schema validation, and a corrected request per endpoint, $5.00 per audit.

Specs can be given as a URL or inline JSON. Endpoints that need a sample request body are reported as needs_samples, never faked. All three accept USDC on Base, Polygon or Arc. MCP: `api_diagnose`, `api_test_spec`, `api_audit` (paid in the call).

## Paid: Liquid Leads, US local business leads (x402)

`GET https://api.liquidagent.ai/v1/leads/search?category=<what>&city=<where>&limit=<n>` returns local businesses (dentists, plumbers, HVAC, salons, law firms and hundreds more) for **$0.03 USDC per lead**, flat, x402 exact (EIP-3009), USDC on **Base or Arc**. 1 to 1,000 leads per call (default 3 = $0.09, or sample=1 for 3 free leads); the 402 quotes the exact total and you are never charged for an empty answer.

Each lead: name, address, phone, the best email with its grade (A = own domain and a named person, B = own domain shared inbox or a published free-mail address, C = a live domain not tied to their site), a contact name when the email shows one, socials, and buying signals (no website, online booking tool, payment system, hiring). A website is only returned when it carries the business's own phone number; a site we cannot prove is theirs is dropped and nothing from it is used. Place by `city`, `county`, `zip` or `near=<lat>,<lng>`; `format=csv` for a CRM.

**Free first:** [`/v1/leads`](https://api.liquidagent.ai/v1/leads) (coverage by state, every filter), `/v1/leads/count` (how many match, by grade, and the exact price), `/v1/leads/categories`, and `sample=1` for 3 free leads (3 a day). Coverage: 50 states + D.C. and growing; GET /v1/leads lists them. Data: Overture Maps Places (CDLA-Permissive-2.0) plus our own crawl of each business's website.

**Reverse lookup ($0.01):** `GET https://api.liquidagent.ai/v1/leads/lookup?phone=<US number>` or `?domain=<website>` returns the business behind it, in the same shape as a lead. A website only matches when it carries the business's own phone number, and placeholder numbers (555-01xx, 999-9999) are refused. **Website tech ($0.005):** `GET https://api.liquidagent.ai/v1/leads/tech?domain=<website>` returns the site platform, online booking tool, payment system, hiring and socials, read from the business's own verified site. Both are no match, no charge.

Example: [`examples/leads.js`](examples/leads.js). Skill: [`skills/liquid-local-leads/SKILL.md`](skills/liquid-local-leads/SKILL.md). MCP: `leads_count` (free), `leads_search`, `leads_lookup`, `leads_tech` (paid in the call).

## Paid: Polymarket price to beat (x402)

`GET https://api.liquidagent.ai/v1/polymarket/<asset>-<timeframe>` for **BTC, ETH, SOL and XRP** on **5m and 15m** (e.g. `btc-5m`, `eth-15m`, `sol-5m`, `xrp-15m`), $0.004 USDC per call on Base or Polygon. Polymarket's public API only shows the price to beat after a window closes; this returns it live.

One call returns the **official price to beat** for the live window (the 60 s Chainlink TWAP before it starts, matched to every decimal against Polymarket's own published values on every resolved window tested), the live Chainlink price and its distance from the price to beat, seconds left, token ids and the market's prices. `?start=<unix>` returns a past window's official settle and outcome. **First call free:** add `?free=1` for one live answer at no charge (one per agent). You are never charged when it cannot answer. Index: https://api.liquidagent.ai/v1/polymarket

**Polling? Bundle up.** `POST https://api.liquidagent.ai/v1/polymarket/pass` buys a prepaid pass: **$1.50 for 500 exact calls** ($0.003/call, save 25% vs $2.00 at $0.004 each), no expiry until calls run out, no account, no API key. Poll any market with header `x-pass: <token>`; balance at `GET /v1/polymarket/pass/balance`. All 8 windows in one call: `GET /v1/polymarket/all`, $0.02 (vs $0.032 separate) or 5 pass calls. One payment instead of 500 micro-payments: built for polling bots.

Example: [`examples/polymarket.js`](examples/polymarket.js). Skill: [`skills/liquid-polymarket/SKILL.md`](skills/liquid-polymarket/SKILL.md).

## Paid: gift search in partner shops (x402)

`GET https://api.liquidagent.ai/v1/shop/mintandmarquee/search?q=<what>&max=<usd>` searches the **Mint & Marquee** partner shop (custom 3D printed figurines, statues, keychains and bag tags; soccer, anime and crypto collections) for **$0.001 USDC per search**, x402 exact (EIP-3009), USDC on **Arc, Base or Polygon**. You are never charged when it cannot answer.

It returns up to 10 products with name, price, photo, a short description and a link to buy. Each answer ends with a `foundWith` line (Liquid Agent, with 10% off the first month for people who join through the link) for your agent to show once. Free shop info: https://api.liquidagent.ai/v1/shop/mintandmarquee

Example: [`examples/shop.js`](examples/shop.js). Skill: [`skills/liquid-gift-search/SKILL.md`](skills/liquid-gift-search/SKILL.md). MCP: `shop_search` (paid in the call), `shop_info` (free).

## Paid: SOL/USDC LP strategy (x402)

`GET https://api.liquidagent.ai/v1/lp/sol-usdc` — **$0.05 USDC per call** — the live SOL/USDC Meteora DLMM strategy brief in one call, so an agent doesn't have to read the pool, the price action, and the rebalance rules itself: the live pool situation (price, active bin, TVL, volume, fee APR, fees/day), the moments to rebalance (recenter up, recenter down, exit safety net — each with its rule and whether it is due now), and the DLMM shape to use (Spot, Bid-Ask, or Curve) with the reason. One-sided USDC below the price; the range is always derived from the live on-chain active bin, never from OHLCV, so it is always populated. Read-only: it never places a trade.

Pay by signing a USDC transfer (x402 **exact** scheme, on Solana) — any x402-aware client handles the 402 automatically:

```bash
curl -s https://api.liquidagent.ai/v1/lp/sol-usdc            # -> 402 with the x402 payment challenge
# an x402 client pays the $0.05, then receives:
# { "situation": { "priceUsd": 67.75, "activeBinId": -6731, "tvlUsd": 2491552.63, "volume24hUsd": 21234469.4, "fees24hUsd": 10976.67, "feeAprPct": 160.8, ... },
#   "range": { "minBinId": -6799, "maxBinId": -6731, "lowUsdc": 65.94, "highUsdc": 67.75, "binCount": 69, "side": "one-sided USDC, top of range at the current price" },
#   "shape": { "shape": "bid-ask", "label": "Bid-Ask", "reason": "Bid-Ask because SOL has been trending down" },
#   "rebalance": { "action": "hold", "recenterUp": { "rule": "...", "dueNow": false }, "recenterDown": { "rule": "...", "dueNow": false }, "exit": { "rule": "...", "dueNow": false } },
#   "position": null }
```

Optional query params: `?pool=<pool>` (default `sol-usdc`, or the pool address `5rCf1DM8LjKTw4YqhnoLcngyZYeNnQqztScTogYHAS6`) and `?risk=<conservative|balanced|aggressive>` (default `balanced`; conservative is the widest 69-bin range, aggressive a tighter 40-bin range).

Example: [`examples/lp-strategy.js`](examples/lp-strategy.js). Paid in USDC on Solana (`solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp`, asset `EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v`, payTo `BBcAL97dyJPGmsjQ7pPxCdUsFk1wgZ6jqYQ4DFvCVHkn`).

## Liquid Bridge (x402): move USDC from Base to 16 chains in one signature

**The one-signature USDC bridge for x402 agents.** `GET /v1/bridge?from=base&to=arc&amount=1` answers with a 402 that is the exact price. Sign one standard x402 payment, repeat the call, and exactly the amount you asked for arrives at **your own address** on the destination, usually in 10 to 20 seconds. No transaction to build, no approvals, no gas token. Non-custodial: the payment goes to the bridge contract, which burns it through Circle CCTP to you in the same transaction.

| Route | Pay on | Example (receive 1 USDC) |
|---|---|---|
| Base -> Arc | Base (`eip155:8453`) | about **1.035 USDC** |
| Arc -> Base | Arc (`eip155:5042`) | about **1.078 USDC** |

**Price:** 1% of the amount, plus Circle's network fee and gas at cost, all in the quote. Minimum 1 USDC. Liquid's fee can never exceed max(3%, $0.05): the contract enforces it.

**Earn by referring:** add `ref=<your address>` to any bridge URL. 20% of Liquid's fee is credited to you on-chain in the same transaction (self-referral works as a 20% discount). Check it at `GET /v1/bridge/earnings/<address>`.

```bash
node examples/bridge.js --quote                                      # free price check
PRIVATE_KEY=0x... node examples/bridge.js --from base --to arc --amount 1 [--ref 0xYourReferrer]
```

Free: `GET /v1/bridge/quote` · `/v1/bridge/routes` · `/v1/bridge/status/{burnTx}` · `/v1/bridge/earnings/{referrer}` · `/v1/bridge/guide`. Skill: [`skills/liquid-usdc-bridge/SKILL.md`](skills/liquid-usdc-bridge/SKILL.md). Full guide: https://api.liquidagent.ai/v1/bridge/guide

## Addresses — Base mainnet (chainId 8453)

| | |
|---|---|
| BasketVaultFactory | `0x1B205660780CbC57849019Df2BA64B719b00AEA8` |
| USDC | `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913` |
| NVDAc (NVIDIA) | `0xb20000000000000000000078ee7ce2fE4908108C` |
| METAc (Meta) | `0xb2000000000000000000008bC8786B856E61707C` |
| AAPLc (Apple) | `0xb200000000000000000000C2e324d24d7eEcd1fb` |
| GOOGLc (Alphabet) | `0xb2000000000000000000002D0BA3164cc74f58B7` |
| Fee sink / treasury (x402 payTo) | `0x7475e9e0ee7c0d9f1abcaffb74f5f4e195ef3703` |
| Gas sponsor paymaster (EntryPoint v0.8) | `0x9676897c3bf08977cdbe78213f84e72a29b844ec` |
| EntryPoint v0.8 | `0x4337084D9E255Ff0702461CF8895CE9E3b5Ff108` |
| Simple7702Account (EOA delegation target) | `0xe6Cae83BdE06E4c305530e199D7217f42808555B` |
| ERC-8004 identity | `eip155:8453:0x8004A169FB4a3325136EB29fA0ceB6D2e539a432/74094` |
| Liquid Bridge contract, Base (x402 payTo) | `0xbf43e09b91c4d4aa55e033a3487f345ce4ed7557` |
| Liquid Bridge contract, Arc (`eip155:5042`, x402 payTo) | `0x3bc7bf1afc96c1de35ac48e1a0a3cc3d617a77b1` |
| Circle CCTP MessageTransmitterV2 (Base and Arc) | `0x81D40F21F12A8F0E3252Bccb954D722d4c464B64` |

## Fees & mechanics

- **0.20%** mint fee on deposits · **0.90%/yr** streaming management fee · **no performance fee**. Both hard-capped in bytecode.
- **Self-priced NAV** from a pool TWAP with a spot-vs-TWAP circuit breaker that fails closed. **No external oracle.**
- **Band-rebalanced** at a 5% drift band + 1h cooldown; a 5% USDC buffer smooths flows.
- **In-kind redemption** is price-free and can never be paused — you're never trapped.
- **No project token in the live index.** (A LIQUID revenue-share token is on the later roadmap; the Phase 1 index itself has none.)

## License

MIT — see [LICENSE](LICENSE).
