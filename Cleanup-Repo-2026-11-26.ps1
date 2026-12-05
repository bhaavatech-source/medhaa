<#
  Cleanup-Repo-2026-11-26.ps1  —  Medhā repository clean-up
  ---------------------------------------------------------------------------
  Written by Claude after a full scan of the git history (all branches/tags).

  What it does
    1. Moves 75 leftover files (old copies, backups, repair scripts, temp
       files, a 10 MB scan report) out of the repository into
       _backups_do_not_serve\repo-cleanup-2026-11-26\  (nothing is deleted).
       Most of them sit in apps\web\public, so anyone could download them
       from medhaa.net. None of them is used by any page or code (checked).
    2. Also moves any UNTRACKED leftovers in apps\web\public that match the
       same patterns (e.g. *.bak, *_OLD.*, *.responsive_bak).
    3. Tells git to stop tracking the moved files (git rm --cached).
  It does NOT commit or push — you review with `git status`, then commit.

  Usage (from the repository root, E:\medhaa):
      powershell -ExecutionPolicy Bypass -File .\Cleanup-Repo-2026-11-26.ps1 -DryRun
      powershell -ExecutionPolicy Bypass -File .\Cleanup-Repo-2026-11-26.ps1
  To undo before committing: move the files back from the backup folder and
  run `git checkout -- .` / `git restore --staged .`
#>
param([switch]$DryRun)

$ErrorActionPreference = 'Stop'
$root = (git rev-parse --show-toplevel 2>$null)
if (-not $root) { throw 'Run this from inside the medhaa git repository.' }
Set-Location $root
$backup = Join-Path $root '_backups_do_not_serve\repo-cleanup-2026-11-26'

$tracked = @(
    'apps/web/brain-image-usages.csv'
    'apps/web/public/Inject-SEO-Extra.ps1'
    'apps/web/public/Inject-SEO-Meta.ps1'
    'apps/web/public/games-static/Apply-MedhaRebrand.ps1'
    'apps/web/public/games-static/Fix-MedhaTechToMedha.ps1'
    'apps/web/public/games-static/README.md'
    'apps/web/public/games-static/Scan-BhavaReferences.ps1'
    'apps/web/public/games-static/_migration-log.txt'
    'apps/web/public/games-static/bhava-build-device-engineer/README.md'
    'apps/web/public/games-static/bhava-build-device-engineer/assets/anatomy/laptop-exploded_OLD.svg'
    'apps/web/public/games-static/bhava-build-device-engineer/assets/anatomy/mobile-exploded_OLD.svg'
    'apps/web/public/games-static/bhava-build-device-engineer/index.html.responsive_bak'
    'apps/web/public/games-static/bhava-build-device-engineer/js/anatomy_OLD_1.js'
    'apps/web/public/games-static/bhava-space-academy/modules-OLD.json'
    'apps/web/public/games-static/bhava-tech-build-your-bike/README.md'
    'apps/web/public/games-static/bhava-tech-build-your-bike/css/animations_OLD.css'
    'apps/web/public/games-static/bhava-tech-build-your-bike/index.html.responsive_bak'
    'apps/web/public/games-static/bhava-tech-build-your-bike/js/ui_OLD.js'
    'apps/web/public/games-static/devanagari-game/audio/README.md'
    'apps/web/public/games-static/devanagari-game/index.html.responsive_bak'
    'apps/web/public/games-static/drone-build-engineer/index.html.responsive_bak'
    'apps/web/public/games-static/focus-flash/bhava-responsive_OLD.css'
    'apps/web/public/games-static/focus-flash/bhava-responsive_OLD.js'
    'apps/web/public/games-static/hidden-maths/add-audio.py'
    'apps/web/public/games-static/hidden-maths/diagnostic.py'
    'apps/web/public/games-static/hidden-maths/fix-corruption.py'
    'apps/web/public/games-static/hidden-maths/home-diagnostic.py'
    'apps/web/public/games-static/hidden-maths/index.html.responsive_bak'
    'apps/web/public/games-static/hidden-maths/package-lock.json'
    'apps/web/public/games-static/hidden-maths/restore.py'
    'apps/web/public/games-static/hidden-maths/style_Temp.jsp'
    'apps/web/public/games-static/know-maths/index.html.responsive_bak'
    'apps/web/public/games-static/life-strategist-starter/OLD_Files/README.md'
    'apps/web/public/games-static/life-strategist-starter/OLD_Files/css/components/components.css'
    'apps/web/public/games-static/life-strategist-starter/OLD_Files/css/core/animations.css'
    'apps/web/public/games-static/life-strategist-starter/OLD_Files/css/core/reset.css'
    'apps/web/public/games-static/life-strategist-starter/OLD_Files/css/core/variables.css'
    'apps/web/public/games-static/life-strategist-starter/OLD_Files/css/screens/screens.css'
    'apps/web/public/games-static/life-strategist-starter/OLD_Files/data/scenarios-level1.json'
    'apps/web/public/games-static/life-strategist-starter/OLD_Files/index (33).html'
    'apps/web/public/games-static/life-strategist-starter/OLD_Files/index.html'
    'apps/web/public/games-static/life-strategist-starter/OLD_Files/js/core/events.js'
    'apps/web/public/games-static/life-strategist-starter/OLD_Files/js/core/main.js'
    'apps/web/public/games-static/life-strategist-starter/OLD_Files/js/core/router.js'
    'apps/web/public/games-static/life-strategist-starter/OLD_Files/js/core/state.js'
    'apps/web/public/games-static/life-strategist-starter/OLD_Files/js/core/storage.js'
    'apps/web/public/games-static/life-strategist-starter/OLD_Files/js/engine/decision-engine.js'
    'apps/web/public/games-static/life-strategist-starter/OLD_Files/js/engine/scenario-loader.js'
    'apps/web/public/games-static/life-strategist-starter/OLD_Files/js/engine/scoring-engine.js'
    'apps/web/public/games-static/life-strategist-starter/OLD_Files/js/screens/home-screen.js'
    'apps/web/public/games-static/life-strategist-starter/OLD_Files/js/screens/level-screen.js'
    'apps/web/public/games-static/life-strategist-starter/OLD_Files/js/screens/report-screen.js'
    'apps/web/public/games-static/life-strategist-starter/OLD_Files/js/screens/scenario-screen.js'
    'apps/web/public/games-static/life-strategist-starter/OLD_Files/js/ui/components.js'
    'apps/web/public/games-static/life-strategist-starter/OLD_Files/js/ui/renderer.js'
    'apps/web/public/games-static/life-strategist-starter/OLD_Files/life_strategist_level1_scenarios.json'
    'apps/web/public/games-static/life-strategist-starter/OLD_Files/life_strategist_starter.zip'
    'apps/web/public/games-static/life-strategist-starter/OLD_Files/scenarios-level1.json'
    'apps/web/public/games-static/life-strategist-starter/README.md'
    'apps/web/public/games-static/life-strategist-starter/index.html.responsive_bak'
    'apps/web/public/games-static/life-strategist-starter/js/engine/scenario-loader_OLD.js'
    'apps/web/public/games-static/nadopaasana/index.html.responsive_bak'
    'apps/web/public/games-static/nadopaasana/index.html.vitebak'
    'apps/web/public/games-static/package-lock.json'
    'apps/web/public/games-static/package.json'
    'apps/web/public/games-static/plane-builder/README.md'
    'apps/web/public/games-static/plane-builder/data/anatomy_OLD.json'
    'apps/web/public/games-static/rocket-build-engineer/index.html.responsive_bak'
    'apps/web/public/games-static/secret-of-silicon-game/README.md'
    'apps/web/public/games-static/secret-of-silicon-game/index.html.responsive_bak'
    'apps/web/public/games-static/secret-of-silicon-game/script_OLD.js'
    'apps/web/public/games-static/secret-of-silicon-game/script_OLD_2.js'
    'apps/web/public/games-static/secret-of-silicon-game/script_OLD_3.js'
    'apps/web/public/games-static/secret-of-silicon-game/script_OLD_4.js'
    'apps/web/public/games-static/secret-of-silicon-game/style_OLD.css'
)

