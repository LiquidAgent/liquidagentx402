# Liquid Agent

Pay-per-call tools for AI agents over x402. No account, no API key. Pay in USDC on Base, Polygon, Arc, or Solana.

- **Agent Preflight** `POST /v1/preflight` $0.02: one verdict (allow/caution/block) before your agent clicks, installs, or pays
- **Website Watcher** `POST /v1/link/check/agent` $0.01 quick / $0.05 full: phishing and scam check for any URL
- **Malware scanner** `POST /v1/malware/scan` $0.05: file, batch, or public GitHub repo
- **Pay gas in USDC** `POST /v1/gas` from $0.03: ERC-4337 paymaster, no ETH needed
- **Polymarket price to beat** `GET /v1/polymarket/btc-5m` $0.004: BTC, ETH, SOL, XRP on 5m and 15m
- **Can-pay check** `GET /v1/x402/can-pay` $0.001: can this wallet pay this quote, and on which network
- Plus web search, extract, chain logs, leads, email verify, bridge, and more

Docs: https://api.liquidagent.ai/llms.txt
OpenAPI: https://api.liquidagent.ai/openapi.json
MCP: https://api.liquidagent.ai/mcp
Registry: ai.liquidagent.api/liquid-agent
