<p>跑通基础对话后，想把 WorkBuddy 用成每天替你分担杂活的长期搭档，提前配好四件事就能省下大量返工：划清本地目录与资料库边界、选对模型与省积分策略、接通外部连接器与 Skill、把固定动作交给定时任务和手机端遥控。</p>

<p>第 4 章 30 个实战案例里反复提到的前置配置，全部集中在本章四节。照着按需配通，后面照搬案例时不用再来回查入口。</p>

<h2><span id="word-heading_28"></span><strong>3.1 目录、资料库与权限控制</strong></h2>

<p>WorkBuddy 是可以直接读写本地文件、执行系统命令的 AI 代理。开工前先划清它的活动边界、配好个人偏好档案，比事后补救省心得多。</p>

<h3><span id="word-heading_29"></span><strong>3.1.1 本地工作空间的正确隔离姿势</strong></h3>

<p>不要直接把整个桌面、C 盘 或 我的文档 根目录交给 WorkBuddy。正确做法是<strong>一个项目建一个独立文件夹</strong>，只把当前任务用到的材料放进去。</p>

<p>具体操作两步即可：</p>

<ul>

<li>在电脑上新建一个专属目录（例如 D:\工作项目\Q3汇报\），把本次需要读取或处理的资料放入其中。</li>

<li>点击 WorkBuddy 对话框左下角「选择工作空间」→「打开本地文件夹」，选中刚刚建好的目录完成绑定。</li>

</ul>

<p><img src="/images/whitepapers/workbuddy/de683d68faaf-image7.png" alt="WorkBuddy办公实战指南操作示意图" width="508" height="154" loading="lazy" decoding="async"></p>

<p>通过工作空间把 AI 活动范围锁定在指定本地文件夹内<br></p>

<p>锁定工作空间后，还必须确认客户端内的 <strong>4 个默认安全开关</strong>保持开启状态（客户端默认已打开，切勿为了省事手动关掉；可在左下角头像 →「设置」→ 数据与安全 →「安全中心」中随时查看确认）：</p>

<ul>

<li><strong>沙箱安全</strong>：限制 AI 只能在当前授权的工作目录里读写文件，避免误触其他盘符的个人资料。</li>

<li><strong>自动备份</strong>：AI 修改或覆盖原文件前自动保留备份，改坏了能随时回退。</li>

<li><strong>删除保护</strong>：涉及文件删除操作时强制弹窗拦截，未经你点击确认不会直接清空目录。</li>

<li><strong>敏感保护</strong>：自动识别并拦截敏感路径或高危命令，降低误操作风险。</li>

</ul>

<p><img src="/images/whitepapers/workbuddy/926021183315-image8.png" alt="WorkBuddy办公实战指南操作示意图" width="635" height="481" loading="lazy" decoding="async"></p>

<p>在设置页的数据与安全 → 安全中心查看并保持沙箱安全与自动备份等默认保护开关开启<br></p>

<p><strong>避坑提示</strong>：遇到弹窗提示「删除文件」「批量重命名」或「写入重要目录」时，养成停顿 3 秒核对路径和文件名的习惯。不要看到弹窗就顺手点「允许」，尤其是同时勾选了多个文件夹的批量整理任务。</p>

<h3><span id="word-heading_30"></span><strong>3.1.2 让 AI 真正“懂你”的三个关键文件</strong></h3>

<p>很多人觉得 WorkBuddy 每次新开对话都要重新交代“我是做什么岗位的”“报告不要写虚词”“输出直接给表格”，其实是因为没配置它的<strong>三个核心人设与规则文件</strong>：</p>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>文件名</p></th><th scope="col"><p>管什么事</p></th><th scope="col"><p>典型写入内容</p></th></tr></thead><tbody><tr><td><p>IDENTITY.md</p></td><td><p>定义 AI 的身份与协作风格</p></td><td><p>“你是我的运营与项目助理，回复直接给结论和可执行清单，不寒暄、不堆形容词。”</p></td></tr><tr><td><p>USER.md</p></td><td><p>记录你的岗位、背景与交付偏好</p></td><td><p>“我负责 B 端产品运营，重点关注留存率、转化漏斗与活动 ROI，周报默认按项目拆解。”</p></td></tr><tr><td><p>SOUL.md</p></td><td><p>设定行为红线与输出规范</p></td><td><p>“修改原文件前必须先给改动清单；涉及数字必须注明来源；禁止使用空泛套话。”</p></td></tr></tbody></table></div>

