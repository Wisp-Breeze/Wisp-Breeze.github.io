<!-- 版权所有 (c) 2026 Wisp Breeze。保留所有权利。 -->
# Wisp Breeze 母版注入系统 · API 开放手册

> 适用文件：`/master-copy/master-copy.js`

---

## 一、这是什么

母版注入系统。任何页面**只需引入一行 `<script>`**，即可自动获得：

1. `<head>` 注入：CSS、图标（favicon）、manifest、device-detect
2. `<body>` 顶部注入：全站统一的 `<nav>`（logo 固定，按钮按需追加）

**设计目标**：改一处母版，全站同步；页面零样板代码。

> 类比（Java / Python 视角）：`WispNav` 是一个**全局单例**，内部持有一个**按钮缓冲区（List）**，`add()` 往缓冲区追加，`render()` 把缓冲区渲染成 HTML 字符串注入页面。`add()` 返回 `this`，因此支持链式调用（等同 `StringBuilder.append()`）。

---

## 二、快速开始

### 1. 引入（唯一必做）

在页面 `<head>` 里加一行：

```html
<script src="/master-copy/master-copy.js"></script>
```

放 `<head>` 或 `<body>` 开头均可，脚本执行后自动完成注入。

### 2. 完成

至此页面已自动拥有：全站样式 + favicon + 顶部 nav（仅 logo）。
**首页到此为止即可**（不需要按钮）。

### 3.（可选）加按钮

在页面自己的 `<script>` 里调用：

```html
<script>
WispNav.add('/home.html', '返回首页')
       .add('/works.html', '作品集');
</script>
```

调用几次就出现几个按钮，顺序即代码书写顺序。

---

## 三、API 参考

### `window.WispNav`

全局单例对象，引入脚本后自动挂载到 `window`。

---

### `WispNav.add(jump, name)` → `WispNav`

追加一个导航按钮到缓冲区，并**自动重新渲染** nav。

| 参数 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `jump` | `string` | 是 | 跳转地址（href）。**建议带根斜杠** `/`，如 `/home.html`，避免深层页面相对路径 404 |
| `name` | `string` | 是 | 按钮显示文字 |

**返回值**：`WispNav` 实例（支持链式调用）。

```js
// 单个
WispNav.add('/home.html', '返回首页');

// 链式多个
WispNav.add('/home.html', '返回首页')
       .add('/works.html', '作品集')
       .add('/about.html', '关于');

// 非链式也可
WispNav.add('/home.html', '返回首页');
WispNav.add('/works.html', '作品集');
```

> 每次 `add` 内部都会触发 `render()`，无需手动调用 `render()`。

---

### `WispNav.build()` → `string`

把当前缓冲区的所有按钮渲染成完整 `<nav>` 的 HTML 字符串（含 logo）。**只返回字符串，不修改页面。**

**返回值**：`string`（完整 nav 的 HTML）。

```js
const html = WispNav.build();
console.log(html);  // "<nav><ul>...logo...按钮...</ul></nav>"
```

用途：需要自行处理 HTML 字符串时（如 SSR、拼接）。普通页面一般用不到。

---

### `WispNav.render()` → `void`

把当前 `build()` 的结果写入页面：

- 页面已有 `<nav>` → 用 `outerHTML` **整体替换**（避免重复 nav）
- 页面无 `<nav>` → 插到 `<body>` 最前（`afterbegin`）

一般无需手动调用（`add()` 已自动调用）。仅在**清空后重建**等高级场景使用。

---

## 四、自动注入行为（无需调用，脚本加载即执行）

| 时机 | 动作 | 位置 |
|---|---|---|
| 脚本解析时（立即） | 注入 CSS / 图标 / manifest / device-detect | `<head>` 末尾（`beforeend`） |
| `DOMContentLoaded` | 注入默认 nav（仅 logo，无按钮） | `<body>` 顶部（`afterbegin`） |

> ⚠️ 因为默认会先注入一个"仅 logo"的 nav，子页 `add()` 时通过 `outerHTML` 把它替换成带按钮的版本，**全程只会有 1 个 nav，不会重复**。

---

## 五、注入内容清单

### head 注入（`master_head`）

```html
<link rel="apple-touch-icon" sizes="180x180" href="/assets/icons/apple-touch-icon.png">
<link rel="icon" type="image/png" sizes="32x32" href="/assets/icons/favicon-32x32.png">
<link rel="icon" type="image/png" sizes="16x16" href="/assets/icons/favicon-16x16.png">
<link rel="icon" href="/assets/icons/favicon.ico">
<link rel="manifest" href="/assets/icons/site.webmanifest">
<link rel="stylesheet" href="/master-copy/master-copy.css">
<script src="/js/device-detect.js"></script>
```

### body 注入（nav）

```html
<nav>
  <ul>
    <li class="logo">
      <img src="/assets/logo-copyright/Logo_Web_2026-12-16.webp" alt="Wisp Breeze">
      <span class="logo-text">Wisp Breeze</span>
    </li>
    <!-- 按钮由 add() 生成：<li><a href="jump">name</a></li> -->
  </ul>
</nav>
```

---

## 六、常见场景配方

### 首页（只要 logo，不要按钮）
```html
<!-- 只引脚本，不调 add -->
<script src="/master-copy/master-copy.js"></script>
```

### 内页（返回首页按钮）
```html
<script src="/master-copy/master-copy.js"></script>
...
<script>
WispNav.add('/home.html', '返回首页');
</script>
```

### 多按钮页
```html
<script>
WispNav.add('/home.html', '返回首页')
       .add('/works.html', '作品集')
       .add('/contact.html', '联系');
</script>
```

### 自定义按钮文字/语言
```js
WispNav.add('/home.html', 'Back to Home');   // 英文站
WispNav.add('/home.html', '返家');            // 自定义文案
```

---

## 七、注意事项 / FAQ

| 问题 | 说明 |
|---|---|
| **nav 没出现** | 检查 `master-copy.js` 是否 404（路径是否正确、是否起了本地服务）。`file://` 双击打开会因根路径 `/` 失效而 404，请用 `python -m http.server` |
| **出现两个 nav** | 确认页面 HTML 里没有**手写** `<nav>`；nav 必须由注入生成，页面别再写一份 |
| **按钮点了 404** | `jump` 没带根斜杠 `/`。深层页面用相对路径会错，统一写 `/home.html` |
| **按钮没生效** | `add()` 需在 `DOMContentLoaded` 之后（或包在里头）执行，确保默认 nav 已注入 |
| **能改 logo 吗** | logo 在母版 `buildNav()` 里写死，改母版即全站生效；暂不支持单页覆盖 |
| **首页也有"返回首页"？** | 首页不调 `add()` 即可，默认只有 logo |

---

## 八、维护者指南（改母版）

| 想改什么 | 改哪里 |
|---|---|
| 全站样式 | `/master-copy/master-copy.css` |
| favicon / 图标 | `master_head` 常量里的 link 列表 |
| logo / 品牌名 | `buildNav()` 里的 `.logo` 块 |
| 按钮 HTML 结构 | `master_button(jump, name)` 函数 |
| 注入位置 | 文件底部 `insertAdjacentHTML` 调用处 |

---

## 附：一句话心智模型

> `WispNav` = 单例对象 + List 缓冲区 + 模板字符串渲染器。
> `add()` 往缓冲区塞数据并返回 `this`（链式），`render()`/`build()` 把缓冲区渲染成 HTML 注入页面。
> 与 Java `StringBuilder.append()` 链式、Python `list.append()` + `f-string` 拼接完全同理。
