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
**Commits:** fe6a292, 12c0854

### Sintoma
Erro `forbidden path: /home/user/Documents/Workspace/.registry.json` ao tentar acessar arquivos do workspace, mesmo com permissoes configuradas.

### Causa Raiz
Bug conhecido no Tauri 2.x onde wildcards genericos (`**`) e a variavel `$HOME` nao funcionam corretamente no Linux para permissoes de filesystem.

**Referencias:**
- https://github.com/tauri-apps/tauri/issues/10330
- https://github.com/tauri-apps/tauri/issues/12329
- https://github.com/tauri-apps/plugins-workspace/issues/1533

**Configuracao problematica:**
```json
{
  "identifier": "fs:allow-exists",
  "allow": [{ "path": "**" }]
}
```

### Correcao
Usar variaveis de diretorio especificas do Tauri em vez de wildcards genericos.

```json
{
  "identifier": "fs:allow-exists",
  "allow": [
    { "path": "$HOME/**" },
    { "path": "$DOCUMENT/**" },
    { "path": "$DOWNLOAD/**" },
    { "path": "$DESKTOP/**" },
    { "path": "$APPDATA/**" },
    { "path": "$APPLOCALDATA/**" },
    { "path": "$APPCONFIG/**" },
    { "path": "$RESOURCE/**" }
  ]
}
```

**Nota:** A variavel `$DOCUMENT` e necessaria porque mapeia explicitamente para `~/Documents`, onde workspaces sao comumente armazenados. A variavel `$HOME` sozinha tem bugs no Linux.

### Arquivos Afetados
- `src-tauri/capabilities/default.json`

### Variaveis Tauri Disponiveis

| Variavel | Diretorio |
|----------|-----------|
| `$HOME` | `/home/user` |
| `$DOCUMENT` | `/home/user/Documents` |
| `$DOWNLOAD` | `/home/user/Downloads` |
| `$DESKTOP` | `/home/user/Desktop` |
| `$APPDATA` | `~/.local/share` (Linux) |
| `$APPLOCALDATA` | `~/.local/share` (Linux) |
| `$APPCONFIG` | `~/.config` (Linux) |
| `$RESOURCE` | Recursos embutidos do app |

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

---

## Licoes Aprendidas

1. **Sempre usar optional chaining** ao acessar propriedades de objetos que podem ser null/undefined
2. **Nunca silenciar erros** - propagar com contexto para facilitar debugging
3. **Tauri 2.x no Linux** tem bugs com `$HOME` e wildcards genericos - usar variaveis especificas como `$DOCUMENT`
4. **ErrorBoundary e essencial** para exibir erros de React ao usuario em vez de tela branca
5. **Persistencia vs Estado** - distinguir claramente entre estado local (useState) e persistencia (localStorage/service)
