<p>把 WorkBuddy 用进日常高频项目，甚至往整个团队里推，最常卡住的有三件事：<strong>遇到异常不知道从哪查起、拿不准公司敏感数据能不能喂给它、团队成员各用各的没法复用标准</strong>。</p>

<p>本章当成随手速查手册来用：出问题先翻 5.1 节排错与试点路线，涉及数据合规看 5.2 节，想直接抄跨岗位万能指令和核心外挂清单翻 5.3 节。</p>

<h2><span id="word-heading_232"></span><strong>5.1 高频报错与卡壳速查表</strong></h2>

<h3><span id="word-heading_233"></span><strong>5.1.1 八类高频卡壳“现象 → 根因 → 立刻怎么解”</strong></h3>

<p>下面 8 类问题全部来自真实高频使用场景，遇到后按表逐项排查，通常 2 分钟内就能定位：</p>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>常见现象</p></th><th scope="col"><p>真实根因</p></th><th scope="col"><p>立刻这样解</p></th></tr></thead><tbody><tr><td><p><strong>1. 定时任务（自动化）到点没跑</strong></p></td><td><p>定时任务为<strong>本地电脑执行</strong>，到点时电脑关机、合盖休眠或 WorkBuddy 客户端已退出</p></td><td><p>保持电脑通电开机、联网且客户端在线；开启左下角设备弹窗中的「允许锁屏远程，以进行远程访问」，笔记本勿直接合盖（见第 3 章 3.4.1 / 3.4.3 节）</p></td></tr><tr><td><p><strong>2. 手机连不上电脑 / 锁屏后断连</strong></p></td><td><p>版本未达标、两端未登同一账号，或未开启锁屏远程防休眠开关</p></td><td><p>升级至 PC 端 ≥ 5.3.8、APP ≥ 1.2.0（或使用微信小程序），登同一账号确认设备旁亮绿点，并开启「允许锁屏远程」（见第 3 章 3.4.3 节）</p></td></tr><tr><td><p><strong>3. 积分烧得飞快 / 回答变慢 / 前说后忘</strong></p></td><td><p>默认 Craft 模式用来纯聊天；几十轮长对话未换新窗口；挂了大量闲置 Skill/连接器；简单任务硬开高思考强度</p></td><td><p>纯问问题先切 Ask；换新活立刻点左侧顶部「新建任务」换空车；关掉长期不用的 Skill 和连接器；日常保持 均衡 档位与默认思考强度（见第 3 章 3.2 节）</p></td></tr><tr><td><p><strong>4. 改一处文案把旁边正确内容顺手改坏</strong></p></td><td><p>指令未限定局部修改范围，AI 自行“顺手优化”了无关段落</p></td><td><p>明确写“仅修改第 X 页/第 X 段，其余保持原样”；重要文档改稿前先发 5.3.1 节模板 4「文档防误改协议」，确认后再写入</p></td></tr><tr><td><p><strong>5. 企业微信发不了群消息或无法回复</strong></p></td><td><p>首次群发未拉机器人进群 @ 唤醒；或把单向「企微通知 Bot」误当双向聊天入口；或 mcp.json 未亮绿灯</p></td><td><p>首次群发先拉机器人进群并 @ 一次；区分“企微通知 Bot（仅单向收结果）”与“企业微信连接器（在 WorkBuddy 内调用企微能力）”；检查「MCP 服务管理」是否亮绿灯（见第 3 章 3.3.2 / 3.4.2 节）</p></td></tr><tr><td><p><strong>6. BrowserSkill 接管不了网页</strong></p></td><td><p>Chrome 配套扩展未固定或未显示“已连接”；或对话前未勾选 browser-skill</p></td><td><p>先确认 Chrome 工具栏扩展图标显示“已连接”，再在输入框左下角 + →「技能」勾选 browser-skill（见第 3 章 3.3.2 节）</p></td></tr><tr><td><p><strong>7. 微信/企微聊天记录或录音笔无法一键转发</strong></p></td><td><p>对应客户端版本过低，不支持直转入口</p></td><td><p>核对最低版本：微信 ≥ V4.1.13 且 WorkBuddy ≥ V5.5.6；企微电脑端 ≥ V5.0.11；元宝 APP ≥ V2.85.0（见第 3 章 3.4.3 节）</p></td></tr><tr><td><p><strong>8. 复杂任务连改三四轮越改越乱</strong></p></td><td><p>多轮纠偏后上下文塞满矛盾指令，AI 陷入死胡同</p></td><td><p>立刻停手，不要继续硬追问。发送 5.3.1 节模板 5「任务越改越乱救场」定位卡点，或直接点「新建任务」带着清晰结论重开一轮</p></td></tr></tbody></table></div>

