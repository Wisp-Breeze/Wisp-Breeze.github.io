// 版权所有 (c) 2026 Wisp Breeze。保留所有权利。
/* ---------- 1. head 元信息（CSS + 图标 + JS）---------- */
const master_head = `
<link rel="apple-touch-icon" sizes="180x180" href="/assets/icons/apple-touch-icon.png">
<link rel="icon" type="image/png" sizes="32x32" href="/assets/icons/favicon-32x32.png">
<link rel="icon" type="image/png" sizes="16x16" href="/assets/icons/favicon-16x16.png">
<link rel="icon" href="/assets/icons/favicon.ico">
<link rel="manifest" href="/assets/icons/site.webmanifest">
<link rel="stylesheet" href="/master-copy/master-copy.css">
`;

/* ---------- 2. 单个按钮模板 ---------- */
const master_button = (jump, name) =>
    `<li><a href="${jump}">${name}</a></li>`;

/* ---------- 3. nav 模板（logo 固定 + 按钮列表）---------- */
const buildNav = (buttonList = []) => {
    const btns = buttonList.map(b => master_button(b.jump, b.name)).join('');
    return `
<nav>
    <ul>
        <li class="logo">
            <img src="/assets/logo-copyright/Logo_Web_2026-12-16.webp" alt="Wisp Breeze">
            <span class="logo-text">Wisp Breeze</span>
        </li>
        ${btns}
    </ul>
</nav>`;
};

/* ---------- 4. 按钮仓库 + 对外 API ---------- */
const _buttonList = [];

window.WispNav = {
    /* 追加一个按钮（调用几次出几个），支持链式 */
    add(jump, name) {
        _buttonList.push({ jump, name });
        this.render();          // 每次加完自动刷新 nav
        return this;
    },
    /* 生成当前 nav 的 HTML */
    build() {
        return buildNav(_buttonList);
    },
    /* 渲染/替换页面上的 nav */
    render() {
        const html = this.build();
        const old = document.querySelector('nav');
        if (old) {
            old.outerHTML = html;                                  // 已注入则替换
        } else if (document.body) {
            document.body.insertAdjacentHTML('afterbegin', html);  // 没有则插到 body 顶部
        }
    }
};

/* ---------- 5. 自动注入 ---------- */
// head 元信息：立即注入（head 此时一定已存在）
document.head.insertAdjacentHTML('beforeend', master_head);
// insertAdjacentHTML 插入的 <script> 不会执行，device-detect 需动态创建节点才会运行
const _deviceDetect = document.createElement('script');
_deviceDetect.src = '/js/device-detect.js';
document.head.appendChild(_deviceDetect);
// nav：等 body 解析好再注入（默认只有 logo）
document.addEventListener('DOMContentLoaded', () => {
    if (!document.querySelector('nav')) {
        document.body.insertAdjacentHTML('afterbegin', buildNav());
    }
});
