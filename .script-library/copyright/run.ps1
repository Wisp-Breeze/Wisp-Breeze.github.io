# 版权所有 © 2026 Wisp Breeze。保留所有权利。依 Elastic 许可证授权，详见 LICENSE。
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