<h3><span id="word-heading_234"></span><strong>5.1.2 团队从个人试点到稳定复用的 3 条心法</strong></h3>

<p>很多中小团队推广 AI 时，总想一口气把所有历史制度全塞进知识库，结果准确率低、同事用两天就放弃。腾讯客服团队曾用 5 个月、101 次迭代，把复杂业务评估智能体的准确率从 <strong>50% 提升到 97%</strong>，其中最值得非技术团队照搬的是下面三条方法：</p>

<ul>

<li><strong>先做减法，再交 AI</strong>：AI 能把旧流程跑得更快，但不会主动提醒你“这个环节本来可以取消”。沉淀团队流程前先问清：哪块确实需要反复做、哪块只是历史遗留动作，只把高频且规则明确的环节做成 Skill。</li>

<li><strong>别让骨干硬写文档，让 AI 反问采访</strong>：越资深的业务骨干，越容易把核心判断当成“不言自明”的常识漏写。把顺序倒过来，用 5.3.1 节模板 3「骨干经验萃取（苏格拉底式反问采访）」让 WorkBuddy 每次只问一个问题，把“看情况”“经验判断”全部挖成明确的判断条件。</li>

<li><strong>修改规则库立三条铁律</strong>：团队共享的知识库和 Skill 是互相牵连的规则网。更新时坚持<strong>先列改动清单再执行、只改确认项不顺手润色、遇到规则冲突立刻停止并汇报</strong>，才能保证越用越准而不是越改越乱。</li>

</ul>

<h3><span id="word-heading_235"></span><strong>5.1.3 中小团队 7 天最小试点推进表</strong></h3>

<p>不想搞大而全的培训动员，团队负责人按下面这张 7 天节奏表，挑 3–5 名骨干就能跑出可量化的首轮成果：</p>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>阶段</p></th><th scope="col"><p>核心动作</p></th><th scope="col"><p>验收产物</p></th></tr></thead><tbody><tr><td><p><strong>Day 1（定场景）</strong></p></td><td><p>挑出团队最耗时的 <strong>2 个高频重复活</strong>（如周报汇总、会议纪要、合同/简历初筛）</p></td><td><p>明确 2 个试点任务与当前人工耗时基线</p></td></tr><tr><td><p><strong>Day 2–3（封标准）</strong></p></td><td><p>由 1–2 名业务骨干在 WorkBuddy 里跑通流程，用 Skills Creator 封装成 <strong>1 个团队专属 Skill</strong></p></td><td><p>可直接分享给同事复用的 Skill 文件夹（含 SKILL.md）</p></td></tr><tr><td><p><strong>Day 4–5（划红线试跑）</strong></p></td><td><p>对齐 5.2 节绿/黄/红数据分级与 6 条安全习惯，让 3–5 名同事用这套 Skill 处理真实工作</p></td><td><p>收集首轮提效数据与卡壳反馈</p></td></tr><tr><td><p><strong>Day 6–7（复盘推广）</strong></p></td><td><p>把踩坑规则补进 经验库.md，在周会上用前后耗时对比做 10 分钟实机演示</p></td><td><p>形成首套团队标准流程，决定是否扩面或评估企业版</p></td></tr></tbody></table></div>

<h2><span id="word-heading_236"></span><strong>5.2 数据安全与涉密规范</strong></h2>

<p>把能读写本地文件的 AI 引入日常工作，个人担心误删，企业 IT 与法务担心数据外泄。这部分把权威合规资质、个人防线和企业分级红线一次说清。</p>

<h3><span id="word-heading_237"></span><strong>5.2.1 向公司 IT / 法务立项可用的两项权威背书</strong></h3>

<p>如果你在公司内部申请试点或采购审批，可直接引用 WorkBuddy 已通过的两项国家级/行业级权威认证：</p>

<ul>

