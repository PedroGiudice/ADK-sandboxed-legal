# Issues Conhecidos e Correcoes

Documentacao tecnica dos problemas encontrados e suas solucoes.

---

## Issue #1: Tela Preta ao Iniciar Aplicacao

**Data:** 2026-01-28
**Commit:** e8ea81b

### Sintoma
Aplicacao crashava imediatamente ao abrir, exibindo tela preta sem mensagem de erro.

### Causa Raiz
Acesso a propriedade `activeAgent.name` quando `activeAgent` era `null`.

**Codigo problematico:**
```typescript
// ChatWorkspace.tsx
<h1>{activeAgent.name}</h1>
```

### Correcao
Adicionar optional chaining para evitar acesso a propriedade de objeto nulo.

```typescript
<h1>{activeAgent?.name}</h1>
```

### Arquivos Afetados
- `src/components/ChatWorkspace.tsx`

---

## Issue #2: Erro ao Criar Caso - Mensagem Generica

**Data:** 2026-01-28
**Commits:** e8ea81b, d1d7853

### Sintoma
Ao tentar criar um novo caso, o modal falhava com mensagem generica "createCase retornou null" sem indicar a causa real do erro.

### Causa Raiz
A funcao `createCase` em `caseRegistryService.ts` engolia todas as excecoes e retornava `null` silenciosamente.

**Codigo problematico:**
```typescript
} catch (error) {
  console.error('Erro ao criar caso:', error);
  return null;  // Erro silenciado
}
```

### Correcao
Propagar o erro com contexto em vez de silencia-lo.

```typescript
} catch (error) {
  const msg = error instanceof Error ? error.message : String(error);
  throw new Error(`Falha ao criar caso "${name}": ${msg}`);
}
```

### Arquivos Afetados
- `src/services/caseRegistryService.ts:262-265`

---

## Issue #3: Forbidden Path - Plugin FS do Tauri 2.x

**Data:** 2026-01-28
**Commits:** fe6a292, 12c0854, (pendente)
**Status:** Em investigacao - correcao anterior insuficiente

### Sintoma
Erro `forbidden path: /home/user/Documents/Workspace/.registry.json` ao tentar criar ou acessar casos no workspace.

### Causa Raiz
Bug conhecido no Tauri 2.x onde scopes manuais com variaveis (`$HOME/**`, `$DOCUMENT/**`) nao funcionam corretamente no Linux.

**Referencias:**
- https://github.com/tauri-apps/tauri/issues/10330
- https://github.com/tauri-apps/tauri/issues/12329
- https://github.com/tauri-apps/plugins-workspace/issues/1533

### Historico de Tentativas

**Tentativa 1** (fe6a292): Usar variaveis especificas em vez de `**`
- Resultado: Insuficiente - erro persistiu

**Tentativa 2** (12c0854): Adicionar mais variaveis ($DOCUMENT, $DOWNLOAD, etc.)
- Resultado: Insuficiente - erro persistiu

**Tentativa 3** (pendente): Duas mudancas:
1. Usar **permission sets pre-definidos** do Tauri em vez de scopes manuais
2. Adicionar **tauri-plugin-persisted-scope** para persistir paths selecionados via dialog

### Correcao Atual

**1. Permission sets pre-definidos** (mais robustos que scopes manuais):
```json
"fs:allow-home-read-recursive",
"fs:allow-home-write-recursive",
"fs:allow-home-meta-recursive",
"fs:allow-document-read-recursive",
"fs:allow-document-write-recursive",
"fs:allow-document-meta-recursive"
```

**2. Plugin persisted-scope** (Cargo.toml):
```toml
tauri-plugin-persisted-scope = "2"
```

**3. Inicializacao** (lib.rs):
```rust
.plugin(tauri_plugin_persisted_scope::init())
```

### Como o persisted-scope funciona
- Quando usuario seleciona diretorio via dialog, Tauri concede acesso temporario
- O plugin persisted-scope salva esse acesso em disco
- Ao reiniciar o app, o acesso e restaurado automaticamente

