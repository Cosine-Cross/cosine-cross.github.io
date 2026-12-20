<#
  余弦笔记 · 本地写作与发布助手

  用法（在本目录打开 PowerShell）：
    .\blog.ps1 dev       启动本地写作预览（默认 http://127.0.0.1:5173）
    .\blog.ps1 build     只构建生产静态文件
    .\blog.ps1 preview   预览最近一次构建（http://127.0.0.1:4173）
    .\blog.ps1 check     运行端到端验收
    .\blog.ps1 deploy    构建并发布到 GitHub Pages
    .\blog.ps1 handbook  重新生成《知识库启动清单》PDF
    .\blog.ps1 kit       重新打包新手资料 ZIP

  脚本会优先使用本机便携工具与 DSH 自带的 Node.js，也会自动适配系统中已安装的 Node.js / pnpm / Git / gh。
#>
param(
  [ValidateSet('dev', 'build', 'preview', 'check', 'deploy', 'handbook', 'kit')]
  [string]$Command = 'dev',
  [int]$Port = 0
)

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $root

# 1. 找到 Node.js：本项目自带的便携运行时 → PATH → DSH 附带的运行时。
$node = Join-Path $root '.tools\node\node.exe'
if (-not (Test-Path -LiteralPath $node)) {
  $found = Get-Command node -ErrorAction SilentlyContinue
  if ($found) { $node = $found.Source }
}
if (-not (Test-Path -LiteralPath $node)) {
  $bundled = Join-Path $env:USERPROFILE '.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\node\bin\node.exe'
  if (Test-Path -LiteralPath $bundled) { $node = $bundled }
}
if (-not (Test-Path -LiteralPath $node)) {
  throw '未找到 Node.js。请安装 Node.js 20 或更高版本后重试。'
}
$nodeDir = Split-Path -Parent $node

# 2. 让子进程可以找到项目里的便携 Git / gh 与 Node。
$env:PATH = @($nodeDir, (Join-Path $root '.tools\git\cmd'), (Join-Path $root '.tools\gh\bin'), $env:PATH) -join ';'
$localGhConfig = Join-Path $root '.tools\gh-config'
if ((Test-Path -LiteralPath $localGhConfig) -and -not $env:GH_CONFIG_DIR) {
  $env:GH_CONFIG_DIR = $localGhConfig
}

# 3. 如果本机通过系统代理联网，部署时自动沿用该代理设置。
if (-not $env:HTTPS_PROXY -and -not $env:HTTP_PROXY) {
  try {
    $inet = Get-ItemProperty 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Internet Settings' -ErrorAction Stop
    if ($inet.ProxyEnable -eq 1 -and $inet.ProxyServer) {
      $proxyUrl = if ($inet.ProxyServer -match '^https?://') { $inet.ProxyServer } else { "http://$($inet.ProxyServer)" }
      $env:HTTP_PROXY = $proxyUrl
      $env:HTTPS_PROXY = $proxyUrl
    }
  } catch {
    # 没有系统代理时不影响本地写作。
  }
}
if ($env:HTTPS_PROXY -and -not $env:NO_PROXY) { $env:NO_PROXY = '127.0.0.1,localhost' }

$vitepress = Join-Path $root 'node_modules\vitepress\bin\vitepress.js'
if (-not (Test-Path -LiteralPath $vitepress)) {
  throw '尚未安装项目依赖。请先在项目目录运行：pnpm install'
}

switch ($Command) {
  'dev' {
    & $node $vitepress dev docs --host 127.0.0.1
  }
  'build' {
    & $node $vitepress build docs
  }
  'preview' {
    if ($Port -gt 0) { & $node $vitepress preview docs --host 127.0.0.1 --port $Port }
    else { & $node $vitepress preview docs --host 127.0.0.1 }
  }
  'check' {
    & $node scripts\check-site.mjs
  }
  'deploy' {
    & $node scripts\deploy.mjs
  }
  'handbook' {
    & $node scripts\make-handbook.mjs
  }
  'kit' {
    & (Join-Path $root 'scripts\make-kit.ps1')
  }
}
exit $LASTEXITCODE