<p>这三个文件不需要你手动去翻找隐藏目录、也不必自己建 Markdown 文件。直接新开一段对话，把下面这段指令按你的实际情况改掉括号里的内容发给 WorkBuddy，它会自动帮你创建并写入对应路径：</p>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plain Text<br>请帮我初始化配置 IDENTITY.md、USER.md 和 SOUL.md 三个关键文件，以后每次对话都按这套标准协作：<br>1. IDENTITY.md：你是我的资深办公与项目助理，沟通直接、克制、重实操，优先用列表和表格呈现结论。<br>2. USER.md：我的岗位是【市场运营经理】，日常高频产出是【活动复盘、竞品周报、PPT 提纲和跨部门邮件】，最关注【转化率、获客成本和上线节点】。<br>3. SOUL.md：未经我确认不得直接删除本地原文件；所有数据和引用必须基于我提供的资料，查不到的地方直接标注“缺失”不要编造；写文案禁止出现空话套话。<br><br>写完后把三个文件的保存路径和内容摘要展示给我确认。<br></p></th></tr></thead><tbody></tbody></table></div>

<p>配好一次，后续所有对话都会自动加载你的工作习惯。如果你换了项目或岗位，直接再对它说“把 USER.md 里的关注指标改成……”即可随时更新。</p>

<h3><span id="word-heading_31"></span><strong>3.1.3 AI 原生「资料库」与轻应用双向同步</strong></h3>

<p>从 v5.3.11 版本起，WorkBuddy 内置了 AI 原生「资料库」，专门解决“AI 改完文档发来一堆新版本，自己手动改完 AI 又不知道”的割裂问题。第 4 章案例 06、16、24 的在线改稿、轻应用和分享网页都依赖这项能力。</p>

<p>点击左侧菜单「资料库」即可新建或上传本地文件，也可以在任意任务对话框中直接让 WorkBuddy 将产物存入资料库。「资料库」里主要有三项高频用法：</p>

<ul>

<li><strong>多格式文件人机双写与逐条审阅</strong>：支持直接打开 Word、Excel、PPT，以及 <strong>Markdown 和 HTML</strong> 文件。你和 WorkBuddy 在同一份文档里协同修改，AI 改完 Markdown 后不会直接强行覆盖，而是高亮标出每一处增删，你可以逐条点击「接受」或「拒绝」。</li>

</ul>

<p><img src="/images/whitepapers/workbuddy/a82888c8af13-image9.png" alt="WorkBuddy办公实战指南操作示意图" width="1080" height="608" loading="lazy" decoding="async"></p>

<p>在资料库中逐条审阅并点击接受或拒绝 AI 的文档修改<br></p>

<ul>

<li><strong>HTML 直接发布为公开网页链接</strong>：用 WorkBuddy 生成互动简报、活动日程页或项目看板（HTML 格式）后，点击资料库右上角「分享」→ 切到「发布」→ 打开「发布为网站」开关，即可生成 workbuddy.link 公开链接。</li>

</ul>

<p>复制链接发给同事或客户，对方不用装任何软件，手机和电脑浏览器直接点开就能看。</p>

<p><img src="/images/whitepapers/workbuddy/4d8643bcc0cf-image10.png" alt="WorkBuddy办公实战指南操作示意图" width="1080" height="856" loading="lazy" decoding="async"></p>

<p>在资料库将 HTML 页面一键发布为可分享的公开网站链接<br></p>

<ul>

<li><strong>一句话给轻应用接上 CSV 数据表</strong>：传统 AI 生成的 HTML 记账本、任务看板或客户跟进表，关掉页面数据就丢了。在 WorkBuddy 资料库里，可以直接发下面这条指令接通在线数据存储与双向同步：</li>

</ul>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plain Text<br>请使用资料库的能力帮我制作一个【客户跟进看板】，并配一张 CSV 数据表，实现数据在线存储与双向同步（支持在页面录入文本和上传附件，修改表格时页面同步刷新）。<br></p></th></tr></thead><tbody></tbody></table></div>

<p>应用里录入的文本和上传的附件都会自动写进 CSV 表格；反过来你在资料库直接改 CSV，页面展示也会同步刷新。</p>

<p><strong>安全提醒</strong>：打开「发布为网站」后，<strong>任何人获得链接即可访问</strong>。涉及内部财报、客户名单或未公开定价的 HTML 页面，只留在本地或内部工作空间查看，不要开启公开发布。</p>

<h2><span id="word-heading_32"></span><strong>3.2 模型配置策略与省积分实操</strong></h2>

<p>很多用户刚开始用 WorkBuddy 时，不管查个概念还是做 50 页财报，全用同一档最贵模型，不到一周就把月度积分烧完了。搞清楚模型档位分工和积分消耗规律，同等预算能多干两倍以上的活。</p>

<h3><span id="word-heading_33"></span><strong>3.2.1 「快速 / 均衡 / 极致」三档模型怎么选</strong></h3>

