# 05 — TOOLING AND MCP ARCHITECTURE

## Componentes
- Knowledge Core: repositório central com todo o conhecimento, versionado por Git.
- Knowledge Retrieval: mecanismo de busca semântica para localizar documentos/trechos relevantes sem carregar tudo na memória.
- MCP Server: disponibilizar leitura, pesquisa, consulta e ferramentas.
- Skills Engine: fornecer instruções especializadas conforme a tarefa.
- Agent Interface: integração com OpenCode, IAs locais e outros clientes.

## Estrutura proposta
- `ARJUNA_BLOCKCHAIN_KNOWLEDGE/`
- `AGENTS.md`, `00_CORE_IDENTITY.md`, `01_SPECIALIZATIONS_BLOCKCHAIN.md`, `02_SOFTWARE_ENGINEERING_METHOD.md`, `03_CRYPTOGRAPHY_AND_SECURITY.md`, `04_PROJECT_STATE_AND_CONTINUITY.md`, `05_TOOLING_AND_MCP_ARCHITECTURE.md`, `opencode.jsonc.example`.
- `skills/`: Análise de transações Bitcoin, Build e testes, Auditoria de segurança.

## Camadas finais
1. Knowledge Core: repositório central versionado por Git.
2. Knowledge Retrieval: busca semântica.
3. MCP Server: leitura, pesquisa, consulta, ferramentas.
4. Skills Engine: instruções especializadas.
5. Agent Interface: integração com OpenCode, IAs locais, outros clientes.

## Futuro
Indexação vetorial, banco de dados, histórico de decisões, documentação técnica automatizada.
