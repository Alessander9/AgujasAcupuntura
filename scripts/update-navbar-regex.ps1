$ErrorActionPreference = 'Continue'
$files = Get-ChildItem -Filter '*.html'
$count = 0
foreach ($file in $files) {
    if ($file.Name -eq "TutorialesInsteip.html") { continue }
    $content = Get-Content -Raw $file.FullName
    if ([string]::IsNullOrWhiteSpace($content)) { continue }
    $pattern = 'href="[^"]*#tutoriales"'
    $newContent = [regex]::Replace($content, $pattern, 'href="TutorialesInsteip.html"')
    if ($content -cne $newContent) {
        Set-Content -Path $file.FullName -Value $newContent -NoNewline
        $count++
    }
}
Write-Host "Updated href in $count files"