<p>新版 WorkBuddy 用更直观的三档策略取代了早期模糊的 Auto 选项。选哪一档，直接对照下面这张表决定：</p>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>模型档位</p></th><th scope="col"><p>核心定位</p></th><th scope="col"><p>适用典型任务</p></th><th scope="col"><p>成本与速度特征</p></th></tr></thead><tbody><tr><td><p><strong>⚡ 快速</strong></p></td><td><p>简单明确、追求快回</p></td><td><p>文本润色、中英翻译、格式转换、简单信息检索、会议口语转书面语</p></td><td><p>响应最快、积分消耗最低</p></td></tr><tr><td><p><strong>✅ 均衡</strong>（默认推荐）</p></td><td><p>日常主力、兼顾质量与成本</p></td><td><p>写周报/邮件、整理会议纪要、多文档摘要、常规 Excel 公式处理、制作常规 PPT</p></td><td><p>速度和质量平衡，覆盖 80% 日常办公</p></td></tr><tr><td><p><strong>💎 极致</strong></p></td><td><p>复杂多步、反复校验</p></td><td><p>多份长合同交叉比对、复杂财报与多表联动分析、多步自动化脚本排错、高精度数据核验</p></td><td><p>推理最深、耗时更长、积分消耗最高</p></td></tr></tbody></table></div>

<p>在模型选择器里，除了三档模型，还会看到一个「思考强度」开关。它和模型档位是两回事：</p>

<ul>

<li><strong>「思考强度」控制的是模型动笔前花多少算力做深度推理</strong>。</li>

<li>系统默认档位已经适配绝大多数办公任务，日常保持默认即可。</li>

<li>只有遇到逻辑链很长、需要多轮假设推演的任务（例如拆解复杂财务勾稽关系、排查报错代码），才手动调高思考强度；简单改错别字或排格式如果硬开高思考，只会白白拉长等待时间并多扣积分。</li>

</ul>

<p><img src="/images/whitepapers/workbuddy/8d7f015f985d-image11.png" alt="WorkBuddy办公实战指南操作示意图" width="553" height="296" loading="lazy" decoding="async"></p>

<p>在输入框右下角展开模型菜单，可按倍率与场景切换档位、内置模型或配置自定义模型<br></p>

<p><strong>看图省积分秘诀</strong>：展开上图菜单时，直接盯住右侧的<strong>积分倍率（如 0.08x、0.11x、0.50x、1.00x）和彩色标签（限时免费</strong>、<strong>夜间折扣</strong>）。简单批量活优先挑低倍率或限免模型，比死记模型名字直观得多。</p>

<h3><span id="word-heading_34"></span><strong>3.2.2 主流内置模型分工与自定义模型接入</strong></h3>

<p>在 WorkBuddy 国内版中，三档策略背后聚合了多款主流大模型，你可以按官方默认路由省心使用，也可以按任务偏好手动切换：</p>

<ul>

<li><strong>高频轻任务与性价比首选</strong>：腾讯混元 <strong>Hy4 flash</strong> 主打高性价比与快响应，支持视觉理解与 1M 长上下文（一次可吞下几十万字长文档），解码速度超过 150 tps（每秒吐出超百字），输入每百万 Token 0.5 元、输出 2 元（命中缓存仅 0.02 元），在日常 PPT 改版、文档编辑、表格修复和音视频整理上既快又省。</li>

<li><strong>深度推理与长文本处理</strong>：需要处理超长财报、严谨逻辑推演或复杂代码生成时，可根据端内模型列表按需切换到混元 Hy4、DeepSeek 或 GLM、Kimi 等高能力模型。</li>

<li><strong>多模态生图/视频说明</strong>：即便当前处于限免或轻量文本模型档位，一旦指令触发了<strong>生成图片或视频</strong>，WorkBuddy 会自动切换到对应的多模态模型执行，并按正常规则消耗积分。</li>

</ul>

<p>除了内置模型，WorkBuddy 也支持接入<strong>自定义模型</strong>（例如企业自建模型或兼容 OpenAI 协议的第三方 API）。配置路径有两种：直接点击输入框模型菜单底部的「配置自定义模型」<strong>，或进入</strong>「设置」→ 功能 →「模型」→「自定义模型」→ 点击「添加模型」，保存后配置会自动写入本地 %USERPROFILE%\.workbuddy\models.json 文件（同页还可按需调整生成标题/摘要用的「辅助任务模型」）。</p>

<p><img src="/images/whitepapers/workbuddy/d458d91533d0-image12.png" alt="WorkBuddy办公实战指南操作示意图" width="635" height="478" loading="lazy" decoding="async"></p>

<p>在设置页的功能 → 模型中点击添加模型即可配置自定义模型并写入本地 models.json<br></p>

<h3><span id="word-heading_35"></span><strong>3.2.3 四招把积分省一半</strong></h3>

<p>积分消耗的核心取决于两点：<strong>用了哪档模型</strong>，以及<strong>每次对话塞进去、吐出来多少 Token</strong>。养成下面四个习惯，实测能把日常积分消耗压低一半以上：</p>

