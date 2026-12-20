<!-- 版权所有 © 2026 Wisp Breeze。保留所有权利。依 Elastic 许可证授权，详见 LICENSE。 -->
# 开发规范


## 样式取值规范（Style Value Specification）

源码中涉及的尺寸、字号与颜色取值，以**视口单位为主单位**；仅在视口单位无法正确表达时，使用「例外单位白名单」内的单位，并严格遵循对应场景。禁止混用多套写法。

本规范分四部分：**一、主单位** → **二、例外白名单** → **三、禁用单位** → **四、色彩**。
前三者管「长度类取值」，第四部分管「颜色取值」。

### 一、主单位：视口单位 vh / vw

盒模型尺寸、内外边距、定位偏移、圆角、阴影长度与位移等长度值，统一采用视口单位（Viewport Units）`vh` / `vw`。需要按视口较短边或动态视口缩放时，可使用同族单位 `vmin` / `vmax` / `dvmin`，其取值规范与 `vh` / `vw` 一致。凡能用视口单位表达的数值，**必须**首选视口单位，不得改用其他单位。

### 二、例外单位白名单

以下单位仅在所列场景下允许使用，超出场景一律回退到主单位（视口单位）。

#### 2.1 px：级描边与极小固定位移

- **允许**：`border` 的 1px 级描边、`inset` 高光线等不随字号缩放的极细描边；以及不随视口缩放更稳定的微小交互位移。
- **理由**：低于 1 视口单位的细线若强行写成 `vh` / `vw`，在不同分辨率下会缩放失真甚至消失。
- **禁止**：盒模型尺寸、内外边距、字号、圆角、阴影长度。

#### 2.2 %：相对父级或自身的比例与居中回拉

- **允许**：`left` / `top` 的 `50%` 定位、`transform: translate(-50%, -50%)` 等相对自身尺寸的居中回拉，以及必须相对父容器而非视口计算的比例。
- **理由**：绝对定位居中依赖「相对自身宽度的一半」回拉，视口单位无法表达「自身宽度」。
- **禁止**：盒模型尺寸、内外边距、字号；不得用 `%` 替代本可用 `vh` / `vw` 表达的数值。

#### 2.3 em / rem：字号与排版相关数值

- `font-size` 及与字号相关的排版数值（字间距、随字号缩放的描边粗细等）统一采用 `em`，使字号随父级上下文缩放。
- `rem` 仅在需要锚定根字号、不随父级缩放时允许使用，其余字号一律采用 `em`。
- **禁止**使用 `px` 及其他绝对单位表示字号。

### 三、禁用单位（直接排除）

以下单位在本项目中不使用，源码中出现即视为不合规：
`pt`、`cm`、`mm`、`in`、`pc`、`q` 等物理 / 印刷绝对单位。

### 四、色彩：十六进制色值

所有颜色统一采用十六进制写法（`#RRGGBB`，可缩写为 `#RGB`），建议全小写；禁止使用颜色关键字以及 `rgb()` / `hsl()` 等函数写法。需要透明度时使用 8 位十六进制 `#RRGGBBAA`，不破例改用 `rgba()`。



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
<!-- 版权所有 © 2026 Wisp Breeze。保留所有权利。依 Elastic 许可证授权，详见 LICENSE。 -->
````

JavaScript（`.js`）：
- `放置于首行，任何代码之前`
````
// 版权所有 © 2026 Wisp Breeze。保留所有权利。依 Elastic 许可证授权，详见 LICENSE。
````

CSS（`.css`）：
- `放置于首行，任何 @charset/规则之前`
````
/* 版权所有 © 2026 Wisp Breeze。保留所有权利。依 Elastic 许可证授权，详见 LICENSE。 */
````

JSON / webmanifest（`.json`、`.webmanifest`）：
- `放置于根对象内部，作为顶层键`
````
"copyright": "版权所有 © 2026 Wisp Breeze。保留所有权利。依 Elastic 许可证授权，详见 LICENSE。"
````

XML / SVG（`.xml`、`.svg`）：
- `放置于<?xml?> 声明之后，<svg>/根标签之前`
````
<?xml version="1.0" encoding="UTF-8"?>
<!-- 版权所有 © 2026 Wisp Breeze。保留所有权利。依 Elastic 许可证授权，详见 LICENSE。 -->
````

YAML（`.yml`、`.yaml`）：
- `放置于首行，# 注释`
````
# 版权所有 © 2026 Wisp Breeze。保留所有权利。依 Elastic 许可证授权，详见 LICENSE。
````

Markdown（`.md`）：
- `放置于首行，<!-- -->`
````
<!-- 版权所有 © 2026 Wisp Breeze。保留所有权利。依 Elastic 许可证授权，详见 LICENSE。 -->
````

Python （`.py`）：
- `放置于首行，# 注释`
````
# 版权所有 © 2026 Wisp Breeze。保留所有权利。依 Elastic 许可证授权，详见 LICENSE。
````

PowerShell （`.ps1`）：
- `放置于首行，# 注释`
````
# 版权所有 © 2026 Wisp Breeze。保留所有权利。依 Elastic 许可证授权，详见 LICENSE。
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
