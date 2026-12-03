<h2><span id="word-heading_1"></span><strong>一、日常办公与文档处理</strong></h2>

<h2><span id="word-heading_3"></span><strong>1. 应用场景与核心痛点</strong></h2>

<ul>

<li><strong>适用人群与场景</strong>：产品经理、行政/运营、科研人员、投研与自媒体创作者、企业管理及业务骨干；适用于活动策划方案、公司通知、制度规范、项目复盘报告、PRD 需求文档、标书修改、论文排版、多版本合同/制度对比等高频正式文档场景。</li>

<li><strong>核心痛点</strong>：</li>

<li><strong>空白页启动难、结构混乱</strong>：起草正式方案或报告时不知按何结构组织，若让 AI 自由发挥，往往产出缺乏证据支撑的“万能模板”。</li>

<li><strong>格式返工与“搬运”成本高</strong>：传统对话式 AI 生成内容后，仍需人工反复复制到 Word/WPS 中调整标题层级、编号、三线表或字体，修改一处往往要整篇重写。</li>

<li><strong>多版本核对耗时易漏</strong>：制度、合同或方案迭代多版后，人工逐字排查金额、日期、责任主体与否定条款的变更既耗时又容易遗漏。</li>

<li><strong>单人编辑难兼顾多人协作</strong>：本地文档难以实现团队成员与 AI 在同一份文档上实时共创与局部精准修订。</li>

</ul>

<h2><span id="word-heading_4"></span><strong>2. 前期准备</strong></h2>

<ul>

<li><strong>WorkBuddy 版本与模式</strong>：安装最新版 WorkBuddy 客户端（支持内置 Office/腾讯文档「人机双写」能力）；只读盘点参考材料时可用 Ask 模式，先审大纲再动工时可用 Plan 模式。</li>

<li><strong>推荐 Skill / 连接器</strong>：</li>

<li>本地文档：Word / DOCX Skill、Office Document Specialist Suite、wps（WPS 生态）、Markdown Converter（用于先解析 PDF/旧文档材料）。</li>

<li>在线协作与人机双写：腾讯文档（TENCENT DOCS） 连接器 / kdocs skill（金山文档）。</li>

<li><strong>本地素材与账号准备</strong>：将参考资料（需求文档、旧版方案、数据表格、待对比的 v3/v4 文档）放入指定工作区目录；如需使用「人机双写」在线协作，需提前授权登录腾讯文档账号。</li>

</ul>

<h2><span id="word-heading_5"></span><strong>3. 大概流程</strong></h2>

<p>明确交付五要素（目标/受众/材料/格式/验收） → 读取并盘点参考素材 → 生成大纲与写作口径（人工确认） → 生成 Word 初稿或打开腾讯文档「人机双写」 → 差异化指令局部修订/框选改写（输出变更记录） → 多版本比对验收并定稿交付</p>

<h2><span id="word-heading_6"></span><strong>4. 核心提示词指令</strong></h2>

<p><strong>① 从零生成正式方案框架（Word 初稿）：</strong></p>

<p>帮我生成一份公司团建活动策划的 Word 文档框架。<br>公司约 80 人，包含：活动目标、活动主题建议、整体流程安排（含时间节点）、分组与互动游戏建议、预算构成清单、人员分工、风险预案和注意事项。<br>语言简洁实用，不需要写得过于详细，重点把整体框架和关键决策项列清楚，适合直接拿去和领导确认活动方向。</p>

<p><strong>② 一句话生成管理层审批版方案：</strong></p>

<p>请帮我生成一份正式的公司年会策划方案，包含活动目标、基本信息、流程安排、节目策划和预算，整体语气正式，适合提交给管理层审批。</p>

<p><strong>③ 差异化二次修改（不重写整篇，附变更记录）：</strong></p>

