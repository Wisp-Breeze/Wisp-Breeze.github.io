<!-- 版权所有 (c) 2026 Wisp Breeze。保留所有权利。依 Elastic 许可证授权，详见 LICENSE。 -->
# 开发规范


## 样式取值规范

源码中涉及的尺寸、字号与颜色取值，须遵循以下统一约定，禁止混用多套写法。

### 布局尺寸：视口单位 vh / vw

盒模型尺寸、内外边距、定位偏移等长度值，统一采用视口单位（Viewport Units）
`vh` / `vw`，禁止使用 `px`、`%`、`pt`、`cm` 等固定或其他相对单位。

### 字体字号：em

`font-size` 及与字号相关的排版数值统一采用 `em`，使字号随父级上下文缩放，
禁止使用 `px` 及其他绝对单位。

### 色彩：十六进制色值

所有颜色统一采用十六进制写法（`#RRGGBB`，可缩写为 `#RGB`），
建议全小写；禁止使用颜色关键字以及 `rgb()` / `hsl()` 等函数写法。
需要透明度时使用 8 位十六进制 `#RRGGBBAA`，不破例改用 `rgba()`。


## 源文件必须声明版权（Copyright Header）

所有源文件（如 `*.html`、`*.js`、`*.css`等）的**首行**，**必须**包含完整的版权声明代码。禁止省略、禁止改动署名格式。

### 规则

- 署名统一为「Wisp Breeze」（空格），与 `LICENSE` 首行一致；`Wisp-Breeze`（连字符）为 GitHub 账号、`WispBreeze`（连写）为显示名，均不作为版权署名。
- 新建文件先添加声明，再编写代码。
- 禁止删除或改动已有文件中的该声明。
- 二进制资源（如 `*.png`、`*.jpg`、`*.ico`、`*.woff2`等）不适用文本声明，其版权随本仓库 `LICENSE` 与 `NOTICE` 一并覆盖。

### 标准代码

将以下代码置于文件**首行**，位于任何代码（含 `<!DOCTYPE>`）之前：

HTML（`.html`）：
- `放置于首行，<!DOCTYPE> 之前`
````
<!-- 版权所有 (c) 2026 Wisp Breeze。保留所有权利。依 Elastic 许可证授权，详见 LICENSE。 -->
````

JavaScript（`.js`）：
- `放置于首行，任何代码之前`
````
// 版权所有 (c) 2026 Wisp Breeze。保留所有权利。依 Elastic 许可证授权，详见 LICENSE。
````

CSS（`.css`）：
- `放置于首行，任何 @charset/规则之前`
````
/* 版权所有 (c) 2026 Wisp Breeze。保留所有权利。依 Elastic 许可证授权，详见 LICENSE。 */
````

JSON / webmanifest（`.json`、`.webmanifest`）：
- `放置于根对象内部，作为顶层键`
````
"copyright": "版权所有 (c) 2026 Wisp Breeze。保留所有权利。依 Elastic 许可证授权，详见 LICENSE。"
````

XML / SVG（`.xml`、`.svg`）：
- `放置于<?xml?> 声明之后，<svg>/根标签之前`
````
<?xml version="1.0" encoding="UTF-8"?>
<!-- 版权所有 (c) 2026 Wisp Breeze。保留所有权利。依 Elastic 许可证授权，详见 LICENSE。 -->
````

YAML（`.yml`、`.yaml`）：
- `放置于首行，# 注释`
````
# 版权所有 (c) 2026 Wisp Breeze。保留所有权利。依 Elastic 许可证授权，详见 LICENSE。
````

Markdown（`.md`）：
- `放置于首行，<!-- -->`
````
<!-- 版权所有 (c) 2026 Wisp Breeze。保留所有权利。依 Elastic 许可证授权，详见 LICENSE。 -->
````

## 网页开头必须声明图标（Favicon & Icons）

所有公开页面（如 `index.html`、`home.html`、`404.html` 等）的 `<head>` 区域，**必须**包含完整的图标声明代码。禁止省略、禁止随意修改路径。

### 标准代码

将以下代码放置在 `<head>` 标签内、`charset` 与 `viewport` 声明之后、`<title>` 之前：


 ```` 
<link rel="apple-touch-icon" sizes="180x180" href="assets/icons/apple-touch-icon.png">

<link rel="icon" type="image/png" sizes="32x32" href="assets/icons/favicon-32x32.png">

<link rel="icon" type="image/png" sizes="16x16" href="assets/icons/favicon-16x16.png">

<link rel="icon" href="assets/icons/favicon.ico">

<link rel="manifest" href="assets/icons/site.webmanifest">
 ````


## 网页必须引入设备跳转脚本（Device Redirect）

所有公开页面（如 `index.html`、`home.html`、`404.html` 等）的 `<head>` 区域，必须引入公共跳转脚本。禁止省略、禁止随意修改路径。

### 标准代码

将以下代码放置在 `<head>` 标签内、`charset` 与 `viewport` 声明之后、`<title>` 之前：

````
<script src="js/device-detect.js"></script>
```` 