$moved = 0; $missing = 0
function Move-ToBackup([string]$rel) {
    $src = Join-Path $root ($rel -replace '/', '\')
    if (-not (Test-Path -LiteralPath $src)) { $script:missing++; return }
    $dst = Join-Path $backup ($rel -replace '/', '\')
    if ($DryRun) { Write-Host "[dry-run] would move  $rel"; $script:moved++; return }
    New-Item -ItemType Directory -Force -Path (Split-Path $dst) | Out-Null
    Move-Item -LiteralPath $src -Destination $dst -Force
    git rm --cached --quiet --ignore-unmatch -- "$rel" | Out-Null
    $script:moved++
}

foreach ($rel in $tracked) { Move-ToBackup $rel }

# Untracked leftovers inside the public web folder (same patterns)
$publicDir = Join-Path $root 'apps\web\public'
$pattern = '(_OLD\b|_OLD[_.\d]|-OLD\.|\\OLD_Files\\|\.bak$|responsive_bak$|vitebak$|_Temp\.|\.ps1$|\.py$|\.orig$)'
Get-ChildItem -LiteralPath $publicDir -Recurse -File -Force |
    Where-Object { $_.FullName -match $pattern } |
    ForEach-Object { Move-ToBackup ($_.FullName.Substring($root.Length + 1) -replace '\\', '/') }

# Remove folders left empty by the move (only inside apps\web\public)
if (-not $DryRun) {
    Get-ChildItem -LiteralPath $publicDir -Recurse -Directory -Force |
        Sort-Object { $_.FullName.Length } -Descending |
        Where-Object { -not (Get-ChildItem -LiteralPath $_.FullName -Force) } |
        ForEach-Object { Remove-Item -LiteralPath $_.FullName -Force }
}

Write-Host ''
Write-Host "Moved: $moved file(s)   Already gone: $missing"
if (-not $DryRun) {
    Write-Host "Backups are in: $backup"
    Write-Host ''
    Write-Host 'Next steps:'
    Write-Host '  git status                      # review'
    Write-Host '  git add .gitignore'
    Write-Host '  git commit -m "Remove leftover backup, temp and tooling files from public web folder"'
    Write-Host '  git push'
}
