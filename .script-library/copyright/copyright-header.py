# 版权所有 © 2026 Wisp Breeze。保留所有权利。依 Elastic 许可证授权，详见 LICENSE。
# -*- coding: utf-8 -*-
"""
通用版权头扫描器（只读，不修改任何文件）：
扫描指定目录，检查每个源文件「头三行」是否包含版权归属声明。

识别的版权标记（大小写/中英文括号均兼容）：
    ©    （版权符号）
    (c)  （c）  (C)  （C）  （英文/中文括号 + c/C）
    以及常见写法 "copyright" / "版权所有" / "版权" 作为辅助判断

用法：
    python copyright-scan.py                     # 扫描当前目录
    python copyright-scan.py /path/to/proj       # 扫描指定目录
    python copyright-scan.py . --all             # 连「已有版权」的文件也一并列出
    python copyright-scan.py . --ext .py .js     # 只扫指定后缀

说明：
    - 只读不写，可放心在任何项目上运行。
    - 默认只列出「缺少版权声明」的文件；加 --all 则完整列出。
    - 退出码：存在缺版权的文件时返回 1，全部合规返回 0（方便接 CI）。
"""

import argparse
import os
import re
import sys
from pathlib import Path

# ===== 配置区：按需修改 =====

# 目标后缀（想扫哪种文件就加哪种）
TARGET_SUFFIXES = {".py", ".js", ".css", ".html", ".md",
                   ".ts", ".jsx", ".tsx", ".vue", ".java", ".go", ".rs", ".c", ".cpp", ".h"}

# 跳过的目录
EXCLUDE_DIRS = {".git", "node_modules", ".idea", "__pycache__", "dist", "build", ".venv", "venv"}

# 跳过的文件（本身不承载版权头）
EXCLUDE_FILES = {"LICENSE", "NOTICE", "LICENSE.txt", "NOTICE.txt"}

# 只读每个文件的前 N 行做判断
CHECK_LINES = 3

# ===== 版权识别规则 =====
# 版权符号
_COPY_SIGN = "©"
# (c) 的各种括号/大小写变体：英文括号 (c) (C)、中文括号（c）（C）
_C_PATTERN = re.compile(r"[(\uff08]\s*[cC©]\s*[)\uff09]")
# 文字关键词（辅助）
_TEXT_KEYWORDS = ("copyright", "版权所有", "版权", "all rights reserved")


def has_copyright(path):
    """读文件头 CHECK_LINES 行，判断是否含版权归属标记。"""
    try:
        with open(path, "r", encoding="utf-8-sig", errors="replace") as f:
            lines = [f.readline() for _ in range(CHECK_LINES)]
    except Exception:
        return None  # 读不了（二进制/权限等），返回 None 表示「无法判断」
    head = "".join(lines)
    low = head.lower()
    if _COPY_SIGN in head:
        return True
    if _C_PATTERN.search(head):
        return True
    if any(kw in low for kw in _TEXT_KEYWORDS):
        return True
    return False


def iter_targets(root, suffixes):
    """遍历目录，按名称排序产出文件路径。"""
    for dirpath, dirnames, filenames in os.walk(root):
        dirnames[:] = sorted(d for d in dirnames if d not in EXCLUDE_DIRS)
        for name in sorted(filenames):
            if name in EXCLUDE_FILES:
                continue
            if Path(name).suffix.lower() in suffixes:
                yield Path(dirpath) / name


def main():
    try:
        sys.stdout.reconfigure(encoding="utf-8")
    except Exception:
        pass

    parser = argparse.ArgumentParser(description="通用版权头扫描器（只读，检查头三行）")
    parser.add_argument("directory", nargs="?", default=".",
                        help="要扫描的目录（默认当前目录）")
    parser.add_argument("--all", action="store_true",
                        help="列出所有文件（默认只列缺少版权的）")
    parser.add_argument("--ext", nargs="+", default=None,
                        help="只扫指定后缀，如 --ext .py .js")
    args = parser.parse_args()

    root = Path(args.directory).resolve()
    if not root.is_dir():
        parser.error(f"不是目录: {root}")

    suffixes = {e if e.startswith(".") else f".{e}" for e in args.ext} if args.ext else TARGET_SUFFIXES

    ok, missing, unknown = [], [], []
    for path in iter_targets(root, suffixes):
        label = str(path.relative_to(root))
        result = has_copyright(path)
        if result is True:
            ok.append(label)
        elif result is False:
            missing.append(label)
        else:
            unknown.append(label)

    # 输出
    if missing:
        print(f"== 缺少版权声明 ({len(missing)}) ==")
        for label in missing:
            print(f"  [缺] {label}")
        print()
    if unknown:
        print(f"== 无法读取/非文本 ({len(unknown)}) ==")
        for label in unknown:
            print(f"  [?] {label}")
        print()
    if args.all and ok:
        print(f"== 已有版权声明 ({len(ok)}) ==")
        for label in ok:
            print(f"  [有] {label}")
        print()

    total = len(missing) + len(ok) + len(unknown)
    print(f"汇总: 共 {total} 个 | 缺版权 {len(missing)} | 已有 {len(ok)} | 无法读取 {len(unknown)}")

    # 有缺失则返回 1，方便接 CI / 脚本判断
    sys.exit(1 if missing else 0)


if __name__ == "__main__":
    main()
