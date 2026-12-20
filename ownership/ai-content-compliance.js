// 版权所有 © 2026 Wisp Breeze。保留所有权利。依 Elastic 许可证授权，详见 LICENSE。
const compliance = `
<style>
.wb-notice {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "WenQuanYi Micro Hei", sans-serif;
  line-height: 1.7;
  color: #1f2328;
}
.wb-notice h2 {
  font-size: 1.25rem;
  margin: 1.6em 0 0.6em;
  padding-bottom: .3em;
  border-bottom: 1px solid #e5e8eb;
}
.wb-notice h3 {
  font-size: 1.12rem;
  margin: 1.3em 0 .5em;
  padding-left: .5em;
  border-left: 4px solid #3b82f6;
}
.wb-notice h4 {
  font-size: 1.02rem;
  margin: 1.1em 0 .4em;
  color: #344054;
}
.wb-notice p { margin: .6em 0; }
.wb-notice ol, .wb-notice ul { padding-left: 1.6em; }
.wb-notice ol ol, .wb-notice ul ul { margin: .3em 0; }
.wb-notice code {
  background: #f0f2f4;
  padding: .15em .4em;
  border-radius: 4px;
  font-family: "SFMono-Regular", Consolas, monospace;
  font-size: .88em;
  word-break: break-all;
}
.wb-notice a { color: #2563eb; word-break: break-all; }
.wb-notice blockquote {
  margin: .8em 0;
  padding: .6em 1em;
  border-left: 4px solid #d0d7de;
  background: #f6f8fa;
  color: #57606a;
}
.wb-notice blockquote p { margin: .3em 0; }

/* 徽标 */
.wb-notice .badge {
  display: inline-block;
  font-size: .78em;
  font-weight: 600;
  padding: .1em .6em;
  border-radius: 999px;
  background: #fde68a;
  color: #92400e;
  vertical-align: middle;
  margin-left: .4em;
}
.wb-notice .badge-ai {
  background: #f5f0dc;
  color: #92400e;
}
.wb-notice .badge-license {
  background: #dbeafe;
  color: #1e40af;
}
.wb-notice .badge-noncom {
  background: #fee2e2;
  color: #991b1b;
}

/* 资产卡片 */
.wb-notice .asset-card {
  border: 1px solid #e5e8eb;
  border-radius: 8px;
  padding: .4em 1.1em 1em;
  margin: 1em 0;
  background: #fdfdfe;
}
.wb-notice .asset-card h4 { margin-top: .8em; }

/* 定义列表 */
.wb-notice dl.meta {
  display: grid;
  grid-template-columns: 96px 1fr;
  gap: 6px 14px;
  margin: .6em 0;
}
.wb-notice dl.meta dt { color: #6b7280; font-weight: 500; }
.wb-notice dl.meta dd { margin: 0; }

/* 表格 */
.wb-notice table { width: 100%; border-collapse: collapse; margin: 12px 0; font-size: 14px; }
.wb-notice th, .wb-notice td { border: 1px solid #d0d7de; padding: 8px 12px; text-align: left; vertical-align: top; }
.wb-notice thead th { background: #f6f8fa; font-weight: 600; white-space: nowrap; }
.wb-notice td code { word-break: break-all; }

/* 折叠块 */
.wb-notice details.fold {
  border: 1px solid #e5e8eb;
  border-radius: 8px;
  padding: .5em 1em;
  margin: .8em 0;
  background: #fdfdfe;
}
.wb-notice details.fold summary {
  cursor: pointer;
  font-weight: 600;
  color: #344054;
}
.wb-notice .hash { font-size: .82em; }

/* 许可证/条款专属：条款分组 */
.wb-notice .license-card h3 { margin-top: 1.4em; }
.wb-notice .license-card h3:first-child { margin-top: .6em; }
.wb-notice .license-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 10px;
  margin: .4em 0 1em;
  padding-bottom: .8em;
  border-bottom: 1px dashed #e5e8eb;
}
.wb-notice .clause {
  padding: .2em 0 .6em;
}
.wb-notice .clause + .clause {
  border-top: 1px solid #f0f2f4;
  margin-top: .6em;
  padding-top: .8em;
}
</style>

<div class="wb-notice">

<h2>AI 生成内容合规承诺 <span class="badge badge-ai">AI 生成</span></h2>

<div class="asset-card license-card">

  <div class="license-meta">
    <span class="badge badge-ai">自主合规声明</span>
    <span class="badge badge-noncom">非第三方条款</span>
  </div>

  <p>本文档说明本项目对 AI 生成内容的处理方式，以及去除 AI 显式水印的依据与承诺。
  这是 Wisp Breeze（李凌云）的自主合规声明，非第三方条款。</p>

  <div class="clause">
    <h3>1. 适用范围</h3>
    <p>本项目部分图像资产（见 <code>NOTICE</code> 第 4 条，<code>assets/images/index/index-scene-*.webp</code>）
    由权利人使用腾讯元宝（Tencent Yuanbao）生成。</p>
  </div>

  <div class="clause">
    <h3>2. 关于 AI 标识</h3>
    <p>依《人工智能生成合成内容标识办法》及《互联网信息服务深度合成管理规定》，
    AI 生成内容原则上应添加显式标识（“AI 生成”水印）。本人在本项目中以
    显著方式（NOTICE 第 0 条及本文件）标明相关内容系 AI 生成。</p>
  </div>

  <div class="clause">
    <h3>3. 去除显式水印的依据</h3>
    <p>上述图像的显式水印，通过腾讯元宝官方提供的“无水印保存”功能去除，
    未使用任何第三方去水印工具。其依据为腾讯元宝客户端内的相关规则：
    平台可应申请提供未添加显式标识的内容，但<strong>不免除</strong>使用者在后续使用、
    传播时的法定标识义务。</p>
  </div>

  <div class="clause">
    <h3>4. 本人的承诺</h3>
    <p>本人承诺：</p>
    <ol>
      <li>去除的仅为<strong>显式水印</strong>（肉眼可见的“AI 生成”字样），
        <strong>保留</strong>文件隐式标识（元数据数字指纹），不移除、不篡改；</li>
      <li>在使用、传播、发布上述内容时，依法主动、显著标明其为 AI 生成内容；</li>
      <li>不将 AI 生成内容用于违法、违规用途；</li>
      <li>因未履行标识义务或不当使用引发的后果，由本人承担。</li>
    </ol>
  </div>

  <div class="clause">
    <h3>5. 相关文件</h3>
    <p>- <code>NOTICE</code> 第 0 条：AI 生成内容声明（权属 + 标识 + 水印摘要）</p>
    <p>- <code>NOTICE</code> 第 4 条：AI 生成图像资产清单与授权</p>
    <p>- 《腾讯元宝用户服务协议》第 5.3 条：生成内容权利归属</p>
  </div>

</div>

</div>
`;
