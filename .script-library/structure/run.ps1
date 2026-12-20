# 版权所有 © 2026 Wisp Breeze。保留所有权利。依 Elastic 许可证授权，详见 LICENSE。
cd $PSScriptRoot
$root = "..\.."
$out = "project-structure.txt"
py update-structure.py $root -o $out
git add $out