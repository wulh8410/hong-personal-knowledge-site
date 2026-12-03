<h2><span id="word-heading_31"></span><strong>1. 应用场景与核心痛点</strong></h2>

<ul>

<li><strong>适用人群与场景</strong>：产品经理、研发/项目负责人、跨部门协作团队及高频参会者；适用于评审会、周会、需求对齐会的“会前议程—约会—会后转写—纪要—拆待办—发通知—出汇报”全链路管理。</li>

<li><strong>核心痛点</strong>：</li>

<li><strong>多软件来回切换打断心流</strong>：写文档或写代码时临时约会、改期、查参会人、翻录屏，需要在编辑器、腾讯会议、日历与笔记软件之间频繁切换。</li>

<li><strong>信息流转断层、重复搬运</strong>：开完一场评审会，手工回听录音、整理纪要、逐条录入任务系统并给老板写汇报往往耗时半天，且容易丢失上下文。</li>

<li><strong>口语化讨论难落地、责任模糊</strong>：会中“可以看看”的随口讨论与正式承诺混在一起，若直接静默分派待办或依赖 AI 猜测负责人/截止时间，会造成极大管理内耗。</li>

</ul>

<h2><span id="word-heading_32"></span><strong>2. 前期准备</strong></h2>

<ul>

<li><strong>安装腾讯会议 Skill / 连接器</strong>：</li>

<li>访问腾讯会议 Skill 官方授权页（<a href="https://meeting.tencent.com/ai-skill.html" target="_blank" rel="noreferrer">https://meeting.tencent.com/ai-skill.html</a>），登录个人腾讯会议账号并获取专属 Token；或直接在 WorkBuddy 连接器管理中搜索“腾讯会议”完成授权连接。</li>

<li>复制页面提供的原生接入安装命令，粘贴至 WorkBuddy 对话框自动完成安装与配置（注意 Token 属于个人凭证，妥善保管，过期后可重新获取）。</li>

<li><strong>联动 Skill（可选）</strong>：如需实现“会议→PRD/任务表/PPT”完整交付包，可配合安装 Word / DOCX、Excel / XLSX、Powerpoint / PPTX 及日历/IM 连接器。</li>

</ul>

<h2><span id="word-heading_33"></span><strong>3. 大概流程</strong></h2>

<p>会前定义决策目标与议程 → 自然语言创建腾讯会议并确认核心字段 → 会后按会议号核验权限并拉取录制/转写/智能纪要 → 回溯转写核验生成五类结构化纪要 → 待办预览按负责人分组确认后入库 → 生成分层会后通知草稿与汇报 PPT</p>

<h2><span id="word-heading_34"></span><strong>4. 核心提示词指令</strong></h2>

<p><strong>① 会前准备决策导向议程：</strong></p>

<p>为“会议纪要自动生成待办”产品评审准备 45 分钟议程。<br>参会角色：产品、研发、设计、测试、运营。<br>本次必须形成三个决定：首期范围、待办字段、上线验收指标。<br>读取 project/meeting-to-task 中的需求草案和上次决策记录，输出：会议目标、会前材料、按分钟议程、每个议题的主持人、需要当场决定的问题、可以会后异步处理的问题。<br>事实与建议分开；缺少的信息列入会前补充，不自行补造。</p>

<p><strong>② 一句话管理会议（创建/改期/查询）：</strong></p>

<p>使用腾讯会议 Skill 创建一场会议。<br>主题：会议纪要自动生成待办 - 首期评审<br>时间：2026-07-08 14:00-14:45，时区 Asia/Shanghai，单次会议。<br>先返回拟创建信息让我确认；确认后创建会议。<br>创建成功后，把会议号、链接、开始结束时间写入 meeting-brief.md。<br>再生成日历邀请草稿，包含议程和会前材料链接；不要自行添加参会人、发送邀请或预定会议室，等待我确认名单。</p>

<p>(日常快捷指令示例：帮我创建一个腾讯会议，主题是技术方案讨论，今天下午 3 点到 4 点 / 安排一个周期性会议，每周一上午 10 点，主题是团队周会 / 把会议 450-743-140 的时间改到下午 4 点)</p>

<p><strong>③ 会后拉取录制、转写并生成可执行纪要（防幻觉核验）：</strong></p>

