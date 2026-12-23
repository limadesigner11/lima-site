# Lima Site — Matheus Lima, Product Designer

Portfólio em React + TypeScript + Vite, no formato de site de Product Designer (vídeo no topo, logos de clientes, grid de projetos com filtros, sobre, serviços em cards empilhados, depoimentos, contato) e cases no estilo de post do Behance.

- **Idiomas:** português (padrão) e inglês, com seletor de bandeiras no topo e no rodapé. A escolha fica salva no navegador.
- **Rotas:** `/` · `/projetos` (filtros + busca, com `?categoria=` e `?busca=` na URL) · `/projetos/:slug`.

## Rodar e publicar

```bash
npm install
npm run dev            # http://localhost:5173
npm run build          # gera /dist para deploy
```

**Vercel:** importe o repositório no Vercel (Framework: Vite). O `vercel.json` já redireciona todas as rotas para o `index.html`, então os links `/projetos/...` funcionam direto.

`npm run build:artifact` gera uma versão com caminhos relativos e rotas por hash (`#/projetos`). É a que foi usada no preview do Claude e não precisa ir para o deploy.

## Onde mexer

| O quê | Arquivo |
|---|---|
| Textos da interface (PT/EN) | `src/i18n/strings.ts` |
| Projetos: nome, categorias (website, app, branding), resumo, textos do case | `src/data/projects.ts` |
| Imagens dos cases (posts do Behance) | `public/projects/<slug>/01.webp, 02.webp…` + `cover.webp` (capa) + `card.webp` (opcional, imagem do card) |
| Lista e tamanho das imagens | `src/data/gallery.ts` (rode o script abaixo depois de trocar imagens) |
| Logos de clientes | `public/logos/*.svg` + `src/data/content.ts` (`clients`) |
| Serviços, experiência, ferramentas, depoimentos, opções do formulário | `src/data/content.ts` |
| E-mail, WhatsApp e redes | `src/data/content.ts` (`contact`, `socials`) |
| Cores, fontes e espaçamentos | `src/styles/global.css` (variáveis no `:root`) |

### Trocar o vídeo do topo
Substitua `public/video/hero.mp4` (16:9, ~20 s, sem áudio, de preferência < 4 MB) e `public/video/hero-poster.jpg` (primeiro quadro). O vídeo atual é provisório, montado com a foto do hero e as capas dos projetos.

### Adicionar um projeto
1. Crie `public/projects/<slug>/` com `cover.webp` e as imagens `01.webp`, `02.webp`…
2. Adicione o projeto em `src/data/projects.ts`.
3. Atualize `src/data/gallery.ts` com os arquivos e tamanhos (largura × altura) das imagens.

### Formulário de contato
Ele não tem servidor. Ao enviar, valida os campos e monta a mensagem para o visitante mandar pelo WhatsApp ou pelo e-mail já preenchidos. Para receber direto na caixa de entrada, troque o `submit` em `src/components/Contact.tsx` por um serviço como Formspree ou Resend.

## Estrutura

```
src/
  components/   Navbar, LangSwitch, Hero, Clients, Works, ProjectCard, ProjectGrid,
                Filters, About, Services, Testimonials, Contact, Footer
  pages/        Home, Projects, ProjectPage, NotFound
  data/         projects.ts, gallery.ts, content.ts
  i18n/         I18nProvider.tsx, strings.ts
  lib/          asset, useReveal, useColumns, useSectionNav
  styles/       global.css
```
