// 版权所有 © 2026 Wisp Breeze。保留所有权利。依 Elastic 许可证授权，详见 LICENSE。
const copyright = `
<style>
.wb-license { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "WenQuanYi Micro Hei", sans-serif; line-height: 1.7; color: #1f2328; }
.wb-license h2 { font-size: 1.25rem; margin: 1.4em 0 0.6em; padding-bottom: .3em; border-bottom: 1px solid #e5e8eb; }
.wb-license h3 { font-size: 1.12rem; margin: 1.3em 0 .5em; padding-left: .5em; border-left: 4px solid #3b82f6; }
.wb-license h4 { font-size: 1.02rem; margin: 1.1em 0 .4em; color: #344054; }
.wb-license p { margin: .6em 0; }
.wb-license ul { padding-left: 1.6em; }
.wb-license ol { padding-left: 1.6em; }
.wb-license code { background: #f0f2f4; padding: .15em .4em; border-radius: 4px; font-family: "SFMono-Regular", Consolas, monospace; font-size: .88em; word-break: break-all; }
.wb-license a { color: #2563eb; word-break: break-all; }
.wb-license blockquote { margin: .8em 0; padding: .6em 1em; border-left: 4px solid #d0d7de; background: #f6f8fa; color: #57606a; }
.wb-license blockquote p { margin: .3em 0; }
.wb-license table { width: 100%; border-collapse: collapse; margin: 12px 0; font-size: 14px; }
.wb-license th, .wb-license td { border: 1px solid #d0d7de; padding: 8px 12px; text-align: left; vertical-align: top; }
.wb-license thead th { background: #f6f8fa; font-weight: 600; white-space: nowrap; }
.wb-license td code { word-break: break-all; }
.wb-license table td:first-child { width: 42%; }

/* 徽标 */
.wb-license .badge { display: inline-block; font-size: .78em; font-weight: 600; padding: .1em .6em; border-radius: 999px; vertical-align: middle; margin-left: .4em; }
.wb-license .badge-logo { background: #e0e7ff; color: #3730a3; }
.wb-license .badge-rights { background: #dcfce7; color: #166534; }
.wb-license .badge-tm { background: #fef3c7; color: #92400e; }
.wb-license .badge-noncom { background: #fee2e2; color: #991b1b; }

/* 资产卡片（细分卡片） */
.wb-license .asset-card { border: 1px solid #e5e8eb; border-radius: 8px; padding: .4em 1.1em 1em; margin: 1em 0; background: #fdfdfe; }
.wb-license .asset-card h3 { margin-top: .8em; }
.wb-license .asset-card h3:first-child { margin-top: .6em; }

/* 定义列表 */
.wb-license dl.meta { display: grid; grid-template-columns: 96px 1fr; gap: 6px 14px; margin: .6em 0; }
.wb-license dl.meta dt { color: #6b7280; font-weight: 500; }
.wb-license dl.meta dd { margin: 0; }

/* 折叠块 */
.wb-license details.fold { border: 1px solid #e5e8eb; border-radius: 8px; padding: .5em 1em; margin: .8em 0; background: #fdfdfe; }
.wb-license details.fold summary { cursor: pointer; font-weight: 600; color: #344054; }

/* 版权专属：卡片徽标行 + 条款分组 */
.wb-license .card-meta { display: flex; flex-wrap: wrap; gap: 6px 10px; margin: .5em 0 .9em; padding-bottom: .8em; border-bottom: 1px dashed #e5e8eb; }
.wb-license .clause { padding: .2em 0 .6em; }
.wb-license .clause + .clause { border-top: 1px solid #f0f2f4; margin-top: .6em; padding-top: .8em; }
.wb-license .copyright-foot { margin-top: 1.2em; padding-top: .8em; border-top: 1px solid #e5e8eb; color: #57606a; font-size: .92em; }
</style>

<div class="wb-license">

<h2>Wisp Breeze 徽标 · 权属声明 <span class="badge badge-logo">徽标</span></h2>
<p>本目录（<code>logo-copyright/</code>）内所有文件，包括但不限于各格式衍生版本、工程源文件及参考素材，均为 <strong>Wisp Breeze（李凌云）</strong> 的原创作品。</p>

<div class="asset-card">
  <div class="card-meta">
    <span class="badge badge-rights">著作权保留</span>
    <span class="badge badge-tm">Wisp Breeze™</span>
    <span class="badge badge-noncom">不受 Elastic License 约束</span>
  </div>

  <div class="clause">
    <h3 id="copyright-1">权利主张</h3>
    <ul>
      <li><strong>著作权</strong>：本徽标图形作品的著作权归署名者 <strong>Wisp Breeze（李凌云）</strong> 所有，保留所有权利。</li>
      <li><strong>使用限制</strong>：未经授权，禁止复制、修改、再分发、抓取或用于任何商业用途。</li>
      <li><strong>商标意图</strong>：<code>Wisp Breeze™</code> 作为本项目的品牌标识使用（™ 表示作为商标使用的意图，不代表已注册）。</li>
      <li><strong>独立授权</strong>：本徽标 <strong>不受</strong> 本项目代码所采用的 Elastic License 约束，其权利另行主张与管理。</li>
    </ul>
  </div>

  <div class="clause">
    <h3 id="copyright-2">文件说明</h3>
    <table>
      <thead>
        <tr><th>文件</th><th>用途</th></tr>
      </thead>
      <tbody>
        <tr><td><code>Logo_Ownership_2026-12-16.png</code></td><td>权属声明版（含完整 © / ™ / 署名，用于权利主张与归档）</td></tr>
        <tr><td><code>Logo_Ownership_2026-12-16.af</code></td><td>权属声明版工程源</td></tr>
        <tr><td><code>Logo_Final_2026-12-16.af</code></td><td>干净工程源</td></tr>
        <tr><td><code>Logo_Vector_2026-12-16.svg</code></td><td>矢量成品</td></tr>
        <tr><td><code>Logo_Universal_2026-12-16.png</code></td><td>通用透明底位图</td></tr>
        <tr><td><code>Logo_Web_2026-12-16.webp</code></td><td>网页用图</td></tr>
        <tr><td><code>Logo_Draft_2026-12-16.af</code></td><td>创作过程草稿</td></tr>
        <tr><td><code>Logo_AI_Reference_2026-12-16.png</code></td><td>AI 生成时的参考原图</td></tr>
      </tbody>
    </table>
    <blockquote><p>其中 <code>.af</code> 为 Affinity 工程源文件；草稿与参考原图作为创作过程的佐证一并保留。</p></blockquote>
  </div>

  <div class="clause">
    <h3 id="copyright-3">衍生使用文件</h3>
    <p>以下文件为本徽标的衍生使用形态，同样归属 <strong>Wisp Breeze（李凌云）</strong>，受本声明约束，<strong>不受</strong> 本项目代码 Elastic License 的管辖：</p>
    <table>
      <thead>
        <tr><th>路径</th><th>用途</th></tr>
      </thead>
      <tbody>
        <tr><td><code>assets/icons/favicon.ico</code></td><td>浏览器标签图标</td></tr>
        <tr><td><code>assets/icons/favicon-16x16.png</code></td><td>小尺寸 favicon</td></tr>
        <tr><td><code>assets/icons/favicon-32x32.png</code></td><td>标准 favicon</td></tr>
        <tr><td><code>assets/icons/android-chrome-192x192.png</code></td><td>Android / PWA 图标</td></tr>
        <tr><td><code>assets/icons/android-chrome-512x512.png</code></td><td>Android / PWA 高清图标</td></tr>
        <tr><td><code>assets/icons/apple-touch-icon.png</code></td><td>iOS 主屏幕图标</td></tr>
        <tr><td><code>assets/icons/site.webmanifest</code></td><td>PWA 清单（含徽标引用）</td></tr>
      </tbody>
    </table>
    <blockquote><p>上述文件由 <code>Logo_Vector</code> / <code>Logo_Universal</code> 派生，用于网站与 PWA 展示。</p></blockquote>
  </div>

  <div class="clause">
    <h3 id="copyright-4">创作信息</h3>
    <dl class="meta">
      <dt>创作者</dt><dd>Wisp Breeze（李凌云）</dd>
      <dt>创作完成日期</dt><dd>2026-12-16</dd>
      <dt>首次发布版本</dt><dd>v1.0</dd>
    </dl>
  </div>

  <div class="clause">
    <h3 id="copyright-5">授权与联系</h3>
    <p>如需在本项目之外使用本徽标（含商业合作、二次使用、品牌联名等），请联系权利人获得书面授权。</p>
    <p><strong>联系方式：</strong></p>
    <ul>
      <li><strong>邮箱</strong>：lilingyun0092@outlook.com（首选）</li>
      <li><strong>QQ</strong>：2859588342（授权 / 合作类事宜，请注明来意）</li>
    </ul>
    <details class="fold">
      <summary>沟通说明</summary>
      <p>欢迎就 <strong>技术交流</strong> 与一般的话题与我沟通。</p>
      <p>涉及 <strong>授权、商务合作</strong> 的洽询，请通过邮件或加 QQ 时简要说明来意，以便高效对接。</p>
      <p>恕不处理任何形式的 <strong>推销与商业广告</strong>，此类信息将直接按垃圾信息处理。</p>
    </details>
  </div>

  <p class="copyright-foot">© 2026 Wisp Breeze（李凌云）. 版权所有 · 保留所有权利。</p>

</div>

</div>
`;
