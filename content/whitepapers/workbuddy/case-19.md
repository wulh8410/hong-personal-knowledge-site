<p><strong>提效对比</strong>：传统每天翻几十封订阅周刊、逐个下载附件并手写回复约 30–50 分钟 → 5 分钟接好 Agent Mail，一句话摘要全部订阅、排序并起草回复<strong>适用岗位</strong>：行政 / 运营 / 销售 / 项目管理 / 团队负责人<strong>核心能力</strong>：Craft 模式 + QQ 邮箱「Agent Mail」独立智能体邮箱（可选企微联动）</p>

<h2><span id="word-heading_160"></span><strong>1. 痛点场景</strong></h2>

<p>出差或连开半天会回来，收件箱堆满几十封项目邮件、合同附件和行业订阅周刊：挨个点开看附件找重点极其费眼，既怕漏回老板的紧急邮件，又烦每天手动翻邮件拼周报素材。</p>

<h2><span id="word-heading_161"></span><strong>2. 前置准备</strong></h2>

<ul>

<li><strong>工作目录</strong>：指定本地工作空间用于保存下载的邮件附件与生成的周报草稿。</li>

<li><strong>运行模式</strong>：使用 Craft 模式，让 WorkBuddy 通过已部署的 Agent Mail CLI 收发邮件、解析附件并生成摘要。</li>

<li><strong>依赖能力</strong>：5 分钟完成「Agent Mail」专属邮箱接入（与个人邮箱数据完全隔离，详细配置见第 3 章 3.3 节）：</li>

<li>打开 agent.qq.com 微信扫码登录，创建专属邮箱地址（xxxxx@agent.qq.com，每个微信号内测期最多建 2 个）；</li>

<li>复制页面引导提示词（如“请阅读 <a href="https://agent.qq.com/doc/cli-setup.md" target="_blank" rel="noreferrer">https://agent.qq.com/doc/cli-setup.md</a> 文档，按照步骤为我安装并配置 Agent Mail CLI”）到 WorkBuddy 对话框，等待几分钟自动完成安装与 Skill 部署；</li>

<li>打开 WorkBuddy 返回的授权链接微信扫码完成绑定。</li>

</ul>

<h2><span id="word-heading_162"></span><strong>3. 核心指令（可直接复制）</strong></h2>

<p><strong>场景 A（出差/开会回来，邮件按紧急度排序并起草回复）：</strong></p>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plain Text<br>帮我总结今天收到的所有邮件，按紧急与重要程度从高到低排序，标出带附件的邮件并提炼附件核心重点；针对排第 1 的那封邮件，起草一封语气专业但不生硬的回复草稿，发之前先给我确认，不要直接发送。<br></p></th></tr></thead><tbody></tbody></table></div>

<p><strong>场景 B（每日自动整理订阅周刊与项目周报草稿）：</strong></p>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plain Text<br>整理今天收到的所有行业订阅邮件，按来源分类，每封用一句话总结核心要点并保存为《今日订阅摘要.md》；同时汇总本周项目相关邮件进展，生成一份可直接微调的周报草稿。<br></p></th></tr></thead><tbody></tbody></table></div>

<ul>

<li><strong>替换说明</strong>：可将常用行业周刊、报表推送改投到这个专属 Agent Mail 地址，避免污染你的私人/工作主邮箱。</li>

</ul>

<h2><span id="word-heading_163"></span><strong>4. 执行过程与交付物</strong></h2>

<ul>

<li><strong>自动读件与解析附件</strong>：WorkBuddy 直接拉取收件箱，无需你手动逐个点开方案、合同或报价单附件，先读完再提炼核心结论。</li>

<li><strong>起草回复与二次确认发送</strong>：输出按优先级排列的邮件清单及礼貌得体的回复草稿，并在真正发送前向你发起二次确认。</li>

</ul>

<p><img src="/images/whitepapers/workbuddy/6cfecd1e8f10-image46.png" alt="WorkBuddy办公实战指南操作示意图" width="1080" height="1156" loading="lazy" decoding="async"></p>

<p>WorkBuddy 起草邮件回复并在用户二次确认后自动发送<br></p>

<ul>

<li><strong>订阅摘要与周报交付</strong>：将零散订阅邮件按来源归类成一目了然的速读摘要，并按需产出项目周报草稿。</li>

</ul>

<p><img src="/images/whitepapers/workbuddy/9f0d7bf074d4-image47.png" alt="WorkBuddy办公实战指南操作示意图" width="1080" height="1156" loading="lazy" decoding="async"></p>

<p>WorkBuddy 将每日订阅邮件按来源分类并提炼一句话摘要<br></p>

<h2><span id="word-heading_164"></span><strong>5. 避坑与进阶提示</strong></h2>

<ul>

<li><strong>避坑</strong>：对外发送邮件务必保留人工把关习惯——虽然 Agent Mail 发送前默认会向你二次确认，但在指令里仍建议显式写明“先出草稿给我确认，禁止直接发送”，防止误发未核实的报价或措辞。</li>

<li><strong>进阶</strong>：把场景 B 的订阅整理指令设为每日「自动化」定时任务（见案例 09），再搭配企业微信连接器，就能把紧急邮件摘要同步推给团队或提醒 @同事 跟进。</li>

</ul>
