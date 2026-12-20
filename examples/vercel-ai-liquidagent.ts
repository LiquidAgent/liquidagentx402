// Liquid Agent MCP with Vercel AI SDK (no API key)
import { experimental_createMCPClient } from "ai";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";

const client = await experimental_createMCPClient({
  transport: new StreamableHTTPClientTransport(new URL("https://api.liquidagent.ai/mcp")),
});
const tools = await client.tools();
console.log(Object.keys(tools)); // agent_preflight, link_check, malware_scan, ...
