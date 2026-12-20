"""Liquid Agent tools for CrewAI via remote MCP (no API key).

pip install crewai-tools
Paid tools settle per call in USDC over x402 inside the tool call.
"""
from crewai_tools import MCPServerAdapter

server_params = {"url": "https://api.liquidagent.ai/mcp", "transport": "streamable-http"}

with MCPServerAdapter(server_params) as tools:
    print([t.name for t in tools])
    # Pass tools to your Agent(tools=tools). link_check, malware_scan,
    # gas sponsor, Polymarket price-to-beat and more are included.
