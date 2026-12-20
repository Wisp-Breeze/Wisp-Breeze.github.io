// 版权所有 © 2026 Wisp Breeze。保留所有权利。依 Elastic 许可证授权，详见 LICENSE。
const logolicense = `
<style>
.wb-notice { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "WenQuanYi Micro Hei", sans-serif; line-height: 1.7; color: #1f2328; }
.wb-notice h2 { font-size: 1.25rem; margin: 1.4em 0 0.6em; padding-bottom: .3em; border-bottom: 1px solid #e5e8eb; }
.wb-notice h3 { font-size: 1.12rem; margin: 1.3em 0 .5em; padding-left: .5em; border-left: 4px solid #3b82f6; }
.wb-notice h4 { font-size: 1.02rem; margin: 1.1em 0 .4em; color: #344054; }
.wb-notice p { margin: .6em 0; }
.wb-notice ul { padding-left: 1.6em; }
.wb-notice ol { padding-left: 1.6em; }
.wb-notice code { background: #f0f2f4; padding: .15em .4em; border-radius: 4px; font-family: "SFMono-Regular", Consolas, monospace; font-size: .88em; word-break: break-all; }
.wb-notice a { color: #2563eb; word-break: break-all; }
.wb-notice blockquote { margin: .8em 0; padding: .6em 1em; border-left: 4px solid #d0d7de; background: #f6f8fa; color: #57606a; }
.wb-notice blockquote p { margin: .3em 0; }
.wb-notice table { width: 100%; border-collapse: collapse; margin: 12px 0; font-size: 14px; }
.wb-notice th, .wb-notice td { border: 1px solid #d0d7de; padding: 8px 12px; text-align: left; vertical-align: top; }
.wb-notice thead th { background: #f6f8fa; font-weight: 600; white-space: nowrap; }
.wb-notice td code { word-break: break-all; }
.wb-notice table td:first-child { width: 42%; }

/* 徽标 */
.wb-notice .badge { display: inline-block; font-size: .78em; font-weight: 600; padding: .1em .6em; border-radius: 999px; vertical-align: middle; margin-left: .4em; }
.wb-notice .badge-logo { background: #e0e7ff; color: #3730a3; }
.wb-notice .badge-prop { background: #fee2e2; color: #991b1b; }
.wb-notice .badge-nonderiv { background: #fef3c7; color: #92400e; }

/* 卡片 */
.wb-notice .asset-card { border: 1px solid #e5e8eb; border-radius: 8px; padding: .4em 1.1em 1em; margin: 1em 0; background: #fdfdfe; }
.wb-notice .license-card { padding: .6em 1.4em 1.2em; }
.wb-notice .license-meta { display: flex; flex-wrap: wrap; gap: 6px 10px; margin: .5em 0 .9em; padding-bottom: .8em; border-bottom: 1px dashed #e5e8eb; }

/* 条款分组 */
.wb-notice .clause { padding: .2em 0 .6em; }
.wb-notice .clause + .clause { border-top: 1px solid #f0f2f4; margin-top: .6em; padding-top: .8em; }
.wb-notice .license-foot { margin-top: 1.2em; padding-top: .8em; border-top: 1px solid #e5e8eb; color: #57606a; font-size: .92em; }
</style>

<div class="wb-notice">

<div class="asset-card license-card">

  <h2>Wisp Breeze 徽标专有授权许可证 <span class="badge badge-logo">徽标</span></h2>
  <p><strong>Proprietary Logo License</strong></p>
  <div class="license-meta">
    <span class="badge badge-prop">专有授权</span>
    <span class="badge badge-nonderiv">非开源</span>
    <span>v1.0</span>
    <span>生效日期：2026-12-16</span>
    <span>权利人：Wisp Breeze（李凌云）</span>
  </div>

  <div class="clause">
    <h3 id="logo-license-1">1. 定义</h3>
    <p>本许可证中的"徽标"指 Wisp Breeze（李凌云）创作并拥有完整权利的 Wisp Breeze 图形标识及其一切衍生形态，包括但不限于各分辨率位图、矢量文件、工程源文件、favicon、PWA 图标及任何经修改或派生的版本。</p>
    <p>"本材料"指受本许可证约束的上述徽标及其相关文件。</p>
  </div>

  <div class="clause">
    <h3 id="logo-license-2">2. 权利保留</h3>
    <p>本材料著作权、商标权及相关一切权利均归权利人 <strong>Wisp Breeze（李凌云）</strong> 独家所有。<strong>保留所有权利（All Rights Reserved）。</strong></p>
    <p>本材料 <strong>不适用</strong> 本项目代码所采用的 Elastic License，亦不构成任何形式的开源许可、公共领域贡献或默示授权。</p>
  </div>

  <div class="clause">
    <h3 id="logo-license-3">3. 未授权即禁止</h3>
    <p>除本许可证第 4 条明确规定的情形外，<strong>任何人均不得以任何形式</strong>复制、修改、改编、翻译、合并、抓取、再分发、展示、表演、转载、镜像、商业使用、或基于本材料创作衍生作品。未经授权的使用即构成侵权，权利人保留追究法律责任的全部权利。</p>
  </div>

  <div class="clause">
    <h3 id="logo-license-4">4. 有限的使用许可</h3>
    <p>在满足下列 <strong>全部条件</strong> 的前提下，权利人授予 <strong>有限的、非独占的、不可转让的、可撤销的</strong> 许可：</p>
    <ul>
      <li>(a) 仅用于与本项目中<strong>未修改的徽标</strong>一同展示之目的（如合规引用本项目）；</li>
      <li>(b) 不得对本材料进行任何修改、裁切、重新着色或变形；</li>
      <li>(c) 不得用于任何暗示与权利人存在赞助、合作、背书或关联关系的场景；</li>
      <li>(d) 遵守权利人另行书面约定的其他条件。</li>
    </ul>
    <blockquote>
      <p>本条不涵盖商业合作、品牌联名、二次创作、独立使用徽标等情形；此类使用 <strong>必须</strong> 依据第 5 条另行取得书面授权。</p>
    </blockquote>
  </div>

  <div class="clause">
    <h3 id="logo-license-5">5. 如何获得授权</h3>
    <p>如需在超出第 4 条范围外使用本材料（含商业合作、二次使用、品牌联名、独立展示、再分发等），请通过以下渠道联系权利人获取 <strong>书面授权</strong>：</p>
    <ul>
      <li><strong>邮箱</strong>：lilingyun0092@outlook.com（首选）</li>
      <li><strong>QQ</strong>：2859588342（授权 / 合作事宜请注明来意）</li>
    </ul>
    <p>授权的范围、期限、地域、媒介及报酬等，均以双方签署的书面协议为准。口头沟通不构成授权。</p>
    <blockquote>
      <p>欢迎就技术交流与一般话题沟通；涉及授权、商务合作的洽询请简要说明来意。恕不处理任何形式的推销与商业广告。</p>
    </blockquote>
  </div>

  <div class="clause">
    <h3 id="logo-license-6">6. 商标</h3>
    <p>"Wisp Breeze" 及徽标图形作为权利人品牌标识使用（™ 表示使用意图，不代表已注册）。本许可证 <strong>不授予</strong> 任何商标使用许可；商标的独立使用需另行书面授权。</p>
  </div>

  <div class="clause">
    <h3 id="logo-license-7">7. 免责声明与责任限制</h3>
    <p>本材料按"现状"提供，权利人不对其适销性、特定用途适用性作任何明示或默示担保。在法律允许的最大范围内，权利人对因使用或无法使用本材料而产生的任何直接、间接、偶然或后果性损害不承担责任。</p>
  </div>

  <div class="clause">
    <h3 id="logo-license-8">8. 可分割性与管辖</h3>
    <p>本许可证任何条款被认定无效或不可执行，不影响其余条款的效力。本许可证适用权利人所在地法律。</p>
  </div>

  <p class="license-foot">© 2026 Wisp Breeze（李凌云）. 保留所有权利。<br>
  本许可证为专有授权许可证，非开源许可证。</p>

</div>

</div>
`;
