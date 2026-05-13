# Builds card showcase HTML (decade grid + front/back pairs) from assets/img/<Subfolder>.
# Pairing: prefers base + "s" + ext (e.g. 78.jpg / 78s.jpg); leftover files pair consecutively.
# By default includes ALL pairs in the folder (like generate-gallery-from-folder.ps1 for Illustration).
# Remainder after full decades of 10 uses .card-grid-decade--tail (auto-fill grid).
#
# Card assets live under assets/img/Graphic/<series> (see $Batch below).
#
#   .\scripts\generate-card-showcase.ps1 -All
#   .\scripts\generate-card-showcase.ps1 -HtmlFile "projects\vietnam-card.html" -Subfolder "Graphic\Vietnam Card"
#   .\scripts\generate-card-showcase.ps1 -HtmlFile "projects\vietnam-card.html" -MaxPairs 40   # optional cap
#
param(
  [string]$HtmlFile = "",
  [string]$Subfolder = "Graphic\Vietnam Card",
  [int]$MaxPairs = 0,
  [int]$SkipPairs = 0,
  [switch]$All,
  [switch]$DryRun
)

function Escape-Html([string]$s) {
  if ($null -eq $s) { return "" }
  return ($s -replace '&', '&amp;' -replace '<', '&lt;' -replace '>', '&gt;' -replace '"', '&quot;')
}

# Caption: drop first token before first space ("A5 HAI" -> "HAI"). No space -> unchanged.
function Get-CardCaptionDisplay([string]$label) {
  if ($null -eq $label) { return "" }
  $t = $label.Trim()
  if ($t.Length -eq 0) { return "" }
  $i = $t.IndexOf(' ')
  if ($i -ge 0 -and $i -lt $t.Length - 1) {
    return $t.Substring($i + 1).TrimStart()
  }
  return $t
}

# Natural sort: a1, a2, … a9, a10 (not a1, a10, a2…)
function Get-FileNameNaturalSortKey([string]$name) {
  if ($null -eq $name) { return "" }
  return [regex]::Replace($name.ToLowerInvariant(), '\d+', { param($m) $m.Value.PadLeft(12, '0') })
}

function Get-HtmlImgSrcForCardFile {
  param(
    [Parameter(Mandatory = $true)][string]$FolderUnderAssetsImg,
    [Parameter(Mandatory = $true)][string]$FileName
  )
  $norm = ($FolderUnderAssetsImg -replace "\\", "/").Trim("/")
  $folderEnc = ($norm -split "/" | ForEach-Object { [Uri]::EscapeDataString($_) }) -join "/"
  $fileEnc = [Uri]::EscapeDataString($FileName)
  return "../assets/img/$folderEnc/$fileEnc"
}

function Get-CardPairs {
  param([string]$ImgDir)

  $extOk = @(".jpg", ".jpeg", ".png", ".gif", ".webp", ".svg", ".avif")
  $files = @(Get-ChildItem -LiteralPath $ImgDir -File -ErrorAction Stop |
    Where-Object { $extOk -contains $_.Extension.ToLowerInvariant() } |
    Sort-Object { Get-FileNameNaturalSortKey $_.Name })

  $used = @{}
  $pairs = New-Object System.Collections.Generic.List[object]

  foreach ($f in $files) {
    if ($used.ContainsKey($f.Name)) { continue }
    $base = [IO.Path]::GetFileNameWithoutExtension($f.Name)
    $ext = $f.Extension
    foreach ($suffix in @("s", "S")) {
      $backName = $base + $suffix + $ext
      $backPath = Join-Path $ImgDir $backName
      if (Test-Path -LiteralPath $backPath) {
        $pairs.Add([PSCustomObject]@{
            Front = $f.Name
            Back  = $backName
            Label = $base
          })
        $used[$f.Name] = $true
        $used[$backName] = $true
        break
      }
    }
  }

  $remaining = foreach ($f in $files) {
    if (-not $used.ContainsKey($f.Name)) { $f }
  }

  for ($i = 0; $i -lt $remaining.Count; $i += 2) {
    if ($i + 1 -ge $remaining.Count) {
      $solo = $remaining[$i]
      $pairs.Add([PSCustomObject]@{
          Front = $solo.Name
          Back  = $solo.Name
          Label = [IO.Path]::GetFileNameWithoutExtension($solo.Name)
        })
      break
    }
    $a = $remaining[$i]
    $b = $remaining[$i + 1]
    $pairs.Add([PSCustomObject]@{
        Front = $a.Name
        Back  = $b.Name
        Label = [IO.Path]::GetFileNameWithoutExtension($a.Name)
      })
  }

  return $pairs
}

