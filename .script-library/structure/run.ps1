# 版权所有 (c) 2026 Wisp Breeze。保留所有权利。
cd $PSScriptRoot
$root = "..\.."
$out = "project-structure.txt"
py update-structure.py $root -o $out
git add $out