<li><strong>中国信通院「可信 AI — 智能助理智能体（Claw）可信能力评估」</strong>：腾讯 WorkBuddy（V4.10.0 起）为国内首批通过该评估的产品之一，覆盖 <strong>5 大检验项目、57 个能力项</strong>，涵盖平台沙箱与容器隔离、Skill/MCP 供应链接入审查、最小权限与高危操作拦截、提示词攻击防护与审批、以及数据加密与多渠道 DLP（数据防泄漏）检测溯源。</li>

<li><strong>2026 年智能体 PIA 二星+级标识证书</strong>：由中国网络安全产业联盟（CCIA）组织评选，腾讯 WorkBuddy 获颁「自动化决策-智能助理（Claw 类）二星+级标识证书」（编号 PIA-TA-2026-0028-B-CAPI，获证主体：腾讯云计算（北京）有限责任公司，自 2026/07/01 起有效期两年），为全国首批且唯一获评该场景最高级评价的产品。</li>

</ul>

<p><img src="/images/whitepapers/workbuddy/ac678c3c8ec4-image66.png" alt="WorkBuddy办公实战指南操作示意图" width="1080" height="1457" loading="lazy" decoding="async"></p>

<p>腾讯 WorkBuddy 获颁智能体个人信息保护影响评估（PIA）二星+级标识证书<br></p>

<h3><span id="word-heading_238"></span><strong>5.2.2 个人与团队必守的 6 条日常安全习惯</strong></h3>

<p>软件本身有防护，一线操作更要守住人这一关。严格对照官方安全指南，团队全员开工前先对齐这 6 条习惯：</p>

<ul>

<li><strong>4 个默认安全开关绝不关闭</strong>：沙箱安全、自动备份、删除保护、敏感保护 保持默认开启，误操作时还能从备份和回收站捞回文件。</li>

<li><strong>提前在规则文件里立规矩</strong>：在 SOUL.md 或自定义指令中写明“涉及删除原文件、修改重要台账、对外发送消息前必须先给我过目”，一次设置长期生效（见第 3 章 3.1.2 节）。</li>

<li><strong>开工前建独立工作空间</strong>：一个项目建一个专属文件夹授权，不把桌面、C 盘 或全盘根目录直接交给 AI。</li>

<li><strong>第三方 Skill 先体检再安装</strong>：优先从官方技能广场安装；来路不明的外部 Skill 安装前务必先做安全检测、看清它申请的目录与网络权限。</li>

<li><strong>高危弹窗坚持 3 秒复核</strong>：遇到删除、批量重命名、外发邮件/群消息的二次确认弹窗，花 3 秒核对路径和收件人，绝不闭眼秒点允许。</li>

<li><strong>定期清理含敏感信息的历史任务</strong>：已完成任务会保留对话与文件记录，定期清理或归档，涉及薪资、客户隐私等敏感内容的任务处理完及时删除。</li>

</ul>

<h3><span id="word-heading_239"></span><strong>5.2.3 企业数据分级红线（绿 / 黄 / 红三区）</strong></h3>

<p>团队推广时，建议直接把下面这张分级表贴进内部使用规范，省去员工每次纠结“这份文件能不能用 AI 处理”：</p>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>风险等级</p></th><th scope="col"><p>典型文件与数据</p></th><th scope="col"><p>使用规范与底线要求</p></th></tr></thead><tbody><tr><td><p><strong>🟢 绿区（直接可用）</strong></p></td><td><p>公开行业报告、竞品公开网页、通用文档模板、不含涉密信息的常规会议纪要与周报</p></td><td><p>个人版、企业版均可直接在独立工作空间内处理</p></td></tr><tr><td><p><strong>🟡 黄区（脱敏受控）</strong></p></td><td><p>客户联系人清单、内部财务明细、薪资绩效表、未公开报价单与商业合同</p></td><td><p>先做必要脱敏（如隐去手机号/身份证号/核心底价），仅在本地独立目录处理，勿调用未审核的第三方 Skill；<strong>严禁在「资料库」开启公开 workbuddy.link 网站发布</strong>，任务结束后及时清理历史记录</p></td></tr><tr><td><p><strong>🔴 红区（严格隔离管控）</strong></p></td><td><p>国家秘密、核心技术源码与未公开专利、核心商业机密、生产环境数据库凭证与明文密码</p></td><td><p>国家秘密严格按国家保密法规在物理隔离涉密环境处理，严禁接入任何公网或非涉密云服务；企业核心源码、未公开专利、核心商密及生产凭证<strong>严禁上传个人版公网环境</strong>，强合规组织应评估 <strong>WorkBuddy 企业版</strong>的 VPC 专项或私有化交付方案，纳入企业统一权限与审计后台管控</p></td></tr></tbody></table></div>

