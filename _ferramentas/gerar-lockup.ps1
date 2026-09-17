Add-Type -AssemblyName System.Drawing

$dir = "C:\Projetos\Coelho\site\assets"
$mark = [System.Drawing.Image]::FromFile("$dir\logo-mark.png")
$word = [System.Drawing.Image]::FromFile("$dir\logo-wordmark.png")

# Alturas alvo do lockup horizontal
$hMark = 200
$hWord = 84
$gap   = 30

$wMark = [int]($hMark * $mark.Width / $mark.Height)
$wWord = [int]($hWord * $word.Width / $word.Height)

$W = $wMark + $gap + $wWord
$H = $hMark

$out = New-Object System.Drawing.Bitmap($W, $H, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$g = [System.Drawing.Graphics]::FromImage($out)
$g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g.PixelOffsetMode   = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
$g.Clear([System.Drawing.Color]::Transparent)

$g.DrawImage($mark, 0, 0, $wMark, $hMark)
$g.DrawImage($word, ($wMark + $gap), [int](($H - $hWord) / 2), $wWord, $hWord)

$g.Dispose()
$out.Save("$dir\logo-lockup.png", [System.Drawing.Imaging.ImageFormat]::Png)
Write-Output "logo-lockup.png  ($W x $H)"

$out.Dispose(); $mark.Dispose(); $word.Dispose()

# Favicon quadrado a partir da marca
$mark2 = [System.Drawing.Image]::FromFile("$dir\logo-mark.png")
$fav = New-Object System.Drawing.Bitmap(256, 256, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$g2 = [System.Drawing.Graphics]::FromImage($fav)
$g2.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g2.Clear([System.Drawing.Color]::Transparent)
$escala = [Math]::Min(236.0 / $mark2.Width, 236.0 / $mark2.Height)
$fw = [int]($mark2.Width * $escala); $fh = [int]($mark2.Height * $escala)
$g2.DrawImage($mark2, [int]((256 - $fw) / 2), [int]((256 - $fh) / 2), $fw, $fh)
$g2.Dispose()
$fav.Save("$dir\favicon.png", [System.Drawing.Imaging.ImageFormat]::Png)
Write-Output "favicon.png  (256 x 256)"
$fav.Dispose(); $mark2.Dispose()
