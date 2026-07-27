$ErrorActionPreference = "Stop"

$projectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$backendDir = Join-Path $projectRoot "backend"
$gradleHome = Join-Path $projectRoot ".gradle-user"
$javaHome = $env:JAVA_HOME

if (-not (Test-Path $backendDir)) {
  throw "Pasta do backend nao encontrada em: $backendDir"
}

if (-not $javaHome -or -not (Test-Path $javaHome)) {
  $preferredJavaHomes = @(
    (Join-Path $env:USERPROFILE ".jdks\openjdk-26"),
    (Join-Path $env:USERPROFILE ".jdks\ms-20.0.2"),
    "C:\Program Files\Java\jdk-20",
    "C:\Program Files\Java\jdk-21",
    "C:\Program Files\Java\jdk-26"
  )

  $javaHome = $preferredJavaHomes | Where-Object { Test-Path $_ } | Select-Object -First 1
}

if (-not $javaHome -or -not (Test-Path $javaHome)) {
  throw "JDK compativel nao encontrado. Configure JAVA_HOME para Java 20+."
}

$env:JAVA_HOME = $javaHome
$env:Path = (Join-Path $javaHome "bin") + ";" + $env:Path
$env:GRADLE_USER_HOME = $gradleHome

$userAiKey = [System.Environment]::GetEnvironmentVariable("ASCEND_AI_API_KEY", "User")
if ($userAiKey) {
  $env:ASCEND_AI_API_KEY = $userAiKey
}

$userAiModel = [System.Environment]::GetEnvironmentVariable("ASCEND_AI_MODEL", "User")
if ($userAiModel) {
  $env:ASCEND_AI_MODEL = $userAiModel
}

$userAiBaseUrl = [System.Environment]::GetEnvironmentVariable("ASCEND_AI_BASE_URL", "User")
if ($userAiBaseUrl) {
  $env:ASCEND_AI_BASE_URL = $userAiBaseUrl
}

$requestedPort = if ($env:SERVER_PORT) { [int]$env:SERVER_PORT } else { 8082 }
$preferredPorts = @($requestedPort, 8081, 8080) | Select-Object -Unique

foreach ($candidatePort in $preferredPorts) {
  try {
    $healthResponse = Invoke-RestMethod -Uri "http://localhost:$candidatePort/api/health" -TimeoutSec 2
    if ($healthResponse.status -eq "UP" -and $healthResponse.application -eq "ascend-api") {
      Write-Host "ASCEND API ja esta ativa em http://localhost:$candidatePort ."
      Write-Host "Nenhuma nova instancia sera iniciada para evitar conflito de porta e banco local."
      exit 0
    }
  } catch {
    # Nenhuma instancia ASCEND valida respondeu nessa porta.
  }
}

$busyPorts = Get-NetTCPConnection -State Listen -ErrorAction SilentlyContinue |
  Select-Object -ExpandProperty LocalPort -Unique
$serverPort = $preferredPorts | Where-Object { $_ -notin $busyPorts } | Select-Object -First 1

if (-not $serverPort) {
  $serverPort = $requestedPort
  Write-Warning "As portas preferenciais ($($preferredPorts -join ', ')) estao ocupadas. Tentando iniciar na porta solicitada $serverPort."
} elseif ($serverPort -ne $requestedPort) {
  Write-Warning "A porta $requestedPort esta em uso. O backend sera iniciado automaticamente na porta $serverPort."
}

$env:SERVER_PORT = [string]$serverPort

Write-Host "Subindo backend ASCEND em http://localhost:$serverPort ..."
Write-Host "JAVA_HOME=$env:JAVA_HOME"
Write-Host "GRADLE_USER_HOME=$env:GRADLE_USER_HOME"
Write-Host "SERVER_PORT=$serverPort"

Set-Location $backendDir
& .\gradlew.bat bootRun --no-daemon
