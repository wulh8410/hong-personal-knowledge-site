<p>很多职场人用了一两年网页版对话 AI，日常工作流却没省下多少时间：查资料要自己复制进聊天框，AI 给完建议还要自己贴回 Word、调格式、改 Excel 公式，最后还得手动发给同事。</p>

<p>WorkBuddy 专门解决这“最后一公里”的搬运活。作为装在电脑里的桌面 AI Agent（智能体）工作台，你定好目标、划出文件夹，它自己拆步骤、读本地资料、调外部工具，直接把能验收的成品放到你指定的位置。</p>

<h2><span id="word-heading_2"></span><strong>1.1 核心差异对比：为什么它不是又一个“聊天框”</strong></h2>

<h3><span id="word-heading_3"></span><strong>1.1.1 一个真实任务看清交付落差</strong></h3>

<p>假设月底前你要处理 30 张 PDF 电子发票，核对抬头和金额，按费用类型汇总成一张带公式的报销 Excel，再挑出金额超标的异常单据写一段说明。</p>

<ul>

<li><strong>交给普通网页聊天 AI</strong>：你需要手动分批上传 PDF（常遇单次附件数或大小限制）；AI 看完给你一段文字清单，或者甩给你一段 Python 代码让你自己找环境运行；最后建表、写汇总公式（如 SUMIF）、核对明细依然要你亲自动手。</li>

<li><strong>交给 WorkBuddy</strong>：你把 30 张发票放进同一个本地文件夹，授权给 WorkBuddy，发一句指令后去倒杯水。2 分钟后回到电脑前，文件夹里已经躺着一份核验完抬头、自动分类、带求和公式的 报销台账.xlsx，旁边还附带一份标红异常项的核对说明。</li>

</ul>

<p>两者的分水岭很直接：<strong>传统对话 AI 交付的是“文字参考”，WorkBuddy 交付的是“可直接上交的工作成品”。</strong></p>

<h3><span id="word-heading_4"></span><strong>1.1.2 五个核心区别</strong></h3>

<p>为了避免把 WorkBuddy 当成普通聊天工具大材小用，先对照下面这张表看清它和网页对话 AI 的区别：</p>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>对比项</p></th><th scope="col"><p>传统网页对话 AI</p></th><th scope="col"><p>WorkBuddy（桌面 AI Agent 工作台）</p></th></tr></thead><tbody><tr><td><p><strong>核心工作方式</strong></p></td><td><p>一问一答，给你思路、文案或代码片段</p></td><td><p>自主拆解多步任务，调工具执行并验证结果</p></td></tr><tr><td><p><strong>本地文件处理</strong></p></td><td><p>手动上传附件、复制结果回本地重排版</p></td><td><p>授权指定目录直接读写；内置「资料库」支持 Word/Excel/PPT/Markdown/HTML 人机双写</p></td></tr><tr><td><p><strong>外部软件联动</strong></p></td><td><p>孤立在浏览器标签页里，信息靠人工搬运</p></td><td><p>通过连接器与 MCP（外部工具统一接入协议）直连腾讯会议、企业微信、腾讯文档、QQ 邮箱、ima 知识库与浏览器</p></td></tr><tr><td><p><strong>个人经验沉淀</strong></p></td><td><p>每次开新窗口都要重复交代岗位与格式要求</p></td><td><p>通过长期记忆、三个关键规则文件与专属 Skill（可复用的任务流程模板）固化习惯，一次调顺、长期复用（配置见第 3 章）</p></td></tr><tr><td><p><strong>运行与触发形态</strong></p></td><td><p>人必须守在网页前一步步发指令</p></td><td><p>支持本地定时「自动化」到点自跑，支持手机微信小程序/APP 锁屏远程遥控与急停</p></td></tr></tbody></table></div>

<h3><span id="word-heading_5"></span><strong>1.1.3 非技术读者只需懂这一个概念：什么是「上下文」</strong></h3>

<p>用 WorkBuddy 时，你会在界面和配置里频繁看到「上下文」「Token」「300K」「1M」这几个词。不需要懂底层算法，用官方的“持续行驶的货车”比喻就能一次记住：</p>

