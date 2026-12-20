// 版权所有 © 2026 Wisp Breeze。保留所有权利。依 Elastic 许可证授权，详见 LICENSE。
function renderNotice() {
    const html = `
<style>${NOTICE_CSS}</style>
<div class="wb-notice">

  <div class="nt-head">
    <div class="nt-title">Wisp Breeze (Wisp-Breeze.github.io)</div>
    <div class="nt-copy">© 2026 Wisp Breeze（李凌云）. 保留所有权利（All Rights Reserved）.</div>
    <p class="nt-intro">本文件为项目资产权属总览声明（NOTICE）。各部分的详细条款见下方对应文件，本文件与其指向的文件共同构成完整权属说明。</p>
  </div>

  <!-- ============ 0. AI 生成内容声明 ============ -->
  <section class="nt-card ai">
    <h3 class="nt-h"><span class="nt-no">0</span> AI 生成内容声明 <span class="badge badge-ai">AI 生成</span></h3>
    <p class="nt-lead">本项目部分资产属于 AI 生成内容（详见第 1 条所列图像资产），生成工具为腾讯元宝（TencentYuanbao）。</p>

    <div class="nt-sec">
      <h4 class="nt-st">【权利归属】</h4>
      <p>依《腾讯元宝用户服务协议》第 5.3 条，上述生成内容的权利归本人（或依法享有相关知识产权的权利人）所有。</p>
    </div>

    <div class="nt-sec">
      <h4 class="nt-st">【AI 标识】</h4>
      <p>依《人工智能生成合成内容标识办法》及《互联网信息服务深度合成管理规定》，本声明以显著方式标明上述内容系由人工智能生成。</p>
    </div>

    <div class="nt-sec">
      <h4 class="nt-st">【关于水印】</h4>
      <p>上述图像通过腾讯元宝官方“无水印保存”功能导出，未使用任何第三方去水印工具。本人知悉：去除显式水印不免除本人在后续使用、传播时依法主动、显著标明 AI 生成属性的义务，相关责任由本人承担；文件隐式标识（元数据数字指纹）予以保留，未作移除或篡改。去水印操作遵循腾讯元宝客户端内的相关规则（存档见 TencentYuanbao-AI-Watermark-Removal-Rules.md），完整条款以腾讯官方公示为准。</p>
    </div>

    <div class="nt-sec">
      <h4 class="nt-st">协议原文</h4>
      <p><a href="https://rule.tencent.com/rule/202403110001" target="_blank" rel="noopener">《腾讯元宝用户服务协议》</a></p>
      <p class="nt-dim">依该协议要求，本声明以显著方式标明上述内容系由人工智能生成。</p>
    </div>
  </section>

  <!-- ============ 1. AI 生成图像资产 ============ -->
  <section class="nt-card ai">
    <h3 class="nt-h"><span class="nt-no">1</span> AI 生成图像资产 <span class="badge badge-ai">AI 生成</span></h3>
    <dl class="nt-meta">
      <dt>说明</dt>
      <dd>由权利人使用腾讯元宝基于第三方素材加工生成的 AI 衍生图像；对外发布时依第 0 条标明 AI 生成。</dd>
      <dt>资产路径</dt>
      <dd><code>assets/images/index-scene-*.webp</code>（晨 / 午 / 暮 / 夜，含移动端 -m 版本）</dd>
    </dl>
  </section>

  <!-- ============ 2. 源代码 / 代码资产 ============ -->
  <section class="nt-card code">
    <h3 class="nt-h"><span class="nt-no">2</span> 源代码 / 代码资产 <span class="badge badge-lic">Elastic License 2.0</span></h3>
    <p class="nt-lead">本项目源代码（HTML / JavaScript / CSS 及相关脚本）以 Elastic License 2.0（源码可用，非 OSI 开源许可）授权。</p>

    <dl class="nt-meta">
      <dt>详见</dt><dd><code>LICENSE</code></dd>
    </dl>

    <div class="nt-sec">
      <h4 class="nt-st">校验</h4>
      <p>LICENSE 文件采用 SHA-256 哈希锚定，防止被恶意篡改或冒名替换。</p>
      <p>初始版本 v1.0（2026-12-14）</p>
      <p>LICENSE SHA-256（按获取方式区分）：</p>
      <ul class="nt-list">
        <li><b>LF 版本</b>（GitHub 存储 / Unix / 网页 Raw 下载，3280 字节）：
          <div class="nt-hash">7914f6d3dc7ced53f42081c32019006a94a0e2dfdd47375ff962768ece8af06a8</div></li>
        <li><b>CRLF 版本</b>（Windows git clone 默认检出，3327 字节）：
          <div class="nt-hash">a5a106b788b394718d5ff0ee068f0527ccb820c194db999b4438fa7655a0de31</div></li>
      </ul>
      <p class="nt-dim">两者内容完全一致，差异仅源于 Windows 换行符转换（core.autocrlf=true），属正常现象。</p>
    </div>
  </section>

  <!-- ============ 3. 徽标 / 商标 ============ -->
  <section class="nt-card logo">
    <h3 class="nt-h"><span class="nt-no">3</span> 徽标 / 商标 <span class="badge badge-ban">专有资产 · 未经授权禁止使用</span></h3>
    <p class="nt-lead">Wisp Breeze 图形徽标、"Wisp Breeze" 名称及其一切衍生形态，均为 Wisp Breeze（李凌云）的原创作品，著作权与商标权另行主张。</p>
    <div class="nt-warn">⚠ 徽标为权利人专有资产，不受 Elastic License 2.0 约束；未经书面授权，禁止以任何形式复制、修改、演绎、转载、商用或再分发——请勿触碰。</div>
    <dl class="nt-meta">
      <dt>权属声明</dt><dd><code>assets/logo-copyright/COPYRIGHT.md</code></dd>
      <dt>使用政策</dt><dd><code>assets/logo-copyright/LICENSE-LOGO</code></dd>
    </dl>
  </section>

  <!-- ============ 4. 徽标衍生文件 ============ -->
  <section class="nt-card logo-sub">
    <h3 class="nt-h"><span class="nt-no">4</span> 徽标衍生文件 <span class="badge badge-ban">专有衍生 · 禁止擅用</span></h3>
    <p class="nt-lead">以下文件为徽标的衍生使用形态，权属与第 3 条一致。</p>

    <div class="nt-sec">
      <h4 class="nt-st">assets/icons/ 下全部网站 / PWA 图标</h4>
      <p>favicon*.png、favicon.ico、android-chrome-*.png、apple-touch-icon.png、site.webmanifest</p>
    </div>
    <div class="nt-sec">
      <h4 class="nt-st">assets/logo-copyright/ 目录下</h4>
      <p>全部徽标源文件与声明文件</p>
    </div>
  </section>

  <!-- ============ 5. 资产细明 ============ -->
  <section class="nt-card">
    <h3 class="nt-h"><span class="nt-no">5</span> 资产细明</h3>

    <!-- (1) 自有资产 -->
    <div class="nt-block">
      <h4 class="nt-bt">(1) 自有资产</h4>
      <p class="nt-dim">以下资产由权利人（Wisp Breeze / 李凌云）独立原创，著作权归权利人所有，不受本项目代码许可证（LICENSE）约束。</p>

      <div class="nt-sub owned">
        <h5 class="nt-st">品牌徽标（Logo）<span class="badge badge-ban">专有资产 · 未经授权禁止使用</span></h5>
        <dl class="nt-meta">
          <dt>权属</dt><dd>Wisp Breeze 图形徽标及 "Wisp Breeze" 名称为权利人原创。</dd>
          <dt>声明文件</dt><dd><code>assets/logo-copyright/COPYRIGHT.md</code></dd>
          <dt>授权政策</dt><dd><code>assets/logo-copyright/LICENSE-LOGO</code>（专有授权，非开源）</dd>
        </dl>
        <div class="nt-sec">
          <h6 class="nt-st2">源文件目录 assets/logo-copyright/</h6>
          <ul class="nt-file">
            <li><code>Logo_Final_2026-12-16.af</code><span>定稿源文件</span></li>
            <li><code>Logo_Draft_2026-12-16.af</code><span>草稿</span></li>
            <li><code>Logo_Ownership_2026-12-16.af/.png</code><span>权属佐证</span></li>
            <li><code>Logo_Vector_2026-12-16.svg</code><span>矢量版</span></li>
            <li><code>Logo_Universal_2026-12-16.png</code><span>通用版</span></li>
            <li><code>Logo_Web_2026-12-16.webp</code><span>Web 版</span></li>
            <li><code>Logo_AI_Reference_2026-12-16.png</code><span>AI 参考图（仅创作参考，非成品资产）</span></li>
          </ul>
        </div>
        <p class="nt-dim">备注：徽标为专有资产，不适用代码许可证；AI 参考图仅为创作过程素材，不计入原创成品。</p>
      </div>

      <div class="nt-sub owned2">
        <h5 class="nt-st">网站 / PWA 图标（Icons）<span class="badge badge-ban">专有衍生 · 禁止擅用</span></h5>
        <dl class="nt-meta">
          <dt>权属</dt><dd>均为上方徽标的衍生使用形态，权属与徽标一致。</dd>
          <dt>目录</dt><dd><code>assets/icons/</code></dd>
        </dl>
        <ul class="nt-file">
          <li><code>favicon.ico</code> <code>favicon-16x16.png</code> <code>favicon-32x32.png</code></li>
          <li><code>android-chrome-192x192.png</code> <code>android-chrome-512x512.png</code></li>
          <li><code>apple-touch-icon.png</code> <code>site.webmanifest</code></li>
        </ul>
        <p class="nt-dim">适用政策：同徽标（COPYRIGHT.md / LICENSE-LOGO），不构成开源或默示授权。</p>
      </div>
    </div>

    <!-- (2) 第三方资产 -->
    <div class="nt-block">
      <h4 class="nt-bt">(2) 第三方资产</h4>

      <!-- 封面页背景图 -->
      <div class="nt-sub third">
        <h5 class="nt-st">封面页背景图 <span class="badge badge-ai2">AI 衍生图</span><span class="badge badge-noncom">非商用</span></h5>
        <dl class="nt-meta">
          <dt>内容源</dt><dd><a href="https://www.bilibili.com/opus/788170251851268097?from=search&amp;spm_id_from=333.337.0.0" target="_blank" rel="noopener">bilibili.com/opus/788170251851268097</a></dd>
          <dt>内容发布者</dt><dd>_浑金白玉_</dd>
          <dt>版权归属方</dt><dd>上海米哈游网络科技股份有限公司</dd>
          <dt>作品来源</dt><dd>《原神》游戏画面（提瓦特场景）</dd>
          <dt>权利声明</dt><dd>© miHoYo. All rights reserved.</dd>
          <dt>资产类型</dt><dd>AI 衍生图（图生图 + 风格化 + 光影时段调整）</dd>
          <dt>生成工具</dt><dd>腾讯元宝（Tencent Yuanbao）</dd>
          <dt>加工说明</dt><dd>油画笔触风格化；调整光影呈现四时段（晨/午/暮/夜）</dd>
          <dt>用途</dt><dd>封面页背景图</dd>
          <dt>使用范围</dt><dd>非商用</dd>
        </dl>
        <div class="nt-sec">
          <h6 class="nt-st2">产出文件</h6>
          <ul class="nt-file">
            <li><code>assets/images/index/index-scene-dusk.webp</code> / <code>index-scene-dusk-m.webp</code></li>
            <li><code>assets/images/index/index-scene-morn.webp</code> / <code>index-scene-morn-m.webp</code></li>
            <li><code>assets/images/index/index-scene-noon.webp</code> / <code>index-scene-noon-m.webp</code></li>
            <li><code>assets/images/index/index-scene-night.webp</code> / <code>index-scene-night-m.webp</code></li>
          </ul>
        </div>
        <div class="nt-sec">
          <h6 class="nt-st2">原始内容存档</h6>
          <ul class="nt-file">
            <li><code>assets/images/index/source.jpg</code></li>
          </ul>
        </div>
      </div>

      <!-- 原神页背景图 -->
      <div class="nt-sub third">
        <h5 class="nt-st">游戏档案原神页背景图 <span class="badge badge-noncom">非商用</span></h5>
        <dl class="nt-meta">
          <dt>内容源</dt><dd><a href="https://act.mihoyo.com/ys/event/community-content-collection/index.html?game_biz=hk4e_cn&amp;mhy_presentation_style=fullscreen&amp;mhy_auth_required=true&amp;mhy_hide_status_bar=true#/wallpaper" target="_blank" rel="noopener">米游社 · 官方社区内容展示 · 版本壁纸</a></dd>
          <dt>版权归属方</dt><dd>上海米哈游网络科技股份有限公司</dd>
          <dt>作品来源</dt><dd>《原神》官方壁纸（米游社·官方社区内容展示·版本壁纸）</dd>
          <dt>权利声明</dt><dd>© miHoYo. All rights reserved.</dd>
          <dt>资产类型</dt><dd>图片</dd>
          <dt>用途</dt><dd>原神档案背景图</dd>
          <dt>使用范围</dt><dd>非商用</dd>
          <dt>资产路径</dt>
          <dd><code>assets/images/profile/profile-scene-dusk-ys.webp</code><br><code>assets/images/profile/profile-scene-dusk-ys-m.webp</code></dd>
        </dl>
      </div>

      <!-- 字体：五款 -->
      <div class="nt-sub third font">
        <h5 class="nt-st">Varela Round 字体 <span class="badge badge-lic">OFL</span></h5>
        <dl class="nt-meta">
          <dt>来源</dt><dd>Google Fonts</dd>
          <dt>许可证</dt><dd>SIL Open Font License (OFL)</dd>
          <dt>许可证全文</dt><dd><code>assets/fonts/VarelaRound/OFL.txt</code></dd>
          <dt>适用说明</dt><dd>该文件为第三方资产，不适用本项目代码的 Elastic License，依其自带 OFL 条款使用。未修改字体文件。</dd>
        </dl>
      </div>

      <div class="nt-sub third font">
        <h5 class="nt-st">天王星像素 (Uranus Pixel 11Px) 字体 <span class="badge badge-lic">GPL-2.0</span></h5>
        <dl class="nt-meta">
          <dt>来源</dt><dd><a href="https://github.com/scott0107000/Uranus-Pixel" target="_blank" rel="noopener">github.com/scott0107000/Uranus-Pixel</a></dd>
          <dt>作者</dt><dd>Luke Liu</dd>
          <dt>版权方</dt><dd>文泉驿信任委员会 (Board of Trustees), FangQ, Firefly</dd>
          <dt>许可证</dt><dd>GNU General Public License v2</dd>
          <dt>许可证全文</dt><dd><code>assets/fonts/UranusPixel/LICENSE.txt</code></dd>
          <dt>适用说明</dt><dd>该文件为第三方资产，不适用本项目代码的 Elastic License，依其自带 GPL-2.0 条款使用。本项目仅作网页字体引用，未修改字体文件。</dd>
        </dl>
      </div>

      <div class="nt-sub third font">
        <h5 class="nt-st">平方上上谦体 (PingFangSSQianTi) 字体 <span class="badge badge-ok">免费商用</span></h5>
        <dl class="nt-meta">
          <dt>来源</dt><dd>罗庄区平方造字设计中心</dd>
          <dt>授权方式</dt><dd>作者声明（免费商用，无标准开源许可证文本）</dd>
          <dt>授权公告</dt><dd><code>assets/fonts/PingFangSSQianTi/平方上上谦体_授权公告.pdf</code></dd>
          <dt>适用说明</dt><dd>该文件为第三方资产，不适用本项目代码的 Elastic License，依作者公开发布的授权公告条款使用。本项目仅作网页字体引用，未修改字体文件。</dd>
        </dl>
      </div>

      <div class="nt-sub third font">
        <h5 class="nt-st">ClawdMono 字体（爪迹等宽 Clawd Mono）<span class="badge badge-lic">Arphic</span></h5>
        <dl class="nt-meta">
          <dt>来源</dt><dd><a href="https://github.com/Carlown/Clawd-Mono/" target="_blank" rel="noopener">github.com/Carlown/Clawd-Mono/</a></dd>
          <dt>作者</dt><dd>Clown</dd>
          <dt>版本</dt><dd>v1.0</dd>
          <dt>许可证</dt><dd>Arphic Public License</dd>
          <dt>许可证全文</dt><dd><code>assets/fonts/ClawdMono/LICENSE-ARPHIC.txt</code></dd>
          <dt>适用说明</dt><dd>该文件为第三方资产，不适用本项目代码的 Elastic License，依其自带 Arphic 条款使用。本项目仅作网页字体引用，未修改字体文件。</dd>
        </dl>
      </div>

      <div class="nt-sub third font">
        <h5 class="nt-st">YomengScript（有梦体）字体 <span class="badge badge-lic">OFL 1.1</span></h5>
        <dl class="nt-meta">
          <dt>来源</dt><dd><a href="https://github.com/l-thoms/YomengScript-Font" target="_blank" rel="noopener">github.com/l-thoms/YomengScript-Font</a></dd>
          <dt>作者</dt><dd>Thoms Liu</dd>
          <dt>许可证</dt><dd>SIL Open Font License 1.1</dd>
          <dt>许可证全文</dt><dd><code>assets/fonts/YomengScript/SIL_Open_Font_License_1.1.txt</code></dd>
          <dt>适用说明</dt><dd>该文件为第三方资产，不适用本项目代码的 Elastic License，依其自带 OFL 1.1 条款使用。本项目仅作网页字体引用，未修改字体文件。</dd>
        </dl>
      </div>

      <p class="nt-dim">除上述条目外，本项目未引入其他第三方资产。</p>
    </div>
  </section>

  <!-- ============ 6. 联系方式 ============ -->
  <section class="nt-card contact">
    <h3 class="nt-h"><span class="nt-no">6</span> 联系方式 <span class="badge badge-contact">授权联系</span></h3>
    <p class="nt-lead">徽标授权、商务合作等事宜，请联系：</p>
    <dl class="nt-meta">
      <dt>邮箱</dt><dd><a href="mailto:lilingyun0092@outlook.com">lilingyun0092@outlook.com</a>（首选）</dd>
      <dt>QQ</dt><dd>2859588342（请注明来意）</dd>
    </dl>
    <p class="nt-dim">欢迎技术交流与一般话题沟通；恕不处理推销与商业广告。</p>
  </section>

  <div class="nt-foot">
    <p>本 NOTICE 的修订历史以 git 提交记录为准。</p>
    <p>© 2026 Wisp Breeze（李凌云）. 保留所有权利。</p>
  </div>

</div>`;
    return html;
}

