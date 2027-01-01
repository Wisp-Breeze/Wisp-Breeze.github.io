# 版权所有 (c) 2026 Wisp Breeze。保留所有权利。
$Port = 8000

# 1. 找出占用端口的 PID（可能多条，去重）
$pids = Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue |
        Select-Object -ExpandProperty OwningProcess -Unique

if (-not $pids) {
    Write-Host "8000 端口没有服务在跑"
    Start-Sleep 2
    exit 0
}

# 2. 逐个验指纹，是自己的才杀
foreach ($p in $pids) {
    $cmd = (Get-CimInstance Win32_Process -Filter "ProcessId=$p" -ErrorAction SilentlyContinue).CommandLine
    if ($cmd -like '*http.server*') {
        Stop-Process -Id $p -Force
        Write-Host "已关闭本地服务 (PID: $p)"
    } else {
        Write-Host "PID $p 不是我的服务（指纹不符），跳过"
    }
}

Start-Sleep 2