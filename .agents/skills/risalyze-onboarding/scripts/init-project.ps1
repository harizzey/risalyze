$ErrorActionPreference = 'Stop'
& node (Join-Path $PSScriptRoot 'init-project.mjs') @args
if ($LASTEXITCODE -ne 0) { throw "Risalyze onboarding failed (exit $LASTEXITCODE)." }
