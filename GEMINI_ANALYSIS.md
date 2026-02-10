<gemini_context_report scope="Mapeamento completo do projeto" timestamp="2026-02-09T12:00:00Z">
  <project_structure>
    ```
    .
    ├── adk-agents/
    │   ├── brazilian_legal_pipeline/
    │   ├── deep_research_sandbox/
    │   ├── jurisprudence_agent/
    │   └── ...
    ├── src/
    │   ├── components/
    │   ├── services/
    │   └── ...
    ├── src-tauri/
    │   ├── src/
    │   └── ...
    ├── .github/
    ├── docs/
    ├── scripts/
    ├── package.json
    ├── src-tauri/Cargo.toml
    ├── src-tauri/tauri.conf.json
    └── ...
    ```
  </project_structure>

  <analysis_data>
    <section name="Visão Geral">
      - **Tipo de Aplicação:** Aplicativo de desktop híbrido utilizando Tauri (v2.9.5).
      - **Estrutura:** Monorepo com três componentes principais:
        1.  **Frontend:** React (TypeScript) em `src/`.
        2.  **Backend (Core):** Rust em `src-tauri/src/`.
        3.  **Agentes de IA:** Múltiplos agentes Python em `adk-agents/`.
    </section>

    <section name="Diretórios Principais">
      - **`src/`**: Contém o código-fonte do frontend da aplicação, desenvolvido com React e TypeScript. A estrutura segue um padrão de componentização (`src/components`) e serviços (`src/services`) para interagir com o backend.
      - **`src-tauri/`**: Contém o código-fonte do backend em Rust, que gerencia a janela da aplicação, a comunicação com o sistema operacional e a integração com o frontend. `src-tauri/src/main.rs` é o ponto de entrada.
      - **`adk-agents/`**: Abriga múltiplos agentes Python, cada um em seu subdiretório, com suas próprias dependências (`requirements.txt`). Esses agentes são invocados pelo backend Rust para executar tarefas de IA, como pesquisa e análise jurídica.
    </section>

    <section name="Stack Tecnológica e Dependências Chave">
      - **Frontend:**
        - **Framework:** React 19.2.3 com Vite.
        - **Linguagem:** TypeScript.
        - **UI/Editor:** Slate.js para o editor de texto.
        - **Comunicação com Tauri:** `@tauri-apps/api`.
        - **GenAI:** `@google/genai`.
      - **Backend (Rust Core):**
        - **Framework:** Tauri 2.9.5.
        - **Linguagem:** Rust (Edição 2021).
        - **HTTP Client:** `reqwest`.
        - **Async Runtime:** `tokio`.
        - **Comunicação com Agentes:** `tauri-plugin-mcp` (para gerenciar processos externos).
      - **Agentes (Python):**
        - **Core:** `google-adk`, `google-genai`.
        - **RAG/Vector DB:** `chromadb`, `sentence-transformers`.
        - **Scraping/HTTP:** `aiohttp`, `httpx`, `beautifulsoup4`.
        - **Modelagem de Dados:** `pydantic`.
    </section>

    <section name="Entry Points e Fluxo de Dados">
      1.  **Inicialização:** O aplicativo é iniciado pelo binário compilado do Tauri, que carrega o backend Rust (`src-tauri/src/main.rs`).
      2.  **Janela Principal:** O backend Rust cria e gerencia a janela principal da aplicação.
      3.  **Carregamento do Frontend:** A janela carrega a interface do usuário construída com React, cujo ponto de entrada é `src/index.tsx`.
      4.  **Interação Usuário-Frontend:** O usuário interage com a interface React.
      5.  **Comunicação Frontend-Backend:** O frontend utiliza a API do Tauri (`@tauri-apps/api`) para invocar comandos definidos no backend Rust.
      6.  **Invocação dos Agentes:** Para tarefas de IA, o backend Rust (via `tauri-plugin-mcp`) executa os scripts dos agentes Python (`adk-agents/**/*.py`) como processos filhos.
      7.  **Retorno de Dados:** Os agentes Python retornam os resultados para o backend Rust, que por sua vez os repassa para o frontend, atualizando a interface do usuário.
    </section>

    <section name="Padrões Arquiteturais e Convenções">
      - **Arquitetura Híbrida:** Combina um frontend web (React) com um backend nativo (Rust) através do Tauri, permitindo uma aplicação desktop multiplataforma.
      - **Comunicação por Comandos:** A interação entre o frontend e o backend é baseada em um sistema de comandos assíncronos, uma convenção do Tauri.
      - **Sidecar/Processos Externos:** A lógica de IA é delegada a processos Python externos, mantendo o core da aplicação leve e desacoplado da lógica de negócio pesada dos agentes.
      - **Agentes Autônomos:** Cada agente em `adk-agents/` é um subprojeto autocontido com suas próprias dependências, facilitando a manutenção e a evolução independente de cada agente.
    </section>

    <section name="Pontos de Atenção ou Complexidade">
      - **Gerenciamento de Dependências:** A complexidade reside em gerenciar três ecossistemas diferentes (Node.js/Bun, Rust/Cargo, Python/pip) e suas respectivas dependências.
      - **Comunicação Inter-Processos (IPC):** A comunicação entre o backend Rust e os agentes Python (via stdin/stdout gerenciada pelo `tauri-plugin-mcp`) pode ser um ponto de falha e requer um tratamento de erros robusto.
      - **Ambientes Virtuais Python:** É crucial garantir que o ambiente Python correto (`.adk-venv/`) seja ativado ao executar os agentes para evitar conflitos de dependência.
      - **Segurança e Permissões:** Aplicações Tauri têm um modelo de segurança estrito. A configuração de permissões para acesso a arquivos (`tauri-plugin-fs`, `tauri-plugin-persisted-scope`) e execução de comandos (`tauri-plugin-shell`) em `src-tauri/capabilities/` é crítica para o funcionamento correto.
    </section>
  </analysis_data>

  <scan_stats files_scanned="500+" matches_found="6" complexity_high="3" />
</gemini_context_report>
