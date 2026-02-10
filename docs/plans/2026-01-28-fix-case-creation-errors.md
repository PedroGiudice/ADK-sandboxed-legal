# Fix Case Creation Errors - Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Corrigir erros silenciados na criação de casos e problemas de permissão do filesystem Tauri.

**Architecture:** Propagar erros corretamente em vez de silenciá-los; usar variáveis Tauri ($HOME, $APPDATA) no scope de capabilities.

**Tech Stack:** TypeScript, Tauri 2.x plugin-fs, React

---

## Task 1: Propagar erro em createCase

**Files:**
- Modify: `src/services/caseRegistryService.ts:262-265`

**Step 1: Remover catch que silencia erro**

Substituir:
```typescript
  } catch (error) {
    console.error('Erro ao criar caso:', error);
    return null;
  }
```

Por:
```typescript
  } catch (error) {
    const msg = error instanceof Error ? error.message : String(error);
    throw new Error(`Falha ao criar caso "${name}": ${msg}`);
  }
```

**Step 2: Verificar tipagem**

Run: `cd /home/opc/ADK-sandboxed-legal && bunx tsc --noEmit`
Expected: Sem erros de tipo

**Step 3: Commit**

```bash
git add src/services/caseRegistryService.ts
git commit -m "fix(case-registry): propagar erros em createCase em vez de silenciar"
```

---

## Task 2: Corrigir scope de capabilities do Tauri fs

**Files:**
- Modify: `src-tauri/capabilities/default.json`

**Step 1: Substituir wildcards por variáveis Tauri**

Substituir cada permissão fs com `{ "path": "**" }` por paths explícitos:

```json
{
  "identifier": "fs:allow-read-file",
  "allow": [
    { "path": "$HOME/**" },
    { "path": "$APPDATA/**" },
    { "path": "$APPLOCALDATA/**" },
    { "path": "$RESOURCE/**" }
  ]
},
{
  "identifier": "fs:allow-write-file",
  "allow": [
    { "path": "$HOME/**" },
    { "path": "$APPDATA/**" },
    { "path": "$APPLOCALDATA/**" }
  ]
},
{
  "identifier": "fs:allow-read-text-file",
  "allow": [
    { "path": "$HOME/**" },
    { "path": "$APPDATA/**" },
    { "path": "$APPLOCALDATA/**" },
    { "path": "$RESOURCE/**" }
  ]
},
{
  "identifier": "fs:allow-write-text-file",
  "allow": [
    { "path": "$HOME/**" },
    { "path": "$APPDATA/**" },
    { "path": "$APPLOCALDATA/**" }
  ]
},
{
  "identifier": "fs:allow-exists",
  "allow": [
    { "path": "$HOME/**" },
    { "path": "$APPDATA/**" },
    { "path": "$APPLOCALDATA/**" },
    { "path": "$RESOURCE/**" }
  ]
},
{
  "identifier": "fs:allow-mkdir",
  "allow": [
    { "path": "$HOME/**" },
    { "path": "$APPDATA/**" },
    { "path": "$APPLOCALDATA/**" }
  ]
},
{
  "identifier": "fs:allow-read-dir",
  "allow": [
    { "path": "$HOME/**" },
    { "path": "$APPDATA/**" },
    { "path": "$APPLOCALDATA/**" },
    { "path": "$RESOURCE/**" }
  ]
}
```

**Step 2: Commit**

```bash
git add src-tauri/capabilities/default.json
git commit -m "fix(tauri): usar variaveis Tauri em vez de wildcard no scope fs"
```

---

## Task 3: Build e verificação

**Step 1: Limpar build anterior**

```bash
rm -rf /home/opc/ADK-sandboxed-legal/src-tauri/target/release/bundle
```

**Step 2: Rebuild completo**

```bash
cd /home/opc/ADK-sandboxed-legal && bun run tauri build
```

Expected: Build sem erros, bundle gerado em `src-tauri/target/release/bundle/`

**Step 3: Verificar binário gerado**

```bash
ls -la /home/opc/ADK-sandboxed-legal/src-tauri/target/release/bundle/deb/*.deb
```

---

## Verificação Final

Após instalação do .deb:
1. Abrir app
2. Clicar em "Novo Caso"
3. Preencher dados e submeter
4. **Esperado:** Caso criado com sucesso OU mensagem de erro específica (não genérica)
