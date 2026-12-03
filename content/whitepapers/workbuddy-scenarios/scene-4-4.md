<h2><span id="word-heading_202"></span><strong>1. 应用场景与核心痛点</strong></h2>

<ul>

<li><strong>典型应用场景</strong>：</li>

<li><strong>早间情报与选题雷达</strong>：每天 08:00/09:00 自动聚合公众号爆款、GitHub 热门项目、多引擎新闻与行业动态，去重后生成 Markdown 日报并推送至手机。</li>

<li><strong>待办催办与竞品周报</strong>：每天 09:30 扫描腾讯文档 todo.md，自动标出超过 2 天未回复和当日到期事项；每周一 10:00 自动汇总竞品新品、活动与评价变化。</li>

<li><strong>下班日报与文件自动归类</strong>：每天 17:30 结合当天 Memory、本地文件变动、企业微信与腾讯会议记录生成标准日报发到手机或 QQ 邮箱；18:00 自动将下载文件夹按文档/图片/表格/压缩包分类归档。</li>

<li><strong>AI 自驱动复杂任务</strong>：给出目标、约束与验收标准后，让 WorkBuddy 自主拆解搜集 → 筛选 → 整理 → 自检全流程。</li>

<li><strong>核心痛点</strong>：</li>

<li><strong>高频重复消耗精力且易遗忘</strong>：天天刷资讯、催待办、写日报、理文件夹并不难，但一忙就忘，周末或下班路上没带电脑更是抓瞎。</li>

<li><strong>传统脚本自动化门槛高</strong>：传统 RPA/脚本需要把每个点击和分支写死，页面或格式微调就报错崩溃。</li>

<li><strong>无人值守的可靠性隐患</strong>：定时任务容易遇到个别数据源超时、返回空结果、重复推送或输出“凑数空报告”等问题。</li>

</ul>

<h2><span id="word-heading_203"></span><strong>2. 前期准备</strong></h2>

<ul>

<li><strong>本地运行前提</strong>：目前 WorkBuddy 自动化任务为<strong>本地执行</strong>，需确保定时触发时段<strong>电脑保持开机、WorkBuddy 客户端处于运行状态</strong>。</li>

<li><strong>连接器与推送渠道配置（按需）</strong>：</li>

<li><strong>微信小程序推送</strong>：新建任务时直接勾选开启，即可在「WorkBuddy 小程序 → 左上角菜单栏 → 自动化」查看结果。</li>

<li><strong>企业微信通知 Bot</strong>：客户端左侧「助理」→ 设置图标 → 配置「自动化任务企微 bot 推送集成」（仅作单向结果通知，不污染对话上下文）。</li>

<li><strong>QQ 邮箱 / 腾讯文档 / ima 知识库</strong>：左侧「专家·技能·连接器 → 连接器」中点击 + 扫码授权（如 QQ 邮箱 App 扫码授权，或开启腾讯文档个人版/ima 连接器）。</li>

<li><strong>上线前三大门槛</strong>：同一 Prompt 务必先<strong>手动跑通至少 3 次</strong>确认格式与质量稳定，明确输入源与验收标准，并清楚停用与告警方式，再转为定时自动化。</li>

</ul>

<h2><span id="word-heading_204"></span><strong>3. 大概流程</strong></h2>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>flowchart LR<br>    A[筛选重复/输入稳定/可验收的任务] --&gt; B[编写结构化 Prompt 并手动跑通 3 次]<br>    B --&gt; C[左侧「自动化」新建任务 或 对话一句话转定时]<br>    C --&gt; D[配置频率 / 独立工作空间 / 连接器 / 推送渠道]<br>    D --&gt; E[状态机式定时执行: 检查数据源→聚合过滤→质量门禁]<br>    E --&gt; F[产物落盘我的文件/腾讯文档/ima + 推送小程序/企微/邮箱]</p></th></tr></thead><tbody></tbody></table></div>

<h2><span id="word-heading_205"></span><strong>4. 核心提示词指令</strong></h2>

<h3><span id="word-heading_206"></span><strong>（1）AI 自驱动任务与自检交付指令</strong></h3>

<p>请自主完成这项任务：搜集近 1 周 AI 办公领域的重要动态，整理为一份简报，附上来源链接，并在输出前自行检查是否有重复信息。<br>输出前请自检一遍，确认结构完整、信息无重复、结论简洁明确。</p>

<h3><span id="word-heading_207"></span><strong>（2）每日 AI 行业简报（结构化五要素模板）</strong></h3>

<p>任务名称：每日 AI 行业简报<br>触发时间：每天 08:00，时区 Asia/Shanghai<br>工作目录：automation/ai-daily<br>输入：</p>

<ul>

<li>检索过去 24 小时的 AI 产品、模型和行业新闻</li>

<li>仅使用可以访问并保留链接的公开来源<br>处理规则：</li>

<li>合并重复事件，按产品、技术、商业三类整理</li>

<li>每条包含标题、100 字摘要、来源、发布时间和链接</li>

<li>无法确认发布时间或来源的内容放入“待核验”，不要编造<br>输出：</li>

<li>保存为 YYYY-MM-DD-ai-daily.md</li>

<li>正文最多 10 条，最后附来源清单</li>

</ul>

<h3><span id="word-heading_208"></span><strong>（3）每天 09:30 待办催办提醒</strong></h3>

<p>读取腾讯文档中的 todo.md 文件，检查我所有待办事项。重点标出两类：<br>1.我已经发出但超过 2 天没收到回复的（需要今天催办）<br>2.今天到期或已逾期的事项<br>每条输出：事项、对接人、发出日期、当前状态、建议跟进动作。如果今天没有需要催办的，明确说&quot;今日无待催办事项&quot;。</p>

