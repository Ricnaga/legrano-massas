---
description: Audita o codebase em busca de componentes, hooks e utils duplicados.
agent: staff-engineer
---

Realize uma auditoria completa deste projeto.

Siga o workflow do skill `codebase-audit` no modo completo:

1. Mapeie todos os arquivos fonte com glob (`app/**/*.{tsx,ts,jsx}`).
2. Catalogue exports de cada arquivo (componentes, hooks, utils, types, ícones).
3. Identifique duplicações (mesmo nome, assinatura similar, lógica copiada,
   estilos repetidos em `*.css.ts`).
4. Ao analisar duplicações, consulte o skill `design-principles` (DRY, KISS,
   YAGNI, SOC) para embasar as recomendações.
5. Gere um relatório consolidado com:
   - Resumo (total de arquivos, componentes, hooks, etc.).
   - Duplicações encontradas (localização, similaridade e recomendação).
   - Componentes únicos (sem duplicação).
   - Ações sugeridas, priorizadas.
6. Pergunte ao usuário se deseja refatorar para centralizar alguma duplicação.

Não implemente refatorações durante a auditoria; apenas reporte e proponha.
