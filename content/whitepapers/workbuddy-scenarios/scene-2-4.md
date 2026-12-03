<h2><span id="word-heading_89"></span><strong>1. 应用场景与核心痛点</strong></h2>

<ul>

<li><strong>典型场景</strong>：将本地 Obsidian Vault 升级为 AI 可持续维护的专题 Wiki 与长期记忆库；借鉴 Andrej Karpathy 的 <strong>LLM Wiki</strong> 思路搭建个人专属 <strong>AI Avatar OS（AI 自我操作系统 / AI 分身）</strong>，实现“不用交代前情提要，一句话直接获取贴合个人风格与业务背景的客户沟通建议、投标文件起草、现场 HTML 介绍页生成及每日早间待办与认知复盘”。</li>

<li><strong>核心痛点</strong>：</li>

<li><strong>原始资料一股脑塞给 AI 效果差</strong>：缺乏结构化索引层，AI 检索如同“瞎子摸象”，上下文命中率低。</li>

<li><strong>输出质量时好时坏</strong>：每次对话都要反复重复写作风格、沟通红线和格式要求，AI 仍容易“掉链子”。</li>

<li><strong>本地笔记库维护成本高</strong>：Obsidian 笔记越积越多，手工整理双链、目录和专题综述极其耗时，日常聊天里的好结论很难自动沉淀进 Vault。</li>

</ul>

<h2><span id="word-heading_90"></span><strong>2. 前期准备</strong></h2>

<ul>

<li><strong>安装相关 Skill</strong>：</li>

<li><strong>Obsidian 生态 Skill</strong>（来自 SkillHub）：obsidian（基础读写搜索）、obsidian-core-notes（Obsidian 资料整理与专题综合）、obsidian-memory（Agent + Obsidian 长期记忆）。</li>

<li><strong>LLM Wiki Skill</strong>：WorkBuddy 已内置 <strong>「Karpathy LLM Wiki」Skill</strong>，可直接启用。</li>

<li><strong>规划本地目录架构</strong>：</li>

<li><strong>基础 Obsidian 目录</strong>：提前规划 日报、项目、灵感、会议纪要 等清晰目录，并做好本地备份（如 Git 或云同步）。</li>

<li><strong>AI 分身（AIAvatarOS）目录体系</strong>：</li>

<li>顶层硬规则：宪法.md（写作风格、沟通铁律、必查清单与红线）；</li>

<li>双隔离区：/raw（原始数据只增不改，保证可回溯）与 /structured（AI 处理后的结构化产物）；</li>

<li>四大子系统：Person（个人）、Business（业务）、Methodology（方法论）、Capability（能力映射）。</li>

<li><strong>准备初始化“自我数据”</strong>：收集过往项目文档、工作经历、客户与合伙人介绍、历史公众号文章/草稿等，统一放入 /raw。</li>

</ul>

<h2><span id="word-heading_91"></span><strong>3. 大概流程</strong></h2>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>flowchart LR<br>    A[阶段一：启动期&lt;br/&gt;原始资料入 /raw + 建 LLM Wiki 索引 + 写宪法.md] --&gt; B[阶段二：日常期&lt;br/&gt;建立零摩擦输入通道&lt;br/&gt;录音/微信/ima/5分钟复盘]<br>    B --&gt; C[阶段三：进阶期&lt;br/&gt;定时任务每日自学习&lt;br/&gt;更新索引与发日报校准]<br>    C --&gt; D[阶段四：成熟期&lt;br/&gt;零背景交代直接派活&lt;br/&gt;沉淀方法论与能力 Skill]</p></th></tr></thead><tbody></tbody></table></div>

<p>核心哲学：<strong>先做索引（Index）再做检索（Retrieval）最后执行（Execute）→ 先给结构化 Context 再派任务 → 用「宪法.md」硬规则稳定输出 → 用每日日报与“灵魂镜像”持续校准进化</strong>。</p>

<h2><span id="word-heading_92"></span><strong>4. 核心提示词指令</strong></h2>

<h3><span id="word-heading_93"></span><strong>（1）将日常工作对话整理并写入本地 Obsidian Vault</strong></h3>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>请把我们今天的工作对话整理成一篇 Obsidian 笔记，包含已完成事项、待办事项和关键结论，并保存到日报目录。</p></th></tr></thead><tbody></tbody></table></div>

<h3><span id="word-heading_94"></span><strong>（2）解析外部文章并自动归档至指定 Obsidian 素材目录</strong></h3>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>把一篇公众号文章交给 WorkBuddy 解析，再要求放进指定的 Obsidian 素材目录。</p></th></tr></thead><tbody></tbody></table></div>

<h3><span id="word-heading_95"></span><strong>（3）成熟期 AI 分身“零背景交代”自然语言派活</strong></h3>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>以你对老范的了解，我跟他谈 X 应该怎么处理？</p></th></tr></thead><tbody></tbody></table></div>

