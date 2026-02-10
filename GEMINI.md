<gemini_context_report scope="focus_scan" timestamp="2026-02-04">
  <project_structure>
    <!-- Source Code Structure -->
    <dir path="src">
      <dir path="components">
        <dir path="editor">
          <file name="EditorToolbar.tsx" />
          <file name="SlateEditor.tsx" />
          <dir path="plugins" />
          <dir path="utils" />
        </dir>
        <file name="AgentSelector.tsx" />
        <file name="ChatWorkspace.tsx" />
        <file name="ConfigPanel.tsx" />
        <file name="Icons.tsx" />
        <file name="IntegrationsPanel.tsx" />
        <file name="MarkdownRenderer.tsx" />
        <file name="NewCaseModal.tsx" />
        <file name="ResizeHandle.tsx" />
        <file name="Sidebar.tsx" />
        <file name="WorkspaceSetupModal.tsx" />
      </dir>
      <dir path="services">
        <file name="adkService.ts" />
        <file name="agentBridge.ts" />
        <file name="caseRegistryService.ts" />
        <file name="filesystemService.ts" />
        <file name="googleDriveService.ts" />
        <file name="mcpService.ts" />
      </dir>
      <dir path="types">
        <file name="slate.d.ts" />
      </dir>
      <file name="App.tsx" />
      <file name="constants.ts" />
      <file name="index.tsx" />
      <file name="types.ts" />
    </dir>

    <!-- Tauri Backend Structure -->
    <dir path="src-tauri">
      <dir path="src">
        <file name="google_drive.rs" />
        <file name="lib.rs" />
        <file name="main.rs" />
      </dir>
      <file name="Cargo.toml" />
      <file name="tauri.conf.json" />
    </dir>

    <!-- Python Agents Structure -->
    <dir path="adk-agents">
      <dir path="brazilian_legal_pipeline">
        <dir path="knowledge_base">
          <file name="downloader.py" />
          <file name="rag_tool.py" />
          <file name="vector_store.py" />
        </dir>
        <dir path="prompts" />
        <dir path="schemas" />
        <dir path="tools">
          <file name="citation_validator.py" />
          <file name="exit_debate.py" />
          <file name="filesystem.py" />
          <file name="legal_search.py" />
          <file name="shell_tools.py" />
        </dir>
        <file name="agent.py" />
        <file name="config.py" />
        <file name="git_state.py" />
        <file name="loop_controller.py" />
        <file name="requirements.txt" />
        <file name="session_cli.py" />
        <file name="session_manager.py" />
      </dir>
      <dir path="deep_research_sandbox">
        <file name="deep_research_agent.py" />
      </dir>
      <dir path="jurisprudence_agent">
        <dir path="parsers" />
        <dir path="scrapers">
          <file name="google_courts_scraper.py" />
          <file name="stj_scraper.py" />
          <file name="tjsp_scraper.py" />
        </dir>
        <file name="agent.py" />
        <file name="models.py" />
      </dir>
      <dir path="rust_expert_agent" />
      <dir path="visual_verifier" />
    </dir>

    <!-- Documentation & Issues -->
    <dir path="docs">
      <file name="ISSUES.md" />
    </dir>
  </project_structure>

  <dependencies>
    <!-- Frontend -->
    <dep name="react" version="^19.2.3" type="runtime" />
    <dep name="slate" version="^0.123.0" type="runtime" />
    <dep name="slate-react" version="^0.123.0" type="runtime" />
    <dep name="@tauri-apps/api" version="^2" type="runtime" />
    <dep name="@google/genai" version="^1.38.0" type="runtime" />
    <dep name="vite" version="^6.2.0" type="dev" />
    <dep name="typescript" version="~5.8.2" type="dev" />

    <!-- Backend (Rust) -->
    <dep name="tauri" version="2.9.5" type="runtime" />
    <dep name="tauri-plugin-mcp" version="0.7.1" type="runtime" />
    <dep name="tokio" version="1" type="runtime" />
    <dep name="reqwest" version="0.12" type="runtime" />

    <!-- Agents (Python) -->
    <dep name="google-adk" version=">=0.1.0" type="runtime" />
    <dep name="google-genai" version=">=1.0.0" type="runtime" />
    <dep name="chromadb" version=">=0.4.0" type="runtime" />
    <dep name="sentence-transformers" version=">=2.2.0" type="runtime" />
    <dep name="aiohttp" version=">=3.9.0" type="runtime" />
  </dependencies>

  <analysis_data>
    <!-- React Components -->
    <ast_match file="src/components/editor/SlateEditor.tsx" type="interface" name="SlateEditorProps" complexity="LOW" />
    <ast_match file="src/components/ChatWorkspace.tsx" type="interface" name="ChatWorkspaceProps" complexity="MEDIUM" />
    <ast_match file="src/App.tsx" type="component" name="App" complexity="MEDIUM" />

    <!-- Services -->
    <ast_match file="src/services/agentBridge.ts" type="interface" name="CaseContext" complexity="LOW" />
    <ast_match file="src/services/caseRegistryService.ts" type="interface" name="CaseRegistryEntry" complexity="LOW" />

    <!-- Rust Modules -->
    <ast_match file="src-tauri/src/lib.rs" type="fn" name="run" complexity="MEDIUM" />
    <ast_match file="src-tauri/src/google_drive.rs" type="mod" name="google_drive" complexity="HIGH" />

    <!-- Python Classes -->
    <ast_match file="adk-agents/brazilian_legal_pipeline/agent.py" type="class" name="BrazilianLegalPipeline" complexity="HIGH">
      <desc>Orquestrador principal do pipeline dialético, gerenciando as fases de verificação, construção e redação.</desc>
    </ast_match>
    <ast_match file="adk-agents/brazilian_legal_pipeline/session_cli.py" type="function" name="main" complexity="MEDIUM">
      <desc>CLI entrypoint para invocação via Tauri shell command.</desc>
    </ast_match>
    <ast_match file="adk-agents/jurisprudence_agent/agent.py" type="class" name="JurisprudenceAgent" complexity="MEDIUM" />
  </analysis_data>

  <file_contents>
    <file path="docs/ISSUES.md" range="L1-L100">
      <desc>Registro de issues conhecidos, incluindo erros de tela preta, falhas ao criar caso e problemas com permissões de FS no Tauri 2.x.</desc>
    </file>
    <file path="adk-agents/brazilian_legal_pipeline/agent.py" range="L180-L350">
       <desc>Implementação do loop adversarial (Verificador vs Cético, etc) no agente principal.</desc>
    </file>
  </file_contents>
  
  <gemini_analysis>
      <risk type="tauri_fs_permissions" severity="HIGH">
          A issue #3 em docs/ISSUES.md descreve problemas recorrentes com permissões do plugin FS do Tauri 2.x no Linux, afetando a criação e acesso a workspaces. A solução atual envolve "permission sets pré-definidos" e "tauri-plugin-persisted-scope", mas o status "pendente" sugere que pode não estar totalmente resolvida.
      </risk>
      <risk type="error_handling" severity="MEDIUM">
          A issue #2 aponta para tratamento de erros silencioso em `caseRegistryService.ts`, que foi corrigido para propagar erros. É crucial garantir que todas as chamadas de serviço no frontend tratem erros adequadamente para evitar estados inconsistentes.
      </risk>
      <risk type="agent_interruption" severity="LOW">
          O pipeline dialético suporta interrupção controlada (InterruptedError), mas é importante verificar se o estado é salvo corretamente em caso de falha abrupta (ex: crash do processo Python).
      </risk>
  </gemini_analysis>

  <scan_stats files_scanned="120" matches_found="50" complexity_high="5" />
</gemini_context_report>
