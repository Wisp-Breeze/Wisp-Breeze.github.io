// 版权所有 © 2026 Wisp Breeze。保留所有权利。依 Elastic 许可证授权，详见 LICENSE。
const contributing = `
<style>
.wb-copyright-header { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "WenQuanYi Micro Hei", sans-serif; line-height: 1.7; color: #1f2328; }
.wb-copyright-header h2 { font-size: 1.25rem; margin: 1.4em 0 .6em; padding-bottom: .3em; border-bottom: 1px solid #e5e8eb; }
.wb-copyright-header h3 { font-size: 1.12rem; margin: 1.1em 0 .5em; }
.wb-copyright-header h4 { font-size: 1rem; font-weight: 600; margin: .9em 0 .3em; }
.wb-copyright-header p { margin: .6em 0; }
.wb-copyright-header ul { padding-left: 1.6em; }
.wb-copyright-header code { background: #f0f2f4; padding: .15em .4em; border-radius: 4px; font-family: "SFMono-Regular", Consolas, monospace; font-size: .88em; }
.wb-copyright-header pre { background: #f6f8fa; border: 1px solid #e5e8eb; padding: 12px 14px; border-radius: 6px; overflow-x: auto; line-height: 1.5; margin: .5em 0 1em; }
.wb-copyright-header pre code { background: none; padding: 0; color: inherit; font-size: .88em; word-break: normal; }

/* 徽标 */
.wb-copyright-header .badge { display: inline-block; font-size: .78em; font-weight: 600; padding: .1em .6em; border-radius: 999px; vertical-align: middle; margin-left: .4em; }
.wb-copyright-header .badge-contrib { background: #dcfce7; color: #166534; }
.wb-copyright-header .badge-required { background: #fee2e2; color: #991b1b; }

/* 卡片 */
.wb-copyright-header .asset-card { border: 1px solid #e5e8eb; border-radius: 8px; padding: .4em 1.1em 1em; margin: 1em 0; background: #fdfdfe; }
.wb-copyright-header .card-meta { display: flex; flex-wrap: wrap; gap: 6px 10px; margin: .5em 0 .9em; padding-bottom: .8em; border-bottom: 1px dashed #e5e8eb; }

/* 条款分组 */
.wb-copyright-header .clause { padding: .2em 0 .6em; }
.wb-copyright-header .clause + .clause { border-top: 1px solid #f0f2f4; margin-top: .6em; padding-top: .8em; }

/* 折叠块 */
.wb-copyright-header details.fold { border: 1px solid #e5e8eb; border-radius: 6px; padding: .5em .9em; margin: .5em 0; background: #fbfcfd; }
.wb-copyright-header details.fold > summary { cursor: pointer; font-weight: 600; font-size: .95em; padding: .2em 0; list-style: none; display: flex; align-items: center; gap: .5em; }
.wb-copyright-header details.fold > summary::-webkit-details-marker { display: none; }
.wb-copyright-header details.fold > summary::before { content: "▶"; font-size: .7em; color: #6b7280; transition: transform .15s; }
.wb-copyright-header details.fold[open] > summary::before { transform: rotate(90deg); }
.wb-copyright-header details.fold .fold-body { padding-top: .4em; }
.wb-copyright-header .copyright-foot { margin-top: 1.2em; padding-top: .8em; border-top: 1px solid #e5e8eb; color: #57606a; font-size: .92em; }
</style>

<div class="wb-copyright-header">

<div class="asset-card">

  <h2>源文件必须声明版权（Copyright Header）<span class="badge badge-contrib">贡献规范</span></h2>
  <div class="card-meta">
    <span class="badge badge-required">强制</span>
    <span>适用范围：所有源文件</span>
    <span>署名：Wisp Breeze</span>
  </div>
  <p>所有源文件（如 <code>*.html</code>、<code>*.js</code>、<code>*.css</code>等）的<strong>首行</strong>，<strong>必须</strong>包含完整的版权声明代码。禁止省略、禁止改动署名格式。</p>

  <div class="clause">
    <h3 id="contributing-rules">规则</h3>
    <ul>
      <li>署名统一为「Wisp Breeze」（空格），与 <code>LICENSE</code> 首行一致；<code>Wisp-Breeze</code>（连字符）为 GitHub 账号、<code>WispBreeze</code>（连写）为显示名，均不作为版权署名。</li>
      <li>新建文件先添加声明，再编写代码。</li>
      <li>禁止删除或改动已有文件中的该声明。</li>
      <li>二进制资源（如 <code>*.png</code>、<code>*.jpg</code>、<code>*.ico</code>、<code>*.woff2</code>等）不适用文本声明，其版权随本仓库 <code>LICENSE</code> 与 <code>NOTICE</code> 一并覆盖。</li>
    </ul>
  </div>

  <div class="clause">
    <h3 id="contributing-standard">标准代码</h3>
    <p>将以下代码置于文件<strong>首行</strong>，位于任何代码（含 <code>&lt;!DOCTYPE&gt;</code>）之前：</p>

    <details class="fold">
      <summary>HTML（<code>.html</code>）</summary>
      <div class="fold-body">
        <ul><li><code>放置于首行，&lt;!DOCTYPE&gt; 之前</code></li></ul>
        <pre><code>&lt;!-- 版权所有 © 2026 Wisp Breeze。保留所有权利。依 Elastic 许可证授权，详见 LICENSE。 --&gt;</code></pre>
      </div>
    </details>

    <details class="fold">
      <summary>JavaScript（<code>.js</code>）</summary>
      <div class="fold-body">
        <ul><li><code>放置于首行，任何代码之前</code></li></ul>
        <pre><code>// 版权所有 © 2026 Wisp Breeze。保留所有权利。依 Elastic 许可证授权，详见 LICENSE。</code></pre>
      </div>
    </details>

    <details class="fold">
      <summary>CSS（<code>.css</code>）</summary>
      <div class="fold-body">
        <ul><li><code>放置于首行，任何 @charset/规则之前</code></li></ul>
        <pre><code>/* 版权所有 © 2026 Wisp Breeze。保留所有权利。依 Elastic 许可证授权，详见 LICENSE。 */</code></pre>
      </div>
    </details>

    <details class="fold">
      <summary>JSON / webmanifest（<code>.json</code>、<code>.webmanifest</code>）</summary>
      <div class="fold-body">
        <ul><li><code>放置于根对象内部，作为顶层键</code></li></ul>
        <pre><code>"copyright": "版权所有 © 2026 Wisp Breeze。保留所有权利。依 Elastic 许可证授权，详见 LICENSE。"</code></pre>
      </div>
    </details>

    <details class="fold">
      <summary>XML / SVG（<code>.xml</code>、<code>.svg</code>）</summary>
      <div class="fold-body">
        <ul><li><code>放置于&lt;?xml?&gt; 声明之后，&lt;svg&gt;/根标签之前</code></li></ul>
        <pre><code>&lt;?xml version="1.0" encoding="UTF-8"?&gt;
&lt;!-- 版权所有 © 2026 Wisp Breeze。保留所有权利。依 Elastic 许可证授权，详见 LICENSE。 --&gt;</code></pre>
      </div>
    </details>

    <details class="fold">
      <summary>YAML（<code>.yml</code>、<code>.yaml</code>）</summary>
      <div class="fold-body">
        <ul><li><code>放置于首行，# 注释</code></li></ul>
        <pre><code># 版权所有 © 2026 Wisp Breeze。保留所有权利。依 Elastic 许可证授权，详见 LICENSE。</code></pre>
      </div>
    </details>

    <details class="fold">
      <summary>Markdown（<code>.md</code>）</summary>
      <div class="fold-body">
        <ul><li><code>放置于首行，&lt;!-- --&gt;</code></li></ul>
        <pre><code>&lt;!-- 版权所有 © 2026 Wisp Breeze。保留所有权利。依 Elastic 许可证授权，详见 LICENSE。 --&gt;</code></pre>
      </div>
    </details>

    <details class="fold">
      <summary>Python（<code>.py</code>）</summary>
      <div class="fold-body">
        <ul><li><code>放置于首行，若有编码声明（# -*- coding: utf-8 -*-）则紧随其后&lt;!-- --&gt;</code></li></ul>
        <pre><code>&lt;!-- 版权所有 © 2026 Wisp Breeze。保留所有权利。依 Elastic 许可证授权，详见 LICENSE。 --&gt;</code></pre>
      </div>
    </details>

    <details class="fold">
      <summary>PowerShell（<code>.ps1</code>）</summary>
      <div class="fold-body">
        <ul><li><code>放置于首行，# 注释&lt;!-- --&gt;</code></li></ul>
        <pre><code>&lt;!-- 版权所有 © 2026 Wisp Breeze。保留所有权利。依 Elastic 许可证授权，详见 LICENSE。 --&gt;</code></pre>
      </div>
    </details>
  </div>

  <p class="copyright-foot">© 2026 Wisp Breeze. 所有源文件首行须声明版权，署名统一为「Wisp Breeze」。</p>

</div>

</div>
`;
