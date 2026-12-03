<h2><span id="word-heading_215"></span><strong>1. 应用场景与核心痛点</strong></h2>

<ul>

<li><strong>典型应用场景</strong>：</li>

<li><strong>电商竞品与口碑深度调研</strong>：进入已登录的京东等平台，精准核对 ISBN/出版社，自动翻页排查 27 家在售店铺价格与热度、采集最近 50 条读者评论，输出包含 5 个工作表的 Excel 与口碑分析报告（实测约 40 分钟完成，省去人工一上午苦力）。</li>

<li><strong>招聘市场与岗位能力调研</strong>：进入已登录的 BOSS 直聘，批量采集指定城市（如杭州）最近发布的 30 个 AI 运营岗位，整理薪资、学历经验与职责 Excel，并提炼企业最看重的 AI 工具与转型建议。</li>

<li><strong>电商比价与动态网页归档</strong>：大促期间操控 QQ 浏览器搜索“投影仪”按销量整理前 30 名参数生成表格与 HTML 对比页；对必须滚动、点击展开的动态网页自动阅读并截图留档。</li>

<li><strong>核心痛点</strong>：</li>

<li><strong>普通联网搜索进不去“登录后页面”</strong>：电商评论、招聘平台、公众号后台、个人收藏夹、企业内网系统必须登录才能访问。</li>

<li><strong>传统无头浏览器丢失登录态且容易抢鼠标</strong>：普通自动化工具打开全新空白环境没有账号 Cookie，且运行时霸占鼠标导致用户无法并行办公。</li>

<li><strong>人工复制粘贴极其耗时且易出错</strong>：面对几十家店铺、上百条评论或几十个岗位，手动翻页整理效率低且容易漏项、混入同名干扰商品。</li>

</ul>

<h2><span id="word-heading_216"></span><strong>2. 前期准备</strong></h2>

<p>WorkBuddy 提供三种浏览器操控方案，按需选用其一即可：</p>

<ul>

<li><strong>方案 A：内置「浏览器操控」能力（最推荐，开箱即用）</strong></li>

<li>将 WorkBuddy 更新至最新版，进入左下角<strong>「设置 → 智能体 → 浏览器操控」</strong>，直接安装对应浏览器扩展（支持 <strong>QQ 浏览器、Chrome、Edge</strong>）。若无法访问扩展商店，可点击「手动安装」，在浏览器扩展管理页开启「开发者模式」后直接拖入 browser-extension 文件夹。</li>

<li><strong>方案 B：开源 </strong><strong>BrowserSkill</strong><strong>（腾讯开源，适合深度定制与已有登录态接管）</strong></li>

<li>复制官方安装指令发给 WorkBuddy，让它自动读取文档安装 bsk CLI 并配置进技能目录；随后在 Chrome 应用商店（或下载 Release 中的扩展 ZIP 包手动加载）安装并固定 BrowserSkill 扩展图标，确认显示<strong>「已连接」</strong>。</li>

<li><strong>方案 C：SkillHub 零成本 Skill </strong><strong>agent-browser</strong></li>

<li>在技能市场安装 agent-browser，适合公开动态页面的滚动、点击展开、信息抓取与自动截图留档。</li>

<li><strong>账号前置准备</strong>：提前在本地浏览器中登录好目标网站（如京东、BOSS 直聘等），以便 Agent 复用登录态。</li>

</ul>

<h2><span id="word-heading_217"></span><strong>3. 大概流程</strong></h2>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>flowchart LR<br>    A[配置内置浏览器操控扩展 或 BrowserSkill] --&gt; B[在本地浏览器提前登录目标站点]<br>    B --&gt; C[输入包含「浏览器+网址+采集字段+交付格式」的指令]<br>    C --&gt; D[WorkBuddy 打开独立标签页组/窗口后台自动执行]<br>    D --&gt; E{遇到验证码/滑块/支付确认?}<br>    E --&gt;|是| F[AI 主动暂停列出人工清单 → 用户介入后自动接管继续]<br>    E --&gt;|否| G[翻页采集、数据清洗与核验]<br>    F --&gt; G<br>    G --&gt; H[交付多 Sheet Excel / HTML 看板 / 深度分析报告]</p></th></tr></thead><tbody></tbody></table></div>

<h2><span id="word-heading_218"></span><strong>4. 核心提示词指令</strong></h2>

<h3><span id="word-heading_219"></span><strong>（1）京东图书在售店铺与读者评论深度调研（引用 </strong><strong>browser-skill</strong><strong>）</strong></h3>

<p>打开我已经登录的京东，搜索我写的新书《AI一人公司》用AI帮你打通流量、产品、商业闭环，注意确认是清华大学出版社出版的这一本。<br>帮我梳理一下这本书目前在京东上的在售店铺、价格、评价数量和页面能看到的销售热度，再整理最近50条读者评论，看看大家最喜欢什么、最不满意什么、最关心哪些问题。<br>最后给我生成一份Excel和一份完整的读者口碑分析报告，不能确认的数据不要猜，也不要把评价数量直接当成真实销量。</p>

<h3><span id="word-heading_220"></span><strong>（2）BOSS 直聘岗位批量采集与能力模型分析</strong></h3>

