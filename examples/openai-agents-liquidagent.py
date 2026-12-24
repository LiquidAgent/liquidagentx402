"""Liquid Agent MCP with OpenAI Agents SDK (no API key)."""
from agents.mcp import MCPServerStreamableHttp

liquid = MCPServerStreamableHttp(
    name="liquid-agent",
    params={"url": "https://api.liquidagent.ai/mcp"},
)
# Pass liquid in Agent(mcp_servers=[liquid]). Tools: agent_preflight ($0.02),
# link_check ($0.01), malware_scan ($0.05), polymarket_price_to_beat ($0.004), polymarket_pass ($1.50/500 polling bundle), polymarket_all ($0.02).
