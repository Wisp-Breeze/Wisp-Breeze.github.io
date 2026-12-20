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
</style>

<div class="wb-copyright-header">

<h2>源文件必须声明版权（Copyright Header）</h2>

<p>所有源文件（如 <code>*.html</code>、<code>*.js</code>、<code>*.css</code>等）的<strong>首行</strong>，<strong>必须</strong>包含完整的版权声明代码。禁止省略、禁止改动署名格式。</p>

<h3>规则</h3>

<ul>
<li>署名统一为「Wisp Breeze」（空格），与 <code>LICENSE</code> 首行一致；<code>Wisp-Breeze</code>（连字符）为 GitHub 账号、<code>WispBreeze</code>（连写）为显示名，均不作为版权署名。</li>
<li>新建文件先添加声明，再编写代码。</li>
<li>禁止删除或改动已有文件中的该声明。</li>
<li>二进制资源（如 <code>*.png</code>、<code>*.jpg</code>、<code>*.ico</code>、<code>*.woff2</code>等）不适用文本声明，其版权随本仓库 <code>LICENSE</code> 与 <code>NOTICE</code> 一并覆盖。</li>
</ul>

<h3>标准代码</h3>

<p>将以下代码置于文件<strong>首行</strong>，位于任何代码（含 <code>&lt;!DOCTYPE&gt;</code>）之前：</p>

<h4>HTML（<code>.html</code>）：</h4>
<ul><li><code>放置于首行，&lt;!DOCTYPE&gt; 之前</code></li></ul>
<pre><code>&lt;!-- 版权所有 © 2026 Wisp Breeze。保留所有权利。依 Elastic 许可证授权，详见 LICENSE。 --&gt;</code></pre>

<h4>JavaScript（<code>.js</code>）：</h4>
<ul><li><code>放置于首行，任何代码之前</code></li></ul>
<pre><code>// 版权所有 © 2026 Wisp Breeze。保留所有权利。依 Elastic 许可证授权，详见 LICENSE。</code></pre>

<h4>CSS（<code>.css</code>）：</h4>
<ul><li><code>放置于首行，任何 @charset/规则之前</code></li></ul>
<pre><code>/* 版权所有 © 2026 Wisp Breeze。保留所有权利。依 Elastic 许可证授权，详见 LICENSE。 */</code></pre>

<h4>JSON / webmanifest（<code>.json</code>、<code>.webmanifest</code>）：</h4>
<ul><li><code>放置于根对象内部，作为顶层键</code></li></ul>
<pre><code>"copyright": "版权所有 © 2026 Wisp Breeze。保留所有权利。依 Elastic 许可证授权，详见 LICENSE。"</code></pre>

<h4>XML / SVG（<code>.xml</code>、<code>.svg</code>）：</h4>
<ul><li><code>放置于&lt;?xml?&gt; 声明之后，&lt;svg&gt;/根标签之前</code></li></ul>
<pre><code>&lt;?xml version="1.0" encoding="UTF-8"?&gt;
&lt;!-- 版权所有 © 2026 Wisp Breeze。保留所有权利。依 Elastic 许可证授权，详见 LICENSE。 --&gt;</code></pre>

<h4>YAML（<code>.yml</code>、<code>.yaml</code>）：</h4>
<ul><li><code>放置于首行，# 注释</code></li></ul>
<pre><code># 版权所有 © 2026 Wisp Breeze。保留所有权利。依 Elastic 许可证授权，详见 LICENSE。</code></pre>

<h4>Markdown（<code>.md</code>）：</h4>
<ul><li><code>放置于首行，&lt;!-- --&gt;</code></li></ul>
<pre><code>&lt;!-- 版权所有 © 2026 Wisp Breeze。保留所有权利。依 Elastic 许可证授权，详见 LICENSE。 --&gt;</code></pre>

<h4>Python（<code>.py</code>）：</h4>
<ul><li><code>放置于首行，若有编码声明（# -*- coding: utf-8 -*-）则紧随其后&lt;!-- --&gt;</code></li></ul>
<pre><code>&lt;!-- 版权所有 © 2026 Wisp Breeze。保留所有权利。依 Elastic 许可证授权，详见 LICENSE。 --&gt;</code></pre>

<h4>PowerShell（<code>.ps1</code>）：</h4>
<ul><li><code>放置于首行，# 注释&lt;!-- --&gt;</code></li></ul>
<pre><code>&lt;!-- 版权所有 © 2026 Wisp Breeze。保留所有权利。依 Elastic 许可证授权，详见 LICENSE。 --&gt;</code></pre>

</div>
`;