function Build-DecadeSection {
  param(
    [object[]]$PairSlice,
    [string]$Subfolder
  )

  $lines = New-Object System.Collections.Generic.List[string]
  $idx = 0
  foreach ($p in $PairSlice) {
    $idx++
    $srcF = Get-HtmlImgSrcForCardFile -FolderUnderAssetsImg $Subfolder -FileName $p.Front
    $srcB = Get-HtmlImgSrcForCardFile -FolderUnderAssetsImg $Subfolder -FileName $p.Back
    $displayLabel = Get-CardCaptionDisplay $p.Label
    $labelEsc = Escape-Html $displayLabel
    $lines.Add(@"
            <article class="card-tile" data-card-tile tabindex="0" role="button" aria-label="View $labelEsc">
              <div class="card-tile__glass">
                <div class="card-tile__flip">
                  <div class="card-tile__face card-tile__face--front">
                    <div class="card-tile__media"><img src="$srcF" alt="" loading="lazy" decoding="async" /></div>
                  </div>
                  <div class="card-tile__face card-tile__face--back">
                    <div class="card-tile__media"><img src="$srcB" alt="" loading="lazy" decoding="async" /></div>
                  </div>
                </div>
                <p class="card-tile__caption">$labelEsc</p>
              </div>
            </article>
"@)
  }
  return ($lines -join "`n")
}

function Build-FullShowcaseHtml {
  param(
    [object[]]$Pairs,
    [string]$Subfolder,
    [string]$AriaLabel
  )

  $decades = New-Object System.Collections.Generic.List[string]
  $off = 0
  while ($off + 10 -le $Pairs.Count) {
    $slice = @($Pairs[$off..($off + 9)])
    $inner = Build-DecadeSection -PairSlice $slice -Subfolder $Subfolder
    $decades.Add(@"
          <div class="card-grid-decade" aria-hidden="false">
$inner
          </div>
"@)
    $off += 10
  }
  if ($off -lt $Pairs.Count) {
    $slice = @($Pairs[$off..($Pairs.Count - 1)])
    $inner = Build-DecadeSection -PairSlice $slice -Subfolder $Subfolder
    $decades.Add(@"
          <div class="card-grid-decade card-grid-decade--tail" aria-hidden="false">
$inner
          </div>
"@)
  }

  $decadesJoined = $decades -join "`n"
  $ariaEsc = Escape-Html $AriaLabel

  return @"
        <!-- Gallery: card showcase (generate-card-showcase.ps1) -->
        <section class="pd-section card-showcase-section" id="pd-gallery" data-label="Gallery" data-reveal>
          <div class="card-showcase" aria-label="$ariaEsc">
$decadesJoined
          </div>
        </section>
"@
}

function Update-OneHtml {
  param(
    [string]$HtmlPath,
    [string]$Subfolder,
    [string]$AriaLabel,
    [int]$MaxPairs,
    [int]$SkipPairs
  )

  if (-not (Test-Path -LiteralPath $HtmlPath)) {
    Write-Warning "Skip (missing): $HtmlPath"
    return
  }

  $imgDir = Join-Path $root "assets\img\$Subfolder"
  if (-not (Test-Path -LiteralPath $imgDir)) {
    Write-Warning "Skip (no folder): $imgDir"
    return
  }

  if (-not $AriaLabel) {
    $AriaLabel = [IO.Path]::GetFileNameWithoutExtension($HtmlPath) + " cards"
  }

  $allPairs = @(Get-CardPairs -ImgDir $imgDir)
  if ($MaxPairs -gt 0) {
    $pairs = @($allPairs | Select-Object -Skip $SkipPairs -First $MaxPairs)
  }
  else {
    $pairs = @($allPairs | Select-Object -Skip $SkipPairs)
  }
  if ($pairs.Count -lt 1) {
    Write-Warning "No card pairs in $imgDir (after skip $SkipPairs). Skip $HtmlPath"
    return
  }

  $sectionHtml = (Build-FullShowcaseHtml -Pairs $pairs -Subfolder $Subfolder -AriaLabel $AriaLabel).TrimEnd()
  $raw = [IO.File]::ReadAllText($HtmlPath)

  if ($raw -notmatch 'card-showcase:generated:start') {
    Write-Warning "No card-showcase markers in $HtmlPath"
    return
  }

  $wrapped = "<!-- card-showcase:generated:start -->`r`n$sectionHtml`r`n        <!-- card-showcase:generated:end -->"
  $raw2 = [regex]::Replace(
    $raw,
    '(?s)<!--\s*card-showcase:generated:start\s*-->.*?<!--\s*card-showcase:generated:end\s*-->',
    $wrapped,
    [System.Text.RegularExpressions.RegexOptions]::None
  )

  if ($raw2 -eq $raw) {
    Write-Warning "Marker replace failed: $HtmlPath"
    return
  }

  if ($DryRun) {
    Write-Host "---- $HtmlPath ($($pairs.Count) cards) ----"
    Write-Host $sectionHtml
    return
  }

  $utf8 = New-Object System.Text.UTF8Encoding $false
  [IO.File]::WriteAllText($HtmlPath, $raw2, $utf8)
  $fullDecades = [Math]::Floor($pairs.Count / 10)
  $tail = $pairs.Count % 10
  $tailMsg = if ($tail -gt 0) { " + $tail tail" } else { "" }
  Write-Host "OK $HtmlPath ($($pairs.Count) cards: $fullDecades full decade(s)$tailMsg)"
}

$root = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)

# folder = path under assets/img (Windows backslashes OK)
$Batch = @(
  @{ rel = "projects\world-cup-26-collection.html";   folder = "Graphic\World Cup 26 Collection";   skip = 0; aria = "World Cup 26 Collection gallery" }
  @{ rel = "projects\vietnam-card.html";              folder = "Graphic\Vietnam Card";                 skip = 0; aria = "Vietnam card gallery" }
  @{ rel = "projects\game-card-design.html";          folder = "Graphic\Game Card Design";            skip = 0; aria = "Game card gallery" }
  @{ rel = "projects\football-star-card.html";        folder = "Graphic\Football Star Card";          skip = 0; aria = "Football star card gallery" }
  @{ rel = "projects\football-legend-card.html";     folder = "Graphic\AllStar";                       skip = 0; aria = "Football legend card gallery" }
  @{ rel = "projects\ambition-football-card.html";   folder = "Graphic\Ambition Football Card";       skip = 0; aria = "Ambition football card gallery" }
  @{ rel = "projects\breakthrough-football-card.html"; folder = "Graphic\Breakthrough Football Card";   skip = 0; aria = "Breakthrough football card gallery" }
  @{ rel = "projects\vleague-card.html";             folder = "Graphic\VLeague Card";                 skip = 0; aria = "V.League card gallery" }
  @{ rel = "projects\collectibles-card-design.html"; folder = "Graphic\Collectibles Card Design";     skip = 0; aria = "Collectibles card gallery" }
)

if ($All) {
  foreach ($b in $Batch) {
    $hp = Join-Path $root $b.rel
    Update-OneHtml -HtmlPath $hp -Subfolder $b.folder -AriaLabel $b.aria -MaxPairs $MaxPairs -SkipPairs $b.skip
  }
  exit 0
}

if (-not $HtmlFile) {
  Write-Host @'
Usage:
  .\scripts\generate-card-showcase.ps1 -All
  .\scripts\generate-card-showcase.ps1 -HtmlFile "projects\vietnam-card.html" -Subfolder "Graphic\Vietnam Card"
  .\scripts\generate-card-showcase.ps1 -HtmlFile "projects\vietnam-card.html" -MaxPairs 50 -SkipPairs 0   # cap count
'@
  exit 1
}

$hp = $HtmlFile
if (-not [IO.Path]::IsPathRooted($hp)) { $hp = Join-Path $root $HtmlFile }
Update-OneHtml -HtmlPath $hp -Subfolder $Subfolder -AriaLabel "" -MaxPairs $MaxPairs -SkipPairs $SkipPairs
