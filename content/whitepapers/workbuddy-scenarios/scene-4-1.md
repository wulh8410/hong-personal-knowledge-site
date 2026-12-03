<h2><span id="word-heading_162"></span><strong>四、零代码开发、个人工作台与自动化系统</strong></h2>

<p>本文档整理自 WorkBuddy 官网文档、WorkBuddy 蓝皮书与知识库精选实操案例，覆盖<strong>零代码 Web 应用与工作台搭建、零基础微信小程序全链路上线、跨端远程控制电脑、定时自动化与 AI 自驱动、浏览器接管批量调研、自定义 Skill 封装与多 Agent 专家团协作</strong>六大进阶场景，帮助零代码基础用户与一人公司（OPC）打造真正可长期运行的个人与团队工作系统。</p>

<h2><span id="word-heading_164"></span><strong>1. 应用场景与核心痛点</strong></h2>

<ul>

<li><strong>典型应用场景</strong>：</li>

<li><strong>个人本地小工具</strong>：知识管理笔记、待办日程、记账理财、习惯打卡、减脂 TDEE 管理、盲盒/影视图鉴、求职全链路作战台、行政综合管理台、医院护理信息项目管理台等（WorkBuddy 共创大赛 2000+ 投稿覆盖育儿、备考、健康、理财、兴趣、工作项目、内容创作等全领域）。</li>

<li><strong>可公开发布的个人/创意网站</strong>：交互式作品集、网页简历、产品独立站、带视频背景与鼠标交互动效的创意 Landing Page、垂直人物/专题资料库网站（如基于腾讯 Hy4 flash 零成本搭建的马斯克全访谈资料站，并同步开放配套 MCP 与 Skill）。</li>

<li><strong>核心痛点</strong>：</li>

<li><strong>技术与设计双门槛</strong>：传统建站与工具开发需要懂 HTML/CSS/JS、前端框架、UI 设计和服务器部署，普通人有想法却落不了地。</li>

<li><strong>需求反复推倒重来</strong>：想到哪说到哪地提需求，容易导致 AI 频繁重构页面骨架，动效和排版越改越乱。</li>

<li><strong>数据留存与跨端使用难</strong>：纯静态页面担心关闭丢失数据、换设备无法迁移，或者不知如何把网页发给他人访问、添加到手机桌面像 App 一样使用。</li>

</ul>

<h2><span id="word-heading_165"></span><strong>2. 前期准备</strong></h2>

<ul>

<li><strong>软件与模式入口</strong>：</li>

<li>安装并登录最新版 WorkBuddy 桌面端（个人工作台也支持在 WorkBuddy 小程序端通过「专家」入口定制）。</li>

<li>按目标选对入口：做功能型本地应用选首页<strong>「代码开发」</strong>胶囊；做个人网站/作品集切到<strong>「设计创意」→「网站设计」</strong>；做个人工作台可直接进入<strong>「灵感 → 个人工作台」</strong>（内置 17 个模板一键做同款）或在<strong>「专家」</strong>页召唤<strong>「工作台搭建师」</strong>。</li>

<li><strong>素材与模型准备</strong>：</li>

<li>提前准备好要嵌入的个人头像、作品图片、展示视频、参考网页截图（用于视觉与动效复刻）。</li>

<li>优先善用内置高性价比/限免国产模型（如混元 HY3 / Hy4 flash，每日签到积分即可覆盖轻度使用）。</li>

<li>如需独立服务器部署或开源发布，可按需准备 GitHub 账号或安装开源部署 Skill（如 qiaomu-website-develop、qiaomu-github-publisher）。</li>

</ul>

<h2><span id="word-heading_166"></span><strong>3. 大概流程</strong></h2>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>flowchart LR<br>    A[选定模式/模板或工作台搭建师] --&gt; B[聊清目标与板块骨架]<br>    B --&gt; C[一次性生成最小可用版本 MVP]<br>    C --&gt; D[截图对照+动效/视频精细迭代]<br>    D --&gt; E[画布全屏预览与报错定位修复]<br>    E --&gt; F[一键转发生成公开链接 / 添加手机主屏幕 / GitHub Pages 部署]</p></th></tr></thead><tbody></tbody></table></div>

<h2><span id="word-heading_167"></span><strong>4. 核心提示词指令</strong></h2>

