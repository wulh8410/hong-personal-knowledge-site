<p><strong>提效对比</strong>：传统人工登录网页逐店翻查、复制整理约 1 天 → WorkBuddy 实测 40 分钟查完 27 家店 + 50 条评论并输出 5 页 Excel 报告<strong>适用岗位</strong>：市场调研 / 电商运营 / 招聘分析 / 产品调研<strong>核心能力</strong>：Craft 模式 + BrowserSkill（腾讯开源浏览器自动化 Skill）</p>

<h2><span id="word-heading_106"></span><strong>1. 痛点场景</strong></h2>

<p>调研京东在售店铺和买家差评、分析 BOSS 直聘竞品岗位薪资，这些网页均需登录后才能查看。普通联网搜索抓不到登录态页面，只能手动开浏览器一页页点进去翻、一条条复制进 Excel，一次调研动辄耗掉一整天。</p>

<h2><span id="word-heading_107"></span><strong>2. 前置准备</strong></h2>

<ul>

<li><strong>工作目录</strong>：新建本地调研目录（如 竞品调研/）并授权，存放导出的 Excel 与分析报告。</li>

<li><strong>运行模式</strong>：使用 Craft 模式，允许 WorkBuddy 调用本地浏览器扩展操作网页并写出文件。</li>

<li><strong>依赖能力</strong>：提前安装腾讯开源 BrowserSkill（含 bsk CLI 与 Chrome 扩展，图标显示“已连接”，安装见第 3 章 3.3 节）。新建任务后，先点击输入框「+」→「技能」→ 勾选「browser-skill」再发指令，并确保本地 Chrome 已登录目标网站账号。</li>

</ul>

<h2><span id="word-heading_108"></span><strong>3. 核心指令（可直接复制）</strong></h2>

<p><strong>电商店铺与评论口碑调研：</strong></p>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plain Text<br>请调用 browser-skill 执行以下调研并输出到当前目录：<br>1. 在已登录的京东网页搜索《AI一人公司》，按书名、作者及“清华大学出版社”锁定目标图书，排除其他同名书与无关套装；<br>2. 采集在售店铺列表（店铺名称、售价、促销信息）及最新 50 条真实读者评论（评分、时间、正文）；<br>3. 去重后生成多工作表《京东店铺与口碑调研.xlsx》，并另出《读者口碑分析报告.docx》，总结高频好评点、吐槽点与改进建议；<br>4. 不能确认的字段直接标注“页面未显示”，严禁编造或把评价数量直接当成真实销量。<br></p></th></tr></thead><tbody></tbody></table></div>

<ul>

<li><strong>替换说明</strong>：可替换为其他平台与关键词（例如“进入 BOSS 直聘，采集杭州近 30 个 AI 运营岗位名称、公司、薪资、经验要求与职责，导出 Excel 并分析高频技能”）。</li>

</ul>

<h2><span id="word-heading_109"></span><strong>4. 执行过程与交付物</strong></h2>

<ul>

<li><strong>独立窗口复用登录态</strong>：调用后自动新开带“Agent 正在控制”提示的浏览器窗口，直接复用已有登录态，不抢占鼠标和当前工作窗口。</li>

</ul>

<p><img src="/images/whitepapers/workbuddy/9858db451311-image35.png" alt="WorkBuddy办公实战指南操作示意图" width="1080" height="717" loading="lazy" decoding="async"></p>

<p>BrowserSkill 打开独立 Agent 窗口接管已登录京东页面执行采集<br></p>

<ul>

<li><strong>自动搜索、翻页与采集</strong>：Agent 在后台自动搜索、进店详情页并连续翻页抓评，期间你可照常使用电脑。</li>

<li><strong>交付多 Sheet 表格与报告</strong>：约 40 分钟后，本地目录交付含 5 个工作表的 Excel（数据说明与局限、书目确认、在售店铺、读者评论、口碑分析）及一份完整的读者口碑分析报告（.docx 或 .md）。</li>

</ul>

<p><img src="/images/whitepapers/workbuddy/621d78bba19d-image36.png" alt="WorkBuddy办公实战指南操作示意图" width="1080" height="622" loading="lazy" decoding="async"></p>

<p>40 分钟自动采集 27 家店铺与 50 条评论后生成的 Excel 与分析报告<br></p>

<h2><span id="word-heading_110"></span><strong>5. 避坑与进阶提示</strong></h2>

<ul>

<li><strong>避坑</strong>：遇到扫码登录、滑块验证码或风控弹窗时，BrowserSkill 会暂停等待人工介入；切勿强行高频并发抓上千页，人工过完验证后在对话框回复“继续”即可。</li>

<li><strong>进阶</strong>：同类登录态重复操作（如查招聘薪资、整理公众号后台数据、定时巡检后台列表）均可把网址和字段固化成指令模板，直接替代人工翻页抄数。</li>

</ul>
