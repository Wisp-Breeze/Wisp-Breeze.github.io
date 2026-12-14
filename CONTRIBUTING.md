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


## 网页开头必须声明图标（Favicon & Icons）

所有公开页面（如 `index.html`、`home.html`、`404.html` 等）的 `<head>` 区域，**必须**包含完整的图标声明代码。禁止省略、禁止随意修改路径。

### 标准代码

将以下代码放置在 `<head>` 标签内、`charset` 与 `viewport` 声明之后、`<title>` 之前：


 ``` 
<link rel="apple-touch-icon" sizes="180x180" href="assets/icons/apple-touch-icon.png">

<link rel="icon" type="image/png" sizes="32x32" href="assets/icons/favicon-32x32.png">

<link rel="icon" type="image/png" sizes="16x16" href="assets/icons/favicon-16x16.png">

<link rel="icon" href="assets/icons/favicon.ico">

<link rel="manifest" href="assets/icons/site.webmanifest">
 ``` 


## 网页必须引入设备跳转脚本（Device Redirect）

所有公开页面（如 `index.html`、`home.html`、`404.html` 等）的 `<head>` 区域，必须引入公共跳转脚本。禁止省略、禁止随意修改路径。

### 标准代码

将以下代码放置在 `<head>` 标签内、`charset` 与 `viewport` 声明之后、`<title>` 之前：

``` 
<script src="js/device-detect.js"></script>
``` 
