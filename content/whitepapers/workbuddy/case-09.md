<p><strong>提效对比</strong>：传统每天刷资讯、理记录、补日报约 30–60 分钟 → 一次配置 5 分钟，后续每日 0 分钟自动推送<strong>适用岗位</strong>：运营 / 市场 / 团队管理者 / 通用职场<strong>核心能力</strong>：「自动化」定时任务 + 微信小程序 / 企微通知 Bot 推送</p>

<h2><span id="word-heading_100"></span><strong>1. 痛点场景</strong></h2>

<p>每天早上开十几个网页刷行业新闻、上班后翻聊天记录催到期事项、下班路上才想起日报没写——这些活不难但天天重复。一旦外出开会或周末没带电脑，日报容易漏交，老板临时问竞品动态也答不上来。</p>

<h2><span id="word-heading_101"></span><strong>2. 前置准备</strong></h2>

<ul>

<li><strong>工作目录</strong>：新建任务时指定工作空间，产物默认保存在「我的文件」（可挂载「腾讯文档」或「ima 知识库」连接器云端同步）。</li>

<li><strong>运行模式</strong>：点击左侧菜单「自动化」→「新建任务」（进入「添加自动化任务」页），填写必填 3 项（名称、提示词、执行频率），模型默认用 Auto。</li>

<li><strong>依赖能力</strong>：如需手机端查收，开启底部的「推送到 WorkBuddy 微信小程序」开关；如需推到工作群，先在左侧「助理」→ 点击设置图标 → 配置「自动化任务企微 bot 推送集成」后，即可在自动化任务中开启使用（配置见第 3 章 3.4 节）。</li>

</ul>

<p><img src="/images/whitepapers/workbuddy/79a77480bd94-image33.png" alt="WorkBuddy办公实战指南操作示意图" width="1080" height="769" loading="lazy" decoding="async"></p>

<p>在 WorkBuddy 添加自动化任务页配置定时频率与推送渠道<br></p>

<h2><span id="word-heading_102"></span><strong>3. 核心指令（可直接复制）</strong></h2>

<p><strong>任务一（每天 09:00，行业热点早报）：</strong></p>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plain Text<br>搜集近 24 小时【SaaS/AI办公】行业资讯，筛选 6–8 条有价值新闻，每条写出标题、来源、一句话简介。最后挑 1–2 条和运营相关的内容说明借鉴理由，并用一句话概括当天行业动态，方便手机快速阅读。<br></p></th></tr></thead><tbody></tbody></table></div>

<p><strong>任务二（每天 17:30，下班前自动理日报）：</strong></p>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plain Text<br>基于 WorkBuddy 当天 memory 和当前工作空间本地文件变动，梳理今日工作内容、待办完成情况、未完成事项、遇到的问题及明日计划，整理成标准日报素材，结构清晰可直接微调转发。<br></p></th></tr></thead><tbody></tbody></table></div>

<ul>

<li><strong>替换说明</strong>：替换目标行业；若希望日报涵盖当天会议与群消息，在任务配置中顺手勾选「企业微信」「腾讯会议」连接器。</li>

</ul>

<h2><span id="word-heading_103"></span><strong>4. 执行过程与交付物</strong></h2>

<ul>

<li><strong>到点自动触发</strong>：到达设定时间后，WorkBuddy 在后台自动抓取资讯或汇总当天变动，无需手动对话。</li>

<li><strong>多端留档保存</strong>：生成早报或日报存入「我的文件」；提示词末尾加上“把结果同步保存到腾讯文档”还可生成在线协作文档。</li>

<li><strong>手机端即时查收</strong>：通勤或下班路上打开「WorkBuddy 小程序」→ 左上角「菜单栏」→「自动化」，扫一眼即可转发团队群。</li>

</ul>

<p><img src="/images/whitepapers/workbuddy/857254fe1970-image34.png" alt="WorkBuddy办公实战指南操作示意图" width="919" height="958" loading="lazy" decoding="async"></p>

<p>行业热点早报自动推送至 WorkBuddy 微信小程序查看效果（注：出版前建议重截脱敏示例文本）<br></p>

<p>[缺图待补：此处需补充任务二（自动汇总日报）在企微通知 bot 或小程序端的推送实测截图]</p>

<h2><span id="word-heading_104"></span><strong>5. 避坑与进阶提示</strong></h2>

<ul>

<li><strong>避坑</strong>：目前自动化任务为<strong>本地执行</strong>，必须保持电脑开机且 WorkBuddy 客户端处于运行状态才会按时触发；「企微通知 bot」仅作单向结果推送，不接收回复。</li>

<li><strong>进阶</strong>：挂载「腾讯文档个人版」连接器，配一个每天 09:30 的待办催办任务，自动扫描 todo.md 挑出“发出超 2 天未回复”和“今日到期”的事项推到手机。</li>

</ul>
