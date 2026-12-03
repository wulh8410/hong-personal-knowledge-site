<h2><span id="word-heading_101"></span><strong>1. 应用场景与核心痛点</strong></h2>

<ul>

<li><strong>典型场景</strong>：</li>

<li><strong>AI 原生资料库与轻应用</strong>：无需额外安装插件，在 WorkBuddy 内置资料库（已深度接入腾讯文档，支持 Word/Excel/PPT/PDF/HTML/Markdown/CSV/音视频）中实现「人 + 人 + AI」协同编辑、Markdown 逐条审阅修订，以及“HTML + CSV 数据双向同步”的一键发布轻应用。</li>

<li><strong>项目管理「项目大脑」</strong>：新人或项目经理从 0 到 1 将杂乱素材整理为结构化知识树、定时对接腾讯会议产出带背景的增强纪要、自动汇总产能复盘看板、生成新人两周上手导航目录。</li>

<li><strong>法律/专业咨询多维上下文管理</strong>：围绕单个案件建立持续工作空间，自动梳理案件时间线、人物关系、争议焦点、模拟法庭对照看板与证据清单，并将个人上下文沉淀为团队 Agent-readable 知识资产，同时接管“客户上下文”。</li>

<li><strong>核心痛点</strong>：</li>

<li><strong>临时对话无法产生复利</strong>：每次开会、办案或推进项目都在不同文件夹和聊天窗口里翻找，前一次核对的事实和背景无法延续。</li>

<li><strong>生成的 HTML / 文档“能看不能改、存不了数据”</strong>：传统 AI 生成的网页只是死文件，团队无法共同编辑，也不能实时存取数据。</li>

<li><strong>新人听不懂黑话、复盘浅、经验传不出</strong>：缺乏项目名词词典和历史结论沉淀，文件版本满天飞，人员交接全靠口口相传。</li>

</ul>

<h2><span id="word-heading_102"></span><strong>2. 前期准备</strong></h2>

<ul>

<li><strong>升级 WorkBuddy 至 5.3.11 及以上版本</strong>，打开内置「资料库」模块（支持 PC 端与 WorkBuddy 小程序端同步使用）。</li>

<li><strong>连接外部协作源（按需）</strong>：</li>

<li>在左侧「资料库 - 腾讯文档」直接授权调用腾讯文档，实现免下载上传的“取 → 用 → 存”；</li>

<li>如需拉取会议纪要、在线表格或专业数据库，在「连接器」中接入 <strong>腾讯会议</strong>、<strong>企业微信智能表格</strong>、内部 Wiki 或第三方法律数据库。</li>

<li><strong>收集项目/案件初始原始素材</strong>：将散落在本地、群文件、云盘的文档、CSV、备忘录统一归拢，准备一次性拖入新建的专属资料库空间（如 【项目 X 的空间】 或独立案件工作空间）。</li>

</ul>

<h2><span id="word-heading_103"></span><strong>3. 大概流程</strong></h2>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>flowchart LR<br>    A[建专属资料库空间&lt;br/&gt;散落文件一键拖拽 + 连接器收口] --&gt; B[AI 自动建目录树&lt;br/&gt;产出知识沉淀总览看板]<br>    B --&gt; C[日常上下文自动增量&lt;br/&gt;定时增强会议纪要 / 案件时间线与证据表]<br>    C --&gt; D[人机协同与轻应用&lt;br/&gt;HTML/MD 多人多 AI 共写 + CSV 双向同步]<br>    D --&gt; E[知识问答与经验传承&lt;br/&gt;带出处检索 + 新人上手目录 / 团队复用]</p></th></tr></thead><tbody></tbody></table></div>

<p>核心逻辑：<strong>把零散资料与持续上下文锁进同一个 AI 原生空间 → 用连接器和定时任务持续“喂养”最新进展 → 通过人机双写与轻应用看板高效协作 → 沉淀为带出处、可追溯的团队“共享大脑”</strong>。</p>

<h2><span id="word-heading_104"></span><strong>4. 核心提示词指令</strong></h2>

<h3><span id="word-heading_105"></span><strong>（1）一键搭建带数据双向同步的资料库轻应用</strong></h3>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>请使用资料库的能力帮我制作一个「xxx」，需要实现数据在线存储和双向同步。</p></th></tr></thead><tbody></tbody></table></div>

