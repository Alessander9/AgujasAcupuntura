$ErrorActionPreference = 'Continue'
$files = Get-ChildItem -Filter '*.html'
$count = 0
foreach ($file in $files) {
    if ($file.Name -eq "TutorialesInsteip.html") { continue }
    $content = Get-Content -Raw $file.FullName -Encoding UTF8
    if ([string]::IsNullOrWhiteSpace($content)) { continue }
    $newContent = $content.Replace('href="#tutoriales"', 'href="TutorialesInsteip.html"').Replace('href="https://www.agujasacupunturaperu.com/demox#tutoriales"', 'href="TutorialesInsteip.html"')
    if ($content.Length -ne $newContent.Length) {
        Set-Content -Path $file.FullName -Value $newContent -NoNewline -Encoding UTF8
        Write-Host "Replaced in $($file.Name)"
        $count++
    }
}
Write-Host "Updated href in $count files"