<ul>

<li><strong>选对模型档位与运行模式</strong>：</li>

<li>纯读文档、问思路、查信息时，切到 <strong>Ask 模式</strong>，只问答不乱跑工具，避免触发多余的目录扫描。</li>

<li>做海报、PPT 视觉稿或网页原型时，可在「设计创意」模式<strong>下先将 AI 生图选项设为</strong>「色块占位」出排版骨架，版式定稿后再切回正式生图，避免反复重画高清图白烧积分。</li>

<li>批量简单任务（如 50 条数据改格式）先切到 ⚡ 快速 档位跑完，需要精修的重点页再切 ✅ 均衡 或 💎 极致。</li>

<li><strong>优化输入：一次说清、及时新开对话</strong>：</li>

<li>别把需求拆成 5 句挤牙膏式追问（每追问一次，系统都要把前面的历史记录重新算一遍 Token）。把<strong>目标、输入路径、输出格式、限制条件</strong>打包成一条完整指令发出。</li>

<li>上一个任务做完、要切新话题时，<strong>立刻点击左侧顶部「新建任务」开启新对话</strong>。不要在同一个几百轮的长窗口里干一星期的活，否则上下文越来越长，后面随便问一句都会带着几万字历史一起计费。</li>

<li><strong>控制输出：指明局部范围、给工具减负</strong>：</li>

<li>只需要改第 3 页文案或表格里的 B 列公式，就明确写“<strong>只修改第 3 页，其余页面保持原样</strong>”，别让它整份重写一遍。</li>

<li>定期检查已启用的 Skill 和连接器，<strong>关掉长期不用的扩展</strong>。点击输入框右下角模型旁的圆形进度图标，可以随时查看当前「上下文用量」中对话消息、连接器及 MCP、技能各自占了多少比例，挂太多闲置工具等于每次对话都在替它们付“空载费”。</li>

</ul>

<p><img src="/images/whitepapers/workbuddy/8e2cdf0d4dee-image13.png" alt="WorkBuddy办公实战指南操作示意图" width="553" height="278" loading="lazy" decoding="async"></p>

<p>点击输入框底部的上下文用量图标，可实时查看消息、连接器及技能的上下文占比并调节窗口上限<br></p>

<ul>

<li><strong>善用记忆与三个关键文件</strong>：</li>

<li>把岗位背景、汇报模板、禁用词写进 3.1.2 节的 IDENTITY.md / USER.md / SOUL.md，省得每次开工都粘贴一大段背景介绍。</li>

</ul>

<h2><span id="word-heading_36"></span><strong>3.3 Skills、专家与 MCP 连接器配置</strong></h2>

<p>默认状态下的 WorkBuddy 已经能处理本地文件，但想让它帮你拉腾讯会议纪要、发企业微信群、管理 ima 知识库、自动收发邮件，或者按你公司的标准审核标书，就需要给它装外挂。</p>

<h3><span id="word-heading_37"></span><strong>3.3.1 一张表分清三个概念：专家、Skill、连接器（MCP）</strong></h3>

<p>第一次点开左侧菜单「专家·技能·连接器」，很多人会被这三个词绕晕。其实它们的分工非常清楚：</p>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>扩展类型</p></th><th scope="col"><p>一句话理解</p></th><th scope="col"><p>解决什么问题</p></th><th scope="col"><p>典型例子</p></th></tr></thead><tbody><tr><td><p><strong>专家</strong></p></td><td><p>行业方法论与专业角色</p></td><td><p>决定 AI 用什么专业视角和框架思考，减少外行话</p></td><td><p>「腾讯云PPT制作专家」「资深合同法务专家」「资讯速递专家」</p></td></tr><tr><td><p><strong>Skill（技能）</strong></p></td><td><p>标准化作业流程（SOP）与工具包</p></td><td><p>把固定多步操作打包成可复用技能，官方广场与 SkillHub 合计提供 2 万+ 现成技能</p></td><td><p>wechat-article-search、ima-skill、browser-skill、自制评标审核 Skill</p></td></tr><tr><td><p><strong>连接器 / MCP</strong></p></td><td><p>给 AI 装上的“万能 USB 接口”</p></td><td><p>打通外部软件、数据库和在线服务，让 AI 能直接读数据、发消息、写文档</p></td><td><p>腾讯会议、企业微信、腾讯文档、腾讯问卷 MCP、QQ 邮箱、企微群机器人 MCP</p></td></tr></tbody></table></div>

<p>三者可以叠加使用：比如做周会跟进时，用<strong>腾讯会议连接器</strong>拉取纪要，用<strong>企业微信连接器</strong>把待办拆给对应同事，再套用你自定义的<strong>周报整理 Skill</strong> 按固定模板落盘。</p>