<ul>

<li><strong>会话 = 一辆持续行驶的货车</strong>：你每新开一个对话窗口，就是发出一辆空货车。</li>

<li><strong>上下文 = 车厢里的全部货物</strong>：包括你发过的所有消息、上传或读取的文件、以及工具跑完返回的结果。</li>

<li><strong>Token = 货物的重量单位</strong>：字数越多、文件越大，车厢载重越沉，消耗的积分也越多。</li>

<li><strong>上下文窗口 = 货车的载重上限</strong>：早期版本默认配置 <strong>300K</strong> 窗口，新版客户端（v5.11+）支持点击输入框底部的「上下文用量」滑块按需调节（如适中档 <strong>600K</strong> 到超大档 <strong>1M</strong>）。日常保持默认即可，只有处理几十万字超长合集时再往高调。</li>

</ul>

<p><strong>省积分铁律</strong>：换了毫不相干的新任务，直接点击左侧顶部「新建任务」开启新对话、换一辆空车，既响应更快，又能把积分花在刀刃上。</p>

<p>看懂上下文管的是“不跑偏、省积分”，再补一句安全常识就能放心放手让它干活。</p>

<p>让 WorkBuddy 在电脑上“敢干活又不乱搞”的，靠的是外层客户端（Host）的执行机制：模型只负责提出“要调哪个工具”的请求，核验权限、在隔离沙箱里执行、遇到删文件弹窗拦下来等你确认，全由客户端本身把关。</p>

<p><img src="/images/whitepapers/workbuddy/feeece9514c3-image1.jpeg" alt="WorkBuddy办公实战指南操作示意图" width="1080" height="608" loading="lazy" decoding="async"></p>

<p>模型负责决定调用什么，WorkBuddy 客户端负责验证权限并真正执行（图中 LLM 指大语言模型，Host 指 WorkBuddy 客户端，Tool Result 指工具返回结果）<br></p>

<h2><span id="word-heading_6"></span><strong>1.2 适用人群与提效地图</strong></h2>

<h3><span id="word-heading_7"></span><strong>1.2.1 三类最值得现在上手的人（与两类劝退预期）</strong></h3>

<p>并不是每个人都需要立刻把桌面换成 AI Agent 工作台。对照下面两类清单，先判断自己值不值得花 30 分钟配通它：</p>

<p><strong>最适合立刻上手的三类人：</strong></p>

<ul>

<li><strong>高频处理文档、表格与汇报的非技术职场人</strong>：运营、市场、行政、HR、项目管理、财务、法务、采购等岗位。每天大量时间耗在整理纪要、拼 PPT、清洗多表数据、比对合同或标书、写周报和跨部门邮件上。</li>

<li><strong>一人身兼多职的自由职业者与“一人公司（OPC）”创业者</strong>：既要写方案、做竞品调研、管客户跟进，又要维护社媒内容与日常财务台账，急需把重复杂活外包给固定流程。</li>

<li><strong>中小团队管理者与业务骨干</strong>：想把自己的审核标准、汇报模板、评标口径沉淀成标准化 Skill，直接分给团队新人按统一质量执行。</li>

</ul>

<p><strong>暂时不用急着折腾的两类情况：</strong></p>

<ul>

<li>平时只偶尔用 AI 查个百科名词、润色两句朋友圈文案——用普通网页对话或手机聊天助手就够了，没必要专门在电脑配工作空间。</li>

<li>日常工作几乎不碰电子文档与电脑办公软件，或所在涉密单位明确禁止安装外部桌面客户端。</li>

</ul>

<h3><span id="word-heading_8"></span><strong>1.2.2 岗位 × 高频场景 × 真实提效地图</strong></h3>

