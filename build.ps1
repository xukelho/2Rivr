# ============================================================
#  2Rivr — Build do site
#  Junta _partials\nav.html + _partials\footer.html ao conteudo
#  de cada pagina em _content\ e gera o HTML final na raiz.
#
#  Uso:  powershell -ExecutionPolicy Bypass -File build.ps1
#
#  As paginas geradas sao HTML estatico puro — nao precisam
#  deste script para funcionar. Ele so evita ter de editar a
#  navbar em 8 ficheiros de cada vez.
# ============================================================

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $MyInvocation.MyCommand.Path

$nav    = Get-Content "$root\_partials\nav.html"    -Raw -Encoding UTF8
$footer = Get-Content "$root\_partials\footer.html" -Raw -Encoding UTF8

# Paginas a gerar: ficheiro -> @{ titulo; descricao; navAtiva }
$paginas = @{
  "portefolio" = @{
    title = "Portefólio — 2Rivr"
    desc  = "Projetos de desenvolvimento web, software, SEO e campanhas pagas. Veja o trabalho da 2Rivr e os resultados alcançados."
    nav   = "portefolio.html"
  }
  "marketing-digital" = @{
    title = "Marketing Digital — 2Rivr"
    desc  = "SEO, Google Ads, Meta Ads, redes sociais, branding, email marketing e analytics. Marketing digital com retorno medido."
    nav   = "marketing-digital.html"
  }
  "solucoes-informaticas" = @{
    title = "Soluções Informáticas — 2Rivr"
    desc  = "Desenvolvimento web e de software, apps, cloud, redes, cibersegurança, backups, IA e automação de processos."
    nav   = "solucoes-informaticas.html"
  }
  "blog" = @{
    title = "Blog — 2Rivr"
    desc  = "Artigos práticos sobre marketing digital, desenvolvimento web, cibersegurança e transformação digital para empresas."
    nav   = "blog.html"
  }
  "contactos" = @{
    title = "Contactos — 2Rivr"
    desc  = "Fale connosco. Diagnóstico gratuito, resposta em 24 horas. Castelo de Paiva, Portugal."
    nav   = "contactos.html"
  }
}

foreach ($nome in $paginas.Keys) {
  $meta = $paginas[$nome]
  $conteudo = Get-Content "$root\_content\$nome.html" -Raw -Encoding UTF8

  # Marcar o link ativo na navbar desta pagina
  $navPagina = $nav -replace [regex]::Escape("href=`"$($meta.nav)`" class=`"nav-link`""), "href=`"$($meta.nav)`" class=`"nav-link active`""

  $saida = @"
<!DOCTYPE html>
<html lang="pt-PT">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>$($meta.title)</title>
<meta name="description" content="$($meta.desc)">
<link rel="canonical" href="https://2rivr.pt/$nome.html">
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_PT">
<meta property="og:site_name" content="2Rivr">
<meta property="og:title" content="$($meta.title)">
<meta property="og:description" content="$($meta.desc)">
<meta property="og:url" content="https://2rivr.pt/$nome.html">
<meta property="og:image" content="https://2rivr.pt/assets/logo-full.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#070b19">
<link rel="icon" href="assets/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@500;700;800&family=Inter:wght@400;500;600&display=swap">
<link rel="stylesheet" href="css/styles.css">
<script>document.documentElement.classList.add("js");</script>
</head>
<body>
<a class="skip-link" href="#main">Saltar para o conteúdo</a>

$navPagina

<main id="main">
$conteudo
</main>

$footer

<script src="js/main.js" defer></script>
</body>
</html>
"@

  Set-Content "$root\$nome.html" $saida -Encoding UTF8 -NoNewline
  Write-Output "  gerado: $nome.html"
}

Write-Output ""
Write-Output "Build concluido."
