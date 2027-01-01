# 版权所有 (c) 2026 Wisp Breeze。保留所有权利。
$Port = 8000

$inUse = Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue

if ($inUse) {
    # 端口被占 = 服务已在跑
    Write-Host "服务已在运行 (PID: $($inUse[0].OwningProcess))，不重复启动"
    Start-Sleep 3   # 停 3 秒让你看清提示，然后退出
    exit 1
}

cd C:\Users\lilin\WebstormProjects\Wisp-Breeze.github.io
py -m http.server $Port