<h3><span id="word-heading_209"></span><strong>（4）每天 17:30 自动日报整理</strong></h3>

<p>基于 WorkBuddy 当天 memory和本地文件变动，帮我梳理我今日的工作内容、待办完成情况、未完成事项、遇到的问题及明日工作计划，整理成标准日报素材，结构清晰、内容详实，可直接微调使用。</p>

<h3><span id="word-heading_210"></span><strong>（5）每天 18:00 下载文件夹自动归档</strong></h3>

<p>扫描我的下载文件夹（C:/Users/xxx/Downloads），把今天的文件按类型归类到对应子文件夹：<br>文档类（.docx .pdf .txt .md）→ 移到 D:\下载文件汇总\Documents<br>图片类（.png .jpg .svg .webp）→ 移到 D:\下载文件汇总\Images<br>表格类（.xlsx .csv）→ 移到 D:\下载文件汇总\Sheets<br>压缩包（.zip .rar .7z）→ 移到 D:\下载文件汇总\Archives<br>其他 → 移到 D:\下载文件汇总\Others<br>整理完输出一份清单：今天归了几个文件、分别放到哪了。如果今天没有新文件，回复&quot;今日无新文件&quot;。</p>

<h3><span id="word-heading_211"></span><strong>（6）手动跑通后一句话转为定时任务</strong></h3>

<p>把这个任务设置为自动化，每天早上 9:00 运行，结果发送到 [指定飞书群 / 邮件 / 企微通知]。</p>

<h2><span id="word-heading_212"></span><strong>5. 具体操作流程</strong></h2>

<ul>

<li><strong>判断任务是否适合自动化</strong></li>

<li>优先选择<strong>至少每周发生一次、输入来源稳定、步骤相似、结果可验收、失败可重跑</strong>的场景（如资讯简报、待办巡检、日报汇总、文件归档）。</li>

<li><strong>手动验证 Prompt 与官方模板微调</strong></li>

<li>可先借用「自动化」内置的官方任务模板（新闻推送、周报、学习计划等），但务必替换其中的数据源、时间范围、输出路径、验收标准与<strong>禁止动作</strong>，并手动跑通 3 次。</li>

<li><strong>创建与配置定时任务</strong></li>

<li>打开 WorkBuddy 左侧菜单<strong>「自动化 → 新建任务」</strong>（或在跑通的原对话中直接一句话要求转为定时任务）。</li>

<li><strong>必填 3 项</strong>：任务名称（写清对象与频率）、结构化提示词、执行频率（单次或每天/每周指定时间点）。</li>

<li><strong>关键选填项</strong>：为每项任务分配<strong>独立工作空间</strong>防止文件互盖；仅勾选真正需要的 Skill/连接器（如企业微信、腾讯会议、QQ 邮箱、腾讯文档）；按需设置生效日期区间与推送渠道（微信小程序 / 企微 Bot）。</li>

<li><strong>工程化可靠性加固（避免“跑崩”或“推空”）</strong></li>

<li><strong>降级交付与质量门禁</strong>：多数据源任务（如 4 个热点源）允许部分来源超时后标记缺失继续聚合（≥3 个正常即输出，并在顶部显式标注缺失来源）；有效条目不足阈值（如 &lt;5 条）时不推送凑数正文，仅推说明告警。</li>

<li><strong>幂等与告警可行动</strong>：通过日期批次 ID 防止重试导致重复推送；要求失败告警写清失败原因、已完成步骤和恢复入口，而非只报一句“任务失败”。</li>

<li><strong>变更迭代规范</strong>：任何 Prompt 或数据源修改，严格遵循<strong>「修改 → 手动验证 3 次 → 重新保存配置」</strong>，不要直接在已上线的定时任务上做实验。</li>

</ul>

<h2><span id="word-heading_213"></span><strong>6. 实现效果图</strong></h2>

<p><img src="/images/whitepapers/workbuddy-scenarios/79a77480bd94-image66.png" alt="图 4.4-1：WorkBuddy「自动化」新建定时任务界面，支持配置提示词、执行频率、连接器与多端推送（来源：重复工作太多？让 WorkBuddy 帮你自动跑.md）" width="1080" height="769" loading="lazy" decoding="async"></p>

<p><br>图 4.4-1：WorkBuddy「自动化」新建定时任务界面，支持配置提示词、执行频率、连接器与多端推送（来源：重复工作太多？让 WorkBuddy 帮你自动跑.md）</p>

<p><img src="/images/whitepapers/workbuddy-scenarios/446d7e720efe-image67.png" alt="图 4.4-2：每天 09:00 自动运行的行业热点汇总任务电脑端交付产物（来源：重复工作太多？让 WorkBuddy 帮你自动跑.md）" width="1080" height="912" loading="lazy" decoding="async"></p>

<p><br>图 4.4-2：每天 09:00 自动运行的行业热点汇总任务电脑端交付产物（来源：重复工作太多？让 WorkBuddy 帮你自动跑.md）</p>

<p><img src="/images/whitepapers/workbuddy-scenarios/454b0d08d119-image68.jpeg" alt="图 4.4-3：无人值守定时任务完成后自动将结果推送至企业微信通知 Bot（来源：重复工作太多？让 WorkBuddy 帮你自动跑.md）" width="847" height="791" loading="lazy" decoding="async"></p>

<p><br>图 4.4-3：无人值守定时任务完成后自动将结果推送至企业微信通知 Bot（来源：重复工作太多？让 WorkBuddy 帮你自动跑.md）</p>
