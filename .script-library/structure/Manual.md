<!-- 版权所有 © 2026 Wisp Breeze。保留所有权利。依 Elastic 许可证授权，详见 LICENSE。 -->

# update-structure.py 使用说明书

命令行工具：在终端里执行，扫描**任意目录**，全量重建一份树状结构文本。不绑定任何具体项目，没有写死的文件名优先表，只依赖 Python 标准库，无需安装任何依赖。

---

## 一、调用格式

```bash
python <脚本路径>/update-structure.py [扫描目录] [选项]
```

- **`<脚本路径>`**：`update-structure.py` 所在位置，与要扫哪个目录无关
- **`[扫描目录]`**：位置参数，省略时为**当前工作目录**
- Windows 上 `python` 可换成 `py`

最容易被绕晕的一点：**脚本放在哪里 ≠ 扫描哪里**。扫描目标由位置参数或当前工作目录决定，与脚本自身位置无关。

但**默认输出位置是跟着脚本走的**：不写 `-o` 时，结构图生成在**本脚本所在目录**的 `project-structure.txt`，与扫描哪个目录无关。这样把脚本长期放在某个 `structure/` 目录里、每次跑一下就更新旁边那份的用法，不需要任何参数。想改落点用 `-o`。

```bash
# 脚本就在当前目录，扫当前目录，输出到脚本同目录
python update-structure.py

# 脚本在别处，扫当前目录（"." 可省略），输出仍落在脚本同目录
python C:\Tools\update-structure.py .

# 先 cd 到目标目录，再调任意位置的脚本
cd /path/to/proj
python C:\Tools\update-structure.py
```

## 二、常用命令

```bash
# 扫当前目录，输出到 <脚本所在目录>/project-structure.txt
python update-structure.py

# 扫指定目录（相对路径或绝对路径都行）
python update-structure.py ../Wisp-Breeze.github.io
python update-structure.py /home/user/proj

# Windows 写法
py update-structure.py .

# 自定义输出文件；父目录不存在会自动创建
python update-structure.py . -o tree.txt
python update-structure.py . -o docs/tree.txt

# 追加排除项，可重复写多次
python update-structure.py . --exclude dist --exclude build

# 限制递归层数，超出只显示目录名不再展开
python update-structure.py . --max-depth 2

# 组合使用
python update-structure.py . --exclude dist --exclude build --max-depth 2 -o docs/tree.txt

# 查看全部参数说明
python update-structure.py -h
```

## 三、参数

| 参数 | 说明 | 默认 |
| --- | --- | --- |
| `directory` | 位置参数，要扫描的目录 | `.`（当前工作目录） |
| `-o`, `--output` | 输出文件路径；父目录不存在会自动创建 | `<脚本所在目录>/project-structure.txt` |
| `--exclude NAME` | 额外排除的**条目名称**，可重复写多次 | 无 |
| `--max-depth N` | 最大递归层数 | 不限 |
| `-h`, `--help` | 显示帮助并退出 | — |

关于路径：

- `directory` 与 `-o` 都接受相对路径，**相对的是终端当前工作目录**，不是脚本所在目录
- 路径含空格或中文时加引号：`python update-structure.py "D:\My Projects\proj"`
- 输出文件放在扫描目录**外面**也可以，脚本按绝对路径比对，不会把它画进结构图

关于 `--exclude`：

- 按**条目名称**匹配，不是路径匹配；任意层级同名条目都会被排除
- 默认已排除 `.git`、`node_modules`，这两个不用重复写
- 想永久加一类噪音目录，改脚本顶部的 `DEFAULT_EXCLUDES`
- 脚本所在目录若位于扫描目标内部，结构图里会出现该目录这一枝（含本脚本与说明书）；不想看到就 `--exclude <脚本所在目录名>`

## 四、行为约定

1. **全量重建**：每次运行先删除旧输出文件再重新生成，删过的文件/目录不会残留在结构图里（"只增不减"不会出现）。
2. **扫描与输出分离**：位置参数决定扫哪儿，默认输出落在脚本同目录，`-o` 可覆盖到任意位置。
3. **统一排序**：非点开头 → 文件 → 目录 → 字母序（不区分大小写）。点开头的条目统一排在最后；同一组内按名称排序。没有任何项目专属的优先顺序。
4. **输出格式**：第一行是 `<扫描目录名>/`，其后为 `├──` / `└──` / `│   ` 树线；目录名尾部带 `/`。固定 **utf-8 + LF**，避免 Windows 下写成 CRLF 导致 diff 满屏红。
5. **输出文件自身不进结构图**：按绝对路径比对排除。
6. **健壮性**：用 `resolve()` 去重防符号链接成环；目录无读取权限时写一行 `└── [无权限读取]` 并继续，不会崩。
7. **控制台**：Windows 下自动把 stdout 切到 utf-8，中文提示不乱码。

## 五、输出示例

对目录 `Demo` 执行 `python update-structure.py Demo`，生成的 `project-structure.txt`（位于脚本同目录）内容为：

```
Demo/
├── index.html
├── README.md
├── assets/
│   ├── logo.webp
│   └── icons/
│       └── favicon.ico
├── src/
│   └── main.py
├── .gitignore
└── .hidden/
    └── secret.txt
```

可以看到：`index.html`、`README.md` 两个文件排在目录前；`assets/` 内文件 `logo.webp` 排在子目录 `icons/` 前；点开头的条目统一沉底。

## 六、终端输出

```
已删除旧文件: C:\Tools\project-structure.txt
已生成: C:\Tools\project-structure.txt
共 42 个条目
```

"共 N 个条目"统计的是树中除根目录行之外的全部文件与目录条目数。首次运行时没有旧文件，"已删除旧文件"那行不会出现。

## 七、常见问题

**Q：PowerShell 提示 `Python was not found; run without arguments to install from the Microsoft Store`？**
这是 Windows 的"应用执行别名"把 `python` 指向了商店占位符，不是脚本的问题。三种解法：改用 `py update-structure.py .`；或直接写解释器绝对路径，如 `"C:\Users\lilin\AppData\Local\Programs\Python\Python314\python.exe" update-structure.py .`；或到「设置 → 应用 → 高级应用设置 → 应用执行别名」关掉 `python.exe` 的别名。

**Q：需要虚拟环境或装第三方包吗？**
不需要。脚本只用 `argparse`、`sys`、`pathlib`，系统 Python 直接跑即可。

**Q：想一个条目都不排除？**
把脚本顶部的 `DEFAULT_EXCLUDES` 改成空集合 `set()` 即可。反过来，若某类噪音目录每次都要排除，直接加进这个集合，省得命令行重复写。

**Q：生成物要不要提交到 GitHub？**
由 `.gitignore` 决定，与脚本无关。`project-structure.txt` 是**衍生物**，可由脚本随时重建；若不想让提交记录跟着目录变动频繁变脏，在 `.gitignore` 里加一行 `project-structure.txt` 忽略即可。脚本本身可以正常提交。

**Q：在编辑器里把某个目录标记为"排除"，会影响扫描结果吗？**
不会。IDE 的目录标记只影响索引和提示，脚本看的是真实文件系统。要少扫一个目录，用 `--exclude <目录名>`。