/* ---------- 注入 ---------- */
document.addEventListener('DOMContentLoaded', () => {
    // 样式每次都用最新 NOTICE_CSS 覆盖，不复用旧的 <style>，避免改了不生效
    let st = document.getElementById('wb-notice-css');
    if (!st) {
        st = document.createElement('style');
        st.id = 'wb-notice-css';
        document.head.appendChild(st);
    }
    st.textContent = NOTICE_CSS;

    // 渲染结构（结构内自带一份 <style> 兜底，双保险）
    const hooks = ['#notice', '#wb-notice', '.notice-root', '#third-party-assets'];
    let box = null;
    for (const s of hooks) { box = document.querySelector(s); if (box) break; }
    if (box) { box.innerHTML = renderNotice(); }

    // 兜底清理：移除页面上任何内容为 "[object HTMLHeadingElement]" 的杂散文本节点
    const purge = () => {
        const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
        const bad = [];
        while (walk.nextNode()) {
            const t = walk.currentNode;
            if (t.nodeValue && t.nodeValue.indexOf('[object HTMLHeadingElement]') !== -1) bad.push(t);
        }
        bad.forEach(n => { if (n.parentNode) n.parentNode.removeChild(n); });
    };
    purge();
    setTimeout(purge, 300);
    setTimeout(purge, 1000);
});