<h3><span id="word-heading_106"></span><strong>（2）项目大脑第一步：散落文件自动归类与总览看板（Prompt 1.1）</strong></h3>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>请在我的资料库新建空间【项目 X 的空间】，对刚上传的散落文件做一次信息沉淀：<br>1. 读取文件：逐个读取这批散落文件，识别每个文件的主题（项目/专题/品类/版本/角色 等），不预设固定分类<br>2. 自动建目录：按主题归纳分类，形成两级目录树（主题 → 关键词），主题由你根据实际内容判断<br>3. 归位文件：把文件归入对应目录，统一命名（格式：主题-关键词）<br>4. 产出看板：产出一份「知识沉淀总览」HTML 看板，表格列出：文件名 → 主题 → 归属目录，完成后把看板链接发我</p></th></tr></thead><tbody></tbody></table></div>

<h3><span id="word-heading_107"></span><strong>（3）项目大脑第二步：定时对接腾讯会议生成增强版纪要（Prompt 2）</strong></h3>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>帮我建一个「会议纪要增强」定时任务，每个工作日 18:30 自动执行：<br>1. 拉取会议：连接腾讯会议，拉取自上次运行以来新结束会议的智能纪要和逐字稿<br>2. 检索背景底座：读【项目 X 的空间】里的「名词词典」表展开专有名词/缩写/代号；语义检索「结论库/历史纪要」带进上下文；底座为空时先建初版词典与首批结论库<br>3. 增强每场纪要：抽结论、补背景（基于历史结论）、列待办（负责人、优先级、截止时间），缺失项标「待补」，不编造<br>4. 写回与沉淀：增强版纪要写回「纪要归档」目录，新名词追加进「待确认词典」<br>5. 推送摘要：把每场结果摘要发给我，我只负责查漏补缺</p></th></tr></thead><tbody></tbody></table></div>

<h3><span id="word-heading_108"></span><strong>（4）项目大脑第三步：联动智能表格输出产能复盘看板（Prompt 3）</strong></h3>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>请在【项目 X 的空间】做一次「团队产能盘点」周报：<br>1. 读初始素材：读取【项目 X 的空间】里的散落文件，抽出人力、产能、排期相关的零散信息（重点关注：人力产能表.csv、需求想法-零散.txt、版本排期备忘.txt）<br>2. 打开企微智能表格「各职能工作量明细」，并设计定时任务：每周五 14:00 自动刷新更新一次相关关联数据<br>3. 合并更新表格：字段统一为需求/模块、职能、预估人日、起止时间、依赖关系、当前状态；保留企微侧已有最新值，缺失信息标「待补」，不编造<br>4. 输出产能评估：基于更新后的表写一份「研发产能与资源评估」，明确指出人力吃紧的职能与延期风险，结论要有数据支撑<br>5. 推送摘要：附上企微表入口链接、评估文档链接、本次刷新字段及新发现风险点</p></th></tr></thead><tbody></tbody></table></div>

<h3><span id="word-heading_109"></span><strong>（5）项目大脑第五步：带出处的知识问答与新人上手目录（Prompt 5.1 &amp; 5.2）</strong></h3>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>请在【项目 X 的空间】里，结合文档、会议纪要和数据表回答：<br>问题：目前有哪些痛点内容需要解决？<br>1. 优先在【项目 X 的空间】内检索，给出答案时必须标注信息来源（出自哪份文档/纪要/表格）<br>2. 检索不到的明确标注「未查到」，不凭印象补充，不编造<br>3. 每条痛点独立列出，附上原文片段（简短引用即可）并标注出处（文件名 + 章节/段落）</p></th></tr></thead><tbody></tbody></table></div>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>请在【项目 X 的空间】做一次「经验沉淀」，把零散经验变成可复用的知识：<br>1. 读取【项目 X 的空间】里的散落文件（开会记录、现状信息、需求想法、待办、活动点子等）<br>2. 从中提炼可复用的方法论，按主题归类（如研发协作流程、数据指标体系、版本节奏、舆情治理、竞品分析、能力模型）<br>3. 产出一页 HTML 看板形式的「新人上手目录」，包含跳转逻辑并关联对应知识文档，让新人照着目录能两周上手<br>4. 把目录和知识文档写回【项目 X 的空间】，完成后给我一份文档清单与目录入口</p></th></tr></thead><tbody></tbody></table></div>

<h2><span id="word-heading_110"></span><strong>5. 具体操作流程</strong></h2>

