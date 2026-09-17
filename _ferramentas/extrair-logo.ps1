Add-Type -AssemblyName System.Drawing

$src = "C:\Projetos\Coelho\photo_2026-07-20_14-03-09.jpg"
$outDir = "C:\Projetos\Coelho\site\assets"

$bmp = New-Object System.Drawing.Bitmap $src
$W = $bmp.Width; $H = $bmp.Height

# --- 1. Perfil de linhas: quantos pixeis "com conteudo" por linha ---
$limiar = 42   # distancia ao fundo para contar como conteudo
$linhas = New-Object int[] $H
for ($y = 0; $y -lt $H; $y++) {
  $n = 0
  for ($x = 0; $x -lt $W; $x += 2) {
    $c = $bmp.GetPixel($x, $y)
    if (($c.R + $c.G + $c.B) -gt $limiar) { $n++ }
  }
  $linhas[$y] = $n
}

# Encontrar bandas contiguas de conteudo (separadas por >12 linhas vazias)
$bandas = @(); $inicio = -1; $vazias = 0
for ($y = 0; $y -lt $H; $y++) {
  if ($linhas[$y] -gt 2) {
    if ($inicio -lt 0) { $inicio = $y }
    $vazias = 0
  } else {
    if ($inicio -ge 0) {
      $vazias++
      if ($vazias -gt 12) { $bandas += ,@($inicio, ($y - $vazias)); $inicio = -1; $vazias = 0 }
    }
  }
}
if ($inicio -ge 0) { $bandas += ,@($inicio, ($H - 1)) }

Write-Output "Bandas verticais encontradas:"
foreach ($b in $bandas) { Write-Output "  y $($b[0]) -> $($b[1])  (altura $($b[1]-$b[0]))" }

# --- 2. Para cada banda, limites horizontais ---
function Get-LimitesX($y0, $y1) {
  $minX = $W; $maxX = 0
  for ($y = $y0; $y -le $y1; $y += 2) {
    for ($x = 0; $x -lt $W; $x++) {
      $c = $bmp.GetPixel($x, $y)
      if (($c.R + $c.G + $c.B) -gt $limiar) {
        if ($x -lt $minX) { $minX = $x }
        if ($x -gt $maxX) { $maxX = $x }
      }
    }
  }
  return @($minX, $maxX)
}

$caixas = @()
foreach ($b in $bandas) {
  $lx = Get-LimitesX $b[0] $b[1]
  $caixas += ,@($lx[0], $b[0], $lx[1], $b[1])
  Write-Output "  caixa: x $($lx[0])-$($lx[1])  y $($b[0])-$($b[1])"
}

# --- 3. Recortar com fundo transparente ---
function Exportar($x0, $y0, $x1, $y1, $nome, $margem) {
  $x0 = [Math]::Max(0, $x0 - $margem); $y0 = [Math]::Max(0, $y0 - $margem)
  $x1 = [Math]::Min($W - 1, $x1 + $margem); $y1 = [Math]::Min($H - 1, $y1 + $margem)
  $w = $x1 - $x0 + 1; $h = $y1 - $y0 + 1
  $out = New-Object System.Drawing.Bitmap($w, $h, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  for ($y = 0; $y -lt $h; $y++) {
    for ($x = 0; $x -lt $w; $x++) {
      $c = $bmp.GetPixel($x0 + $x, $y0 + $y)
      $soma = $c.R + $c.G + $c.B
      if ($soma -le 30) {
        $out.SetPixel($x, $y, [System.Drawing.Color]::FromArgb(0, 0, 0, 0))
      } elseif ($soma -lt 96) {
        # borda suave -> alfa proporcional, mantendo a cor
        $a = [int](($soma - 30) * 255 / 66)
        $out.SetPixel($x, $y, [System.Drawing.Color]::FromArgb($a, $c.R, $c.G, $c.B))
      } else {
        $out.SetPixel($x, $y, [System.Drawing.Color]::FromArgb(255, $c.R, $c.G, $c.B))
      }
    }
  }
  $caminho = Join-Path $outDir $nome
  $out.Save($caminho, [System.Drawing.Imaging.ImageFormat]::Png)
  Write-Output "  guardado: $nome  ($w x $h)"
  $out.Dispose()
}

if ($caixas.Count -ge 1) { Exportar $caixas[0][0] $caixas[0][1] $caixas[0][2] $caixas[0][3] "logo-mark.png" 8 }
if ($caixas.Count -ge 2) { Exportar $caixas[1][0] $caixas[1][1] $caixas[1][2] $caixas[1][3] "logo-wordmark.png" 6 }

# Logo completo (todas as bandas juntas)
$tx0 = ($caixas | ForEach-Object { $_[0] } | Measure-Object -Minimum).Minimum
$ty0 = ($caixas | ForEach-Object { $_[1] } | Measure-Object -Minimum).Minimum
$tx1 = ($caixas | ForEach-Object { $_[2] } | Measure-Object -Maximum).Maximum
$ty1 = ($caixas | ForEach-Object { $_[3] } | Measure-Object -Maximum).Maximum
Exportar $tx0 $ty0 $tx1 $ty1 "logo-full.png" 14

$bmp.Dispose()
Write-Output "Concluido."