<p>此外，左侧菜单「更多」→「灵感」（v5.11+ 显示为「发现」）中内置了大量现成办公场景模板（如第 4 章案例 25 用到的模板），看到合用的可以直接点击「做同款」复现。</p>

<h3><span id="word-heading_38"></span><strong>3.3.2 第 4 章高频连接器与 Skill 接入速查</strong></h3>

<p>第 4 章 30 个案例用到的外部能力分为两类：<strong>一键授权类</strong>（点几下就能用）和<strong>凭证/CLI 引导类</strong>（复制官网提示词让 WorkBuddy 自动装完）。</p>

<h4><span id="word-heading_39"></span><strong>第一类：一键授权类连接器（腾讯办公套件）</strong></h4>

<p>腾讯会议、企业微信、腾讯文档、腾讯问卷 MCP、QQ 邮箱等官方连接器无需写任何代码，两步接通：</p>

<ul>

<li>在 WorkBuddy 左侧菜单进入「专家·技能·连接器」→ 切到「连接器」页，找到目标工具点击开启，按弹窗扫码完成账号授权。</li>

<li>回到对话界面，点击输入框左下角的 <strong>+ 号 →「连接器」</strong>，把本次任务需要的工具开关拨到绿色开启状态即可。</li>

</ul>

<p><img src="/images/whitepapers/workbuddy/84863ee5db78-image14.png" alt="WorkBuddy办公实战指南操作示意图" width="1080" height="721" loading="lazy" decoding="async"></p>

<p>在对话框左下角通过加号菜单快速开启企业微信等外部连接器<br></p>

<h4><span id="word-heading_40"></span><strong>第二类：凭证 / CLI 引导类扩展（4 个高频主力）</strong></h4>

<p>以下 4 个工具在第 4 章多个高频场景（邮件处理、知识库更新、网页填报、群通知）中反复出现，全部支持让 WorkBuddy 自己读文档装好：</p>

<p><strong>1. Agent Mail（给 AI 配独立专属邮箱，与个人邮箱隔离）</strong></p>

<ul>

<li>打开 <a href="https://agent.qq.com" target="_blank" rel="noreferrer">https://agent.qq.com</a>，用微信扫码登录并创建专属邮箱地址（内测阶段每个微信号最多可建 2 个地址，格式为 xxxxx@agent.qq.com）。</li>

<li>新建 WorkBuddy 对话，直接发送官方配置指令：</li>

</ul>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plain Text<br>请阅读 <a href="https://agent.qq.com/doc/cli-setup.md" target="_blank" rel="noreferrer">https://agent.qq.com/doc/cli-setup.md</a> 文档，按照步骤为我安装并配置 Agent Mail CLI。<br></p></th></tr></thead><tbody></tbody></table></div>

<ul>

<li>等几分钟 WorkBuddy 自动装完 CLI 和 Skill 后，点击它返回的授权链接、微信扫码确认即完成绑定。后续发邮件前 WorkBuddy 都会先向你二次确认，不用担心误发。</li>

</ul>

<p><strong>2. ima-skill（让 WorkBuddy 自动读写、整理你的 ima 知识库）</strong></p>

<ul>

<li>打开 <a href="https://ima.qq.com/agent-interface" target="_blank" rel="noreferrer">https://ima.qq.com/agent-interface</a>，获取你的 <strong>API Key</strong> 和 <strong>Client ID</strong>，并复制页面给出的部署提示词发给 WorkBuddy。</li>

<li>按提示把 API Key 和 Client ID 发给 WorkBuddy 完成授权，再在 ima 客户端里建好目标知识库。</li>

<li>如果还想让它自动搜公众号文章塞进知识库，去 WorkBuddy「技能」页搜索安装 wechat-article-search（安装后在技能列表显示为 <strong>Wechat Article Search</strong>），对话时同时勾选它与 <strong>ima-skill</strong> 即可。</li>

</ul>

<p><strong>3. BrowserSkill（开源浏览器接管，自动填表单/跨网页采集）</strong></p>

<ul>

<li>在左侧「专家·技能·连接器」→「技能」搜索 <strong>BrowserSkill</strong>，直接点击右侧 <strong>+</strong> 直接安装，WorkBuddy 会自动配置好 bsk CLI（命令行工具，无需手动敲命令）与技能目录。</li>

<li>随后按提示在 Chrome 浏览器安装配套扩展（打不开 Chrome 应用商店时，可在开源仓库 Release 页下载扩展 ZIP 压缩包，打开 chrome://extensions 开启开发者模式后拖入安装）并固定在工具栏，确认扩展图标显示“已连接”。</li>

<li>发起网页任务前，在对话框点击左下角 + →「技能」，勾选 <strong>browser-skill</strong>，WorkBuddy 就能看懂当前网页并代你点击、填表、导出数据。</li>

</ul>

<p><strong>4. 企业微信群机器人 MCP（wecom-bot-mcp-server）</strong></p>

