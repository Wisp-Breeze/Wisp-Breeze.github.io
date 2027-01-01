' 版权所有 (c) 2026 Wisp Breeze。保留所有权利。
Dim shell, fso, base, query
Set shell = CreateObject("WScript.Shell")
Set fso = CreateObject("Scripting.FileSystemObject")
base = fso.GetParentFolderName(WScript.ScriptFullName)

' 查询逻辑内联，不落文件；窗口可见 + 等待，看完按回车关
query = "powershell -NoProfile -ExecutionPolicy Bypass -Command """ & _
        "$p=8000; " & _
        "Write-Host ('===== Wisp 本地服务状态  端口: '+$p+' =====') -ForegroundColor Cyan; " & _
        "Write-Host ''; " & _
        "$c = Get-NetTCPConnection -LocalPort $p -State Listen -ErrorAction SilentlyContinue; " & _
        "if(-not $c){ " & _
        "  Write-Host '状态: 未运行' -ForegroundColor Yellow; " & _
        "  Write-Host '8000 端口空闲，服务没起来。' " & _
        "} else { " & _
        "  $ids = $c | Select-Object -ExpandProperty OwningProcess -Unique; " & _
        "  foreach($procId in $ids){ " & _
        "    $pr = Get-Process -Id $procId -ErrorAction SilentlyContinue; " & _
        "    $cmd = (Get-CimInstance Win32_Process -Filter ('ProcessId='+$procId) -ErrorAction SilentlyContinue).CommandLine; " & _
        "    Write-Host ('PID   : '+$procId); " & _
        "    Write-Host ('进程名: '+$pr.ProcessName); " & _
        "    if($cmd -like '*http.server*8000*'){ " & _
        "      Write-Host '识别  : ✅ 这是我的本地静态服务' -ForegroundColor Green; " & _
        "      Write-Host ('地址  : http://localhost:'+$p) " & _
        "    } else { " & _
        "      Write-Host '识别  : ⚠️ 端口被其他程序占用' -ForegroundColor Red; " & _
        "      Write-Host ('命令行: '+$cmd) " & _
        "    }; " & _
        "    Write-Host '' " & _
        "  } " & _
        "}; " & _
        "Write-Host '按回车关闭...'; Read-Host" & _
        """"

shell.Run query, 1, True

Set shell = Nothing
Set fso = Nothing