<p>本书第 4 章把一线高频办公拆成了五大类、共 30 个可直接照抄的实战案例。下面这张提效地图帮你先看清 WorkBuddy 在不同岗位上到底能省下哪块时间：</p>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>场景大类</p></th><th scope="col"><p>典型适用岗位</p></th><th scope="col"><p>代表实战任务</p></th><th scope="col"><p>传统手工 vs WorkBuddy 耗时对比</p></th><th scope="col"><p>对应案例</p></th></tr></thead><tbody><tr><td><p><strong>文档与汇报</strong></p></td><td><p>运营 / 市场 / 行政 / PM</p></td><td><p>套用自有模板做季度复盘 PPT、会议纪要与行动项、长文档排版与合同初筛</p></td><td><p>传统排版整理 2–3 小时 → 约 5–10 分钟出初稿</p></td><td><p>案例 01–03、13、23</p></td></tr><tr><td><p><strong>数据与表格</strong></p></td><td><p>财务 / 销售 / 运营 / 教师</p></td><td><p>财报分析输出 7 页公式工作簿、乱表 Excel 清洗出图、财务批量理票查料</p></td><td><p>手工核算制表 2 小时至半天 → 2–10 分钟自动落盘</p></td><td><p>案例 04–06、11–12、29</p></td></tr><tr><td><p><strong>内容与知识库</strong></p></td><td><p>市场 / 品牌 / 产品 / 咨询</p></td><td><p>联动 ima 知识库每日抓取归档行业情报、资料库搭「项目大脑」、批量出海报与种草稿</p></td><td><p>每日翻查汇总 40–60 分钟（搭项目资料 1–2 周） → 自动入库 3 分钟看摘要（资料库 9 分 21 秒建树）</p></td><td><p>案例 14–17、24、27</p></td></tr><tr><td><p><strong>文件与业务提效</strong></p></td><td><p>HR / 采购 / 电商 / 行政</p></td><td><p>批量初筛百份简历打分、接管浏览器查店析评论、库存采购单据自动转换</p></td><td><p>人工筛选或逐店查评半天至 1 天 → 5–40 分钟出结构化报告</p></td><td><p>案例 07–08、10、22、25–26、28、30</p></td></tr><tr><td><p><strong>自动化与远程协同</strong></p></td><td><p>管理者 / 销售 / 通勤出差族</p></td><td><p>定时汇总日报推微信/企微、AI 邮箱自动理件拟回复、手机远程遥控电脑发资料</p></td><td><p>每日手动汇总理件 30–60 分钟 → 一次配置 5 分钟，后续到点自动推送或手机几分钟遥控完成</p></td><td><p>案例 09、18–21</p></td></tr></tbody></table></div>

<h3><span id="word-heading_9"></span><strong>1.2.3 个人版、企业版与 Buddy 家族边界速览</strong></h3>

<p>在官网和公众号文章里，你还会经常看到「WorkBuddy 企业版」和「Buddy 家族」其他几个名字。这里划清边界，避免下载或选型时混淆：</p>

<ul>

<li><strong>个人版与国际版</strong>：本书重点围绕 <strong>WorkBuddy 国内个人版</strong>（通用智能体）展开，帮你跑通单兵效率；海外办公用户可选用面向全球的 <strong>WorkBuddy 国际版</strong>。</li>

<li><strong>企业版（WorkBuddy Enterprise）</strong>：面向中大型组织，增加了 7×24 小时云端数字员工、多人多 Agent 协同的「项目」模式及企业管理后台，并原生打通腾讯文档、腾讯网盘与腾讯乐享。</li>

<li><strong>开放行业应用</strong>：WorkBuddy 开放平台已覆盖 55 个专业场景、超 30 个垂直领域（金融、法律、医疗、教育、设计、SaaS 等），支持行业伙伴发布专属「Buddy 应用」。</li>

<li><strong>Buddy 家族分工</strong>：除通用办公主角 <strong>WorkBuddy</strong> 外，家族还包括面向研发的 <strong>CodeBuddy</strong>、平面/视频/3D 创意智能体 <strong>Miora</strong> 和 UI/UX 交互设计智能体 <strong>Ardot</strong>（后两者既可独立使用，也能在 WorkBuddy 内直接调用）。</li>

</ul>

<p><img src="/images/whitepapers/workbuddy/3c41451f301a-image2.png" alt="WorkBuddy办公实战指南操作示意图" width="1080" height="608" loading="lazy" decoding="async"></p>

