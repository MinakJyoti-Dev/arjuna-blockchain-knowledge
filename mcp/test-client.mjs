import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

const transport = new StdioClientTransport({
  command: "node",
  args: ["src/index.js"],
  env: {
    ...process.env,
    ARJUNA_KNOWLEDGE_ROOT:
      "C:/Users/Viminak/OpenBot/Shared/ARJUNA_BLOCKCHAIN_KNOWLEDGE",
  },
});

const client = new Client({ name: "arjuna-test", version: "0.0.1" });
await client.connect(transport);
const tools = await client.listTools();
console.log("TOOLS:", tools.tools.map((t) => t.name));
const res = await client.callTool({
  name: "knowledge_search",
  arguments: { query: "bitcoin", limit: 2 },
});
console.log("RESULT:", JSON.stringify(res).slice(0, 600));
await client.close();
process.exit(0);
