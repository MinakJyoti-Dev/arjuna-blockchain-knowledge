import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { pipeline } from "@xenova/transformers";

const KNOWLEDGE_ROOT =
  process.env.ARJUNA_KNOWLEDGE_ROOT ||
  "C:/Users/Viminak/OpenBot/Shared/ARJUNA_BLOCKCHAIN_KNOWLEDGE";

let embedderPromise = null;
const getEmbedder = () => {
  if (!embedderPromise) {
    embedderPromise = pipeline("feature-extraction", "Xenova/all-MiniLM-L6-v2").catch((e) => {
      embedderPromise = null;
      throw e;
    });
  }
  return embedderPromise;
};

const embedText = async (text) => {
  const embedder = await getEmbedder();
  const output = await embedder(text, { pooling: "mean", normalize: true });
  return Array.from(output.data);
};

const cosineSimilarity = (a, b) => {
  let dot = 0;
  for (let i = 0; i < a.length; i++) dot += a[i] * b[i];
  const na = Math.sqrt(a.reduce((s, v) => s + v * v, 0));
  const nb = Math.sqrt(b.reduce((s, v) => s + v * v, 0));
  if (na === 0 || nb === 0) return 0;
  return dot / (na * nb);
};

const server = new McpServer({
  name: "arjuna-knowledge",
  version: "0.1.0",
});

const textResult = (text) => ({
  content: [{ type: "text", text }],
  isError: false,
});

server.tool(
  "knowledge_search",
  "Busca no Knowledge Core por termos técnicos, blockchain, segurança ou método. Busca semântica por embeddings locais com fallback para termo literal.",
  { query: z.string(), limit: z.number().optional() },
  async ({ query, limit }) => {
    const max = limit ?? 5;
    const files = await readdir(KNOWLEDGE_ROOT);
    const mdFiles = files.filter((f) => f.endsWith(".md"));
    const docs = [];
    for (const f of mdFiles) {
      const content = await readFile(path.join(KNOWLEDGE_ROOT, f), "utf8");
      docs.push({ file: f, content });
    }
    const results = [];
    try {
      const queryVector = await embedText(query);
      const docVectors = await Promise.all(docs.map((d) => embedText(d.content)));
      const scored = docs
        .map((d, i) => ({ ...d, score: cosineSimilarity(queryVector, docVectors[i]) }))
        .sort((a, b) => b.score - a.score);
      for (const d of scored.slice(0, max)) {
        results.push({ file: d.file, content: d.content, score: d.score });
      }
    } catch (e) {
      const q = query.toLowerCase();
      const kw = docs.filter((d) => d.content.toLowerCase().includes(q));
      for (const d of kw.slice(0, max)) {
        results.push({ file: d.file, content: d.content, score: 0 });
      }
    }
    if (results.length === 0) {
      return textResult(`Nenhum arquivo relevante encontrado para: ${query}`);
    }
    const snippets = await Promise.all(
      results.map(async ({ file, content, score }) => {
        const lines = content.split("\n");
        const body = score > 0 ? `\n(score: ${score.toFixed(3)})\n${lines.slice(0, 40).join("\n")}` : `${lines.slice(0, 40).join("\n")}`;
        return `--- ${file}\n${body}`;
      })
    );
    return textResult(snippets.join("\n\n"));
  }
);

server.tool(
  "get_identity",
  "Retorna a identidade e princípios do Knowledge Core.",
  {},
  async () => {
    const content = await readFile(
      path.join(KNOWLEDGE_ROOT, "00_CORE_IDENTITY.md"),
      "utf8"
    );
    return textResult(content);
  }
);

server.tool(
  "get_specialization",
  "Retorna especializações por blockchain.",
  { blockchain: z.string().optional() },
  async ({ blockchain }) => {
    const content = await readFile(
      path.join(KNOWLEDGE_ROOT, "01_SPECIALIZATIONS_BLOCKCHAIN.md"),
      "utf8"
    );
    return textResult(blockchain ? `Especialização ${blockchain}:\n${content}` : content);
  }
);

server.tool(
  "get_security",
  "Retorna orientações de criptografia e segurança.",
  {},
  async () => {
    const content = await readFile(
      path.join(KNOWLEDGE_ROOT, "03_CRYPTOGRAPHY_AND_SECURITY.md"),
      "utf8"
    );
    return textResult(content);
  }
);

server.tool(
  "get_method",
  "Retorna o método de engenharia de software.",
  {},
  async () => {
    const content = await readFile(
      path.join(KNOWLEDGE_ROOT, "02_SOFTWARE_ENGINEERING_METHOD.md"),
      "utf8"
    );
    return textResult(content);
  }
);

const transport = new StdioServerTransport();
await server.connect(transport);