<ul>

<li>在企业微信目标群里右键添加群机器人，复制生成的 <strong>WebHook URL</strong>。</li>

<li>在 WorkBuddy 左侧菜单进入「专家·技能·连接器」→ 顶部切到「连接器」→ 点击右上角入口打开「MCP 服务管理」→ 点击右上角「+ 添加 MCP」（旧版显示为「配置 MCP」）打开 mcp.json，填入下面这段配置（不会手动改 JSON 的话，直接把 WebHook 地址发给 WorkBuddy 让它代写即可）：</li>

</ul>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>JSON<br>{<br>  &quot;mcpServers&quot;: {<br>    &quot;wecom&quot;: {<br>      &quot;command&quot;: &quot;uvx&quot;,<br>      &quot;args&quot;: [&quot;wecom-bot-mcp-server&quot;],<br>      &quot;env&quot;: {<br>        &quot;WECOM_WEBHOOK_URL&quot;: &quot;替换为你的企微群机器人WebHook地址&quot;<br>      }<br>    }<br>  }<br>}<br></p></th></tr></thead><tbody></tbody></table></div>

<p>MCP 支持两种生效级别：</p>

<p><img src="/images/whitepapers/workbuddy/b604ad8fde31-image15.png" alt="WorkBuddy办公实战指南操作示意图" width="1080" height="228" loading="lazy" decoding="async"></p>

<p>MCP 用户级全局配置与项目级局部配置的路径和适用场景对比<br></p>

<p><strong>路径提示</strong>：上表为 macOS 常见路径示例；Windows 用户同样直接点击界面右上角「配置 MCP」按钮自动打开对应 mcp.json 文件即可，无需手动敲路径。</p>

<ul>

<li>保存后返回「MCP 服务管理」列表，看到 wecom 右侧亮起<strong>绿色圆点</strong>且开关开启，就代表群机器人 MCP 已在线可用。</li>

</ul>

<p><img src="/images/whitepapers/workbuddy/9bc8cb0c4114-image16.png" alt="WorkBuddy办公实战指南操作示意图" width="1080" height="408" loading="lazy" decoding="async"></p>

<p>MCP 服务管理面板显示 wecom 绿灯在线及工具数量<br></p>

<h3><span id="word-heading_41"></span><strong>3.3.3 3 步把重复工作流沉淀为专属 Skill</strong></h3>

<p>如果一件事你每周都要做（比如评标比对、周报汇总、报销单初审、合同条款排雷），别每次都重贴提示词，直接把它封装成你自己的 Skill，一次做好、长期复用，还能导给团队新人直接用。</p>

<p>以“多文档评标/审核 Skill”为例，完整制作只需 3 步：</p>

<ul>

<li><strong>先用真实文件跑通一次</strong>：把标准文件（如招标书或审核制度）和待审材料放进同一工作空间，用自然语言让 WorkBuddy 按你的步骤完整跑出一版结果（例如：拆解硬性指标 → 逐项比对标偏差 → 横向交叉排雷 → 打分出 Word 报告）。</li>

<li><strong>针对性微调并补齐依据</strong>：看第一版产物哪里不够准，直接追问纠偏（例如要求“每处判断必须标注原文第 X 页第 X 条，方便后续复核”），直到输出达到你能直接交差的标准。</li>

<li><strong>一句话封装成 Skill</strong>：流程调顺后，在当前对话直接发送下面这段指令，WorkBuddy 会自动调用 Skills Creator 把刚才跑通的步骤打包成规范的 SKILL.md 和配套模板：</li>

</ul>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plain Text<br>刚才这套多文档比对与审核流程效果很好，请帮我调用 Skills Creator 把整个过程封装成一个可复用的专属 Skill：<br>1. 技能名称设为「多文档标准审核助理」；<br>2. 把刚才定好的 4 步检查流程、三态标记规则（符合/存在偏差/不满足）和“每条结论标注原文页码依据”的要求写进 SKILL.md；<br>3. 顺手建一个 经验库.md 文件，方便我以后遇到新的踩坑案例随时往里补充规则。<br></p></th></tr></thead><tbody></tbody></table></div>

<p>封装完成后，下次换一批新标书或新合同，只需在对话里勾选这个 Skill，发一句“按审核标准处理当前文件夹里的材料”就能按统一口径出报告。如果同事分享给你现成的 Skill 文件夹（含 SKILL.md），也可直接交给 WorkBuddy 让它导入本地技能目录启用。</p>

<p><strong>第三方 Skill 安全红线</strong>：尽量优先从 WorkBuddy 官方技能广场安装技能。如果从外部社区拿到来路不明的第三方 Skill，<strong>安装前务必先让 WorkBuddy 扫描代码做安全检测，看清它申请了哪些本地目录或网络权限</strong>，确认无异常数据外传再启用。</p>