<ul>

<li><strong>搭建空间与信息收口</strong>：</li>

<li>在 WorkBuddy 资料库新建专属空间（如项目空间或案件空间），将散落的文档、笔记、表格直接拖拽上传，或从左侧「资料库 - 腾讯文档」直接关联现有云文档；</li>

<li>运行信息沉淀 Prompt，让 AI 自动读取内容、建立两级目录树、统一文件命名并产出「知识沉淀总览」HTML 看板；随后通过连接器将内部 Wiki、企微表格或第三方法律数据库一并收口。</li>

<li><strong>建立持续进化的动态上下文</strong>：</li>

<li><strong>项目团队</strong>：配置「会议纪要增强」和「产能周报刷新」定时任务，自动拉取腾讯会议逐字稿并结合空间内的「名词词典」与「历史结论库」补全背景，写回归档目录；</li>

<li><strong>专业办案/咨询</strong>：在案件空间中先输出「案件时间线」和「人物关系图」，再围绕争议焦点生成「模拟法庭要点对照 HTML 看板」与「证据清单（含页码和原件出处）」，并要求客户同步提供其此前与 AI 交互的“客户上下文交接文档”。</li>

<li><strong>人机协同编辑与轻应用发布</strong>：</li>

<li>在资料库打开 HTML 或 Markdown 文档进入编辑模式：选中任意段落/区块直接让 AI 定点修改；修改 Markdown 时通过批注/建议修订模式<strong>逐条审阅确认后才写入正文</strong>；</li>

<li>邀请同事进入同一链接直接编辑或精准定位评论，点击评论即可唤起 WorkBuddy 就地修订并标记「已解决」；</li>

<li>如需搭建能存数据的协作台，通过轻应用指令生成绑定 CSV 数据表的 HTML 页面（CSV 既可存文本也可存文件），实现表格与网页的实时双向同步，并一键发布为公网分享链接。</li>

<li><strong>带出处问答与团队资产传承</strong>：</li>

<li>团队成员随时在空间内发起带出处检索的知识问答；</li>

<li>项目/案件收尾后，让 AI 提炼方法论并生成「新人上手目录」看板或 Agent-readable 复盘文档（注明适用条件、依据出处及不可照搬情形），沉淀至团队空间或乐享知识库，供全员与 Agent 长期调用。</li>

</ul>

<p><strong>关键检查点与避坑提示</strong>：</p>

<ul>

<li><strong>死守“防幻觉”底线</strong>：在所有检索、纪要和复盘 Prompt 中必须明确写上“<strong>缺失项标「待补」、查不到标「未查到」、不编造、必须标注原文出处</strong>”，并保留人工核验环节。</li>

<li><strong>敏感材料先脱敏再入库</strong>：涉及客户隐私、商业机密或未公开诉讼材料时，必须先按授权与保密要求在本地完成脱敏和信息映射，再决定是否进入云端协作流程。</li>

<li><strong>给 AI 清晰框架而非自由发挥</strong>：纪要、周报和案件复盘质量的高低，取决于“清晰的输出框架 + 固定的检索逻辑”，第一步地基（目录与词典）打牢后，后续自动化才能顺水推舟。</li>

</ul>

<h2><span id="word-heading_111"></span><strong>6. 实现效果图</strong></h2>

<p><img src="/images/whitepapers/workbuddy-scenarios/a82888c8af13-image33.png" alt="WorkBuddy应用场景速查手册操作示意图" width="1080" height="608" loading="lazy" decoding="async"></p>

<p><br>（来源：WorkBuddy 重磅升级：内置 AI 原生资料库，让你的资料 “活” 起来.md）</p>

<p><img src="/images/whitepapers/workbuddy-scenarios/b40864beb989-image34.jpeg" alt="WorkBuddy应用场景速查手册操作示意图" width="1080" height="824" loading="lazy" decoding="async"></p>

<p><br>（来源：腾讯项目管理教你用资料库从 0 到 1 搭一套属于自己的「项目大脑」.md）</p>

<p><img src="/images/whitepapers/workbuddy-scenarios/0f468d52eac8-image35.jpeg" alt="WorkBuddy应用场景速查手册操作示意图" width="1080" height="802" loading="lazy" decoding="async"></p>

<p><br>（来源：陈焕律师的AI-native工作法：管好个人、团队和客户上下文.md）</p>