**IMPORTANTE:** Apos essa atualizacao, o usuario deve re-selecionar o workspace uma vez para que o path seja persistido.

### Arquivos Afetados
- `src-tauri/capabilities/default.json`
- `src-tauri/Cargo.toml`
- `src-tauri/src/lib.rs`

---

## Issue #4: Workspace Root Nao Persistido

**Data:** 2026-01-28
**Commit:** e8ea81b

### Sintoma
Ao configurar o workspace root no modal, a configuracao nao era salva entre sessoes.

### Causa Raiz
O handler `handleWorkspaceComplete` usava apenas `setWorkspaceRoot` (useState local) sem chamar a funcao de persistencia.

**Codigo problematico:**
```typescript
const handleWorkspaceComplete = async (path: string) => {
  setWorkspaceRoot(path);  // Apenas estado local
  // ...
};
```

### Correcao
Chamar `persistWorkspaceRoot()` do service antes de atualizar o estado local.

```typescript
const handleWorkspaceComplete = async (path: string) => {
  persistWorkspaceRoot(path);  // Salva no localStorage
  setWorkspaceRoot(path);      // Atualiza estado local
  // ...
};
```

### Arquivos Afetados
- `src/App.tsx:179-184`

---

## Issue #5: ErrorBoundary Ausente

**Data:** 2026-01-28
**Commit:** e8ea81b

### Sintoma
Crashes do React resultavam em tela branca/preta sem nenhuma informacao de erro para o usuario.

### Causa Raiz
Aplicacao nao tinha ErrorBoundary configurado, fazendo com que erros de renderizacao crashassem toda a arvore de componentes silenciosamente.

### Correcao
Adicionar ErrorBoundary no `index.tsx` envolvendo o componente `App`.

```typescript
import { ErrorBoundary } from 'react-error-boundary';

function ErrorFallback({ error }: { error: Error }) {
  return (
    <div role="alert">
      <h2>Erro na aplicacao</h2>
      <pre>{error.message}</pre>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary FallbackComponent={ErrorFallback}>
      <App />
    </ErrorBoundary>
  </StrictMode>
);
```

### Arquivos Afetados
- `src/index.tsx`

---

## Resumo de Commits

| Commit | Descricao |
|--------|-----------|
| e8ea81b | fix(frontend): corrigir tela preta e erro ao criar caso |
| d1d7853 | fix(case-registry): propagar erros em createCase em vez de silenciar |
| fe6a292 | fix(tauri): usar variaveis Tauri em vez de wildcard no scope fs |
| 12c0854 | fix(tauri): adicionar $DOCUMENT e outras variaveis ao scope fs |
| (pendente) | fix(tauri): usar permission sets pre-definidos + persisted-scope |

---

## Feature Requests

### FR-1: Alterar Workspace Root

**Status:** Pendente
**Prioridade:** Media

**Descricao:**
Atualmente nao existe opcao na UI para alterar o workspace root depois de selecionado. O usuario precisa modificar manualmente o localStorage.

**Requisitos:**
- Adicionar botao em ConfigPanel ou Sidebar para "Alterar Workspace"
- Mostrar path atual do workspace
- Permitir selecionar novo diretorio via dialog
- Migrar ou oferecer opcao de migrar cases existentes

---

## Licoes Aprendidas

1. **Sempre usar optional chaining** ao acessar propriedades de objetos que podem ser null/undefined
2. **Nunca silenciar erros** - propagar com contexto para facilitar debugging
3. **Tauri 2.x no Linux** tem bugs com scopes manuais - usar **permission sets pre-definidos** (`fs:allow-home-read-recursive`) em vez de scopes manuais (`{ "path": "$HOME/**" }`)
4. **tauri-plugin-persisted-scope** - Essencial para persistir acesso a diretorios selecionados via dialog entre sessoes
5. **ErrorBoundary e essencial** para exibir erros de React ao usuario em vez de tela branca
6. **Persistencia vs Estado** - distinguir claramente entre estado local (useState) e persistencia (localStorage/service)
