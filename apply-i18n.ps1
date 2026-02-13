$files = @(
    "projects\ecomart.html",
    "projects\ecoquest.html",
    "projects\meltingpop.html",
    "about\index.html",
    "skills\index.html",
    "contact\index.html",
    "cv\index.html"
)

foreach ($f in $files) {
    $path = Join-Path $PSScriptRoot $f
    $content = Get-Content $path -Raw

    # 1. Add 'en' class to html tag
    $content = $content -replace '<html lang="en" class="scroll-smooth">', '<html lang="en" class="scroll-smooth en">'

    # 2. Add language CSS
    if ($content -notmatch 'html\.en \.lang-id') {
        $content = $content -replace '</style>\r?\n</head>', "</style>`r`n    <style>`r`n        html.en .lang-id { display: none !important; }`r`n        html.id .lang-en { display: none !important; }`r`n    </style>`r`n</head>"
    }

    # 3. Add lang.js script
    if ($content -notmatch 'lang\.js') {
        $content = $content -replace '</body>', "    <script src=`"../assets/lang.js`"></script>`r`n</body>"
    }

    Set-Content $path $content -NoNewline
    Write-Host "Updated: $f"
}
