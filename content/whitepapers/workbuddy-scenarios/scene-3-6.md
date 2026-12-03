<h2><span id="word-heading_149"></span><strong>1. 应用场景与核心痛点</strong></h2>

<ul>

<li><strong>应用场景</strong>：网文作者、故事创作者进行数十万至百万字级长篇小说连载，以及专栏作者撰写长篇深度报告、白皮书、电子书等需要严密逻辑与风格一致性的长内容创作。</li>

<li><strong>核心痛点</strong>：</li>

<li><strong>“万字门槛”必崩盘</strong>：普通 AI 写到两三万字就会出现人物 OOC（人设崩塌）、伏笔断联失踪、前后剧情自相矛盾，单纯换更大上下文窗口的大模型也无法根治。</li>

<li><strong>缺乏结构化强制约束</strong>：AI 不会主动维护世界观边界，不知道哪些台词不能说、哪些伏笔待回收，导致越写越飘。</li>

<li><strong>文笔 AI 味重与版本管理混乱</strong>：直接生成的正文套话明显、缺乏画面感与章末钩子，且反复修改容易覆盖丢失原稿。</li>

</ul>

<h2><span id="word-heading_150"></span><strong>2. 前期准备</strong></h2>

<ul>

<li><strong>搭建 5 大分类目录工作空间</strong>（在 Craft 模式下自动创建）：</li>

<li>大纲细纲 / 正文存稿 / 设定文档 / 技能配置 / 版本备份。</li>

<li><strong>明确基础创作设定</strong>：想清题材类型、目标平台风格、主角核心设定、预计篇幅以及绝对不能碰的红线（如“人设不能崩”“不要虐主”）；可先让 WorkBuddy 联网搜索同类高分网文资料，并生成一份“世界全设定表格”供人工填空。</li>

<li><strong>配置“1 主 + 7 子 + 1 自动化”共 9 项技能体系</strong>：</li>

<li><strong>主技能</strong>：平台小说章节全流程创作（只负责统筹调度，不直接写文）。</li>

<li><strong>7 个子技能</strong>：① 资料整理与前文梳理、② 单章剧情推演、③ 平台标准正文生成（约 2000 字，内置去 AI 味）、④ 合规与一致性审查（只出报告不改文）、⑤ 内容优化打磨、⑥ 故事线与人物线更新、⑦ 自动版本备份。</li>

<li><strong>1 个自动化技能</strong>：每日存稿备份与敏感词/违规风险扫描（独立兜底）。</li>

<li>（注：若撰写深度长文/白皮书，也可直接使用社区成熟内容 Skill 如「福帮手 fbs-bookwriter」实现从大纲到去 AI 味终稿一条龙。）</li>

</ul>

<h2><span id="word-heading_151"></span><strong>3. 大概流程</strong></h2>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>flowchart LR<br>    A[Ask模式对齐架构与小说设定] --&gt; B[Craft模式初始化5文件夹与9项技能体系]<br>    B --&gt; C[第1步：资料整理与未回收伏笔梳理]<br>    C --&gt; D[第2步：基于大纲做单章剧情推演]<br>    D --&gt; E[第3步：生成约2000字去AI味初稿]<br>    E --&gt; F[第4步：合规与OOC/剧情矛盾审查]<br>    F --&gt; G[第5步：对话/画面感/章末钩子打磨]<br>    G --&gt; H[第6步：自动更新人物线与伏笔追踪表]<br>    H --&gt; I[第7步：自动版本备份存档]<br>    I --&gt; J[每5章切换强推理模型做全局挑刺修正]<br>    J --&gt; C</p></th></tr></thead><tbody></tbody></table></div>

<h2><span id="word-heading_152"></span><strong>4. 核心提示词指令</strong></h2>

<ul>

<li><strong>指令 1：Ask 模式先向 WorkBuddy 对齐“5 阶段 + 9 技能 + 7 循环”架构</strong></li>

</ul>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>我有一套小说创作工作流，请先了解大致，然后我会逐项教你搭建：<br>5个阶段：工作空间初始化→技能体系搭建→创作准备→标准化创作→审查与修改<br>9个技能：1个主技能+7个子技能+1个自动化技能，分别负责帮助完成大纲、细纲、正文、合规审查、内容打磨、故事线追踪、知识库更新、自动备份<br>7步循环：每一章都按 [资料整理→剧情推演→正文生成→合规审查→内容打磨→故事线更新→自动备份] 走一遍。</p></th></tr></thead><tbody></tbody></table></div>

<ul>

<li><strong>指令 2：批量生成 9 项技能标准模板（以合规与一致性审查为例）</strong></li>

