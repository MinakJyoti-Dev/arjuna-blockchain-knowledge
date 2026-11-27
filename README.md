# ARJUNA BLOCKCHAIN KNOWLEDGE

Núcleo de conhecimento universal para IAs, com arquitetura em 5 camadas:
Knowledge Core, Knowledge Retrieval, MCP Server, Skills Engine e Agent Interface.

## Estrutura atual
- `AGENTS.md` — instruções de entrada.
- `00_CORE_IDENTITY.md` — identidade e princípios.
- `01_SPECIALIZATIONS_BLOCKCHAIN.md` — especializações por blockchain.
- `02_SOFTWARE_ENGINEERING_METHOD.md` — método de engenharia.
- `03_CRYPTOGRAPHY_AND_SECURITY.md` — segurança.
- `04_PROJECT_STATE_AND_CONTINUITY.md` — estado/continuidade.
- `05_TOOLING_AND_MCP_ARCHITECTURE.md` — arquitetura de ferramentas/MCP.
- `opencode.jsonc.example` — configuração OpenCode.
- `skills/` — habilidades especializadas.

## MCP server
- `mcp/package.json`, `mcp/src/index.js` — servidor MCP com ferramentas `knowledge_search`, `get_identity`, `get_specialization`, `get_security`, `get_method`.
- `knowledge_search` usa retrieval semântica por embeddings locais (`@xenova/transformers`, `Xenova/all-MiniLM-L6-v2`) com fallback para termo literal.

## Decisões em aberto
- Onde o Knowledge Core roda (local, sem serviços externos).
- Como as IAs compartilham o conhecimento.
- Escopo do repertório.
