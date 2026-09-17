# Website 2Rivr

Site institucional da 2Rivr — soluções informáticas e marketing digital.
HTML/CSS/JS puro, **sem build obrigatório** e **sem dependências externas**
(exceto os tipos de letra do Google Fonts).

## Porque não Next.js?

Para um site institucional, HTML estático é a melhor escolha:

- **Mais rápido** — não carrega ~100 KB de framework antes de mostrar texto.
- **Core Web Vitals** — praticamente perfeitos por omissão.
- **Alojamento gratuito** — Netlify, Vercel ou Cloudflare Pages sem passo de build.
- **Editável por qualquer pessoa** — mudar um texto não exige saber React.

Quando for preciso área de cliente, blog com CMS ou e-commerce, migra-se para
Next.js reaproveitando todo o design system que está no `css/styles.css`.

## Estrutura

```
site/
├── index.html                    Home
├── sobre.html                    Sobre nós
├── servicos.html                 Serviços (+ planos)
├── portefolio.html               Portefólio (gerada)
├── marketing-digital.html        Marketing Digital (gerada)
├── solucoes-informaticas.html    Soluções Informáticas (gerada)
├── blog.html                     Blog (gerada)
├── contactos.html                Contactos (gerada)
├── css/styles.css                Design system completo
├── js/main.js                    Interações (sem dependências)
├── assets/
│   ├── logo-lockup.png           Logótipo horizontal (navbar e rodapé)
│   ├── logo-full.png             Logótipo vertical completo (partilhas/OG)
│   ├── logo-mark.png             Só a onda (marca isolada)
│   ├── logo-wordmark.png         Só o lettering "2Rivr"
│   ├── favicon.png               Ícone do separador
│   └── hero-rios.svg             Ilustração do hero em pixel art
├── _partials/                    Navbar e rodapé partilhados
├── _content/                     Conteúdo das páginas geradas
└── build.ps1                     Gera as páginas a partir de _partials + _content
```

## Ver o site localmente

```powershell
python -m http.server 4321 --directory site
```

Depois abrir <http://localhost:4321>.

## Editar

**Textos e secções** — editar diretamente o `.html` da página.

**Navbar ou rodapé** — editar `_partials/nav.html` ou `_partials/footer.html`
e correr o build (evita alterar 8 ficheiros à mão):

```powershell
powershell -ExecutionPolicy Bypass -File site\build.ps1
```

> O build **só regenera** as 5 páginas listadas no script. A `index.html`,
> `sobre.html` e `servicos.html` são editadas à mão — se alterar os partials,
> replique a alteração nessas três.

**Cores e tipografia** — tudo em variáveis CSS no topo do `css/styles.css`.
Mudar `--blue`, `--purple` ou `--bg` propaga para todo o site.

## Logótipo e ilustração

Os ficheiros em `assets/` foram derivados do logótipo original
(`photo_2026-07-20_14-03-09.jpg`, na raiz do projeto), com o fundo tornado
transparente para assentarem sobre qualquer cor. Todos usam
`image-rendering: pixelated` para os pixéis não ficarem esborratados.

A ilustração do hero (`hero-rios.svg`) mostra **dois rios que convergem num só
caudal** — a onda azul do Douro e, encaixada nela, a onda roxa do Arda — com os
**dois fundadores** em silhueta sobre o promontório. É SVG puro (rectângulos de
1 pixel), pelo que fica nítida em qualquer resolução e pesa ~40 KB.

Foi gerada por um script Python que desenha as ondas como espirais, replicando
a curvatura e as camadas de cor do logótipo. Se quiserem ajustar a composição
(posição das figuras, curvatura ou cor das ondas), o gerador está em
`_ferramentas/hero.py` — basta correr `python _ferramentas/hero.py`.

## Antes de publicar — substituir dados de exemplo

O site está construído mas tem conteúdo ilustrativo que **tem de ser
substituído por dados reais**:

| O quê | Onde |
|---|---|
| **Testemunhos** (nomes e citações inventados) | `index.html`, secção Testemunhos |
| **Projetos do portefólio** e resultados | `_content/portefolio.html` |
| **Estatísticas** (40+ projetos, 98%, etc.) | `index.html`, `_content/*.html` |
| **Nome do 2.º sócio** | `sobre.html`, secção Equipa |
| **Telefone** `+351 000 000 000` | `_content/contactos.html`, `_partials/footer.html` |
| **Morada completa** e mapa incorporado | `_content/contactos.html` |
| **Artigos do blog** | `_content/blog.html` |
| **Preços dos planos** | `servicos.html` |

⚠️ Publicar testemunhos ou resultados inventados como se fossem reais é
publicidade enganosa. Substitua-os ou remova as secções até ter casos reais.

## Formulários

O formulário de contacto e a newsletter estão em **modo demonstração** — validam
e mostram mensagem de sucesso, mas não enviam nada. Para os ligar, substituir o
bloco `form[data-demo-form]` em `js/main.js` por um `fetch()` para o serviço
escolhido (Formspree, Netlify Forms, ou o endpoint próprio).

Se alojarem no Netlify, basta adicionar `netlify` ao `<form>` e o envio passa a
funcionar sem código.

## Publicar

1. Registar o domínio (`2rivr.pt`).
2. Arrastar a pasta `site/` para <https://app.netlify.com/drop> — fica online em segundos.
3. Ligar o domínio nas definições do Netlify e apontar o DNS no registrar.

Alternativas equivalentes: Cloudflare Pages ou Vercel.

## Notas técnicas

- **Acessibilidade** — skip link, `aria-expanded` nos elementos interativos,
  labels em todos os campos, foco visível, respeita `prefers-reduced-motion`.
- **SEO** — títulos e descrições por página, Open Graph, canonical, JSON-LD
  (`ProfessionalService`) na home, um único `<h1>` por página.
- **Resiliência** — o conteúdo está visível por omissão; as animações de scroll
  só se aplicam quando há JavaScript (classe `.js` no `<html>`). Se o
  `main.js` falhar, o site continua legível.
- **Performance** — os halos de fundo usam `radial-gradient` em vez de
  `filter: blur()`, que causava perda de fluidez no scroll.
