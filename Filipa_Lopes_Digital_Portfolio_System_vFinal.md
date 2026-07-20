# FILIPA LOPES — DIGITAL PORTFOLIO SYSTEM
## Master Specification (vFinal)

### Idioma Principal
- Português Europeu (pt-PT)

### Idiomas Suportados
- English (en)
- Español (es-ES)

---

# 1. Visão

O website é um arquivo editorial digital onde arquitetura, processo, observação e construção de significado coexistem.

Não é:
- uma galeria
- uma landing page
- um catálogo
- um currículo online

Deve transmitir:
- clareza
- rigor
- inteligência
- curiosidade
- autoria

---

# 2. Ideia Central

> Um encontro entre rigor arquitetónico e gesto humano.

O sistema é a base.
O gesto manual é a exceção.

---

# 3. Posicionamento

## Objetivos
- Construir reputação autoral
- Apoiar oportunidades profissionais
- Apoiar candidaturas académicas
- Facilitar networking criativo
- Apresentar trabalho de forma memorável

## Público Principal
- Arquitetos
- Ateliers
- Professores
- Universidades
- Curadores
- Instituições culturais

---

# 4. Princípios

## Sistema antes do gesto
O sistema é a base. O gesto é exceção.

## Silêncio antes da intensidade
O impacto nasce do espaço vazio.

## Editorial antes de comercial
O website aproxima-se mais de um livro do que de uma landing page.

## Processo é conteúdo
O processo possui o mesmo valor que o resultado.

## Clareza antes do impacto
Sempre que existir dúvida, escolher clareza.

---

# 5. Regra 90 / 10

- 90% sistema
- 10% gesto

---

# 6. Identidade Visual

```css
--white: #FFFFFF;
--black: #1A1A1A;
--stone: #B8A98F;
--navy: #1B3A5B;
--blood: #D81E2C;
--acid: #C6F032;
```

## Hierarquia de Cor
1. Preto
2. Azul-marinho
3. Pedra
4. Vermelho-sangue
5. Verde-ácido

---

# 7. Tipografia

## Família
Inter

Pesos:
- 300
- 400
- 500

## Escala

```css
Hero: clamp(4rem, 8vw, 6rem);
H1: 3rem;
H2: 2rem;
H3: 1.5rem;
Body: 15px;
Metadata: 12px;
```

---

# 8. Espaçamento

Valores permitidos:

4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 192

---

# 9. Grid

## Desktop
- 12 colunas
- Container: 1440px

## Tablet
- 8 colunas

## Mobile
- 1 coluna

---

# 10. Sistema de Elementos Manuais

Todos os elementos manuais são produzidos por Filipa Lopes.

Proibido:
- Fontes manuscritas
- Assets gerados por IA
- Simulações de escrita manual

## Classes
### Linhas
Orientar, ligar, enquadrar.

### Notas
Comentar, enfatizar, contextualizar.

### Diagramas
Explicar pensamento e relações.

### Símbolos
Marcar, assinalar, enfatizar.

---

# 11. Arquitetura do Website

```text
Home

Work
 ├── Quarry House
 ├── Atlas Pavilion
 ├── Red Corridor
 ├── Coastal Archive
 └── Studio Zero

Notes
About
Contact
CV
```

---

# 12. Internacionalização

## Língua Principal
pt-PT

## Secundárias
- en
- es-ES

## URLs

```text
/
/en
/es
```

## Não Traduzir
- Nomes de projetos
- Elementos manuais
- Lettering manuscrito

---

# 13. Homepage

Estrutura:

```text
Navigation
Hero
Project Index
Manifesto
Featured Note
Contact
Footer
```

## Hero
Exemplos:

- Drawing systems. Building meaning.
- Architecture through observation.
- Making sense of space.

Regras:
- Máximo 3 linhas
- Um gesto principal
- Uma nota manuscrita

---

# 14. Project Index

Formato editorial.

Nunca utilizar:
- cartões
- thumbnails permanentes

Exemplo:

```text
(01) Quarry House
Habitação
2025
```

---

# 15. Página de Projeto

Estrutura:

```text
Header
Statement
Process
Development
Outcome
Reflection
Related Note
Next Project
```

Equilibrar:
- Resultado
- Processo
- Reflexão

---

# 16. Notes

Objetivo:
Mostrar pensamento, não trabalho.

Tipos:
- Reflexão
- Sketchbook
- Referência
- Imagem comentada
- Fragmento

---

# 17. About

```text
Manifesto
Biografia
Interesses
Método
CV
```

Objetivo:
Explicar como Filipa pensa.

---

# 18. Contacto

```text
Email
LinkedIn
CV
```

Sem formulário.

---

# 19. Sistema de Imagem

Categorias:
- Plantas
- Cortes
- Diagramas
- Maquetes
- Sketches
- Fotografias
- Renders
- Colagens

---

# 20. Componentes

- Navigation
- Hero
- Project Index
- Project Header
- Metadata
- Image Block
- Text Block
- Manual Note
- Diagram
- Quote
- Footer

---

# 21. Motion System

Permitido:
- Fade
- Reveal
- TranslateY subtil

Proibido:
- Bounce
- Rotate
- Flip
- 3D

Tempos:
- 200ms
- 300ms
- 500ms

---

# 22. Cursor

Desktop apenas.

Cor:
- Navy

---

# 23. Mobile

Princípio:

```text
Desktop = composição
Mobile = narrativa
```

---

# 24. Arquitetura Técnica

Stack:

- Next.js
- TypeScript
- Tailwind CSS
- Framer Motion
- MDX
- Vercel

CMS futuro:
- Sanity
- Contentful

---

# 25. Estrutura de Ficheiros

```text
src/
├── app/
├── components/
├── content/
├── assets/
├── lib/
├── styles/
├── hooks/
└── data/
```

---

# 26. SEO

Todas as páginas devem possuir:
- Title
- Description
- Open Graph Image

---

# 27. Performance

Objetivos:

- Performance ≥ 95
- Accessibility ≥ 95
- Best Practices ≥ 95
- SEO ≥ 95

---

# 28. Acessibilidade

Obrigatório:
- Navegação por teclado
- Focus visível
- Alt text
- Semantic HTML
- Reduced motion

---

# 29. Restrições Absolutas

Nunca utilizar:
- Dark mode
- Glassmorphism
- 3D
- Scroll horizontal
- Autoplay video
- Sliders
- Carrosséis
- Dashboards
- Mega menus
- Gradientes decorativos

---

# 30. North Star

O website deve parecer simultaneamente:

- um portfólio
- um livro
- um arquivo
- um espaço de pensamento

Sem ser completamente nenhum deles.

A arquitetura do sistema deve sobreviver ao tempo.
As tendências não.
