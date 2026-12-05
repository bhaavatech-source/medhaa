# Park-SchoolFeatures.ps1  (2026-11-26)
# Moves the 4 NEW school-feature files out of the live code, so they are not
# built or deployed until a school MoU is signed. The 8 edited files were
# already restored to their originals by Claude. Nothing is deleted:
# everything goes to _backups_do_not_serve\school-features-PARKED-2026-11-26.
# Run from E:\medhaa:   powershell -ExecutionPolicy Bypass -File .\Park-SchoolFeatures.ps1
$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
$park = Join-Path $root '_backups_do_not_serve\school-features-PARKED-2026-11-26\new-files'
New-Item -ItemType Directory -Force -Path $park | Out-Null
$items = @(
  'apps\api\prisma\migrations\20261126090000_add_school_workspace',
  'apps\api\src\routes\school.ts',
  'apps\web\src\services\schoolApi.ts',
  'apps\web\src\utils\printLoginSlips.ts'
)
foreach ($rel in $items) {
  $src = Join-Path $root $rel
  if (Test-Path $src) {
    Move-Item -Force $src (Join-Path $park (Split-Path $rel -Leaf))
    Write-Host "Parked  $rel"
  } else {
    Write-Host "Already gone  $rel"
  }
}
Write-Host "Done. School features are parked; the live code is back to how it was."