<p><strong>企业选型提示</strong>：WorkBuddy 企业版支持公有云、VPC 专项与私有化三种交付方式，并提供 7×24 云端数字员工、人机协同「项目」与统一管理后台。个人试点跑通后，涉及团队共享知识库或黄/红区数据管控时，建议直接切入企业版评估。</p>

<h2><span id="word-heading_240"></span><strong>5.3 附录：高频 Prompt 指令库与推荐 Skills 速查清单</strong></h2>

<h3><span id="word-heading_241"></span><strong>5.3.1 附录 A：6 条跨岗位万能高频 Prompt（直接复制）</strong></h3>

<p>以下 6 条指令不挑行业与岗位，发送前把 【方括号】 内的占位内容替换为你的真实业务信息即可：</p>

<p><strong>模板 1：多份周报/项目进度汇总与风险预警（团队通用）</strong></p>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plain Text<br>请读取当前工作空间里【本周各小组周报或进度文件】，合并生成一份《团队周度进展与风险汇总.md》保存到当前目录（不修改原文件）：<br>1. 开头用 100 字以内概括本周核心交付成果与整体健康度，方便直接复制到群里汇报；<br>2. 按项目或负责人整理进度表（列项：模块、本周完成、下周计划、卡点与需协调事项）；<br>3. 单独高亮所有延期风险或跨部门依赖尚未落地的条目，未写明预计时间的标注“待确认”，严禁编造。<br></p></th></tr></thead><tbody></tbody></table></div>

<p><strong>模板 2：长文档结构化提炼与原文页码溯源（通用）</strong></p>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plain Text<br>请先切到深度阅读状态，通读当前目录的【目标PDF或Word文件名】，输出一份高管 3 分钟速览摘要：<br>1. 用 3–5 条结论概括全文核心判断，每条必须附带（原文页码或章节定位）方便核查；<br>2. 提取文中所有关键数据指标，整理为 Markdown 对比表；<br>3. 结合我的岗位【填写岗位，如：市场运营】，给出 3 条可直接落地的执行建议。<br></p></th></tr></thead><tbody></tbody></table></div>

<p><strong>模板 3：骨干经验萃取（苏格拉底式反问采访）</strong></p>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plain Text<br>我是【你的岗位，如：采购经理/客服主管】，正在把【某项业务判断经验，如：供应商异常报价排查】沉淀成新人能照着执行的标准手册。<br>请你用苏格拉底式提问采访我，规则如下：<br>1. 你只提问、我来答，不要替我下结论，也不要急着总结；<br>2. 每次只问 1 个问题，等我答完再问下一个；<br>3. 只要我的回答含糊（如“看情况”“一般而言”），立刻追问背后的具体触发条件和阈值；<br>4. 一直问到“换个零经验新人照着也能做出同样判断”为止，然后停下来提示我“可以整理了”，再输出结构化规则草稿。<br>现在开始，请先问我第一个问题。<br></p></th></tr></thead><tbody></tbody></table></div>

<p><strong>模板 4：文档防误改协议（先列清单再写入）</strong></p>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plain Text<br>修改当前目录的【目标文档名】前，请严格遵守以下 3 条规则：<br>1. 先列改动清单：写出拟修改的段落位置、原文内容、计划改为的内容及修改理由，等我回复“确认”后再写入文件；<br>2. 只改确认项：清单之外的段落严禁擅自“顺手润色”或调整格式；<br>3. 遇冲突先停：若修改 A 处会影响文档内其他数据或规则口径，立刻暂停修改并向我汇报冲突点，由我决定取舍。<br></p></th></tr></thead><tbody></tbody></table></div>

<p><strong>模板 5：任务越改越乱救场（复盘根因与防错）</strong></p>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plain Text<br>请先暂停继续修改文件，基于本窗口的全部对话历史做一次任务复盘：<br>1. 还原我最初的核心目标与当前产物的真实偏差；<br>2. 指出过去几轮越改越偏的根本原因（是我指令有歧义、规则自相矛盾，还是遗漏了关键文件）；<br>3. 给我一条重新整理后的清晰指令草稿，方便我点「新建任务」直接一次跑通。<br></p></th></tr></thead><tbody></tbody></table></div>