<p>查询会议号 123 456 789 对应的已结束会议。<br>先返回主题、时间和主持人，确认是目标会议后，再查询录制列表。<br>如果有权限，获取转写全文、分段信息和智能纪要；如果无权限，停止读取并返回所需授权，不尝试绕过。<br>生成会议纪要，不得只依赖平台智能摘要；关键数字、责任人和否定表达回到转写核验。<br>输出：1. 会议基本信息；2. 三句话结论；3. 按议题整理的讨论摘要；4. 决策表（决定、理由、决定人、时间戳）；5. 行动项表（任务、负责人、截止日期、交付物、依赖）；6. 未决问题与下次确认时间；7. 转写中无法确认的人名、数字和术语。<br>没有明确负责人的任务写“待认领”，没有明确日期写“待确认”，不得根据语气猜测负责人或截止时间。</p>

<p><strong>④ 待办两步确认预览（不静默写入）+ 分层会后通知草稿：</strong></p>

<p>读取 minutes-approved.md 中的行动项，只生成待办导入预览。<br>每条显示：标题、描述、负责人、截止日期、优先级、验收物、来源会议。<br>负责人或日期缺失的条目进入“待补充”，不要创建。<br>先按负责人分组让我确认；确认后再写入指定任务清单。写入完成后返回成功、失败、跳过和重复四个清单，不发送催办消息。</p>

<p>根据会议记录生成两份会后通知草稿：<br>A. 发给全体参会人：结论、行动项、未决问题和纪要链接；<br>B. 发给管理层：三句话结论、关键风险和需要支持的决定。<br>不要包含录制下载地址、内部争议原话或未确认个人责任。只生成草稿，不发送。</p>

<h2><span id="word-heading_35"></span><strong>5. 具体操作流程</strong></h2>

<ul>

<li><strong>Step 1：接入腾讯会议 Skill</strong></li>

<li>登录腾讯会议 Skill 官方页面获取 Token，在 WorkBuddy 对话框粘贴安装指令，等待自动配置完毕，在已安装技能列表中确认出现「腾讯会议」。</li>

<li><strong>Step 2：会前定议程与预创建会议</strong></li>

<li>让 WorkBuddy 基于历史材料生成聚焦“必做决定”的议程；调用 Skill 创建会议时，务必先预览确认<strong>主题、绝对起止时间、时区、周期规则与入会权限</strong>，创建后再通过日历/IM 发送邀请。</li>

<li><strong>Step 3：会后按会议号核验并提取转写</strong></li>

<li>会议结束后提供 9 位会议号（Skill 会自动转换为内部 meeting_id），先确认是目标会议，再按权限拉取云录制、转写全文与 AI 智能纪要。</li>

<li><strong>Step 4：生成五类结构化纪要</strong></li>

<li>严格区分“背景事实、已确认决定、行动项、未决问题、讨论建议”五类信息。</li>

<li><strong>人工检查点</strong>：机器转写对专有名词、金额数字、责任人与否定句（“不做”识别成“要做”）可能出错，必须回听或对照转写核验。</li>

<li><strong>Step 5：待办预览确认与多产物闭环交付</strong></li>

<li>采用“纪要草稿 → 参会人确认 → 待办预览 → 人工补齐责任与日期 → 写入任务系统”的稳健流程（可用“会议 ID + 行动项序号”防重复写入）；随后生成面向参会人和管理层的分层通知草稿，并可进一步一键联动生成 PRD（Word）、行动项台账（Excel）与管理层汇报 PPT。</li>

<li><strong>避坑提示</strong>：取消会议或修改周期会议影响面大，必须先核对会议号再执行；录制链接严禁转发给无权限人员，遵守企业隐私与数据合规要求。</li>

</ul>

<h2><span id="word-heading_36"></span><strong>6. 实现效果图</strong></h2>

<p><img src="/images/whitepapers/workbuddy-scenarios/b8be4c929a44-image12.png" alt="WorkBuddy应用场景速查手册操作示意图" width="1404" height="450" loading="lazy" decoding="async"></p>

<p><br>图片来源：实践十：一句话，管理你的所有会议.md</p>

<p><img src="/images/whitepapers/workbuddy-scenarios/ead59b828af5-image13.png" alt="WorkBuddy应用场景速查手册操作示意图" width="3314" height="1818" loading="lazy" decoding="async"></p>

<p><br>图片来源：实践十：一句话，管理你的所有会议.md</p>

<p><img src="/images/whitepapers/workbuddy-scenarios/aef1bafaa063-image14.png" alt="WorkBuddy应用场景速查手册操作示意图" width="1976" height="1818" loading="lazy" decoding="async"></p>

<p><br>图片来源：实践十：一句话，管理你的所有会议.md</p>