<h2><span id="word-heading_42"></span><strong>3.4 定时自动化与微信/企微远程助理</strong></h2>

<p>前面三节解决的是“你在电脑前主动找 AI 干活”。这一节解决的是两类更省心的场景：<strong>固定周期的活到点自己跑</strong>，以及<strong>人不在电脑前时，用手机直接遥控公司电脑干活</strong>。</p>

<h3><span id="word-heading_43"></span><strong>3.4.1 「自动化」定时任务配置全流程</strong></h3>

<p>早报抓取、下班前理日报、每周汇总 ima 知识库新增报告、定时查邮件，这些有固定节奏的任务最适合交给「自动化」。</p>

<p>配置步骤如下：</p>

<ul>

<li>点击 WorkBuddy 左侧菜单「自动化」<strong>（v5.11+ 新版显示为</strong>「定时任务」<strong>）→ 点击</strong>「新建任务」，进入新建定时任务配置表单。</li>

<li>填写 <strong>3 个必填项</strong>：</li>

<li><strong>名称</strong>：起一个一眼看懂的任务名（如「每日 09:00 行业早报」「每日 17:30 下班日报」）。</li>

<li><strong>提示词</strong>：写清楚搜什么、按什么格式输出、存到哪里（可直接复用第 4 章案例 09、18、20 的现成指令）。</li>

<li><strong>执行频率</strong>：设置每天、每周或自定义周期与具体触发时间。</li>

<li>按需勾选 <strong>选填项</strong>：</li>

<li>指定<strong>模型 / 技能 / 专家</strong>（例如早报任务勾选 wechat-article-search + ima-skill）；</li>

<li>勾选所需<strong>连接器</strong>（例如日报任务勾选「企业微信」「腾讯会议」）；</li>

<li>绑定本地<strong>工作空间</strong>、设置<strong>访问权限</strong>以及<strong>生效日期区间</strong>（临时项目可设结束日期，到期自动停跑）。</li>

<li>明确<strong>产物落点</strong>：自动化任务跑完后的结果，默认存入「我的文件」；如果你在提示词里写明，也能直接写入<strong>腾讯文档</strong>（在连接器中开启「腾讯文档」或「腾讯文档个人版」）或归档到 <strong>ima 知识库</strong>。</li>

</ul>

<p><img src="/images/whitepapers/workbuddy/8fee2fd48d78-image17.png" alt="WorkBuddy办公实战指南操作示意图" width="573" height="348" loading="lazy" decoding="async"></p>

<p>在新建定时任务表单中填写任务名称、提示词、执行频率、有效期并开启消息推送开关<br></p>

<p><strong>关键避坑前提</strong>：WorkBuddy 的定时自动化任务是在<strong>本地电脑执行</strong>的。如果到了设定时间你的电脑已经关机、合盖休眠，或者 WorkBuddy 客户端已经退出，任务将无法触发。需要定时跑任务的电脑，务必保持开机、联网且客户端在线（配合 3.4.3 节的锁屏远程防休眠开关效果最好）。</p>

<h3><span id="word-heading_44"></span><strong>3.4.2 双渠道推送与企业微信深度联动</strong></h3>

<p>任务在后台跑完了，不用专门守在电脑前翻记录，配好手机端推送就能在通勤路上直接查收：</p>

<ul>

<li><strong>微信小程序推送（最轻便）</strong>：在「添加自动化任务」页底部的推送选项里，打开「推送到 WorkBuddy 微信小程序」开关。任务跑完后，打开微信里的「WorkBuddy 小程序」→ 左上角「菜单栏」→「自动化」，就能直接浏览成品并转发。</li>

<li><strong>企微通知 Bot 推送（适合企微内直接收个人通知）</strong>：点击 WorkBuddy 左侧菜单「助理」<strong>→ 点击齿轮图标进入</strong>「设置」<strong>，配置</strong>「自动化任务企微 bot 推送集成」，保存后再回到自动化任务页开启对应推送开关。若习惯用邮件留档，也可在任务里挂载「QQ 邮箱」连接器，让它跑完顺手发到指定邮箱。</li>

</ul>

<p><img src="/images/whitepapers/workbuddy/a417469d2ed3-image18.jpeg" alt="WorkBuddy办公实战指南操作示意图" width="1080" height="720" loading="lazy" decoding="async"></p>

<p>从左侧助理入口点击设置配置自动化任务企微 bot 推送集成<br></p>

<p><strong>注意区分</strong>：这里的「自动化任务企微 bot 推送集成」<strong>仅作单向结果通知</strong>，负责把定时任务结果发到企微机器人对话里，不能在企微里直接回复下指令。</p>

