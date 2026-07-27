$ErrorActionPreference = "Stop"

$projectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$frontendDir = Join-Path $projectRoot "frontend"
$backendDir = Join-Path $projectRoot "backend"

if (-not (Test-Path $frontendDir)) {
  throw "Pasta do frontend nao encontrada em: $frontendDir"
}

if (-not (Test-Path $backendDir)) {
  throw "Pasta do backend nao encontrada em: $backendDir"
}

function Start-HiddenProcess {
  param(
    [Parameter(Mandatory = $true)][string]$FilePath,
    [Parameter(Mandatory = $true)][string[]]$ArgumentList,
    [Parameter(Mandatory = $true)][string]$WorkingDirectory
  )

  Start-Process -FilePath $FilePath -ArgumentList $ArgumentList -WorkingDirectory $WorkingDirectory -WindowStyle Hidden | Out-Null
}

$python = Get-Command python -ErrorAction SilentlyContinue
if (-not $python) {
  $python = Get-Command py -ErrorAction SilentlyContinue
}

if (-not $python) {
  throw "Python nao encontrado. Instale Python ou inicie o frontend estatico manualmente na porta 5500."
}

Start-HiddenProcess -FilePath "powershell.exe" -ArgumentList @(
  "-NoProfile",
  "-ExecutionPolicy", "Bypass",
  "-File", (Join-Path $projectRoot "start-backend.ps1")
) -WorkingDirectory $projectRoot

Start-HiddenProcess -FilePath $python.Source -ArgumentList @(
  "-m", "http.server", "5501"
) -WorkingDirectory $frontendDir

Write-Host "Backend ASCEND sendo iniciado em segundo plano."
Write-Host "Frontend estatico sendo iniciado em http://localhost:5501."
Write-Host "Agora execute: npx expo start"
