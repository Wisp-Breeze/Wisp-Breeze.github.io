# 版权所有 (c) 2026 Wisp Breeze。保留所有权利。
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
cd $PSScriptRoot
$root = (Resolve-Path (Join-Path $PSScriptRoot "..\..")).Path
cd $root
if (Get-Command py -ErrorAction SilentlyContinue) {
    py .script-library/copyright/copyright-header.py $args
}
else {
    python .script-library/copyright/copyright-header.py $args
}
exit $LASTEXITCODE