</ul>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>请帮我创建一套小说写作的 9 项技能体系，每个技能严格按以下格式生成独立 md 文件：<br>格式：技能名称 / 适用场景 / 输入格式 / 输出格式 / 执行步骤 / 注意事项<br><br>示例【合规与一致性审查技能】：<br>输入：本章正文文本（纯文本，无标题行）<br>输出：审查报告（合规/不通过 + 问题清单 + 修改建议）<br>执行步骤：<br>- 检查人物对话是否符合其性格设定<br>- 检查本章剧情是否与前文矛盾<br>- 检查平台规则合规性（违禁词/敏感描写）<br>- 输出结构化审查报告<br>注意事项：不修改正文，只输出审查意见；修改由人工或「内容优化打磨」技能执行</p></th></tr></thead><tbody></tbody></table></div>

<ul>

<li><strong>指令 3：锁定单章 7 步自动化循环及子技能调度规则</strong></li>

</ul>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>每次创作章节请按照以下 7 个步骤及对应子技能严格执行：<br>步骤1-资料整理：调用 [资料整理与前文梳理] 技能，读取人物状态、前文梗概、未回收伏笔<br>步骤2-情节推演：调用 [单章剧情推演] 技能，规划本章 3-5 个核心事件、冲突和节奏<br>步骤3-正文生成：调用 [平台标准正文生成] 技能，按情节大纲生成约 2000 字去 AI 味初稿<br>步骤4-合规审查：调用 [合规与一致性审查] 技能，检查 OOC、剧情矛盾及政治/色情/暴力等平台违规风险<br>步骤5-内容优化：如有问题，调用 [内容优化打磨] 技能，优化对话自然度、画面感、节奏与章末悬念<br>步骤6-世界线更新：调用 [故事线与人物线更新] 技能，更新人物状态、伏笔清单、章节梗概<br>步骤7-自动备份：执行自动备份，保存当前章节正文和元数据至版本备份文件夹</p></th></tr></thead><tbody></tbody></table></div>

<ul>

<li><strong>指令 4：启动前三章测试</strong></li>

</ul>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>按照设定好的工作流，调用相关子技能，开始生成我新书的前三章。</p></th></tr></thead><tbody></tbody></table></div>

<h2><span id="word-heading_153"></span><strong>5. 具体操作流程</strong></h2>

<ul>

<li><strong>第一步：Ask 模式先聊透，切忌上来就写</strong>：在 Ask 模式下发送指令 1，并和 AI 聊清题材、主角、篇幅与红线，确认理解后再切换至 <strong>Craft 模式</strong>动手搭建。</li>

<li><strong>第二步：初始化工作空间与 9 项技能文件</strong>：在 Craft 模式下建好 5 个标准文件夹；发送指令 2 让 WorkBuddy 逐一生成 9 个技能的 .md 文件。<strong>关键原则</strong>：每个技能只管一件事、边界清晰，审查技能绝对不能直接改正文。</li>

<li><strong>第三步：绑定 7 步循环并跑前三章测试</strong>：发送指令 3 固化流程，随后用指令 4 先试跑 3~5 章。</li>

<li><strong>防翻车技巧</strong>：每章生成前先和 WorkBuddy 讨论大方向、补充自己的小脑洞（避免纯 AI 生成丧失灵魂）；测试期发现人设 OOC 或 AI 味时当即手改并反馈给 AI，逐步积累专属“错误库”。</li>

<li><strong>第四步：每 5 章一轮深度全局复审</strong>：每连载完 5 章，<strong>切换至强推理模型（如 DeepSeek）</strong>做一次全局挑刺，集中排查跨章节逻辑漏洞、伏笔回收与文笔连贯性，并自动修正后继续推进，以此稳定突破百万字长篇连载。</li>

</ul>

<h2><span id="word-heading_154"></span><strong>6. 实现效果图</strong></h2>

<p><img src="/images/whitepapers/workbuddy-scenarios/3f8e9a30ca79-image51.png" alt="WorkBuddy应用场景速查手册操作示意图" width="234" height="230" loading="lazy" decoding="async"></p>

<p><br>（来源：教你用WorkBuddy写一部属于自己的小说.md）</p>

<p><img src="/images/whitepapers/workbuddy-scenarios/6805915126c0-image52.png" alt="WorkBuddy应用场景速查手册操作示意图" width="1080" height="495" loading="lazy" decoding="async"></p>

<p><br>（来源：教你用WorkBuddy写一部属于自己的小说.md）</p>

<p><img src="/images/whitepapers/workbuddy-scenarios/b49f0069e4cc-image53.png" alt="WorkBuddy应用场景速查手册操作示意图" width="1080" height="929" loading="lazy" decoding="async"></p>

<p><br>（来源：教你用WorkBuddy写一部属于自己的小说.md）</p>
