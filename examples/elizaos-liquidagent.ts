// Liquid Agent MCP for ElizaOS agents (no API key, paid tools settle in USDC over x402)
export const liquidAgentMcp = {
  name: "liquid-agent",
  url: "https://api.liquidagent.ai/mcp",
  transport: "streamable-http",
};
// Tools include agent_preflight ($0.02), link_check ($0.01), malware_scan ($0.05),
// polymarket_price_to_beat ($0.004), polymarket_pass ($1.50/500 polling bundle), polymarket_all ($0.02), gas sponsor, web search, leads, bridge.
