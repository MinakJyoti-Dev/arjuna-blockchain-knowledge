# Arjuna Blockchain Knowledge

Knowledge Core universal para inteligências artificiais. Um único repertório versionado com identidade, princípios de engenharia de software, especializações em blockchain e criptografia/segurança, exposto a OpenCode, modelos locais e qualquer cliente compatível com MCP.

![Arquitetura do Knowledge Core](docs/architecture.svg)

```mermaid
flowchart TD
    A["Agent Interface: OpenCode, modelos locais, clientes MCP"] --> B["MCP Server via stdio: cinco ferramentas"]
    B --> C["Knowledge Retrieval: embeddings locais e similaridade de cosseno"]
    C --> D["Knowledge Core: Markdown versionado"]
    D -.-> E["Skills Engine: Bitcoin, build e testes, auditoria"]
```

## Finalidade

Agentes de IA diferentes costumam começar do zero e responder com premissas diferentes. Este projeto centraliza o conhecimento-base em arquivos Markdown legíveis e versionados, e oferece um servidor MCP para que qualquer agente consulte o mesmo conteúdo, com busca semântica local — sem chave de API e sem enviar dados para serviços externos.

## Funcionalidades

- **Knowledge Core**: arquivos Markdown com identidade, método de engenharia, segurança, continuidade e arquitetura.
- **Knowledge Retrieval**: busca semântica por embeddings locais (`@xenova/transformers`, modelo `Xenova/all-MiniLM-L6-v2`), com fallback para busca por termo literal se o modelo não estiver disponível.
- **MCP Server**: cinco ferramentas via stdio para leitura e pesquisa do conhecimento.
- **Skills Engine**: habilidades prontas em `skills/` (análise de transação Bitcoin, build e testes, auditoria de segurança).
- **Agent Interface**: configuração de exemplo para OpenCode em `opencode.jsonc.example`.

## Arquitetura

| Camada | Papel | Onde fica |
| --- | --- | --- |
| Knowledge Core | Fonte canonical do conhecimento (Markdown) | Raiz do repositório |
| Knowledge Retrieval | Embeddings locais + similaridade de cosseno | `mcp/src/index.js` |
| MCP Server | Exposição das ferramentas via stdio | `mcp/` |
| Skills Engine | Instruções especializadas por tarefa | `skills/` |
| Agent Interface | Integração com OpenCode e outros clientes | `opencode.jsonc.example` |

## Requisitos

- Node.js 18 ou superior e npm
- Um cliente MCP (OpenCode, outro agente compatível) para consumir as ferramentas
- Conexão de rede apenas na primeira execução, para baixar o modelo de embedding (depois disso, a busca é local)

## Baixar e instalar

```bash
git clone git@github.com:MinakJyoti-Dev/arjuna-blockchain-knowledge.git
cd arjuna-blockchain-knowledge/mcp
npm install
```

O servidor resolve a raiz do conhecimento por `ARJUNA_KNOWLEDGE_ROOT`. Se a variável não existir, ele usa o caminho padrão apontando para a raiz deste repositório.

Para usar outro caminho:

```bash
set ARJUNA_KNOWLEDGE_ROOT=C:\caminho\para\arjuna-blockchain-knowledge
```

## Configurar no OpenCode

Copie `opencode.jsonc.example` para a configuração do OpenCode. O trecho relevante:

```jsonc
{
  "mcp": {
    "arjuna-knowledge": {
      "type": "local",
      "command": [
        "node",
        "C:/caminho/para/arjuna-blockchain-knowledge/mcp/src/index.js"
      ],
      "env": {
        "ARJUNA_KNOWLEDGE_ROOT": "C:/caminho/para/arjuna-blockchain-knowledge"
      }
    }
  }
}
```

Use barras `/` nos caminhos e ajuste os dois valores para a sua máquina. Reinicie o OpenCode para as ferramentas entrarem em vigor.

## Ferramentas MCP

| Ferramenta | Parâmetros | O que faz |
| --- | --- | --- |
| `knowledge_search` | `query` (texto), `limit` (opcional) | Busca semântica nos `.md`, retorna trechos com score de similaridade |
| `get_identity` | — | Identidade e princípios do Knowledge Core |
| `get_specialization` | `blockchain` (opcional) | Especializações por blockchain |
| `get_security` | — | Criptografia, segurança e auditoria |
| `get_method` | — | Método de engenharia de software |

## Exemplos de uso

- `knowledge_search` com `query: "como auditar contratos inteligentes"` retorna `03_CRYPTOGRAPHY_AND_SECURITY.md` com score de similaridade.
- `knowledge_search` com `query: "bitcoin"` retorna os arquivos de especialização e tooling.
- `get_identity` no início de uma sessão para alinhar o agente às regras do projeto.
- `get_specialization` com `blockchain: "ethereum"` para contextualizar uma tarefa específica.

A busca pontua cada documento com similaridade de cosseno (0 a 1) e devolve os `limit` melhores. Quando o modelo de embedding não pode ser carregado, a ferramenta cai automaticamente para correspondência por termo literal, sem quebrar o agente.

## Testes

```bash
cd mcp
node test-client.mjs
```

O cliente de teste sobe o servidor via stdio, lista as ferramentas e executa uma busca de ponta a ponta.

## Estrutura

```text
arjuna-blockchain-knowledge/
├── AGENTS.md
├── 00_CORE_IDENTITY.md
├── 01_SPECIALIZATIONS_BLOCKCHAIN.md
├── 02_SOFTWARE_ENGINEERING_METHOD.md
├── 03_CRYPTOGRAPHY_AND_SECURITY.md
├── 04_PROJECT_STATE_AND_CONTINUITY.md
├── 05_TOOLING_AND_MCP_ARCHITECTURE.md
├── opencode.jsonc.example
├── docs/architecture.svg
├── skills/
│   ├── bitcoin-transaction-analysis/
│   ├── build-and-tests/
│   └── security-audit/
└── mcp/
    ├── package.json
    ├── src/index.js
    └── test-client.mjs
```

## Estado e próximos passos

- Concluído: núcleo, cinco ferramentas MCP, retrieval semântico local, fallback por termo, teste de ponta a ponta.
- Próximo: índice vetorial persistente em disco para evitar recalcular embeddings a cada busca, e expansão do repertório de skills.

## Licença

MIT. Veja [LICENSE](LICENSE).

Mantido por MinakJyoti-Dev.