<h3><span id="word-heading_96"></span><strong>（4）日常期 5 分钟“零摩擦”口述输入模板</strong></h3>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>今天主要做了三件事：...，其中第二件事遇到了 XX 问题，我的思考是...</p></th></tr></thead><tbody></tbody></table></div>

<h3><span id="word-heading_97"></span><strong>（5）宪法规则迭代示例（写入 </strong><strong>宪法.md</strong><strong> 的永久规则）</strong></h3>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>在与非技术背景客户沟通时，禁止使用任何专业术语，必须用比喻或大白话解释。</p></th></tr></thead><tbody></tbody></table></div>

<h2><span id="word-heading_98"></span><strong>5. 具体操作流程</strong></h2>

<ul>

<li><strong>阶段一（启动期）：建索引、立宪法</strong>：</li>

<li>将个人历史文档、作品集、客户画像等一次性放入本地 /raw 文件夹；</li>

<li>在 WorkBuddy 中调用内置的「Karpathy LLM Wiki」Skill（或 obsidian-core-notes），让 AI 对原始资料进行分类、双向关联、打标签、压缩并建立索引层；</li>

<li>创建最高规则文件 宪法.md，明确个人写作风格、客户沟通原则及回复前必确认项，要求 AI 每次执行任务前必须先读一遍宪法。</li>

<li><strong>阶段二（日常期）：打通“零摩擦”输入通道</strong>：</li>

<li><strong>会议录音流</strong>：录音笔转文字后直接发给 WorkBuddy；</li>

<li><strong>微信中转流</strong>：看到好文章/视频转发给腾讯元宝提炼摘要，再同步给 WorkBuddy 或直接存入 ima 知识库供 WorkBuddy 随时调取；</li>

<li><strong>每日复盘流</strong>：每天下班前花 5 分钟语音或打字同步当天三件事与思考，同时用 obsidian Skill 将关键对话沉淀进日报目录。</li>

<li><strong>阶段三（进阶期）：设置每日自动自学习与校准机制</strong>：</li>

<li>在 WorkBuddy 中创建 2 个定时自动化任务：</li>

<li><strong>任务 1（夜间自学习）</strong>：自动读取当天所有聊天记录、扫描 /raw 新增文件，更新索引、双链、标签及四大子系统；</li>

<li><strong>任务 2（早间日报与灵魂镜像）</strong>：每天早上自动发送「AI 分身工作汇报邮件」，包含<strong>需求洞察</strong>、<strong>工作日报</strong>（数据操作与新建索引复盘）以及第一人称视角的<strong>灵魂镜像（自传）</strong>；</li>

<li>每天阅读邮件并直接回复纠偏，一旦发现 AI 表达或判断失误，直接把根本原因提炼为一条新规则追加进 宪法.md。</li>

<li><strong>阶段四（成熟期）：沉淀方法论与可复用能力</strong>：</li>

<li>将总结出的独特工作方法写入 Methodology/ 目录；</li>

<li>当某套方法可稳定自动化执行时，在 Capability/ 中将其映射为标准 Skill 与定时触发机制（如“企业 AI 改造评估脚本”），最终实现“只管决策与方向，执行与迭代全交由分身”。</li>

</ul>

<p><strong>关键检查点与避坑提示</strong>：</p>

<ul>

<li><strong>严守“原始文件不动原则”</strong>：/raw 目录只增不改，所有 AI 加工产物统一写入 /structured，确保原始资料绝对安全、随时可回溯复现。</li>

<li><strong>Obsidian 自动化前必须备份</strong>：切勿在未做本地备份（或 Git 版本控制）的情况下，让自动化脚本对整个 Vault 执行批量移动或重命名操作。</li>

<li><strong>错一次，改宪法不改临时 Prompt</strong>：当 AI 输出不达预期时，不要只在当前窗口反复纠正，而应沉淀为 宪法.md 里的永久规则，彻底杜绝同类翻车。</li>

</ul>

<h2><span id="word-heading_99"></span><strong>6. 实现效果图</strong></h2>

<p><img src="/images/whitepapers/workbuddy-scenarios/71df26959b59-image30.png" alt="WorkBuddy应用场景速查手册操作示意图" width="1080" height="1163" loading="lazy" decoding="async"></p>

<p><br>（来源：如何用Karpathy的LLM Wiki 思路来培养你的AI分身.md）</p>

<p><img src="/images/whitepapers/workbuddy-scenarios/287534d297e9-image31.jpeg" alt="WorkBuddy应用场景速查手册操作示意图" width="1080" height="2531" loading="lazy" decoding="async"></p>

<p><br>（来源：如何用Karpathy的LLM Wiki 思路来培养你的AI分身.md）</p>

<p><img src="/images/whitepapers/workbuddy-scenarios/860df136db57-image32.png" alt="WorkBuddy应用场景速查手册操作示意图" width="3012" height="1918" loading="lazy" decoding="async"></p>

<p><br>（来源：Obsidian.md）</p>
