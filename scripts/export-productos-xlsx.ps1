param(
  [string]$ExcelPath = "C:\Users\alexf\Desktop\productos_detallados_completo.xlsx",
  [string]$HtmlPath = (Join-Path $PSScriptRoot "..\productos.html"),
  [string]$OutputPath = "",
  [string]$AuditHtmlPath = (Join-Path $PSScriptRoot "..\productos.html"),
  [string]$AuditDataPath = ""
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

function Remove-Diacritics {
  param([string]$Value)

  if ([string]::IsNullOrWhiteSpace($Value)) {
    return ""
  }

  $normalized = $Value.Normalize([Text.NormalizationForm]::FormD)
  $builder = New-Object System.Text.StringBuilder
  foreach ($char in $normalized.ToCharArray()) {
    if ([Globalization.CharUnicodeInfo]::GetUnicodeCategory($char) -ne [Globalization.UnicodeCategory]::NonSpacingMark) {
      [void]$builder.Append($char)
    }
  }

  return $builder.ToString()
}

function ConvertTo-Slug {
  param([string]$Value)

  $clean = Remove-Diacritics $Value
  $clean = $clean.ToLowerInvariant()
  $clean = [regex]::Replace($clean, "[^a-z0-9]+", "-")
  $clean = $clean.Trim("-")
  return $clean
}

function Normalize-Whitespace {
  param([string]$Value)

  if ($null -eq $Value) {
    return ""
  }

  $lines = $Value -split "\r?\n"
  $trimmed = foreach ($line in $lines) {
    ($line -replace "\s+", " ").Trim()
  }

  return ($trimmed -join "`n").Trim()
}

function Normalize-Category {
  param([string]$Value)

  $trimmed = Normalize-Whitespace $Value
  $order = 999
  $label = $trimmed

  if ($trimmed -match "^(\d+)\.\s*(.+)$") {
    $order = [int]$matches[1]
    $label = $matches[2].Trim()
  }

  return @{
    Order = $order
    Label = $label
  }
}

function Parse-Price {
  param([string]$Value)

  $text = Normalize-Whitespace $Value
  if ($text -match "([0-9]+(?:\.[0-9]+)?)") {
    return [double]::Parse($matches[1], [Globalization.CultureInfo]::InvariantCulture)
  }

  return 0.0
}

function Format-Price {
  param([double]$Value)

  return "S/ {0:N2}" -f $Value
}

function Split-DescriptionBlocks {
  param([string]$Value)

  $normalized = Normalize-Whitespace $Value
  if ([string]::IsNullOrWhiteSpace($normalized)) {
    return @()
  }

  $parts = $normalized -split "(?:\r?\n){2,}"
  $blocks = New-Object System.Collections.Generic.List[string]
  foreach ($part in $parts) {
    $rows = $part -split "\n"
    $cleanRows = @(foreach ($row in $rows) {
      $line = ($row -replace "\s+", " ").Trim()
      if (-not [string]::IsNullOrWhiteSpace($line)) {
        $line
      }
    })

    if ($cleanRows.Count -gt 0) {
      $blocks.Add(($cleanRows -join "`n"))
    }
  }

  return $blocks.ToArray()
}

function Get-DescriptionSummary {
  param([string[]]$Blocks)

  foreach ($block in @($Blocks)) {
    $lines = @($block -split "\n")
    foreach ($line in $lines) {
      $clean = $line.Trim()
      $ascii = (Remove-Diacritics $clean).ToLowerInvariant()
      if ([string]::IsNullOrWhiteSpace($clean)) {
        continue
      }
      $firstChar = $clean.Substring(0, 1)
      $firstCategory = [Globalization.CharUnicodeInfo]::GetUnicodeCategory($firstChar, 0)
      if ($clean.StartsWith("-") -or $clean.StartsWith("*") -or $firstCategory -in @(
        [Globalization.UnicodeCategory]::OtherSymbol,
        [Globalization.UnicodeCategory]::MathSymbol,
        [Globalization.UnicodeCategory]::ModifierSymbol,
        [Globalization.UnicodeCategory]::DashPunctuation
      )) {
        continue
      }
      if ($ascii -match "^(envio|talla|ideal para|incluye|beneficios)") {
        continue
      }

      if ($clean.Length -gt 140) {
        return ($clean.Substring(0, 137).TrimEnd() + "...")
      }

      return $clean
    }
  }

  if ($Blocks.Count -gt 0) {
    $fallback = (($Blocks[0] -replace "\n", " ") -replace "\s+", " ").Trim()
    if ($fallback.Length -gt 140) {
      return ($fallback.Substring(0, 137).TrimEnd() + "...")
    }
    return $fallback
  }

  return "Información detallada disponible en la vista rápida."
}

function Get-Highlights {
  param([string]$Value)

  $normalized = Normalize-Whitespace $Value
  $lines = $normalized -split "\n"
  $highlights = New-Object System.Collections.Generic.List[string]

  foreach ($line in $lines) {
    $clean = $line.Trim()
    if ([string]::IsNullOrWhiteSpace($clean)) {
      continue
    }

    $candidate = ""
    if ($clean.StartsWith("-") -or $clean.StartsWith("*")) {
      $candidate = $clean.Substring(1).Trim()
    } else {
      $firstChar = $clean.Substring(0, 1)
      $firstCategory = [Globalization.CharUnicodeInfo]::GetUnicodeCategory($firstChar, 0)
      if ($firstCategory -in @(
        [Globalization.UnicodeCategory]::OtherSymbol,
        [Globalization.UnicodeCategory]::MathSymbol,
        [Globalization.UnicodeCategory]::ModifierSymbol
      )) {
        $candidate = $clean.Substring(1).Trim()
      }
    }

    if ($candidate.Length -gt 0 -and -not $highlights.Contains($candidate)) {
      $highlights.Add($candidate)
    }

    if ($highlights.Count -ge 3) {
      break
    }
  }

  return $highlights.ToArray()
}

function Get-ImageForCategory {
  param([string]$Category)

  $slug = ConvertTo-Slug $Category
  if ($slug -like "*acupuntura*") { return "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200&q=80" }
  if ($slug -like "*ventosa*") { return "https://images.unsplash.com/photo-1611073616763-a4e6ce78b79e?auto=format&fit=crop&w=1200&q=80" }
  if ($slug -like "*fisioterapia*") { return "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&q=80" }
  if ($slug -like "*enfermer*") { return "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=1200&q=80" }
  if ($slug -like "*aromaterapia*") { return "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1200&q=80" }
  if ($slug -like "*ortopedia*") { return "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1200&q=80" }
  if ($slug -like "*laminas*") { return "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=1200&q=80" }
  if ($slug -like "*masaje*") { return "https://images.unsplash.com/photo-1519824145371-296894a0daa9?auto=format&fit=crop&w=1200&q=80" }
  if ($slug -like "*compresas*") { return "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80" }
  return "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1200&q=80"
}

function Get-ImageOverrideForProduct {
  param([string]$ProductName)

  switch ($ProductName) {
    "Lamina de Auriculoterapia 1" {
      return "https://static.wixstatic.com/media/3c52e9_3c95e6d41c944b2da8dc9d4cf7d6ef9e~mv2.png"
    }
    "Lamina de Auriculoterapia 2" {
      return "https://static.wixstatic.com/media/3c52e9_c6994db294984c3dbcae198f5c829a78~mv2.jpg"
    }
    "Lamina de Auriculoterapia 3" {
      return "https://static.wixstatic.com/media/3c52e9_1ead92ad542749af9ff0aa93adc7e15d~mv2.png"
    }
    "Lamina de Auriculoterapia 4" {
      return "https://static.wixstatic.com/media/3c52e9_b059a2f3ebf7449d94e6f2c63efbf611~mv2.png"
    }
  }

  $nameKey = ConvertTo-Slug $ProductName

  switch ($nameKey) {
    "electroacupuntor-portatil-sdz-iib" {
      return "https://static.wixstatic.com/media/3c52e9_ad1325ebc6274841a2966f17888bbbbe~mv2.jpeg"
    }
    "ventosas-faciales" {
      return "https://static.wixstatic.com/media/3c52e9_39ab85764d55436fa7dcf587d9ffaf17~mv2.avif"
    }
    "talonera-en-herradura" {
      return "https://static.wixstatic.com/media/3c52e9_c491d2d29c2f4d379dd06d4ee6b37df4~mv2.avif"
    }
    "ligas-cerradas" {
      return "https://static.wixstatic.com/media/3c52e9_18dc2d2deb204402a7f57e5f59526f37~mv2.avif"
    }
    "rodillera-de-doble-varilla" {
      return "https://static.wixstatic.com/media/3c52e9_16d05d5953c146649173f4da02c531ab~mv2.avif"
    }
    "aro-de-pilates" {
      return "https://static.wixstatic.com/media/3c52e9_c4c1cac15c6d4bebb464291c41d06b66~mv2.avif"
    }
    "bandas-elasticas-con-agarre" {
      return "https://static.wixstatic.com/media/3c52e9_e392b712c3e249aa8f16c643797cafc2~mv2.avif"
    }
    "digitopresor-triangular" {
      return "https://static.wixstatic.com/media/3c52e9_5d12f1573cfc48f4860327a6a66179b2~mv2.avif"
    }
    "gua-sha" {
      return "https://static.wixstatic.com/media/3c52e9_d1be5464957e4702b0935b4b3a536d38~mv2.jpeg"
    }
    "mini-ventosas-4-pzs" {
      return "https://static.wixstatic.com/media/3c52e9_64b67c925b5c46ccbe67fce3faff70d6~mv2.jpeg"
    }
    "almohadilla-codo-rodilla" {
      return "https://static.wixstatic.com/media/3c52e9_47bb0309877943828b81328fa318fa7e~mv2.avif"
    }
    "bandeja-de-acero" {
      return "https://static.wixstatic.com/media/3c52e9_6199445ff6a7452e801a4dcfd570c823~mv2.jpg"
    }
    "herramienta-miofascial" {
      return "https://static.wixstatic.com/media/3c52e9_4e9355b069284827aea4ff2a49a58c4d~mv2.jpg"
    }
    "kit-miofascial-x-3-pzs" {
      return "https://static.wixstatic.com/media/3c52e9_a6aa8d9858564896becbe257ed2dc026~mv2.jpeg"
    }
    "maqueta-oreja-18-cm" {
      return "https://static.wixstatic.com/media/3c52e9_22a590aa8fc04e26b99412a26e4e30a7~mv2.jpeg"
    }
    "roller-de-moxibustion" {
      return "https://static.wixstatic.com/media/3c52e9_6939ad69ddbb4ee78653d5696971cac6~mv2.jpeg"
    }
    "maqueta-de-manopuntura" {
      return "https://static.wixstatic.com/media/3c52e9_30d60359d4854926940388d49d942a84~mv2.jpeg"
    }
    "maqueta-de-reflexologia" {
      return "https://static.wixstatic.com/media/3c52e9_d6e7f92d85a44125a5023241125dba75~mv2.jpeg"
    }
    "linea-de-ventosaterapia" {
      return "https://static.wixstatic.com/media/3c52e9_d6ad03bef883483f9a4c14e0081d068e~mv2.jpeg"
    }
    "aceites-esenciales" {
      return "https://static.wixstatic.com/media/3c52e9_a0919f7fbbee45319d4ae03809ad4427~mv2.jpeg"
    }
    "arnica-y-romero-aceite-para-masaje" {
      return "https://static.wixstatic.com/media/3c52e9_39d4d75e57aa4ce3a6320805bec3c50d~mv2.png"
    }
    "lavanda-aceite-para-masajes" {
      return "https://static.wixstatic.com/media/3c52e9_749805bd29e246488e71571cccffa0cd~mv2.png"
    }
    "canela-aceite-para-masaje" {
      return "https://static.wixstatic.com/media/3c52e9_fa60bb9c0d97417688f3664aab2b8a25~mv2.png"
    }
    "rosa-lavanda-jazmin-mix-floral-aceite-para-masaje" {
      return "https://static.wixstatic.com/media/3c52e9_3b0c1b03d33b4343b007a52d52eee3c7~mv2.png"
    }
    "aceite-esencial-de-limon" {
      return "https://static.wixstatic.com/media/3c52e9_a23f58ad431141d4a694e33cdb010347~mv2.png"
    }
    "aceite-esencial-de-naranja" {
      return "https://static.wixstatic.com/media/3c52e9_9662f90de6a74e07992b46b47546e783~mv2.png"
    }
    "aceite-esencial-de-ylang-ylang" {
      return "https://static.wixstatic.com/media/3c52e9_dfa9550d55824b6eb230742694789efc~mv2.png"
    }
    "aceite-esencial-de-romero" {
      return "https://static.wixstatic.com/media/3c52e9_e6d6721030994e13a3561cb496276780~mv2.png"
    }
    "aceite-esencial-de-melissa" {
      return "https://static.wixstatic.com/media/3c52e9_ff15aef63630427ea715b165e95a0efe~mv2.png"
    }
    "aceite-esencial-de-menta" {
      return "https://static.wixstatic.com/media/3c52e9_5010b2b228d948e58e08d5725084f759~mv2.png"
    }
    "aceite-esencial-de-lavanda" {
      return "https://static.wixstatic.com/media/3c52e9_7b310f5f034140f29b2e43d33c5bcaf3~mv2.png"
    }
    "aceite-esencial-de-rosas" {
      return "https://static.wixstatic.com/media/3c52e9_e37adedbe5da47168e132226271b48d6~mv2.png"
    }
    "aceite-esencial-de-jazmin" {
      return "https://static.wixstatic.com/media/3c52e9_e37adedbe5da47168e132226271b48d6~mv2.png"
    }
    "aceite-esencial-de-lemongrass" {
      return "https://static.wixstatic.com/media/3c52e9_4371560f52cd4b879538a1422b1a196f~mv2.jpeg"
    }
    "aceite-esencial-de-cypress" {
      return "https://static.wixstatic.com/media/3c52e9_18c9d7b120c447a09167da7c114276bd~mv2.png"
    }
    "aceite-esencial-de-eucalipto" {
      return "https://static.wixstatic.com/media/3c52e9_55d79eaf04b6435d8cbf71d75d5633f6~mv2.jpeg"
    }
    "aceite-esencial-de-mandarina" {
      return "https://static.wixstatic.com/media/3c52e9_0108b1205326497bae2b1f2d67871d24~mv2.png"
    }
    "aceite-esencial-de-citronella" {
      return "https://static.wixstatic.com/media/3c52e9_432624a836aa4775b0d1de5bb20373fd~mv2.png"
    }
    "aceite-esencial-de-bergamota" {
      return "https://static.wixstatic.com/media/3c52e9_73130e9a978e4105aef1a06aebf71859~mv2.png"
    }
    "lapiz-de-reflexologia" {
      return "https://static.wixstatic.com/media/3c52e9_2fa285fbf77c4a1ba631fb3b0328182c~mv2.png"
    }
    "digitopresor-triangular-acrilico" {
      return "https://static.wixstatic.com/media/3c52e9_7bd2ea4c630a4ac7bdfccf4d888e2a03~mv2.png"
    }
    "digitopresor-thera-press" {
      return "https://static.wixstatic.com/media/3c52e9_dcfc2ad750bd4a96959d1c1926e38981~mv2.png"
    }
    "lapiz-digitopresor-de-reflexologia-acrilico" {
      return "https://static.wixstatic.com/media/3c52e9_5f842c952f6740a5a4d0744968b73dc0~mv2.png"
    }
    "piedras-calientes-x16u" {
      return "https://static.wixstatic.com/media/3c52e9_4559965aba494016add512a8a5f5caad~mv2.png"
    }
    "kit-de-ventosas-de-vidrio" {
      return "https://static.wixstatic.com/media/3c52e9_a175e9de61d447219d526cbbdf030e6e~mv2.png"
    }
    "piedras-calientes-20-pzs" {
      return "https://static.wixstatic.com/media/3c52e9_f52c636332e44f3186806b8fac8bdf2e~mv2.png"
    }
    "plantilla-de-memory-foam" {
      return "https://static.wixstatic.com/media/3c52e9_67e4a81aa9444ed2934e643fbc18ebca~mv2.png"
    }
    "almohada-viscoelastica" {
      return "https://static.wixstatic.com/media/3c52e9_e73e2b3b1c0843869ca50f2c9c82f60e~mv2.png"
    }
    "almohada-ortopedica-con-doble-curva" {
      return "https://static.wixstatic.com/media/3c52e9_484ec5dc64f44693a72e5866f5b8ffe9~mv2.png"
    }
    "traccionador-cervical" {
      return "https://static.wixstatic.com/media/3c52e9_b518f4288bda45c79ff4ccdfd2148fa7~mv2.png"
    }
    "ferula-en-gancho" {
      return "https://static.wixstatic.com/media/3c52e9_725e74bed033434da86859be48a1c91a~mv2.png"
    }
    "ferula-en-sandalia" {
      return "https://static.wixstatic.com/media/3c52e9_c44987bdeb5440548f692ddee51bb330~mv2.png"
    }
    "ferula-aluminio-4-varillas" {
      return "https://static.wixstatic.com/media/3c52e9_64109f7722b2462ca992fbe75d32a706~mv2.png"
    }
    "ferula-stack" {
      return "https://static.wixstatic.com/media/3c52e9_913e28f0bf754989bde87585821b2f13~mv2.png"
    }
    "ferula-en-resorte" {
      return "https://static.wixstatic.com/media/3c52e9_6e6ec531adfd42399e46d9719d656603~mv2.png"
    }
    "rodillera-de-varilla" {
      return "https://static.wixstatic.com/media/3c52e9_0776435acc014e7e889a3f09b62c4da5~mv2.png"
    }
    "rodillera-con-varilla-de-polietileno" {
      return "https://static.wixstatic.com/media/3c52e9_8bbe69ac3f024c07a0e216f30011d70e~mv2.png"
    }
    "compresa-de-semillas-modelo-guantes" {
      return "https://static.wixstatic.com/media/3c52e9_efde39c207e24f2dbbe6ad007229ab90~mv2.png"
    }
    "compresas-de-gel-frias" {
      return "https://static.wixstatic.com/media/3c52e9_926f4e267ea9477a98df2558b6c155c8~mv2.jpeg"
    }
    "compresas-de-semillas" {
      return "https://static.wixstatic.com/media/3c52e9_44624f6058b441eeb09520e4cc48c70d~mv2.png"
    }
    "kinesio-tape" {
      return "https://static.wixstatic.com/media/3c52e9_982d2a65bcc544d8a547be049ac63153~mv2.png"
    }
    "tacho-de-bioseguridad" {
      return "https://static.wixstatic.com/media/3c52e9_5a677d8718da4e96a1b79715d12bd680~mv2.png"
    }
    "gel-de-ecografia" {
      return "https://static.wixstatic.com/media/3c52e9_91d7b2212d85462ea1bbc5b171577113~mv2.png"
    }
    "lampara-infrarroja" {
      return "https://static.wixstatic.com/media/3c52e9_26b636781e0f4793a872db4cd5d93478~mv2.png"
    }
    "electrodos-5x9-pals" {
      return "https://static.wixstatic.com/media/3c52e9_26d353ed12064ea7a5b1d7763bfdf3d7~mv2.png"
    }
    "cables-para-tens-7000" {
      return "https://static.wixstatic.com/media/3c52e9_b09c03656db547a4a01a85a11a8c3621~mv2.png"
    }
    "tens-7000" {
      return "https://static.wixstatic.com/media/3c52e9_95a2e2b511b74535a59e2b7f720d0807~mv2.png"
    }
    "cocodrilos-de-electroacupuntura" {
      return "https://static.wixstatic.com/media/3c52e9_8f60b09dfacc44aba01c8ce5d46cc7ab~mv2.png"
    }
    "electroacupuntura-tekno-bio-body" {
      return "https://static.wixstatic.com/media/3c52e9_a4fe70eb7dc946bc9bab5f03ec89e323~mv2.png"
    }
    "lapiz-electroacupuntor-acu-doc" {
      return "https://static.wixstatic.com/media/3c52e9_0589d98dbc8747ff854e6e609299d9fd~mv2.jpeg"
    }
    "ligas-abiertas-x3" {
      return "https://static.wixstatic.com/media/3c52e9_4e5170c00e4e461aa4c32d5f45bd8733~mv2.png"
    }
    "total-gun-pistola-percutora" {
      return "https://static.wixstatic.com/media/3c52e9_7bf1831be2d64467b8664e8174d7a8e6~mv2.png"
    }
    "puntor-de-auriculoterapia" {
      return "https://static.wixstatic.com/media/3c52e9_07a84154690649289124507877d42506~mv2.png"
    }
    "puntor-retractil" {
      return "https://static.wixstatic.com/media/3c52e9_e2f88fc0d112437b93343cdf5c5c5347~mv2.png"
    }
    "aplicador-de-agujas" {
      return "https://static.wixstatic.com/media/3c52e9_9d5b831eb52446b9bbf33a7f3105de12~mv2.png"
    }
    "semillas-de-vaccaria" {
      return "https://static.wixstatic.com/media/3c52e9_2f36a2c1d65f43fe926768ddc3db4fdd~mv2.png"
    }
    "semilla-de-vaccaria" {
      return "https://static.wixstatic.com/media/3c52e9_2f36a2c1d65f43fe926768ddc3db4fdd~mv2.png"
    }
    "balines-decorativos-de-auriculoterapia" {
      return "https://static.wixstatic.com/media/3c52e9_6c320e329f18445bacb08e11471717ad~mv2.png"
    }
    "imanes-de-auriculoterapia" {
      return "https://static.wixstatic.com/media/3c52e9_148f654b9b284bab8cb5531c708e5c22~mv2.png"
    }
    "chinchetas-para-auriculoterapia" {
      return "https://static.wixstatic.com/media/3c52e9_6b5670b0d26348a9ad005c36b06a4847~mv2.png"
    }
    "balines-de-oro" {
      return "https://static.wixstatic.com/media/3c52e9_c6c4066b36034422bab93294f63db918~mv2.png"
    }
    "agujas-para-acupuntura" {
      return "https://static.wixstatic.com/media/3c52e9_841a810757b44485a864a8fa5d7b3a09~mv2.png"
    }
    "agujas-koreanas-x-caja-de-500-und" {
      return "https://static.wixstatic.com/media/3c52e9_f88f872c49404deea019412629bdde2a~mv2.png"
    }
    "tintura-de-benjui" {
      return "https://static.wixstatic.com/media/3c52e9_c19593023465489da9d0f7d0f33739dc~mv2.png"
    }
    "caja-de-moxibustion-2-moxas" {
      return "https://static.wixstatic.com/media/3c52e9_0989450d842441f89a8df69b15659e23~mv2.png"
    }
    "porta-moxa-de-acero-inoxidable" {
      return "https://static.wixstatic.com/media/3c52e9_66a2e7884d494deeb3ab8540e9297619~mv2.png"
    }
    "roller-jade" {
      return "https://static.wixstatic.com/media/3c52e9_1aa0e179bcaa4e2c8b7fcb8b479a9ebc~mv2.png"
    }
    "pipa-de-moxibustion" {
      return "https://static.wixstatic.com/media/3c52e9_7b027a1842b04a7e8fe0e46963a28b22~mv2.png"
    }
    "mini-moxas-para-aguja-caliente" {
      return "https://static.wixstatic.com/media/3c52e9_ec42c1a081824a7382e3618a9f4425f4~mv2.png"
    }
    "moxa-sin-humo" {
      return "https://static.wixstatic.com/media/3c52e9_7d7dbde83c6745ceade542418eb60994~mv2.jpeg"
    }
    "martillo-de-5-puntos" {
      return "https://static.wixstatic.com/media/3c52e9_52439e941359466f9d9290e042d2d2b1~mv2.png"
    }
    "balines-de-plata" {
      return "https://static.wixstatic.com/media/3c52e9_6ebe207f317f4fde8fdb901881fdb2dd~mv2.png"
    }
    "puros-de-moxa" {
      return "https://static.wixstatic.com/media/3c52e9_51c4b3381d004b818426b8cc5b21e8e9~mv2.png"
    }
    "herramientas-de-masaje" {
      return "https://static.wixstatic.com/media/3c52e9_63402635f80241e0bcc5209a59d1f7f4~mv2.jpeg"
    }
    "linea-de-compresas" {
      return "https://static.wixstatic.com/media/3c52e9_74af2a8c56ba4b0da3f4513adc6c66ed~mv2.jpeg"
    }
    "linea-de-fisioterapia" {
      return "https://static.wixstatic.com/media/3c52e9_3bb20aea94854f0c965d0523a38da7fe~mv2.jpeg"
    }
    "linea-de-aromaterapia-flores-de-bach" {
      return "https://static.wixstatic.com/media/3c52e9_09aefd954b594cdeba713362b66aebc5~mv2.jpeg"
    }
    "linea-de-auriculoterapia" {
      return "https://static.wixstatic.com/media/3c52e9_783b0e1a4f8e4fcbae8ed68821f27d33~mv2.jpeg"
    }
    "todo-en-agujas-de-acupuntura-y-moxibustion" {
      return "https://static.wixstatic.com/media/3c52e9_779365ebdaa545eeb90b4f790fdfba81~mv2.jpeg"
    }
    "lapiz-de-electroacupuntura" {
      return "https://static.wixstatic.com/media/3c52e9_cf54fd0413f04f4197423da07079fb3e~mv2.jpeg"
    }
    "caja-de-moxibustion-1-moxa" {
      return "https://static.wixstatic.com/media/3c52e9_293f0279a3b24498b5e4e3e88883cb51~mv2.jpg"
    }
    "lamina-de-reflexologia" {
      return "https://static.wixstatic.com/media/3c52e9_ba56c3e8ec884c8d8dead9ada6940275~mv2.png"
    }
    "lamina-de-auriculoterapia" {
      return "https://static.wixstatic.com/media/3c52e9_b059a2f3ebf7449d94e6f2c63efbf611~mv2.png"
    }
    "lamina-de-auriculoterapia-2" {
      return "https://static.wixstatic.com/media/3c52e9_3c95e6d41c944b2da8dc9d4cf7d6ef9e~mv2.png"
    }
    "lamina-de-auriculoterapia-3" {
      return "https://static.wixstatic.com/media/3c52e9_b059a2f3ebf7449d94e6f2c63efbf611~mv2.png"
    }
    "lamina-auriculoterapia-topografica" {
      return "https://static.wixstatic.com/media/3c52e9_151567de3e09494b8702959595b10d91~mv2.png"
    }
    "lamina-auriculoterapia" {
      return "https://static.wixstatic.com/media/3c52e9_3c95e6d41c944b2da8dc9d4cf7d6ef9e~mv2.png"
    }
    "meridiano-de-higado" {
      return "https://static.wixstatic.com/media/3c52e9_cc5b59f928ab490dad66356792537748~mv2.png"
    }
    "meridiano-de-la-vesicula-biliar" {
      return "https://static.wixstatic.com/media/3c52e9_744c03be3f594a8b8f01282f5a0b3926~mv2.jpg"
    }
    "meridiano-triple-recalentador" {
      return "https://static.wixstatic.com/media/3c52e9_333cad6f78ed4290b9ecb7961771ce20~mv2.jpg"
    }
    "meridiano-de-maestro-del-corazon" {
      return "https://static.wixstatic.com/media/3c52e9_823f7fb63e3d4e1b88fee78606d441fb~mv2.jpg"
    }
    "meridiano-de-rinon" {
      return "https://static.wixstatic.com/media/3c52e9_6814950b763d48efbd41841bfcec7993~mv2.png"
    }
    "meridiano-de-la-vejiga" {
      return "https://static.wixstatic.com/media/3c52e9_15df88f598ae4814a7659d42b0632e61~mv2.png"
    }
    "meridiano-del-intestino-delgado" {
      return "https://static.wixstatic.com/media/3c52e9_55f1e508a67648f182f075a8a9b0cfb8~mv2.png"
    }
    "meridiano-del-corazon" {
      return "https://static.wixstatic.com/media/3c52e9_a4f9a041022543029d4847de540af3d5~mv2.png"
    }
    "meridiano-del-corazon-version-2" {
      return "https://static.wixstatic.com/media/3c52e9_a4f9a041022543029d4847de540af3d5~mv2.png"
    }
    "meridiano-del-bazo-pancreas" {
      return "https://static.wixstatic.com/media/3c52e9_c1415120323d47298186b03649154b1c~mv2.png"
    }
    "meridiano-de-estomago" {
      return "https://static.wixstatic.com/media/3c52e9_ed86bef36e0742cc850b363b6a02a100~mv2.png"
    }
    "moxa-dorada-suelta" {
      return "https://static.wixstatic.com/media/3c52e9_b1312da6f0b14a6982f7616b3963748e~mv2.jpeg"
    }
    "detector-de-puntos-de-auriculoterapia" {
      return "https://static.wixstatic.com/media/3c52e9_fffd5d8f178d4a29b522cc2c273629d1~mv2.jpg"
    }
    "puntor-de-acero-inoxidable" {
      return "https://static.wixstatic.com/media/3c52e9_7d3dd92fe1d5439fadffd61bb154a02d~mv2.jpeg"
    }
    "pack-miofascial" {
      return "https://static.wixstatic.com/media/3c52e9_ad8fcaa67d10491ea890a3e438f0c222~mv2.jpeg"
    }
    "digitopresor-de-reflexologia" {
      return "https://static.wixstatic.com/media/3c52e9_7209e9093dd54da480c7e3ee8695007d~mv2.jpeg"
    }
    "gua-sha-en-media-luna" {
      return "https://static.wixstatic.com/media/3c52e9_3423ce99e8154a2cb7bbd9ad542fac08~mv2.jpeg"
    }
    "puntor-de-reflexologia" {
      return "https://static.wixstatic.com/media/3c52e9_82f320a6352f49f5b8e143e9a45b3a8b~mv2.jpeg"
    }
    "cero-smoke" {
      return "https://static.wixstatic.com/media/3c52e9_53334333c4224c1386e9afddfcb0f977~mv2.jpg"
    }
    "mechero-para-ventosas" {
      return "https://static.wixstatic.com/media/3c52e9_cb2a801edaa44ea28ed08e493e026d80~mv2.png"
    }
    "ventosas-biomagneticas" {
      return "https://static.wixstatic.com/media/3c52e9_117afa1fa0f84a28a1734458ca2e959e~mv2.jpg"
    }
    "mini-moxas-gold" {
      return "https://static.wixstatic.com/media/3c52e9_3dcf16427b0c4a5db8cc289a42456de8~mv2.webp"
    }
    "triangulo-de-acrilico" {
      return "https://static.wixstatic.com/media/3c52e9_39b309ec8ec244d0a3c8b4bca8402b14~mv2.png"
    }
    "maqueta-cabeza-de-acupuntura" {
      return "https://static.wixstatic.com/media/3c52e9_ea9c1fbe92b6447284104e4383e60712~mv2.png"
    }
    "compresa-en-botas" {
      return "https://static.wixstatic.com/media/3c52e9_cc31283b922e49d491f78c51917c759b~mv2.png"
    }
    "mani-terapeutico" {
      return "https://static.wixstatic.com/media/3c52e9_60dbdbca43ea440d9b0b2deb69a31c51~mv2.png"
    }
    "digitopresor-flex-confort" {
      return "https://static.wixstatic.com/media/3c52e9_c91dd57415084bdab43da5fe2cb75cbd~mv2.png"
    }
    "maqueta-de-auriculoterapia-12-cm" {
      return "https://static.wixstatic.com/media/3c52e9_5a6eadd6459c449184c3caec27680030~mv2.png"
    }
    "kit-de-auriculoterapia" {
      return "https://static.wixstatic.com/media/3c52e9_ce9ee9245f1249b284bc14ba49c50fae~mv2.png"
    }
    "cajas-para-instrumental" {
      return "https://static.wixstatic.com/media/3c52e9_a2110121caf44ff197777dc6495aeb82~mv2.jpg"
    }
    "muneco-acupuntura-de-50-cm" {
      return "https://static.wixstatic.com/media/3c52e9_2d1e27ba57ef4f4899004181de33f149~mv2.png"
    }
    "mini-moxas-stick-180-und" {
      return "https://static.wixstatic.com/media/3c52e9_bf4ff6c5838f468e87fd08aeb1569df3~mv2.png"
    }
    "semillas-de-vaccaria" {
      return "https://static.wixstatic.com/media/3c52e9_c6c4066b36034422bab93294f63db918~mv2.png"
    }
    "semilla-de-vaccaria" {
      return "https://static.wixstatic.com/media/3c52e9_c6c4066b36034422bab93294f63db918~mv2.png"
    }
    "cuaderno-de-auriculoterapia" {
      return "https://static.wixstatic.com/media/3c52e9_15a4719dc9364b4cb2bd9aa02eeed93d~mv2.jpg"
    }
    "kit-completo-de-auriculoterapia" {
      return "https://static.wixstatic.com/media/3c52e9_2e7b42b9d9de4e6195084a0e7db7ddd0~mv2.jpg"
    }
    "oreja-de-goma-de-8-cm" {
      return "https://static.wixstatic.com/media/3c52e9_62f9aab4b7574276a9e5a9de14be962f~mv2.jpg"
    }
    "caja-de-moxibustion-3-moxas" {
      return "https://static.wixstatic.com/media/3c52e9_43e5c254c6d64439b1f4640e10d2ee96~mv2.png"
    }
    "ventosas-acrilicas-12-pzs" {
      return "https://static.wixstatic.com/media/3c52e9_468d7dd47d1147b182bcdbf7cacbccd9~mv2.jpg"
    }
    "ventosas-acrilicas-24-pzs" {
      return "https://static.wixstatic.com/media/3c52e9_c1de6c522ed94b79b5d09a4e1cc9c3fa~mv2.png"
    }
    "kit-ventosas-giratorias-5pzs" {
      return "https://static.wixstatic.com/media/3c52e9_13dbf612ed4f4c69b01dc5988c1445fe~mv2.png"
    }
    "ventosas-therapy-pro" {
      return "https://static.wixstatic.com/media/3c52e9_3ebf19f2cbf04071ab694695a5862cda~mv2.png"
    }
    "auriculoterapia-china" {
      return "https://static.wixstatic.com/media/3c52e9_98c595a49fc840b9a96fa741b3fab1c3~mv2.png"
    }
    "meridiano-del-pulmon" {
      return "https://static.wixstatic.com/media/3c52e9_3db2cbeef166456c8d331eaa8fe3203f~mv2.png"
    }
    "lamina-reflexologia-podal-3d" {
      return "https://static.wixstatic.com/media/3c52e9_1e2e6c3fcb064104a3dfc845a4680dbc~mv2.png"
    }
    "lamina-de-reflexologia-2" {
      return "https://static.wixstatic.com/media/3c52e9_4445cec75372412da0e2c03a50eab769~mv2.png"
    }
    "lamina-de-los-5-elementos" {
      return "https://static.wixstatic.com/media/3c52e9_77c9cd0c1d064edd9ff6a83a15b7b6d2~mv2.png"
    }
    "intestino-grueso" {
      return "https://static.wixstatic.com/media/3c52e9_f1369f9ed29f441b87d9b1194e8c6f4f~mv2.png"
    }
    "columna-vertebral" {
      return "https://static.wixstatic.com/media/3c52e9_255621609035455bbfd74d40d966bdd9~mv2.png"
    }
    default {
      return ""
    }
  }
}

function Get-AuditNamesFromHtml {
  param([string]$Path)

  if (-not (Test-Path $Path)) {
    return @()
  }

  $content = Get-Content $Path -Raw
  $match = [regex]::Match($content, "const RAW_PRODUCTS = (\[.*?\]);", [Text.RegularExpressions.RegexOptions]::Singleline)
  if ($match.Success) {
    $json = $match.Groups[1].Value
    $products = $json | ConvertFrom-Json
    return @($products | ForEach-Object { $_.nombre })
  }

  $match = [regex]::Match($content, "window\.PRODUCTS_DATA = (\[.*?\]);", [Text.RegularExpressions.RegexOptions]::Singleline)
  if (-not $match.Success) {
    return @()
  }

  $products = $match.Groups[1].Value | ConvertFrom-Json
  return @($products | ForEach-Object { $_.nombre })
}

function Get-AuditNamesFromDataFile {
  param([string]$Path)

  if (-not (Test-Path $Path)) {
    return @()
  }

  $content = Get-Content $Path -Raw
  $match = [regex]::Match($content, "window\.PRODUCTS_DATA = (\[.*?\]);", [Text.RegularExpressions.RegexOptions]::Singleline)
  if (-not $match.Success) {
    return @()
  }

  $products = $match.Groups[1].Value | ConvertFrom-Json
  return @($products | ForEach-Object { $_.nombre })
}

function Normalize-NameKey {
  param([string]$Value)

  return ((ConvertTo-Slug $Value) -replace "-", " ").Trim()
}

function Set-ProductsDataInHtml {
  param(
    [string]$Path,
    [string]$ScriptBody
  )

  if (-not (Test-Path $Path)) {
    throw "No se encontro el archivo HTML: $Path"
  }

  $content = Get-Content $Path -Raw
  $match = [regex]::Match(
    $content,
    "<script>\s*// Archivo generado automaticamente desde productos_detallados_completo\.xlsx[\s\S]*?window\.PRODUCTS_DATA = \[.*?\];\s*</script>",
    [Text.RegularExpressions.RegexOptions]::Singleline
  )

  if (-not $match.Success) {
    throw "No se encontro el bloque window.PRODUCTS_DATA dentro de $Path"
  }

  $replacement = "<script>`r`n$ScriptBody`r`n</script>"
  $updated = $content.Substring(0, $match.Index) + $replacement + $content.Substring($match.Index + $match.Length)
  Set-Content -Path $Path -Value $updated -Encoding UTF8
}

if (-not (Test-Path $ExcelPath)) {
  throw "No se encontro el archivo Excel: $ExcelPath"
}

if (-not [string]::IsNullOrWhiteSpace($OutputPath)) {
  $outputDirectory = Split-Path -Parent $OutputPath
  if (-not (Test-Path $outputDirectory)) {
    New-Item -ItemType Directory -Path $outputDirectory | Out-Null
  }
}

$excel = $null
$workbook = $null
$worksheet = $null

try {
  $excel = New-Object -ComObject Excel.Application
  $excel.Visible = $false
  $excel.DisplayAlerts = $false

  $workbook = $excel.Workbooks.Open($ExcelPath)
  $worksheet = $workbook.Worksheets.Item("Productos Detallados")
  $usedRange = $worksheet.UsedRange
  $rowCount = $usedRange.Rows.Count

  $products = New-Object System.Collections.Generic.List[object]
  for ($row = 2; $row -le $rowCount; $row++) {
    $nombre = Normalize-Whitespace ([string]$worksheet.Cells.Item($row, 2).Text)
    if ([string]::IsNullOrWhiteSpace($nombre)) {
      continue
    }
    if ($nombre -in @('LÁMINA DE AURICULOTERAPIA', 'Lamina de Auriculoterapia (3)')) {
      continue
    }
    switch ($nombre) {
      'Lamina de Auriculoterapia' { $nombre = 'Lamina de Auriculoterapia 1' }
      'Lamina de Auriculoterapia (2)' { $nombre = 'Lamina de Auriculoterapia 2' }
      'Lamina Auriculoterapia' { $nombre = 'Lamina de Auriculoterapia 3' }
      'LÁMINA AURICULOTERAPIA' { $nombre = 'Lamina de Auriculoterapia 4' }
    }

    $precio = Parse-Price ([string]$worksheet.Cells.Item($row, 3).Text)
    $categoryInfo = Normalize-Category ([string]$worksheet.Cells.Item($row, 4).Text)
    $descripcionCompleta = Normalize-Whitespace ([string]$worksheet.Cells.Item($row, 5).Text)
    $descripcionBloques = Split-DescriptionBlocks $descripcionCompleta
    $highlights = Get-Highlights $descripcionCompleta
    $imageOverride = Get-ImageOverrideForProduct $nombre
    $paginaValue = Normalize-Whitespace ([string]$worksheet.Cells.Item($row, 7).Text)
    $pagina = 0
    if ($paginaValue -match "(\d+)") {
      $pagina = [int]$matches[1]
    }

    $products.Add([ordered]@{
      id = "prod-$row"
      slug = ConvertTo-Slug $nombre
      nombre = $nombre
      precio = [math]::Round($precio, 2)
      precioTexto = Format-Price $precio
      categoria = $categoryInfo.Label
      categoriaOrden = $categoryInfo.Order
      descripcionResumen = Get-DescriptionSummary $descripcionBloques
      descripcionCompleta = $descripcionCompleta
      descripcionBloques = [object[]]@($descripcionBloques)
      highlights = [object[]]@($highlights)
      url = Normalize-Whitespace ([string]$worksheet.Cells.Item($row, 6).Text)
      pagina = $pagina
      imagen = if ([string]::IsNullOrWhiteSpace($imageOverride)) { Get-ImageForCategory $categoryInfo.Label } else { $imageOverride }
    })
  }

  $json = $products | ConvertTo-Json -Depth 8 -Compress
  $banner = @(
    "// Archivo generado automaticamente desde productos_detallados_completo.xlsx",
    "// Ejecuta scripts/export-productos-xlsx.ps1 para regenerarlo.",
    "window.PRODUCTS_DATA = $json;"
  ) -join "`r`n"
  Set-ProductsDataInHtml -Path $HtmlPath -ScriptBody $banner
  if (-not [string]::IsNullOrWhiteSpace($OutputPath)) {
    Set-Content -Path $OutputPath -Value $banner -Encoding UTF8
  }

  $htmlNames = @(Get-AuditNamesFromHtml $AuditHtmlPath)
  $auditSource = "productos.html (window.PRODUCTS_DATA)"
  if ($htmlNames.Count -eq 0 -and -not [string]::IsNullOrWhiteSpace($AuditDataPath)) {
    $htmlNames = @(Get-AuditNamesFromDataFile $AuditDataPath)
    $auditSource = "productos-data.js (window.PRODUCTS_DATA)"
  }
  $excelNames = @($products | ForEach-Object { $_.nombre })
  $htmlKeys = @{}
  foreach ($name in $htmlNames) { $htmlKeys[(Normalize-NameKey $name)] = $name }
  $excelKeys = @{}
  foreach ($name in $excelNames) { $excelKeys[(Normalize-NameKey $name)] = $name }

  $onlyHtml = @($htmlKeys.Keys | Where-Object { -not $excelKeys.ContainsKey($_) } | Sort-Object | ForEach-Object { $htmlKeys[$_] })
  $onlyExcel = @($excelKeys.Keys | Where-Object { -not $htmlKeys.ContainsKey($_) } | Sort-Object | ForEach-Object { $excelKeys[$_] })
  $categories = $products | Group-Object -Property { $_.categoria } | Sort-Object Name | ForEach-Object { "{0}:{1}" -f $_.Name, $_.Count }

  Write-Host ("Exportados: {0}" -f $products.Count)
  Write-Host ("Categorias: {0}" -f ($categories -join " | "))
  Write-Host ("Fuente auditoria: {0}" -f $auditSource)
  Write-Host ("Solo HTML actual: {0}" -f $onlyHtml.Count)
  if ($onlyHtml.Count -gt 0) {
    Write-Host ($onlyHtml -join " | ")
  }
  Write-Host ("Solo Excel: {0}" -f $onlyExcel.Count)
  if ($onlyExcel.Count -gt 0) {
    Write-Host ($onlyExcel -join " | ")
  }
  Write-Host ("HTML actualizado: {0}" -f (Resolve-Path $HtmlPath))
  if (-not [string]::IsNullOrWhiteSpace($OutputPath)) {
    Write-Host ("Salida JS: {0}" -f (Resolve-Path $OutputPath))
  }
}
finally {
  if ($workbook) {
    $workbook.Close($false)
    [void][System.Runtime.InteropServices.Marshal]::ReleaseComObject($workbook)
  }
  if ($worksheet) {
    [void][System.Runtime.InteropServices.Marshal]::ReleaseComObject($worksheet)
  }
  if ($excel) {
    $excel.Quit()
    [void][System.Runtime.InteropServices.Marshal]::ReleaseComObject($excel)
  }
  [GC]::Collect()
  [GC]::WaitForPendingFinalizers()
}
