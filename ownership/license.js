// 版权所有 © 2026 Wisp Breeze。保留所有权利。依 Elastic 许可证授权，详见 LICENSE。
const license = `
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
.wb-notice ul { padding-left: 1.6em; }
.wb-notice ul ul { margin: .3em 0; }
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

/* 许可证专属：条款分组 */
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

<h2>Elastic 许可证 <span class="badge badge-license">Elastic License 2.0</span></h2>

<div class="asset-card license-card">

  <div class="license-meta">
    <span class="badge badge-license">源码可用 · 非 OSI 开源</span>
    <span class="badge">受著作权保护</span>
  </div>

  <div class="clause">
    <h3>接受</h3>
    <p>使用该软件即表示您同意以下所有条款和条件。</p>
  </div>

  <div class="clause">
    <h3>版权许可</h3>
    <p>许可方授予您一项非独占、免版税、全球范围、不可再许可且不可转让的许可证，允许您使用、复制、分发、提供以及基于该软件创作衍生作品，但上述行为均须遵守下述限制和条件。</p>
  </div>

  <div class="clause">
    <h3>局限性</h3>
    <p>如果托管服务或管理服务允许用户使用本软件的任何实质性功能集合，您不得以此类服务的形式向第三方提供本软件。</p>
    <p>您不得移动、更改、禁用或绕过软件中的许可证密钥功能，也不得移除或遮蔽由许可证密钥保护的任何功能。</p>
    <p>您不得更改、删除或隐藏软件中许可方的任何许可、版权或其他声明。任何使用许可方商标的行为均受适用法律约束。</p>
  </div>

  <div class="clause">
    <h3>专利</h3>
    <p>许可方根据其目前可许可或将来有权许可的任何专利权利要求，授予您制造、委托制造、使用、销售、要约销售、进口及委托进口本软件的许可，上述每种情况均须遵守本许可的限制与条件。本许可不涵盖因您修改本软件或向其中添加内容而造成侵权的任何专利权利要求。如果您或您的公司以书面形式主张本软件侵犯任何专利或促成任何专利侵权，则本条款授予您的本软件专利许可将立即终止。如果贵公司提出此类主张，则您代表贵公司开展工作时享有的专利许可将立即终止。</p>
  </div>

  <div class="clause">
    <h3>通知</h3>
    <p>您必须确保任何从您处获得本软件任何部分副本的人也能获得本条款的副本。</p>
    <p>如果您修改了软件，则在任何修改后的软件副本中，必须包含醒目的声明，说明您已对软件进行了修改。</p>
  </div>

  <div class="clause">
    <h3>无其他权利</h3>
    <p>这些条款不包含除本条款中明确授予的许可之外的任何其他许可。</p>
  </div>

  <div class="clause">
    <h3>终止</h3>
    <p>若您违反本条款使用本软件，则此类使用不受许可，且您的许可将自动终止。若许可方向您发出违规通知，且您在收到通知后的 30 天内停止所有违反本许可的行为，您的许可将恢复效力，并追溯至终止之时。但是，如果您在许可恢复后再次违反本条款，则任何新的违规行为都将导致您的许可自动且永久终止。</p>
  </div>

  <div class="clause">
    <h3>不承担责任</h3>
    <p>在法律允许的范围内，软件按原样提供，不提供任何担保或条件。许可方不对您因本条款或软件的使用或性质而引起的任何损害承担任何法律责任。</p>
  </div>

  <div class="clause">
    <h3>定义</h3>
    <p>许可方是提供这些条款的实体，软件是许可方根据这些条款提供（包括其任何部分）的软件。</p>
    <p>您是指同意本条款的个人或实体。</p>
    <p>您的公司是指您所服务的任何法人实体、独资企业或其他类型的组织，以及控制该组织、受该组织控制或与该组织受共同控制的所有组织。控制权是指拥有某个实体的几乎全部资产，或者有权通过投票、合同或其他方式决定其管理和政策。控制权可以是直接的，也可以是间接的。</p>
    <p>您的许可是指根据本条款授予您的所有本软件许可。</p>
    <p>使用是指您对本软件实施的任何需要许可的行为。</p>
    <p>商标是指商标、服务商标及类似权利。</p>
  </div>

</div>

</div>
`;