<h3><span id="word-heading_168"></span><strong>（1）本地 Web 应用初版生成（代码开发模式）</strong></h3>

<p>请帮我设计一个本地可运行的知识管理小工具，支持新增、搜索、编辑和分类，界面简洁，适合个人日常记录使用，并直接生成可运行的代码。</p>

<h3><span id="word-heading_169"></span><strong>（2）报错定位与多轮修复</strong></h3>

<p>点击保存按钮后页面白屏，控制台提示 TypeError，请帮我定位原因并修复。</p>

<h3><span id="word-heading_170"></span><strong>（3）个人作品集网站骨架搭建（设计创意 → 网站设计）</strong></h3>

<p>我的身份是视觉设计师/AI设计师/品牌设计师，现在我要做一个作品集，整体要清新，绿色为主基调，高级、克制。页面需要包含：<br>1、全屏首页 Hero，包含视频背景、大标题、导航栏和联系按钮<br>2、个人经历模块，包含头像或人物图、个人介绍、联系方式、工作经历<br>3、项目模块，用大卡片展示作品图片<br>4、个人优势模块，用卡片展示我的能力<br>5、底部联系方式模块，做成整屏收尾页<br>页面需要适合 PC 端展示，因为后面我们需要加图片、视频与动效，用这个比较方便。</p>

<h3><span id="word-heading_171"></span><strong>（4）单文件离线个人工作台定制（召唤「工作台搭建师」）</strong></h3>

<p>请为泛生活人群制作一个集成式生活工作台，以单文件HTML交付，所有 CSS、JavaScript、图标与资源全部内联，不依赖外部组件，手机和电脑都能稳定使用。<br>工作台至少包含：今日生活指数；记账理财（收支记录、预算、月度对比、分类筛选、消费结构、Excel导出）；习惯健康（用户可新增或删除习惯，支持勾选、计数、数值三种打卡方式和30天热力图）；减脂健身（体重体脂、7日均线、BMI、目标进度、热量缺口、可自定义周计划）；日程统筹；待买清单；书影音收藏（状态、星级、短评、封面墙/列表、年度统计）。<br>数据必须输入即保存到localStorage，关闭页面后仍在；提供JSON导出备份与不限条数导入，新增满20条提醒备份，存储失败和数据损坏要明确提示并允许恢复；预置少量可清空的演示数据。视觉保持克制、高级、有生活感，避免千篇一律的模板化卡片风。</p>

<h3><span id="word-heading_172"></span><strong>（5）创意互动网站模板（鼠标控制视频进度 Landing Page）</strong></h3>

<p>Build a full-screen hero landing page for a creative agency called &quot;Mainframe&quot; using React, TypeScript, Vite, and Tailwind CSS.<br>核心交互：</p>

<ul>

<li>全屏视频背景，不自动播放；</li>

<li>鼠标水平移动控制视频播放进度（sensitivity = 0.8）；</li>

<li>顶部导航：左侧 Logo + 装饰星号，中间导航链接用逗号分隔，右侧 CTA；</li>

<li>Hero 内容：模糊的介绍文字 + 打字机效果的主文案 + 圆角药丸按钮组；</li>

<li>移动端：汉堡菜单，CSS Grid 展开动画；</li>

<li>按钮 hover：白色填充变黑色文字。</li>

</ul>

<h3><span id="word-heading_173"></span><strong>（6）深度迭代“自驱升级”话术</strong></h3>

<p>这个开发好以后，你再想想基于这些数据可以增加什么有趣实用的模块，记住浏览者多数是中国人，热爱学习和马斯克，喜欢图形化，图表呈现，我希望我们网站成为最牛逼的马斯克资料网站，你拓展功能然后发布更新，不需要我的许可。</p>

<p>还有什么你觉得可以优化的地方？你觉得可以增加什么功能，让这个网站达到世界一流水平？</p>

<h2><span id="word-heading_174"></span><strong>5. 具体操作流程</strong></h2>

<ul>

<li><strong>先定模式与灵感梳理，切忌上来堆砌零散需求</strong></li>

<li>做个人网站时，先切到「设计创意 → 网站设计」，向 WorkBuddy 说清三件事：<strong>做什么内容、给谁看、达到什么目的</strong>，让它反推板块清单，再追问「我这个情况，你觉得还该加哪些板块？」完成规划。</li>

