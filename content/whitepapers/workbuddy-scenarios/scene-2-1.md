<h2><span id="word-heading_51"></span><strong>二、个人知识管理与信息聚合</strong></h2>

<p>本章聚焦个人与团队在信息获取、碎片整理、知识沉淀、本地大脑构建与上下文管理五大核心环节中的 WorkBuddy 实战应用场景，帮助用户从“收藏吃灰、重复喂资料”升级为“自动化聚合、人机共创、持续进化”的 AI 原生知识管理体系。</p>

<h2><span id="word-heading_53"></span><strong>1. 应用场景与核心痛点</strong></h2>

<ul>

<li><strong>典型场景</strong>：每日晨间行业早报、AI 大模型与开源技术雷达（GitHub Trending / ArXiv / AIHOT）、竞品与特定公司动态追踪、个人天气与待办综合简报、会前 15 分钟快速背景速览及自媒体选题池自动生成。</li>

<li><strong>核心痛点</strong>：</li>

<li><strong>信息过载与碎片化</strong>：每天要打开五六个 App、网页、公众号和论坛反复刷，耗费大量时间却记不住重点，写日报或同步团队时还得回头翻找原文链接。</li>

<li><strong>重复报道与真假难辨</strong>：同一热点被多渠道反复推送，且混杂传闻和营销稿，人工去重和事实核查成本极高。</li>

<li><strong>通知沦为背景噪音</strong>：缺乏分级筛选与场景化排版，推送内容过长或缺乏“影响判断”，导致没人愿意看。</li>

<li><strong>手动整理难以坚持</strong>：每天固定重复检索、摘要、排版和转发，极易半途而废。</li>

</ul>

<h2><span id="word-heading_54"></span><strong>2. 前期准备</strong></h2>

<ul>

<li><strong>安装并登录 WorkBuddy 客户端</strong>（定时自动化任务需保证电脑及 WorkBuddy 客户端处于运行状态）。</li>

<li><strong>按需安装资讯类 Skill</strong>（在 WorkBuddy 技能页面或通过指令安装）：</li>

<li><strong>新闻热榜</strong>：tencent-news（腾讯新闻，适合国内外热点、早晚报及领域新闻）。</li>

<li><strong>AI 行业动态</strong>：aihot（通过指令安装 <a href="https://aihot.virxact.com/aihot-skill/" target="_blank" rel="noreferrer">https://aihot.virxact.com/aihot-skill/</a>，覆盖模型、产品、论文动态）。</li>

<li><strong>开发者与科研</strong>：GitHub 热门项目、GitHub AI 趋势追踪、ArXiv 论文追踪、博客/RSS 监控。</li>

<li><strong>公众号与事实核查</strong>：wechat-article-search（公众号检索）、多引擎搜索（Tavily / Exa / Perplexity / 元宝搜索标准版）、jiaozhen-factcheck / 鹅厂辟谣助手。</li>

<li><strong>配置推送通道（连接器）</strong>：</li>

<li>如需推送到邮箱，提前在 WorkBuddy「连接器」中完成 <strong>QQ 邮箱</strong>绑定与授权；</li>

<li>如需推送到移动端或团队群，可启用 <strong>WorkBuddy 微信小程序推送</strong>、飞书、企业微信或微信群同步通道。</li>

</ul>

<h2><span id="word-heading_55"></span><strong>3. 大概流程</strong></h2>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>flowchart LR<br>    A[选定订阅源与 Skill] --&gt; B[抓取与多源去重]<br>    B --&gt; C[分类与重要性评分]<br>    C --&gt; D[摘要提炼与事实核查]<br>    D --&gt; E[按用途格式化生成简报]<br>    E --&gt; F[手动测试跑通链路]<br>    F --&gt; G[配置定时自动化推送]<br>    G --&gt; H[持续按自然语言调优规则]</p></th></tr></thead><tbody></tbody></table></div>

<p>核心链路：<strong>安装资讯 Skill 与连接器 → 明确“时间+对象+用途+格式”四要素 → 手动触发验证内容与推送链路 → 固化为每日定时自动化任务 → 按需迭代数据源与风格</strong>。</p>

<h2><span id="word-heading_56"></span><strong>4. 核心提示词指令</strong></h2>

<h3><span id="word-heading_57"></span><strong>（1）30 秒速览与领域/公司深挖（</strong><strong>tencent-news</strong><strong> Skill）</strong></h3>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>帮我整理今天最值得关注的 5 条热点新闻，按重要性排序，每条一句摘要加原文链接。</p></th></tr></thead><tbody></tbody></table></div>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>帮我整理最近一周和智能汽车相关的重点新闻，按新产品、价格动作、竞争态势分类，每类 1 到 2 条，每条附摘要和原文链接，我准备写进周报里。</p></th></tr></thead><tbody></tbody></table></div>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>帮我整理最近一周 OpenAI 的重点动态，每条说明发生了什么，以及为什么值得关注。</p></th></tr></thead><tbody></tbody></table></div>

<h3><span id="word-heading_58"></span><strong>（2）按特定用途一步到位输出（发群 / 会前材料）</strong></h3>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>我15分钟后开会，主题是微信生态最近动态，帮我整理5条以内的简报，每条一句摘要加一句“对会议的参考价值”。</p></th></tr></thead><tbody></tbody></table></div>

