# Filipa Lopes — Digital Portfolio

Arquivo editorial digital de Filipa Lopes, construído segundo a especificação-mestra
[`Filipa_Lopes_Digital_Portfolio_System_vFinal.md`](./Filipa_Lopes_Digital_Portfolio_System_vFinal.md).

## Stack

Next.js (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · MDX · Vercel.

## Desenvolvimento

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000). A raiz serve pt-PT; `/en` e `/es` servem os
outros idiomas (ver `src/proxy.ts`).

```bash
npm run build   # build de produção
npm run lint     # ESLint (inclui restrição de tokens Tailwind e de framer-motion)
npx tsc --noEmit # typecheck
```

## Onde a Filipa deve colocar ficheiros

- **Elementos manuais** (linhas, notas, diagramas, símbolos — nunca gerados por IA):
  `assets-manuais/<subpasta>/<ficheiro>.svg` na raiz do repositório. Enquanto o ficheiro não
  existir, o site mostra automaticamente uma caixa placeholder geométrica com o caminho
  esperado; assim que o ficheiro for adicionado e o site for reconstruído, a imagem real
  aparece sem precisar de alterar código.
- **Fotografias/renders de projeto**: `public/projects/<slug-do-projeto>/<ficheiro>.jpg`.
- **CV em PDF**: `public/documents/filipa-lopes-cv-{pt,en,es}.pdf`.

## Conteúdo editorial

Todo o texto (projetos, notas, páginas estáticas) vive em `src/content/**/{pt,en,es}.mdx`,
validado por schemas Zod (`src/lib/content/schema.ts`) no momento da leitura. Dados estruturais
não-traduzíveis (nomes de projeto, ordem, ano, categorias) vivem em `src/data/`.

## Deploy

Projeto pronto para a Vercel (`vercel.com/new`, importar o repositório — zero configuração
adicional necessária).
# Filiparchweb
# Filiparchweb
# Filiparchweb
# Filiparchweb
# Filiparchweb
# Filiparchweb
