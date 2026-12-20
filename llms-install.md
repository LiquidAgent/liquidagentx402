# Liquid Agent MCP install

Remote MCP server, no install, no API key, no account.

Endpoint: https://api.liquidagent.ai/mcp (Streamable HTTP)

## Claude Code
```bash
claude mcp add --transport http liquid-agent https://api.liquidagent.ai/mcp
```

## Cursor / VS Code / Cline (mcp.json)
```json
{
  "mcpServers": {
    "liquid-agent": {
      "url": "https://api.liquidagent.ai/mcp"
    }
  }
}
```

## Tools
Website Watcher link check ($0.01 quick / $0.05 full), malware scanner ($0.05),
pay gas in USDC (from $0.03), Polymarket price to beat ($0.004),
USDC bridge, tokenized stocks, leads, web search/extract, chain logs.
Paid tools settle per call in USDC over x402 inside the tool call.
Free tools: guide, bridge quote/routes, balances.

Docs: https://api.liquidagent.ai/v1/guide
OpenAPI: https://api.liquidagent.ai/openapi.json
Registry: ai.liquidagent.api/liquid-agent
