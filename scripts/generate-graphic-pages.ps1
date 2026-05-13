$projects = @(
  @{ slug = "l7-design"; title = "L7 Design"; img = "L7.png"; tags = @("Branding", "Visual", "Identity"); desc = "Brand-forward graphic exploration for the L7 Design series: layout, color, and visual rhythm." }
  @{ slug = "poster-design"; title = "Poster Design"; img = "Poster.png"; tags = @("Poster", "Print", "Typography"); desc = "Poster compositions balancing bold type, imagery, and hierarchy for campaigns and events." }
  @{ slug = "world-cup-26-collection"; title = "World Cup 26 Collection"; img = "WC26.png"; tags = @("Sports", "Collection", "Campaign"); desc = "A themed visual collection celebrating World Cup 2026: energy, motion, and fan culture." }
  @{ slug = "vietnam-card"; title = "Vietnam Card"; img = "VN.png"; tags = @("Card", "Collectible", "National"); desc = "Trading-card style artwork spotlighting Vietnam football and national pride." }
  @{ slug = "logo-design"; title = "Logo Design"; img = "Logo.png"; tags = @("Logo", "Identity", "Mark"); desc = "Logo studies and marks focused on clarity, memorability, and scalable geometry." }
  @{ slug = "artwork"; title = "Artwork"; img = "Artwork.png"; tags = @("Artwork", "Digital", "Composition"); desc = "Original artwork pieces exploring color, form, and narrative in static media." }
  @{ slug = "illustration"; title = "Illustration"; img = "Illustration.png"; tags = @("Illustration", "Character", "Style"); desc = "Illustration work with expressive linework, shading, and character-driven scenes." }
  @{ slug = "sbb-design"; title = "SBB Design"; img = "SBB.png"; tags = @("Branding", "Layout", "Visual"); desc = "Graphic system and visuals for SBB: consistent grids, type, and brand accents." }
  @{ slug = "banner"; title = "Banner"; img = "Banner.png"; tags = @("Banner", "Web", "Campaign"); desc = "Web and social banner sets built for fast readability and strong focal points." }
  @{ slug = "game-card-design"; title = "Game Card Design"; img = "GameCard.png"; tags = @("Game", "Card", "UI"); desc = "Game card frames and templates: rarity tiers, stats blocks, and frame treatments." }
  @{ slug = "football-star-card"; title = "Football Star Card"; img = "FootballStar.png"; tags = @("Football", "Star", "Card"); desc = "Star-player card designs with premium finishes and athletic energy." }
  @{ slug = "football-legend-card"; title = "Football Legend Card"; img = "FootballLegend.png"; tags = @("Football", "Legend", "Heritage"); desc = "Legend editions honoring iconic careers: typography and trophy-era aesthetics." }
  @{ slug = "ambition-football-card"; title = "Ambition Football Card"; img = "AmbitionFootball.png"; tags = @("Football", "Collectible", "Series"); desc = "Ambition series card visuals: bold frames and collectible-grade presentation." }
  @{ slug = "breakthrough-football-card"; title = "Breakthrough Football Card"; img = "BreakthroughFootball.png"; tags = @("Football", "Breakthrough", "Edition"); desc = "Breakthrough edition cards highlighting emerging talent and breakout moments." }
  @{ slug = "vleague-card"; title = "VLeague Card"; img = "VLeague.png"; tags = @("V.League", "Football", "Card"); desc = "V.League themed cards: club colors, badges, and local football culture." }
  @{ slug = "collectibles-card-design"; title = "Collectibles Card Design"; img = "CollectiblesCard.png"; tags = @("Collectibles", "Card", "Premium"); desc = "Premium collectible card layouts: foil-ready frames and limited-run variants." }
  @{ slug = "qtable-design"; title = "Qtable Design"; img = "QTable-design.png"; tags = @("Product", "Graphic", "Brand"); desc = "Graphic design work for Qtable: visuals aligned with product and brand story." }
  @{ slug = "skyllecta-design"; title = "Skyllecta Design"; img = "Skyllecta.png"; tags = @("Brand", "Visual", "Campaign"); desc = "Skyllecta design explorations: identity touches, marketing graphics, and layout." }
)

