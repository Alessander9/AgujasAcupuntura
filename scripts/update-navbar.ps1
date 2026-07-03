$files = Get-ChildItem -Filter '*.html'
$count = 0
foreach ($file in $files) {
    $content = Get-Content -Raw $file.FullName
    if ($content -match 'href="#tutoriales"') {
        $content = $content -replace 'href="#tutoriales"', 'href="TutorialesInsteip.html"'
        Set-Content -Path $file.FullName -Value $content -NoNewline
        $count++
    }
}
Write-Host "Updated href in $count files"