<h3><span id="word-heading_59"></span><strong>（3）安装并调用 AIHOT / GitHub 热门项目日报</strong></h3>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>帮我安装这个 skill：<a href="https://aihot.virxact.com/aihot-skill/" target="_blank" rel="noreferrer">https://aihot.virxact.com/aihot-skill/</a></p></th></tr></thead><tbody></tbody></table></div>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>总结今日热点新闻，只关注AI大模型方向</p></th></tr></thead><tbody></tbody></table></div>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>定时每天早上7点返回github热门项目，并输出项目大概简介</p></th></tr></thead><tbody></tbody></table></div>

<h3><span id="word-heading_60"></span><strong>（4）综合资讯简报手动验证与定时推送至 QQ 邮箱</strong></h3>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>请生成今天的资讯简报，包含本地天气、AI 行业动态、重点新闻和我的任务摘要，并发送到我的 QQ 邮箱。</p></th></tr></thead><tbody></tbody></table></div>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>请创建一个定时任务，每天早上 8 点 30 分为我生成资讯简报并发送到 QQ 邮箱，内容包括天气、行业资讯和任务摘要。</p></th></tr></thead><tbody></tbody></table></div>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>帮我创建一个每天早上 9 点执行的自动化任务：整理今天最值得关注的5条热点新闻，再补 3 条 AI 和科技方向的动态，按重要性排序，每条保留一句摘要和原文链接，生成一份晨间新闻速览。</p></th></tr></thead><tbody></tbody></table></div>

<h3><span id="word-heading_61"></span><strong>（5）自然语言迭代个性化规则</strong></h3>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>请把简报改成只发送工作日版本，保留财经资讯和 AI 新闻，并将整体语气调整为简洁专业。</p></th></tr></thead><tbody></tbody></table></div>

<h2><span id="word-heading_62"></span><strong>5. 具体操作流程</strong></h2>

<ul>

<li><strong>接入工具与数据源</strong>：</li>

<li>在 WorkBuddy 中安装目标资讯 Skill（如 tencent-news、aihot、GitHub 热门项目等）；</li>

<li>如需邮件送达，先在左侧连接器完成 QQ 邮箱授权绑定。</li>

<li><strong>用“四要素法”手动试跑</strong>：</li>

<li>提问时明确四要素：<strong>时间范围</strong>（今天/过去 24 小时/最近一周）、<strong>关注对象</strong>（全局热点/特定行业/具体公司）、<strong>输出用途</strong>（个人速览/写周报/发群/会前材料）、<strong>格式要求</strong>（条数上限/摘要/原文链接/分类排序）；</li>

<li>手动发送第一条指令（整体耗时约 2~3 分钟），检查内容筛选质量、链接准确性及邮箱/终端接收是否正常。</li>

<li><strong>固化为定时自动化任务</strong>：</li>

<li>方式 A：直接在对话框用自然语言下达定时任务指令（如“每天早上 8 点 30 分发送至 QQ 邮箱”）；</li>

<li>方式 B：点击左侧导航栏「自动化 / 定时任务」→「添加自动化」（或从内置的「每日 AI 新闻」模板修改），填入固定 Prompt、勾选所需连接器、设定执行频率及是否开启「推送到微信小程序」，确认保存。</li>

<li><strong>按受众分层推送与持续调优</strong>：</li>

<li>在左侧「定时任务」列表统一管理已创建任务；运行几天后，用自然语言动态增删数据源（如增加微博/知乎热榜）、限定仅工作日发送、调整语气风格或增加事实核查步骤。</li>

</ul>

<p><strong>关键检查点与避坑提示</strong>：</p>

<ul>

<li><strong>先手动、后定时</strong>：务必先手动跑通一次完整抓取与推送链路，确认邮箱授权、Skill 权限和排版格式无误后，再开启定时任务。</li>

<li><strong>严格控量防噪音</strong>：每日推送建议控制在 5~8 条核心重点（其余归档），避免长篇大论沦为无人阅读的背景噪音。</li>

<li><strong>连接器权限勾选</strong>：在自动化任务界面配置时，必须勾选对应连接器（如 QQ 邮箱、ima 等），否则定时执行时将因无权限而失败。</li>

<li><strong>重要情报加核查</strong>：面向管理层早报或行业研判时，建议搭配 jiaozhen-factcheck 或多引擎搜索进行二次来源补证，避免将营销稿或传闻当事实。</li>

</ul>

<h2><span id="word-heading_63"></span><strong>6. 实现效果图</strong></h2>

<p><img src="/images/whitepapers/workbuddy-scenarios/cad2ef8a5075-image21.png" alt="WorkBuddy应用场景速查手册操作示意图" width="1080" height="591" loading="lazy" decoding="async"></p>

<p><br>（来源：用 WorkBuddy 实现新闻智能处理 —— tencent-news skill 的高效打开方式.md）</p>

<p><img src="/images/whitepapers/workbuddy-scenarios/f6616f3bbb3f-image22.png" alt="WorkBuddy应用场景速查手册操作示意图" width="1080" height="2408" loading="lazy" decoding="async"></p>

<p><br>（来源：用 WorkBuddy 实现新闻智能处理 —— tencent-news skill 的高效打开方式.md）</p>

<p><img src="/images/whitepapers/workbuddy-scenarios/62c2f9fd2d1e-image23.png" alt="WorkBuddy应用场景速查手册操作示意图" width="1581" height="1998" loading="lazy" decoding="async"></p>

<p><br>（来源：实践五：每日自动推送资讯简报.md）</p>