# Masonry gallery template in _graphic-gallery-sample.inc.html. After changing images, run:
#   .\scripts\generate-gallery-from-folder.ps1 -All
$gallerySlugs = @(
  "l7-design", "poster-design", "logo-design", "artwork", "sbb-design", "banner", "qtable-design", "skyllecta-design"
)

function Escape-Html([string]$s) {
  if ($null -eq $s) { return "" }
  return $s.Replace("&", "&amp;").Replace("<", "&lt;").Replace(">", "&gt;").Replace('"', "&quot;")
}

$root = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
Set-Location $root

foreach ($p in $projects) {
  $tagsHtml = ($p.tags | ForEach-Object { "            <span class=`"pd-tag`">$(Escape-Html $_)</span>" }) -join "`n"
  $fn = Join-Path $root "projects\$($p.slug).html"
  $titleEsc = Escape-Html $p.title
  $descEsc = Escape-Html $p.desc

  $galleryBlock = ""
  if ($gallerySlugs -contains $p.slug) {
    $tplPath = Join-Path $root "scripts\_graphic-gallery-sample.inc.html"
    $tpl = [System.IO.File]::ReadAllText($tplPath)
    $folderName = switch ($p.slug) {
      "artwork" { "Artwork" }
      "l7-design" { "L7 Design" }
      "poster-design" { "Poster Design" }
      "logo-design" { "Logo Design" }
      "sbb-design" { "SBB Design" }
      "banner" { "Banner" }
      "qtable-design" { "Qtable Design" }
      "skyllecta-design" { "Skyllecta Design" }
      default { "Illustration" }
    }
    $folderSeg = (($folderName -split '[\\/]' | ForEach-Object { $_.Trim() } | Where-Object { $_ }) | ForEach-Object { [Uri]::EscapeDataString($_) }) -join '/'
    $galleryPrefix = "../assets/img/Graphic/$folderSeg/"
    $galleryBlock = "`n" + $tpl.Replace("__ARIA__", "$titleEsc gallery").Replace("../assets/img/Illustration/", $galleryPrefix).TrimEnd()
  }

  $content = @"
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <link rel="icon" href="../assets/favicon.svg" type="image/svg+xml" />
  <title>$titleEsc - da'Koj</title>
  <meta name="description" content="$descEsc" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Poppins:wght@600&family=Plus+Jakarta+Sans:wght@500;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="../assets/css/main.css" />
</head>
<body>

  <header class="site-header" data-include="../components/header-inner.html"></header>
  <nav class="pd-progress" aria-label="Section navigation"></nav>

  <main class="pd-page pd-page--graphic">
    <div class="container">
      <div class="pd-article">

        <section class="pd-hero" id="pd-hero" data-label="Overview" data-reveal>
          <div class="pd-tags pd-tags--center" data-reveal-stagger>
$tagsHtml
          </div>
          <div class="pd-hero__text">
            <h1 class="pd-hero__title">$titleEsc</h1>
            <p class="pd-hero__lead">$descEsc</p>
          </div>
        </section>$galleryBlock

      </div>
    </div>
  </main>

  <div class="pd-lightbox" role="dialog" aria-modal="true" aria-label="Image preview">
    <button class="pd-lightbox__close" aria-label="Close image preview">
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
        <path d="M1 1l16 16M17 1L1 17" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      </svg>
    </button>
    <img class="pd-lightbox__img" src="" alt="" />
  </div>

  <footer class="site-footer" data-include="../components/footer-inner.html"></footer>
  <div data-include="../components/backtotop.html"></div>
  <script type="module" src="../assets/js/layout-shell.js"></script>
  <script src="../assets/js/project-detail.js"></script>
</body>
</html>
"@

  $utf8NoBom = New-Object System.Text.UTF8Encoding $false
  [System.IO.File]::WriteAllText($fn, $content, $utf8NoBom)
  Write-Host "Wrote $fn"
}