/* ============================================================
   NOTICE_CSS —— 从零重写的样式体系
   配色规则（全局唯一，勿在其它文件里再定义 .wb-notice .badge 的底色）：
     · 黄 = AI 内容                     badge-ai / badge-ai2
     · 红 = 非开源 / 非商用 / 禁止擅用   badge-noncom / badge-ban / badge-ban2
     · 蓝 = 许可证                     badge-lic
     · 绿 = 允许（免费商用等正向）       badge-ok
     · 紫 = 授权联系（独立其它色）       badge-contact
   关键：所有变体都用「双类选择器」.wb-notice .badge.badge-xxx（特异性 0-3-0），
   压过同页其它组件里 .wb-notice .badge 的通用黄底，杜绝标签被染黄。
   ============================================================ */
const NOTICE_CSS = `
.wb-notice{
  --nt-bg:#ffffff; --nt-line:#e6e6e6; --nt-tx:#24292f; --nt-dim:#6b7280;
  --nt-ai:#f5f0dc; --nt-ai-line:#d9cf9c;
  --nt-code:#eef4ff; --nt-code-line:#bcd3f5;
  --nt-logo:#fdecec; --nt-logo-line:#e57373;
  --nt-contact:#eefaf1; --nt-contact-line:#a5d6a7;
  font-family:system-ui,-apple-system,"Segoe UI","Microsoft YaHei",sans-serif;
  font-size:14px; line-height:1.75; color:var(--nt-tx); background:var(--nt-bg);
  padding:20px 22px; border-radius:10px;
}
.wb-notice a{color:#0969da;text-decoration:none;word-break:break-all}
.wb-notice a:hover{text-decoration:underline}
.wb-notice code{background:#f3f4f6;padding:1px 5px;border-radius:4px;
  font-family:ui-monospace,Menlo,Consolas,monospace;font-size:.88em;word-break:break-all}
.wb-notice .nt-head{margin-bottom:18px;padding-bottom:14px;border-bottom:2px solid var(--nt-line)}
.wb-notice .nt-title{font-size:1.25em;font-weight:700}
.wb-notice .nt-copy{color:var(--nt-dim);font-size:.92em;margin-top:4px}
.wb-notice .nt-intro{margin:10px 0 0;color:var(--nt-dim)}

/* —— 卡片：一张卡涵盖一个大标题到其下全部小标题 —— */
.wb-notice .nt-card{
  border:1px solid var(--nt-line); border-radius:10px;
  padding:16px 18px; margin:0 0 16px; background:#fff;
}
.wb-notice .nt-card.ai{background:var(--nt-ai);border-color:var(--nt-ai-line)}
.wb-notice .nt-card.code{background:var(--nt-code);border-color:var(--nt-code-line)}
.wb-notice .nt-card.logo{background:var(--nt-logo);border-color:var(--nt-logo-line)}
.wb-notice .nt-card.logo-sub{background:var(--nt-logo);border-color:var(--nt-logo-line)}
.wb-notice .nt-card.contact{background:var(--nt-contact);border-color:var(--nt-contact-line)}

.wb-notice .nt-h{display:flex;align-items:center;flex-wrap:wrap;gap:8px;
  margin:0 0 10px;font-size:1.08em;font-weight:700;padding-bottom:8px;border-bottom:1px solid rgba(0,0,0,.08)}
.wb-notice .nt-no{color:inherit;font-weight:700;font-size:1em}
.wb-notice .nt-no::after{content:"."}
.wb-notice .nt-lead{margin:0 0 10px}
.wb-notice .nt-dim{color:var(--nt-dim);font-size:.9em;margin:6px 0 0}

/* 卡内分节 */
.wb-notice .nt-sec{margin-top:12px;padding-top:10px;border-top:1px dashed rgba(0,0,0,.1)}
.wb-notice .nt-st{font-size:.95em;font-weight:600;margin:0 0 4px}
.wb-notice .nt-st2{font-size:.88em;font-weight:600;color:var(--nt-dim);margin:8px 0 4px}
.wb-notice .nt-sec p{margin:4px 0}

/* 定义列表 */
.wb-notice .nt-meta{display:grid;grid-template-columns:104px 1fr;gap:6px 14px;margin:0}
.wb-notice .nt-meta dt{color:var(--nt-dim);font-size:.9em}
.wb-notice .nt-meta dd{margin:0;word-break:break-word}

/* 列表 */
.wb-notice .nt-list{margin:6px 0;padding-left:20px}
.wb-notice .nt-file{list-style:none;margin:6px 0;padding:0}
.wb-notice .nt-file li{padding:2px 0}
.wb-notice .nt-hash{font-family:ui-monospace,Menlo,Consolas,monospace;
  font-size:.82em;background:#f6f8fa;border:1px solid #e6e6e6;border-radius:4px;
  padding:6px 8px;margin:4px 0;word-break:break-all}

/* 第5条内的分块 */
.wb-notice .nt-block{margin-top:6px}
.wb-notice .nt-bt{margin:14px 0 8px;font-size:1em;font-weight:700;
  padding-left:8px;border-left:3px solid #24292f}
.wb-notice .nt-sub{border:1px solid var(--nt-line);border-radius:8px;
  padding:12px 14px;margin:0 0 12px;background:#fff}
.wb-notice .nt-sub.owned{background:var(--nt-logo);border-color:var(--nt-logo-line)}
.wb-notice .nt-sub.owned2{background:var(--nt-logo);border-color:var(--nt-logo-line)}
.wb-notice .nt-sub.third{background:#fafafa}
.wb-notice .nt-sub.font{background:#f7f9fb}
.wb-notice .nt-sub .nt-st{display:flex;align-items:center;flex-wrap:wrap;gap:6px;
  padding-bottom:6px;border-bottom:1px solid rgba(0,0,0,.07);margin-bottom:8px}

/* 红色警示条 */
.wb-notice .nt-warn{background:#fdecec;border-left:4px solid #e53935;
  padding:8px 10px;border-radius:4px;font-size:.9em;font-weight:600;color:#b71c1c;margin:0 0 10px}

/* ===================== 小标签（badge） =====================
   用 .wb-notice .badge.badge-xxx 双类选择器，确保不会被同页
   其它 .wb-notice .badge{background:...} 的通用规则盖掉。 */
.wb-notice .badge{display:inline-block;font-size:.72em;font-weight:600;
  padding:2px 8px;border-radius:10px;line-height:1.5;white-space:nowrap;vertical-align:middle;
  background:#eef2f6;color:#334155;border:1px solid #e2e8f0}

/* 黄：AI 内容 */
.wb-notice .badge.badge-ai,
.wb-notice .badge.badge-ai2{background:#fff3cd;color:#8a6d00;border:1px solid #e0c568}
/* 蓝：许可证 */
.wb-notice .badge.badge-lic{background:#e3f2fd;color:#0d47a1;border:1px solid #90caf9}
/* 绿：允许（免费商用等正向） */
.wb-notice .badge.badge-ok{background:#e8f5e9;color:#1b5e20;border:1px solid #a5d6a7}
/* 红：非商用 */
.wb-notice .badge.badge-noncom{background:#fdecec;color:#c62828;border:1px solid #ef9a9a}
/* 红：非开源 / 禁止擅用（深红实心） */
.wb-notice .badge.badge-ban,
.wb-notice .badge.badge-ban2{background:#c62828;color:#fff;border:1px solid #b71c1c}
/* 紫：授权联系（独立其它色） */
.wb-notice .badge.badge-contact{background:#f3e8ff;color:#6b21a8;border:1px solid #d8b4fe}

.wb-notice .nt-foot{margin-top:18px;padding-top:12px;border-top:1px solid var(--nt-line);
  color:var(--nt-dim);font-size:.88em}
.wb-notice .nt-foot p{margin:2px 0}
`;

/* 若需外置样式，可导出 NOTICE_CSS */
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { renderNotice, NOTICE_CSS };
}