<p>打开我已经登录的BOSS直聘，搜索“AI运营”相关岗位，帮我收集杭州最近发布的30个有效岗位。把岗位名称、公司、城市、薪资、经验学历要求、岗位职责和任职要求整理成Excel。<br>最后分析一下，现在企业招聘AI运营时最看重哪些能力、经常要求会哪些AI工具，以及普通运营想转型AI运营最应该补什么。</p>

<h3><span id="word-heading_221"></span><strong>（3）操控 QQ 浏览器电商比价并输出表格与 HTML</strong></h3>

<p>用我电脑里的 QQ 浏览器打开网页，帮我搜索“投影仪”，并按“销量”整理出排名前30的产品，最后整理成表格，需包含“品牌名、价格和产品参数”，同时交付给我HTML文件查看。</p>

<h3><span id="word-heading_222"></span><strong>（4）</strong><strong>agent-browser</strong><strong> 动态页面展开阅读与截图留档</strong></h3>

<p>请打开这个网页，完整阅读需要展开和滚动后才能看到的内容，整理成结构化摘要，并为关键页面截图留档。</p>

<h2><span id="word-heading_223"></span><strong>5. 具体操作流程</strong></h2>

<ul>

<li><strong>完成扩展安装与连通性自检</strong></li>

<li>内置操控：在「设置 → 智能体 → 浏览器操控」点击「前往安装」完成 QQ 浏览器/Chrome/Edge 插件安装。</li>

<li>BrowserSkill：安装完扩展并固定到浏览器右上角确认「已连接」后，回到 WorkBuddy 回复“已安装扩展”，让它完成全项检查；若遇环境异常，直接让 WorkBuddy 自己排查修复。</li>

<li><strong>用“三要素写法”稳定触发浏览器能力</strong></li>

<li><strong>明确浏览器与入口</strong>：写明“用我电脑里的 QQ 浏览器打开……”或直接点击对话框 + → 技能 → browser-skill 显式引用；若模型未自动触发，补一句<strong>“用本地浏览器打开”</strong>即可稳定唤起。</li>

<li><strong>网址/平台 + 明确动作 + 精确字段</strong>：写清排序方式、筛选核验条件（如限定出版社/ISBN 防同名干扰）、采集条数及目标字段。</li>

<li><strong>明确防幻觉约束</strong>：在提示词中加上“不能确认的数据不要猜”“缺失字段保留原状不要自行补全”“不要把评价数当真实销量”。</li>

<li><strong>后台独立窗口执行与人机无缝接力</strong></li>

<li>任务启动后，WorkBuddy 会先列出执行计划，随后在<strong>独立的「WorkBuddy 标签页组」或专属 Agent 窗口</strong>中执行搜索、排序、翻页与详情提取，<strong>不抢占鼠标，也不干扰用户原本的浏览窗口</strong>。</li>

<li>遇到滑块验证、扫码登录、支付或提交确认时，Agent 会主动停下并列出“我能做的 / 需要你做的”清单；用户手动处理完后，Agent 自动接管继续运行。</li>

<li><strong>验收多维交付产物</strong></li>

<li>采集完成后，AI 会自动清洗数据并生成多 Sheet Excel（如数据说明与局限、书目确认、在售店铺、评论明细、口碑分析）及结构化分析报告或可交互 HTML 页面。</li>

<li><strong>避坑提示</strong>：大批量翻页采集（如 27 家店 + 50 条评论）可能耗时 30–40 分钟，期间保持网络畅通与浏览器窗口不被手动关闭即可，无需盯守。</li>

</ul>

<h2><span id="word-heading_224"></span><strong>6. 实现效果图</strong></h2>

<p><img src="/images/whitepapers/workbuddy-scenarios/cedc19e0311b-image69.png" alt="图 4.5-1：Agent Browser 模拟真实用户滚动与点击操作，按步骤读取动态网页内容（来源：Agent Browser.md）" width="3012" height="1918" loading="lazy" decoding="async"></p>

<p><br>图 4.5-1：Agent Browser 模拟真实用户滚动与点击操作，按步骤读取动态网页内容（来源：Agent Browser.md）</p>

<p><img src="/images/whitepapers/workbuddy-scenarios/621d78bba19d-image70.png" alt="图 4.5-2：BrowserSkill 40 分钟自动查完京东 27 家在售店铺与 50 条评论后生成的 5 表 Excel 与口碑报告（来源：用这个Skill接管浏览器干活，40分钟帮我查完27家店和50条评论.md）" width="1080" height="622" loading="lazy" decoding="async"></p>

<p><br>图 4.5-2：BrowserSkill 40 分钟自动查完京东 27 家在售店铺与 50 条评论后生成的 5 表 Excel 与口碑报告（来源：用这个Skill接管浏览器干活，40分钟帮我查完27家店和50条评论.md）</p>

<p><img src="/images/whitepapers/workbuddy-scenarios/a0f0ae78214f-image71.jpeg" alt="图 4.5-3：WorkBuddy 内置操控在 QQ 浏览器独立「WorkBuddy 标签页组」中保留登录态自动比价（来源：教你用 WorkBuddy 快速上手操控 QQ浏览器！.md）" width="1080" height="787" loading="lazy" decoding="async"></p>

<p><br>图 4.5-3：WorkBuddy 内置操控在 QQ 浏览器独立「WorkBuddy 标签页组」中保留登录态自动比价（来源：教你用 WorkBuddy 快速上手操控 QQ浏览器！.md）</p>
