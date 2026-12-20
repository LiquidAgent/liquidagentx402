"""Liquid Agent tools for LangChain via remote MCP (no API key).

pip install langchain-mcp-adapters
Paid tools settle per call in USDC over x402 inside the tool call.
"""
import asyncio
from langchain_mcp_adapters.client import MultiServerMCPClient

async def main():
    client = MultiServerMCPClient({
        "liquid-agent": {
            "url": "https://api.liquidagent.ai/mcp",
            "transport": "streamable_http",
        }
    })
    tools = await client.get_tools()
    print([t.name for t in tools])
    # Example: check a link before clicking it ($0.01 quick)
    link_check = next(t for t in tools if t.name == "link_check")
    print(await link_check.ainvoke({"url": "https://example.com", "quick": True}))

if __name__ == "__main__":
    asyncio.run(main())