<p>请在上一版公司团建活动策划 Word 文档基础上进行修改，不要重新生成整篇。<br>修改要求：<br>将活动目标压缩为 3 条，每条不超过 50 字；<br>将流程安排改成表格，列为：时间、环节、主要内容、负责人、所需物料；<br>在节目类型建议中增加适合 100 人规模公司的互动环节，并删除执行难度过高的方案；<br>将预算构成进一步细化，增加：预算项目、预计金额、数量、单价、备注，并补充预算总额；<br>新增风险预案部分，覆盖人员迟到、设备故障、节目超时和突发安全问题；<br>整体语言更加正式、简洁，适合直接提交给领导审批。<br>输出修改后的 v2 版 Word 文档，并在 changelog.md 中列出本次修改内容。</p>

<p><strong>④ 进阶：两版制度/合同/方案差异比对：</strong></p>

<p>比较 policy-v3.docx 与 policy-v4.docx。<br>输出新增、删除、修改和仅格式变化四类差异，附章节和原文定位。<br>重点标记金额、日期、责任主体、审批条件、例外和否定表达。<br>生成影响清单和待确认问题，不给法律结论，不修改原文件。</p>

<h2><span id="word-heading_7"></span><strong>5. 具体操作流程</strong></h2>

<ul>

<li><strong>Step 1：设定工作区并梳理素材</strong></li>

<li>在 WorkBuddy 中选定存放参考材料的文件夹作为工作区，或直接拖入参考文件；若使用在线协同，先接入「腾讯文档」连接器。</li>

<li>让 WorkBuddy 先读取材料并列出可用信息与缺失项，明确“哪些文件是唯一事实来源，哪些仅作结构参考”。</li>

<li><strong>Step 2：先定大纲与写作口径</strong></li>

<li>在提示词中一次性说明<strong>目标读者、用途（汇报/审批/执行）、语气风格和必备章节</strong>，让 WorkBuddy 先输出大纲。</li>

<li><strong>人工检查点</strong>：核对标题层级、章节顺序及核心决策项是否齐全，避免方向偏差导致后续返工。</li>

<li><strong>Step 3：生成初稿或开启「人机双写」</strong></li>

<li>确认大纲后，生成可编辑的 .docx 文件；或直接在 WorkBuddy 中打开腾讯文档/本地 Word 进入「人机双写」界面——AI 负责搭骨架、补细节、排版三线表与核对错别字，人负责定观点、把控方向，实现“人写一段、机写一段”，告别来回复制粘贴。</li>

<li><strong>Step 4：差异化局部修订与格式美化</strong></li>

<li>针对初稿中不满意的段落，直接框选或口述差异化修改意见（如压缩字数、将流程改为五列表格、细化预算单价与总额、补充注意事项、调整语气更正式），要求输出 v2 版本并附 changelog.md。</li>

<li><strong>Step 5：版本核对与最终验收</strong></li>

<li>如涉及制度/标书/合同修订，调用对比指令生成四类差异清单与影响清单。</li>

<li><strong>避坑提示</strong>：文档对比与 AI 修订仅用于提效和发现变化，<strong>不替代法务、财务或制度责任人的最终判断</strong>；无法确认的事实必须标注“待确认”，严禁 AI 自行补造。</li>

</ul>

<h2><span id="word-heading_8"></span><strong>6. 实现效果图</strong></h2>

<p><img src="/images/whitepapers/workbuddy-scenarios/7a5055d61188-image1.png" alt="WorkBuddy应用场景速查手册操作示意图" width="3135" height="1466" loading="lazy" decoding="async"></p>

<p><br>图片来源：实践二：文档生成与编辑.md</p>

<p><img src="/images/whitepapers/workbuddy-scenarios/a84d1b0fdf88-image2.jpeg" alt="WorkBuddy应用场景速查手册操作示意图" width="1080" height="462" loading="lazy" decoding="async"></p>

<p><br>图片来源：2 小时干完 3 天的活：84 位创作者的「人机双写」实测来了！.md</p>
