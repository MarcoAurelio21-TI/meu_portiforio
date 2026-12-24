<div align="center">

# 💼 Marco.TI — Portfólio Profissional

**Marco Aurélio Oliveira Alves**
*Analista de Dados & Automação — Python · SQL · RPA · BPMN*

[![Live Demo](https://img.shields.io/badge/🔗_Acesso_ao_vivo-automarco.github.io/portfolio--marco--aurelio-00E5FF?style=for-the-badge)](https://automarco.github.io/portfolio-marco-aurelio/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/pt-BR/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/pt-BR/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript_ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript)
[![Zero Dependencies](https://img.shields.io/badge/Zero_Dependencies-✓-10B981?style=for-the-badge)]()

</div>

---

## 📋 Índice

- [Visão Geral](#-visão-geral)
- [Destaques Técnicos](#-destaques-técnicos)
- [Estrutura de Arquivos](#-estrutura-de-arquivos)
- [Seções da Página](#-seções-da-página)
- [Design System](#-design-system)
- [Funcionalidades JavaScript](#-funcionalidades-javascript)
- [Esquema de Dados](#-esquema-de-dados)
- [SEO, Acessibilidade e Impressão](#-seo-acessibilidade-e-impressão)
- [Como Executar Localmente](#-como-executar-localmente)
- [Deploy no GitHub Pages](#-deploy-no-github-pages)
- [Contato](#-contato)

---

## 🎯 Visão Geral

O **Marco.TI** é a vitrine profissional de **Marco Aurélio Oliveira Alves** — Analista de Dados & Automação com foco em Python, SQL, RPA e BPMN.

Portfólio estático desenvolvido em **HTML5 semântico**, **CSS3 moderno** e **JavaScript (ES6+) puro** — zero frameworks, zero etapas de build e foco em performance, acessibilidade, responsividade e experiência executiva/técnica para recrutadores, gestores de dados e projetos de automação.

A interface adota estética **Dark Tech Executiva** (`#060913`) com acentos em **ciano** (`#00E5FF`) e **esmeralda** (`#10B981`), tipografia moderna (**Space Grotesk**, **Inter**, **JetBrains Mono**) e recursos interativos leves sem dependências externas de runtime.

---

## ✨ Destaques Técnicos

| Recurso | Descrição |
|---------|-----------|
| ⚡ **Zero dependências / zero build** | Basta abrir com um servidor estático ou publicar direto no GitHub Pages |
| 🧭 **Navbar flutuante glassmorphism** | Barra de progresso de leitura, link ativo automático e estado compacto ao rolar |
| 🎴 **Vitrine dinâmica de projetos** | Carregada via `fetch('data/projects.json')` com fallback embutido no JS |
| 🪟 **Três overlays acessíveis** | Modal de Arquitetura Técnica · Modal Live Preview (iframe) · Lightbox de Formatura |
| 🖼️ **Resiliência de mídia** | Resolvedor automático de caminhos/extensões + fallback visual em SVG |
| 🎨 **Spotlight interativo** | Gradiente radial que acompanha o ponteiro nos cards de projeto |
| 🖨️ **Modo impressão** | `@media print` converte o site em currículo limpo pronto para salvar em PDF |

---

## 🗂️ Estrutura de Arquivos

```text
portfolio-marco-aurelio/
├── index.html              # Estrutura semântica, SEO/Open Graph, JSON-LD e modais
├── css/
│   └── style.css           # Design System v15, layout responsivo, animações e @media print
├── js/
│   └── main.js             # Lógica v14: navbar, filtros, overlays, fallback de fotos e toast
├── data/
│   └── projects.json       # Base de dados dos 9 projetos exibidos na grade
└── assets/
    ├── img/                # Logo, retrato Hero, fotos de experiência e galeria
    │   ├── portfolio-marco-aurelio.png
    │   ├── Marco2.png
    │   ├── foto01.jpg
    │   ├── santander.png
    │   ├── techmail.png
    │   ├── Foto04.jpg
    │   ├── foto05.jpg
    │   ├── foto06.jpg
    │   ├── foto07.jpg
    │   ├── foto08.jpg
    │   └── (ícones dos projetos: rpa_produtos.png, hackman.png, Meu_Perfil.png, etc.)
    └── docs/
        └── Marco_Aurelio_CV.pdf
```

> ⚠️ **Importante:** os arquivos devem ser nomeados exatamente como `index.html`, `css/style.css`, `js/main.js` e `data/projects.json` — esses caminhos são referenciados no HTML e no JS.

---

## 🧩 Seções da Página

### 🔝 Navbar Flutuante (`#navbar`)
- Logo `<Marco.TI/>` em container branco com indicador pulsante de disponibilidade
- Badge `DATA · RPA · SQL` (ocultado abaixo de 1100px)
- Links: Sobre, Experiência, Projetos, Formação, Contato + botão **Baixar CV**
- Menu hambúrguer animado em telas ≤ 768px

### 🎬 Hero Executiva (`#hero`)
- Badges de status (Disponível para Dados, SQL & Automação) e localização (São Paulo • Remoto / Híbrido)
- Título principal com gradiente + barra de cargo com tags (Python, SQL, RPA, BPMN)
- CTAs: **Ver Projetos**, **Contato** e link rápido **Baixar CV ↓**
- 3 indicadores rápidos: 100% acurácia analítica · +2 anos experiência prática · GTI UniÍtalo (08/2026)
- Retrato profissional em moldura HUD com cantos ciano, vinheta e tags flutuantes

### 👤 Sobre & KPIs (`#sobre`)
- Texto editorial destacando formação em GTI, experiência no Santander (Radar) e Techmail
- Grade de 3 KPI cards numerados automaticamente via CSS (`counter-reset: kpi`)

### 💼 Experiência Profissional (`#experiencia`)
Timeline em grade de 3 colunas (logo · conteúdo · foto):

| Empresa | Cargo | Período |
|---------|-------|---------|
| **Santander (Radar)** | Analista de Dados & Automação | Dez/2025 – Atual |
| **Techmail** | Automação & Suporte a Processos | Set/2024 – Dez/2025 |

### 🚀 Projetos & Laboratórios (`#projetos`)
Barra de filtros com contagem dinâmica (**Todos**, **Automação**, **Web**, **Criativo**) e grade responsiva (`auto-fill, minmax(328px, 1fr)`) com 9 projetos:

- **Automação (4):** RPA de Cadastro de Produtos · Hackman — Automação & Segurança · Arquivo Morto — Organizador · Automação IoT & Robótica
- **Web (4):** Meu Perfil — Portal Web · Aula 01 — Práticas de TI · Secure Mesh · Próprio Portfólio (Marco.TI)
- **Criativo (1):** Poema Digital

Cada card inclui: capa com grade/código (`P-01…P-09`), ícone com fallback SVG, tags, botão de Preview ao vivo, link externo e botão **Arquitetura técnica**.

### 🎓 Formação em TI & Formatura (`#formacao`)
- Card acadêmico: **Gestão de Tecnologia da Informação (GTI) — UniÍtalo (08/2026)** + 5 pilares do curso
- Galeria de formatura com 5 fotos (`foto05`, `Foto04`, `foto06`, `foto07`, `foto08`), sendo `foto05` em destaque horizontal (`grid-column: 1 / -1`), todas clicáveis para o Lightbox

### 📬 Contato (`#contato`)
- **Card E-mail:** `oliveiraalvesmarco08@gmail.com` com botões *Copiar E-mail* (com toast) e *Enviar E-mail ↗* (`mailto:`)
- **Card Redes Profissionais:** LinkedIn · WhatsApp `(11) 93940-0970` · Instagram Tech `@automarco.ti` · Instagram Pessoal `@m.x.aureliy`

### 🔻 Rodapé & Utilidades
- Copyright com ano automático via JS
- Botão flutuante **Voltar ao topo** (`.back-to-top`)

---

## 🎨 Design System

Centralizado em `css/style.css` (v15) via `:root`:

```css
:root {
  --bg-main: #060913;
  --bg-alt: #0A101F;
  --bg-card: #0F182A;
  --bg-card-hover: #13203A;
  --text-main: #F8FAFC;
  --text-muted: #9FB0C7;
  --accent-cyan: #00E5FF;
  --accent-green: #10B981;
  --accent-blue: #38BDF8;
  --accent-amber: #F59E0B;
  --accent-red: #EF4444;
  --font-heading: 'Space Grotesk', system-ui, -apple-system, sans-serif;
  --font-body: 'Inter', system-ui, -apple-system, sans-serif;
  --font-mono: 'JetBrains Mono', ui-monospace, 'SF Mono', Menlo, monospace;
}
```

### Recursos de Estilo

| Recurso | Implementação |
|---------|---------------|
| **Barra de progresso de scroll** | `animation-timeline: scroll(root block)` com fallback via `--scroll-p` no JS |
| **Spotlight nos cards** | Gradiente radial que acompanha o ponteiro via `--mx` e `--my` |
| **Breakpoints responsivos** | `1100px` (badge) · `980px` (2 colunas) · `768px` (menu mobile) · `600px` (coluna única) |
| **Cores por categoria** | Automacao: ciano + verde · Web: azul + violeta · Criativo: âmbar + coral |

---

## ⚙️ Funcionalidades JavaScript

Encapsulado em IIFE (`'use strict'`) e organizado em 8 blocos:

1. **Helpers & Feedback** — `escapeHtml`, `showToast`, `lockScroll`/`unlockScroll`, `restoreFocus`
2. **Resolvedor inteligente de imagens** — múltiplos diretórios, variações de caixa e extensões (`.jpg`, `.jpeg`, `.png`, `.webp`, `.JPG`) com fallback `IMG // NOT FOUND`
3. **Navbar & Scroll** — menu mobile, `.is-scrolled`, barra `--scroll-p`, link ativo e botão Voltar ao topo
4. **Reveal on Scroll** — `IntersectionObserver` respeitando `prefers-reduced-motion`
5. **Copiar E-mail** — `navigator.clipboard.writeText` com fallback via `textarea` + `execCommand('copy')`
6. **Overlays** — `openModal`/`closeModal`, `openPreview`/`closePreview` (iframe + spinner + timeout 12s), `openLightbox`/`closeLightbox`
7. **Renderização dinâmica** — tenta `data/projects.json`, `projects.json` e `./data/projects.json`; fallback em `FALLBACK_PROJECTS`
8. **Filtros dinâmicos** — botões gerados automaticamente com base nos dados carregados

---

## 🗃️ Esquema de Dados

`data/projects.json` contém um array de objetos:

```json
{
  "id": "rpa-produtos",
  "titulo": "RPA de Cadastro de Produtos",
  "categoria": "automacao",
  "categoriaLabel": "Automação",
  "descricao": "Robô em Python para leitura, validação e cadastro automatizado de produtos com logs e tratamento de exceções.",
  "imagem": "rpa_produtos.png",
  "tags": ["Python", "RPA", "SQL"],
  "link": "https://automarco.github.io/rpa-produtos/",
  "linkLabel": "Ver no GitHub Pages ↗",
  "hasModal": true,
  "modalTitle": "Arquitetura — RPA de Cadastro de Produtos",
  "modalBody": "<p>HTML seguro descrevendo a arquitetura do projeto...</p>"
}
```

| Campo | Tipo | Descrição |
|-------|------|-----------|
| `id` | `string` | Identificador único (modal + `data-id` do card) |
| `titulo` | `string` | Título exibido no card |
| `categoria` | `string` | Chave de filtro (`automacao`, `web`, `criativo`) |
| `categoriaLabel` | `string` | Texto do badge no canto superior direito da capa |
| `descricao` | `string` | Resumo curto exibido no corpo do card |
| `imagem` | `string` | Nome do arquivo em `assets/img/` ou `assets/img/projects/` |
| `tags` | `string[]` | Lista de tecnologias/conceitos |
| `link` | `string` | URL externa (`""` para projetos técnicos sem link) |
| `linkLabel` | `string` | Rótulo do botão de link externo |
| `hasModal` | `boolean` | Exibe botão de Arquitetura técnica |
| `modalTitle` | `string` | Título do modal de arquitetura |
| `modalBody` | `string` | Conteúdo HTML renderizado dentro do modal |

---

## ♿ SEO, Acessibilidade e Impressão

**SEO**
- Meta `description`, `author`, `theme-color`
- Open Graph (`og:*`) e Twitter Card
- Dados estruturados JSON-LD (`@type: "Person"`)

**Acessibilidade**
- `skip-link` para pular ao conteúdo
- `aria-label`, `aria-expanded`, `aria-pressed`, `aria-live="polite"`
- `role="dialog"`, `aria-modal="true"`, suporte a `inert`
- `:focus-visible` e navegação por teclado (`Esc`, `Enter`, `Space`)

**Movimento reduzido**
- `@media (prefers-reduced-motion: reduce)` desativa animações, transições e hovers

**Impressão**
- `@media print` oculta navbar, filtros, modais, toast e botões de ação — convertendo o site em currículo limpo em fundo branco (Ctrl+P)

---

## 🚀 Como Executar Localmente

Recomenda-se usar um servidor HTTP local (para o `fetch` do JSON):

```bash
# Opção 1: Python
python -m http.server 5500

# Opção 2: Node.js
npx serve .
```

Depois acesse **http://localhost:5500** no navegador. No VS Code, use a extensão **Live Server**.

> 💡 Mesmo abrindo via `file://`, o site funciona graças ao `FALLBACK_PROJECTS` embutido em `js/main.js`.

---

## 🌐 Deploy no GitHub Pages

1. **Renomear arquivos** (se necessário): `index.html`, `css/style.css`, `js/main.js`, `data/projects.json`
2. **Adicionar/editar projetos**: altere `data/projects.json` (e mantenha `FALLBACK_PROJECTS` em `js/main.js` sincronizado)
3. **Atualizar cache**: incremente o query string `?v=` no `index.html` (`css/style.css?v=12`, `js/main.js?v=10`)
4. **Publicar**: envie para a branch `main` do repositório `portfolio-marco-aurelio` e ative:
   - `Settings → Pages → Deploy from a branch` (`main` / `root`)

---

## 📬 Contato

| Canal | Informação |
|-------|------------|
| 👤 **Autor** | Marco Aurélio Oliveira Alves — São Paulo, SP |
| 📧 **E-mail** | [oliveiraalvesmarco08@gmail.com](mailto:oliveiraalvesmarco08@gmail.com) |
| 📱 **WhatsApp** | [(11) 93940-0970](https://wa.me/5511939400970) |
| 💼 **LinkedIn** | [linkedin.com/in/marco-aurélio-oliveira-alves](https://www.linkedin.com/in/marco-aurélio-oliveira-alves) |
| 📸 **Instagram** | [@automarco.ti](https://instagram.com/automarco.ti) · [@m.x.aureliy](https://instagram.com/m.x.aureliy) |

---

<div align="center">

**⭐ Se este projeto te ajudou de alguma forma, considere dar uma estrela no repositório!**

</div>