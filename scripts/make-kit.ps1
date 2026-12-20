# 重新打包「余弦笔记 · 新手资料包」。
# 用法：pwsh -File scripts/make-kit.ps1
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$files = @(
  'reading-note-template.md',
  'weekly-review-template.md',
  'project-retrospective-template.md',
  'idea-inbox.csv',
  'knowledge-base-checklist.pdf'
)
$sources = $files | ForEach-Object { Join-Path $root "docs\public\files\$_" }
$destination = Join-Path $root 'docs\public\files\cosine-notes-starter-kit.zip'
Compress-Archive -LiteralPath $sources -DestinationPath $destination -CompressionLevel Optimal -Force
Write-Host "已更新 docs/public/files/cosine-notes-starter-kit.zip（$($files.Count) 份资料）"
