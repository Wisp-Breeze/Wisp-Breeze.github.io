' 版权所有 (c) 2026 Wisp Breeze。保留所有权利。
Dim shell, fso, base
Set shell = CreateObject("WScript.Shell")
Set fso = CreateObject("Scripting.FileSystemObject")
base = fso.GetParentFolderName(WScript.ScriptFullName)

' 关闭逻辑重，留在 ps1 里；这里只负责用可见窗口调它
shell.Run "powershell -NoProfile -ExecutionPolicy Bypass -File """ & base & "\PS1\off-server.ps1""", 1, True

Set shell = Nothing
Set fso = Nothing