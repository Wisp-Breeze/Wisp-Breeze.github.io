' 版权所有 (c) 2026 Wisp Breeze。保留所有权利。
Dim shell, fso, base, svc, check
Set shell = CreateObject("WScript.Shell")
Set fso = CreateObject("Scripting.FileSystemObject")
base = fso.GetParentFolderName(WScript.ScriptFullName)

' ===== ① 隐藏常驻：真正扛服务的 ps1 =====
svc = "powershell -NoProfile -WindowStyle Hidden -ExecutionPolicy Bypass -File """ & base & "\PS1\server.ps1"""
shell.Run svc, 0, False

' ===== ② 内联进度窗：不落文件，直接跑 PS 命令 =====
check = "powershell -NoProfile -ExecutionPolicy Bypass -Command """ & _
        "$p=8000; " & _
        "for($i=1;$i -le 10;$i++){ " & _
        "  if(Get-NetTCPConnection -LocalPort $p -State Listen -ErrorAction SilentlyContinue){ " & _
        "    $procId=(Get-NetTCPConnection -LocalPort $p -State Listen | Select-Object -First 1).OwningProcess; " & _
        "    Write-Host ''; " & _
        "    Write-Host ('✅ 启动成功  地址: http://localhost:'+$p+'  PID: '+$procId) -ForegroundColor Green; " & _
        "    Start-Sleep 3; exit 0 " & _
        "  }; " & _
        "  Write-Host ('等待服务就绪... '+$i+'/10'); Start-Sleep 1 " & _
        "}; " & _
        "Write-Host '❌ 启动失败：端口迟迟无监听' -ForegroundColor Red; " & _
        "Write-Host '可能原因：Python 未装 / 端口异常占用 / server.ps1 路径错'; " & _
        "Write-Host '窗口保留，按回车关闭...'; Read-Host" & _
        """"

shell.Run check, 1, True   ' 1=显示窗口, True=等它跑完

Set shell = Nothing
Set fso = Nothing