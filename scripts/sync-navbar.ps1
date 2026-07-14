# Get the absolute HTML content of the navbar from index.html
$indexContent = [System.IO.File]::ReadAllText("index.html")

# Extract the Navbar HTML
$navStart = $indexContent.IndexOf("<!-- NAVBAR -->")
$navEnd = $indexContent.IndexOf("</nav>", $navStart) + 6
$navbarHTML = $indexContent.Substring($navStart, $navEnd - $navStart)

# Extract the Navbar JS
$jsStartToken = 'const menuToggle = document.getElementById("menuToggle");'
$jsEndToken = 'desktopSesionPanel?.addEventListener("click", (e) => e.stopPropagation());'
$jsStart = $indexContent.IndexOf($jsStartToken)
$jsEnd = $indexContent.IndexOf($jsEndToken, $jsStart) + $jsEndToken.Length
$navbarJS = $indexContent.Substring($jsStart, $jsEnd - $jsStart)

Write-Host "Extracted Navbar HTML (Length: $($navbarHTML.Length))"
Write-Host "Extracted Navbar JS (Length: $($navbarJS.Length))"

# List of files to process
$files = Get-ChildItem -Filter '*.html'
foreach ($file in $files) {
    if ($file.Name -eq "index.html") { continue }
    
    $content = [System.IO.File]::ReadAllText($file.FullName)
    Write-Host "Processing: $($file.Name)"
    
    # 1. Replace the navbar HTML block
    # Match from <nav id="navbar" to </nav>
    $htmlPattern = '(?s)<nav\s+id="navbar"[^>]*>.*?</nav>'
    if ($content -match $htmlPattern) {
        $content = [System.Text.RegularExpressions.Regex]::Replace($content, $htmlPattern, $navbarHTML)
        Write-Host "  -> Replaced Navbar HTML"
    } else {
        Write-Host "  -> No <nav id='navbar'> found!"
    }
    
    # 2. Replace or insert the JS block
    # Check if this file has a navbar JS block already
    $jsPattern = '(?s)(const\s+(?:site)?(?:menuToggle|Navbar)\s*=.*?Panel\?\.addEventListener\s*\(\s*["\']click["\']\s*,\s*\(\s*e\s*\)\s*=>\s*e\.\s*stopPropagation\s*\(\s*\)\s*\)\s*;?\s*)'
    if ($content -match $jsPattern) {
        $content = [System.Text.RegularExpressions.Regex]::Replace($content, $jsPattern, $navbarJS)
        Write-Host "  -> Replaced existing Navbar JS block"
        
        # Clean up site prefix usages in the rest of the file for siteNavbar and siteNavSpacer
        $content = $content.Replace("siteNavbar", "navbar")
        $content = $content.Replace("siteNavSpacer", "navSpacer")
    } else {
        # This is a page like sesion-cursos1.html that has no dropdown JS block.
        # We need to insert the navbar JS block right after the `<script>` tag.
        if ($content -match '<script>') {
            $content = $content.Replace('<script>', "<script>`r`n    $navbarJS`r`n")
            Write-Host "  -> Inserted Navbar JS block at script start"
        } else {
            Write-Host "  -> WARNING: No <script> tag found!"
        }
    }
    
    # Save the updated content
    [System.IO.File]::WriteAllText($file.FullName, $content)
}
Write-Host "Sync Completed!"