<p>腾讯效率智能体“Buddy”家族产品图谱与适用人群分工<br></p>

<h2><span id="word-heading_10"></span><strong>1.3 读完本白皮书你能带走什么</strong></h2>

<h3><span id="word-heading_11"></span><strong>1.3.1 这本白皮书和官方帮助文档有什么不同</strong></h3>

<p>官方帮助文档按软件菜单组织，适合“知道功能叫什么名字、想查开关在哪”。但这本白皮书反过来，完全按“你今天要交什么活”来组织：</p>

<ul>

<li><strong>少讲功能菜单，多给实战步骤</strong>：不逐个按钮背说明书，第 2–3 章只讲第 4 章实战真正用到的必配项。</li>

<li><strong>30 套开箱即用的实战 SOP（标准操作流程）</strong>：第 4 章每个案例都统一拆成“痛点场景 → 前置准备 → 可直接复制的核心指令 → 执行过程与交付物 → 避坑与进阶提示”五段，拿来就能照着跑。</li>

<li><strong>团队落地有底线</strong>：第 5 章把高频报错排查、涉密数据红线和常用 Prompt/Skill 速查表集中放在书尾，个人避坑或团队内训都能直接翻查。</li>

</ul>

<h3><span id="word-heading_12"></span><strong>1.3.2 按你的当前状态，选一条最省时间的阅读路线</strong></h3>

<p>不需要把白皮书当小说从第一页背到最后一页。对照你现在所处的阶段，直接按下面三条路线跳读：</p>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>读者类型</p></th><th scope="col"><p>推荐阅读路径</p></th><th scope="col"><p>预期收获</p></th></tr></thead><tbody><tr><td><p><strong>路线 A：首次接触、零基础新手</strong></p></td><td><p>第 1 章 → 第 2 章（完成安装并跑通第一个任务）→ 挑 2 个贴合本职的第 4 章案例实操 → 遇到前置配置再回查第 3 章</p></td><td><p>当天内跑通至少 2 个真实工作场景，建立体感</p></td></tr><tr><td><p><strong>路线 B：已装好客户端、想立刻抄作业</strong></p></td><td><p>直接翻到第 4 章，按岗位挑案例复制指令；看到案例「前置准备」标注 配置见第 3 章 3.x 节 时，按节号跳回第 3 章配通即可</p></td><td><p>15 分钟内把书里的现成指令用到手头项目上</p></td></tr><tr><td><p><strong>路线 C：团队管理者 / 内部效率推进人</strong></p></td><td><p>本章 1.2 节 + 抽读第 4 章 5 个代表案例评估收益 → 重点读第 3 章（3.1 目录与权限隔离、3.3 专属 Skill 沉淀与连接器）+ 第 5 章（涉密规范与避坑清单）</p></td><td><p>明确团队试点场景、划好数据安全边界并复用 SOP</p></td></tr></tbody></table></div>

<h3><span id="word-heading_13"></span><strong>1.3.3 照抄本书实战案例的 3 条使用约定</strong></h3>

<p>在进入第 2 章动手安装和后续抄作业前，先记住全书通用的 3 条实操约定：</p>

<ul>

<li><strong>方括号内容全部替换</strong>：本书所有独立代码块里的指令都可以直接复制使用，但凡带有 【方括号】 的字段（例如 【行业名称】、【目标文件名】、【岗位指标】），发送前务必换成你自己的真实业务信息。</li>

<li><strong>先看模式与档位再回车</strong>：纯读资料问思路用 <strong>Ask 模式</strong>，复杂任务先定方案用 <strong>Plan 模式</strong>，真要动本地文件、写文档、跑脚本再切 <strong>Craft 模式</strong>；模型档位日常保持 <strong>均衡</strong> 即可，不必一上来全开最贵档位（具体切换入口见第 2 章 2.3 节与第 3 章 3.2 节）。</li>

<li><strong>高危弹窗坚持 3 秒复核</strong>：涉及本地文件删除、批量重命名、覆盖原文件、对外发送邮件或群消息时，养成停顿 3 秒核对目标路径、收件人与内容摘要的习惯，再点确认。</li>

</ul>
