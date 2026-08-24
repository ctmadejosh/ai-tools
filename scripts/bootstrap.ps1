# Simple bootstrap helper (Windows PowerShell)
# Run after editing me.yml to customize values.

param()

Write-Host "Bootstrap helper: verifies basic structure exists"
$paths = @("instructions","skills",".github","context","templates")
foreach ($p in $paths) {
    if (-not (Test-Path "$PSScriptRoot\..\$p")) {
        Write-Host "Missing folder: $p"
    } else {
        Write-Host "Found: $p"
    }
}

Write-Host "Edit me.yml and customize instructions/ and skills/ as needed."