<p>如果你想在 WorkBuddy 对话框里直接联动企业微信处理办公杂活，需开启 3.3.2 节的<strong>企业微信连接器</strong>。在企业授权范围内，可直接调用消息、邮件、智能文档、智能表格、待办、日程、会议、微盘和通讯录等能力（例如直接把报告发到项目群、查企微邮件、从纪要拆待办、看忙闲约会议、上传文件到微盘）。</p>

<p>首次使用群消息能力时，需先把机器人拉进对应群聊并 <strong>@ 它一次</strong>完成唤醒。</p>

<h3><span id="word-heading_45"></span><strong>3.4.3 打通手机与电脑：多端同步、锁屏远程与一键转发</strong></h3>

<p>下班路上老板突然要一份存在公司电脑里的方案，或者出差忘带电脑但需要跑一个本地大文件分析，可以通过 WorkBuddy 多端同步直接用手机遥控电脑。</p>

<h4><span id="word-heading_46"></span><strong>第一步：开启多端同步与锁屏远程</strong></h4>

<ul>

<li>确认版本满足要求：电脑端 WorkBuddy <strong>≥ 5.3.8</strong>，手机端 WorkBuddy APP <strong>≥ 1.2.0</strong>（或使用 WorkBuddy 微信小程序）。</li>

<li>两端登录同一个账号后，电脑端会自动开启「允许移动端连接此设备」<strong>；在手机端看到设备旁亮起</strong>绿色圆点，说明电脑当前在线可连接。</li>

<li>离开工位锁屏前，在电脑端点击左下角设备图标打开「连接移动端」弹窗，把下方的「允许锁屏远程，以进行远程访问」开关拨到绿色开启状态。开启后，电脑不会自动进入休眠、屏幕也不会自动关闭，即使锁屏离开工位也能随时远程连回来干活（注意笔记本不要直接合盖，保持通电联网）。</li>

</ul>

<p><img src="/images/whitepapers/workbuddy/d3d9286f986f-image19.jpeg" alt="WorkBuddy办公实战指南操作示意图" width="1038" height="982" loading="lazy" decoding="async"></p>

<p>在连接移动端弹窗中开启允许移动端连接与锁屏远程访问开关（图中二维码为官方示例）<br></p>

<p><strong>微信小程序 vs 微信 ClawBot 集成说明</strong>：第 4 章案例 20、21 中提到的手机微信远程派活，目前<strong>优先推荐使用「WorkBuddy 微信小程序」</strong>（同账号登录即连，更稳定且支持多任务与远程急停）；如需使用早期的「微信 ClawBot 集成」，可在电脑端左侧「助理」→ 点击「设置」图标 → 找到「微信 ClawBot 集成」按提示绑定。</p>

<h4><span id="word-heading_47"></span><strong>第二步：手机端遥控、多机切换与远程急停</strong></h4>

<p>连上之后，你在手机端发出的指令会直接由公司或家里的电脑在本地执行，并具备三项实用控制能力：</p>

<ul>

<li><strong>多台电脑随时切换</strong>：如果公司电脑和家里电脑都登录了你的账号并开启了连接，手机端顶部可以直接切换要派活的目标设备。</li>

<li><strong>过程透明与远程审批</strong>：手机端能实时看到 WorkBuddy 正在读取你电脑里的哪个文件；触发需要授权的高危操作时，手机端会同步弹窗，你确认无误后再点批准。</li>

<li><strong>手机端远程急停</strong>：发现 AI 理解偏了、开始改错文件，立刻点击手机端界面的「停止」按钮，电脑端会马上中断执行，避免人在外面干着急。</li>

</ul>

<h4><span id="word-heading_48"></span><strong>第三步：微信/企微聊天记录与元宝录音笔一键转发</strong></h4>

<p>平时大量零散需求藏在微信群聊和线下会议录音里，升级到对应版本后，不用再手动复制粘贴，直接一键转给 WorkBuddy 接力处理（如提炼纪要、拆待办、生成汇报 PPT）：</p>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>来源应用</p></th><th scope="col"><p>操作路径</p></th><th scope="col"><p>最低版本要求</p></th></tr></thead><tbody><tr><td><p><strong>微信</strong></p></td><td><p>聊天界面长按多选 →「合并转发」→「转发到其他应用」→ 选择 WorkBuddy → 输入任务指令</p></td><td><p>微信 ≥ V4.1.13 且 WorkBuddy ≥ V5.5.6</p></td></tr><tr><td><p><strong>企业微信</strong></p></td><td><p>电脑端聊天界面选中多条记录合并转发到 WorkBuddy</p></td><td><p>企业微信电脑端 ≥ V5.0.11</p></td></tr><tr><td><p><strong>元宝 AI 录音笔</strong></p></td><td><p>录音结束后点击一键转给 WorkBuddy（支持边拍边录、实时编辑、设备内录音）</p></td><td><p>元宝 APP ≥ V2.85.0 且已安装 WorkBuddy</p></td></tr></tbody></table></div>