<p><strong>模板 6：固定流程一句话封装为团队专属 Skill</strong></p>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plain Text<br>刚才跑通的这套【任务名称，如：周报汇总与异常标注】流程效果很好，请调用 Skills Creator 把它封装成可复用的专属 Skill：<br>1. 技能名称设为「【自定义技能名】」；<br>2. 把刚才定好的输入要求、处理步骤、输出格式与核验红线完整写进 SKILL.md；<br>3. 附建一个 经验库.md，方便团队后续遇到新踩坑案例随时往里追加规则。<br></p></th></tr></thead><tbody></tbody></table></div>

<h3><span id="word-heading_242"></span><strong>5.3.2 附录 B：全书高频推荐连接器与 Skills 速查表</strong></h3>

<p>下面这 11 项外挂覆盖了本书第 4 章 30 个实战案例的绝大部分扩展能力，按需开启即可（长期不用的记得随手关闭省积分）：</p>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>名称</p></th><th scope="col"><p>类型</p></th><th scope="col"><p>核心用途</p></th><th scope="col"><p>配置路径回查</p></th></tr></thead><tbody><tr><td><p><strong>腾讯会议</strong></p></td><td><p>官方连接器</p></td><td><p>拉取会议纪要、提炼重点、拆解行动项待办</p></td><td><p>第 3 章 3.3.2 节</p></td></tr><tr><td><p><strong>企业微信</strong></p></td><td><p>官方连接器</p></td><td><p>在 WorkBuddy 内调用企微消息、邮件、文档、表格、待办、日程、会议、微盘</p></td><td><p>第 3 章 3.3.2 / 3.4.2 节</p></td></tr><tr><td><p><strong>腾讯文档 / 腾讯文档个人版</strong></p></td><td><p>官方连接器</p></td><td><p>直接搜索、引用并输出在线协作文档，配合自动化任务落盘</p></td><td><p>第 3 章 3.3.2 / 3.4.1 节</p></td></tr><tr><td><p><strong>腾讯问卷 MCP</strong></p></td><td><p>官方连接器</p></td><td><p>拉取问卷回收数据，自动清洗并输出可视化分析报告</p></td><td><p>第 3 章 3.3.2 节</p></td></tr><tr><td><p><strong>QQ 邮箱</strong></p></td><td><p>官方连接器</p></td><td><p>检索邮件、阅读附件、自动汇总邮件周报或推送定时结果</p></td><td><p>第 3 章 3.3.2 / 3.4.2 节</p></td></tr><tr><td><p><strong>Agent Mail</strong></p></td><td><p>CLI / 邮箱扩展</p></td><td><p>为 AI 配备独立专属邮箱（与个人邮箱隔离），自动收发与整理订阅</p></td><td><p>第 3 章 3.3.2 节</p></td></tr><tr><td><p><strong>ima-skill</strong></p></td><td><p>技能（Skill）</p></td><td><p>读写、分类并定时更新个人或团队的 ima 知识库</p></td><td><p>第 3 章 3.3.2 节</p></td></tr><tr><td><p><strong>wechat-article-search</strong></p></td><td><p>技能（Skill）</p></td><td><p>按关键词和指定公众号检索最新微信文章（常与 ima-skill 联动）</p></td><td><p>第 3 章 3.3.2 节</p></td></tr><tr><td><p><strong>browser-skill（BrowserSkill）</strong></p></td><td><p>技能（Skill）</p></td><td><p>接管 Chrome 浏览器看页面、点按钮、批量采集数据与填报表单</p></td><td><p>第 3 章 3.3.2 节</p></td></tr><tr><td><p><strong>wecom-bot-mcp-server</strong></p></td><td><p>MCP 服务</p></td><td><p>通过 WebHook 将整理好的早报、告警或战报推送到企业微信群</p></td><td><p>第 3 章 3.3.2 节</p></td></tr><tr><td><p><strong>Skills Creator</strong></p></td><td><p>内置技能</p></td><td><p>一句话把跑通的个人工作流打包为带 SKILL.md 的团队复用技能</p></td><td><p>第 3 章 3.3.3 节</p></td></tr></tbody></table></div>