<li>做个人工作台时，可先逛「灵感 → 个人工作台」直接“做同款”，或召唤「工作台搭建师」从 0 到 1 定制单文件 HTML（支持内网/离线运行、零外部依赖）。</li>

<li><strong>一次性立稳骨架，先做最小可用版本（MVP）</strong></li>

<li>将所有核心模块一次性交代清楚生成初版；后续升级需求（如增加模糊搜索、接入定时待办推送、对接微信录入）每次只提一类，保持稳定迭代。</li>

<li><strong>用「局部截图 + 参考图 + 具体动效描述」精修视觉</strong></li>

<li>避免说“再高级一点”“加个动画”等模糊词汇：将不满意的板块截图 + 优秀参考网页截图一并丢给 WorkBuddy；动效要说清<strong>何时触发、怎么动</strong>（例如“页面滚动时各板块逐个渐显上浮”“鼠标悬停作品卡片时轻微浮起”）。</li>

<li><strong>嵌入视频与图片素材</strong></li>

<li>直接把视频或图片拖进对话框，明确说明“插到哪个模块的第几张卡片、带播放按钮与时长、滚动到该位置自动播放”以及显示比例。</li>

<li><strong>画布预览、局部编辑与排错</strong></li>

<li>点击右侧「画布」的<strong>全屏预览</strong>检查交互、排版与视频播放；出现报错时直接粘贴报错信息或控制台截图让 AI 多轮排查。</li>

<li>若仅需微调文案或局部样式，可将 HTML 保存到「资料库」进入编辑模式，直接选中元素输入修改需求。</li>

<li><strong>一键公开分享、手机桌面化与长期托管</strong></li>

<li><strong>一键发布</strong>：点击页面右上角「转发 / 分享 → 复制链接」，即可生成 workbuddy.link 公开访问地址；后续在资料库修改后，点击「分享 → 同步」即可热更新线上内容。</li>

<li><strong>添加到手机桌面</strong>：在手机浏览器打开分享链接，点击浏览器菜单中的<strong>「添加到主屏幕」</strong>，即可像原生 App 一样随时使用工作台。</li>

<li><strong>数据安全与高稳部署避坑提示</strong>：个人工作台务必在提示词中要求接入 localStorage 持久化及 <strong>JSON 导入/导出备份</strong>防止换设备丢数据；若对长期访问速度与自定义域名有更高要求，可将代码同步至 GitHub 通过 GitHub Pages 或自有服务器独立部署。</li>

</ul>

<h2><span id="word-heading_175"></span><strong>6. 实现效果图</strong></h2>

<p><img src="/images/whitepapers/workbuddy-scenarios/fe309298ea6d-image57.png" alt="图 4.1-1：WorkBuddy「代码开发」模式零代码生成的本地知识管理 Web 应用（来源：实践七：零代码制作本地应用.md）" width="2940" height="1642" loading="lazy" decoding="async"></p>

<p><br>图 4.1-1：WorkBuddy「代码开发」模式零代码生成的本地知识管理 Web 应用（来源：实践七：零代码制作本地应用.md）</p>

<p><img src="/images/whitepapers/workbuddy-scenarios/9e5780d0253b-image58.png" alt="图 4.1-2：通过「局部截图 + 参考图」精修后的可发布个人作品集网站封面（来源：手把手教你用WorkBuddy做一个「能发布」的个人网站.md）" width="1080" height="675" loading="lazy" decoding="async"></p>

<p><br>图 4.1-2：通过「局部截图 + 参考图」精修后的可发布个人作品集网站封面（来源：手把手教你用WorkBuddy做一个「能发布」的个人网站.md）</p>

<p><img src="/images/whitepapers/workbuddy-scenarios/947fab8b96cb-image59.jpeg" alt="图 4.1-3：WorkBuddy 工作台模板共创大赛获奖作品「吃了吗您」干饭盲盒工作台（来源：2000+份投稿，一起来看大家把真实需求都搭成了哪些类型的工作台.md）" width="1080" height="1080" loading="lazy" decoding="async"></p>

<p><br>图 4.1-3：WorkBuddy 工作台模板共创大赛获奖作品「吃了吗您」干饭盲盒工作台（来源：2000+份投稿，一起来看大家把真实需求都搭成了哪些类型的工作台.md）</p>
