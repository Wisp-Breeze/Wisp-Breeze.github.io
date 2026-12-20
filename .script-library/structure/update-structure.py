# 版权所有 © 2026 Wisp Breeze。保留所有权利。依 Elastic 许可证授权，详见 LICENSE。
# -*- coding: utf-8 -*-
"""
通用目录结构生成器：扫描指定目录，全量重建结构文本。

用法：
    python update-structure.py                  # 扫描当前工作目录
    python update-structure.py /path/to/proj    # 扫描指定目录
    python update-structure.py . -o tree.txt    # 自定义输出文件
    python update-structure.py . --exclude dist --exclude build
    python update-structure.py . --max-depth 2  # 只扫两层

约定：
    1. 每次运行先删除旧输出文件，再全量重建，删除过的条目不会残留。
    2. 扫描目标由位置参数决定；默认输出落在【本脚本所在目录】的
       project-structure.txt，与扫描哪个目录无关，-o 可覆盖。
    3. 统一排序：非点开头 -> 文件 -> 目录 -> 字母序（不区分大小写），
       不含任何项目专属的优先顺序。
    4. 输出固定 utf-8 + LF；输出文件自身不纳入结构图。
    5. 默认排除与具体项目无关的通用噪音目录，可用 --exclude 追加。
"""

import argparse
import sys
from pathlib import Path

# 通用噪音目录，按需增删；命令行 --exclude 可追加条目名称。
DEFAULT_EXCLUDES = {".git", "node_modules"}


def sort_key(entry):
    """统一排序键，不含任何项目专属顺序。"""
    return (entry.name.startswith("."), entry.is_dir(), entry.name.casefold())


def walk(directory, prefix, lines, *, output, excludes, max_depth, depth=0, seen=None):
    if seen is None:
        seen = set()
    real = directory.resolve()
    if real in seen:  # 防符号链接成环
        return
    seen.add(real)

    try:
        entries = [
            e for e in directory.iterdir()
            if e.name not in excludes and e.resolve() != output
        ]
    except PermissionError:
        lines.append(prefix + "└── [无权限读取]")
        return

    entries.sort(key=sort_key)

    for index, entry in enumerate(entries):
        is_last = index == len(entries) - 1
        branch = "└── " if is_last else "├── "
        is_dir = entry.is_dir()
        lines.append(prefix + branch + entry.name + ("/" if is_dir else ""))
        if is_dir and (max_depth is None or depth + 1 < max_depth):
            walk(
                entry,
                prefix + ("    " if is_last else "│   "),
                lines,
                output=output,
                excludes=excludes,
                max_depth=max_depth,
                depth=depth + 1,
                seen=seen,
                )


def main():
    try:
        sys.stdout.reconfigure(encoding="utf-8")  # Windows 控制台中文不乱码
    except Exception:
        pass

    parser = argparse.ArgumentParser(description="扫描目录并生成项目结构文本")
    parser.add_argument("directory", nargs="?", default=".",
                        help="要扫描的目录（默认当前工作目录）")
    parser.add_argument("-o", "--output", default=None,
                        help="输出文件（默认 <脚本所在目录>/project-structure.txt）")
    parser.add_argument("--exclude", action="append", default=[], metavar="NAME",
                        help="额外排除的条目名称，可重复")
    parser.add_argument("--max-depth", type=int, default=None, metavar="N",
                        help="最大递归层数（默认不限）")
    args = parser.parse_args()

    root = Path(args.directory).resolve()
    if not root.is_dir():
        parser.error(f"不是目录: {root}")

    output = (Path(args.output).resolve() if args.output
              else Path(__file__).resolve().parent / "project-structure.txt")
    excludes = DEFAULT_EXCLUDES | set(args.exclude)

    if output.exists():
        output.unlink()
        print(f"已删除旧文件: {output}")

    lines = []
    walk(root, "", lines, output=output, excludes=excludes, max_depth=args.max_depth)

    content = "\n".join([root.name + "/"] + lines) + "\n"
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(content, encoding="utf-8", newline="\n")  # 固定 LF，避免 diff 满屏红

    print(f"已生成: {output}")
    print(f"共 {len(lines)} 个条目")


if __name__ == "__main__":
    main()
