// 版权所有 © 2026 Wisp Breeze。保留所有权利。
const disclaimer = `
<style>
.wb-notice { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "WenQuanYi Micro Hei", sans-serif; line-height: 1.7; color: #1f2328; }
.wb-notice h2 { font-size: 1.3rem; margin: 0 0 .5em; display: flex; align-items: center; flex-wrap: wrap; gap: .3em; }
.wb-notice h3 { font-size: 1.1rem; margin: 1.1em 0 .5em; }
.wb-notice p { margin: .55em 0; }
.wb-notice ol, .wb-notice ul { padding-left: 1.6em; }
.wb-notice ol li, .wb-notice ul li { margin: .3em 0; }
.wb-notice em { color: #57606a; font-style: normal; font-size: .92em; }
.wb-notice code { background: #f0f2f4; padding: .15em .4em; border-radius: 4px; font-family: "SFMono-Regular", Consolas, monospace; font-size: .88em; }
.wb-notice hr { border: none; border-top: 1px solid #e5e8eb; margin: 1em 0; }

/* 徽标 */
.wb-notice .badge { display: inline-block; font-size: .72em; font-weight: 600; padding: .18em .6em; border-radius: 999px; vertical-align: middle; }
.wb-notice .badge-disc { background: #fef3c7; color: #92400e; }

/* 大卡片 */
.wb-notice .asset-card { border: 1px solid #e5e8eb; border-radius: 10px; padding: 1.2em 1.4em; margin: 1em 0; background: #fdfdfe; }
.wb-notice .license-card { background: #fdfdfe; }
.wb-notice .license-meta { display: flex; flex-wrap: wrap; gap: 6px 8px; margin: .4em 0 1em; padding-bottom: .9em; border-bottom: 1px dashed #e5e8eb; }
.wb-notice .license-meta .badge { background: #eef2f6; color: #334155; }
.wb-notice .license-meta .badge.badge-disc { background: #fef3c7; color: #92400e; }

/* 条款分组 */
.wb-notice .clause { padding: .3em 0 .7em; }
.wb-notice .clause + .clause { border-top: 1px solid #f0f2f4; margin-top: .5em; padding-top: .9em; }
.wb-notice .license-foot { margin-top: 1em; padding-top: .8em; border-top: 1px solid #e5e8eb; color: #57606a; font-size: .92em; }
</style>

<div class="wb-notice">

<div class="asset-card license-card">

  <h2>免责声明<span class="badge badge-disc">免责</span></h2>
  <div class="license-meta">
    <span class="badge badge-disc">v1.0</span>
    <span class="badge">最后更新：2026-12-20</span>
    <span class="badge">Wisp Breeze</span>
    <span class="badge">原样提供</span>
  </div>

  <div class="clause">
    <h3 id="disc-1">一、内容仅供参考</h3>
    <p>本站所载内容（含文字、代码、图像等）按“原样”提供，仅作信息交流与技术分享之用，不构成任何形式的要约、承诺或专业建议。</p>
    <p>权利人已尽力保证内容准确，但不对内容的准确性、完整性、时效性、适用性作任何明示或默示的担保，亦不保证本站内容无错漏、无病毒或不受干扰。</p>
    <p>任何依据本站内容作出的决策与行动，其后果由使用者自行承担；使用者应结合自身情况独立判断，必要时咨询专业人士。</p>
  </div>

  <div class="clause">
    <h3 id="disc-2">二、外部链接免责</h3>
    <p>本站可能包含指向第三方网站的链接（如 GitHub）。此类链接仅为方便用户提供，不代表权利人对该等网站内容、产品或服务予以认可、推荐或承担责任。所链接网站的内容不受权利人控制，用户访问第三方网站所产生的风险与后果，由用户自行承担。权利人亦保留随时移除相关链接的权利。</p>
  </div>

  <div class="clause">
    <h3 id="disc-3">三、AI 生成内容与开放资产</h3>
    <p>本站部分图像资产由人工智能生成（详见 <code>ai-content-compliance.md</code>）。权利人就上述图像资产，在法律允许的最大范围内，放弃向任何第三方主张著作权及相关权利（包括但不限于复制权、修改权、发行权、信息网络传播权等），任何人可自由复制、修改、再分发与商业使用。</p>
    <p>但须注意：</p>
    <ol>
      <li>本放弃权利声明不构成对第三方权利不侵权的担保。AI 生成内容不排除存在与在先作品实质性相似、或无意包含第三方权利元素的可能，使用者应自行核验相应权利状态。</li>
      <li>使用者应自行确保使用行为符合法律法规。因使用者将本站开放资产用于任何违法违规用途（包括但不限于虚假宣传、侵权、诈骗、色情低俗等）所产生的全部法律责任，由使用者自行承担，与权利人无涉。</li>
      <li>使用者在传播、发布该等资产时，仍应依法保留隐式标识并作出显著 AI 生成属性标明（具体依 <code>ai-content-compliance.md</code> 执行）。</li>
    </ol>
  </div>

  <div class="clause">
    <h3 id="disc-4">四、不可抗力与技术故障</h3>
    <p>本站按“现有状态”提供，权利人不保证本站及所依赖的第三方服务、网络通道在任何时间均可用、不中断、无错误、无延迟或无病毒及其他有害程序。</p>
    <p>因下列非权利人所能控制或合理预见的原因，导致本站内容中断、延迟、错误、遗漏、丢失、损坏或无法访问的，权利人在法律允许的范围内不承担责任：</p>
    <ol>
      <li>不可抗力：自然灾害、战争、动乱、疫情、政府行为、法律法规或监管政策调整等；</li>
      <li>网络与基础设施故障：网络拥堵、线路波动、域名解析异常、通信链路中断、电力或机房故障等；</li>
      <li>第三方服务中断：本站所依赖的第三方平台、代码托管、CDN、统计或外部链接服务发生的故障、变更、限流、屏蔽或停止服务；</li>
      <li>安全事件：黑客攻击、恶意软件、病毒侵入、DDoS 攻击等；</li>
      <li>其他超出权利人合理控制范围的技术或运维情形。</li>
    </ol>
    <p>权利人保留在不事先通知的情况下暂停、维护、变更或终止本站部分或全部功能的权利。</p>
  </div>

  <div class="clause">
    <h3 id="disc-5">五、用户使用行为责任</h3>
    <p>用户应自行确保其使用本站内容的行为符合法律法规，且不侵害任何第三方合法权益。因用户不当使用、违法使用本站内容（含代码、图像、徽标等全部资产）而产生的任何直接或间接责任，均由使用者自行承担，权利人对此不承担任何责任。</p>
  </div>

  <p class="license-foot">本免责声明与本站《知识产权公开页》共同构成完整的使用约定。在法律允许的最大范围内，本声明的免责条款适用之。</p>

</div>

</div>
`;
