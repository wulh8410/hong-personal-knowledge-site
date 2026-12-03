<p><strong>提效对比</strong>：传统手工贴表、改公式、对行号、写结论约 2 小时 → WorkBuddy 实测约 2 分钟<strong>适用岗位</strong>：财务 / 经营分析 / 中小企业管理者<strong>核心能力</strong>：Craft 模式 + 财务报表分析 Skill（动态行号映射 + 指标预警规范）</p>

<h2><span id="word-heading_76"></span><strong>1. 痛点场景</strong></h2>

<p>集团或业务线有 10 家子公司，每家交上来的资产负债表、利润表行数和科目顺序都不一致。传统 Excel 模板强依赖固定行号，换一家公司就得手动贴数据、重对公式行号、重画图表，一份做完两小时还极易引错单元格。</p>

<h2><span id="word-heading_77"></span><strong>2. 前置准备</strong></h2>

<ul>

<li><strong>工作目录</strong>：将各子公司的原始财务报表 .xlsx（含资产负债表、利润表、现金流量表）放入本地工作目录并授权。</li>

<li><strong>运行模式</strong>：使用 Craft 模式，允许 WorkBuddy 调用本地分析脚本直接生成带公式和图表的 Excel 工作簿。</li>

<li><strong>依赖能力</strong>：按第 3 章 3.3.3 节用 Skills Creator 自建专属「财务报表分析 Skill」（目录包含 SKILL.md、scripts/create_template.py、references/row_mapping.md 与 references/financial_ratios.md）；如需快速分析上市公司公开财报，也可直接在「专家·技能·连接器 → 技能」搜索安装 <strong>「一页看懂一家公司」</strong>、「公司价值深度分析【买方十模块】」或 「WJ 的 Excel / WPS 表格自动化工具」搭配使用。</li>

</ul>

<h2><span id="word-heading_78"></span><strong>3. 核心指令（可直接复制）</strong></h2>

<p><strong>日常单家/批量调用指令：</strong></p>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plain Text<br>请调用「财务报表分析」Skill，对当前目录下《子公司3_财务报表.xlsx》执行分析，输出带公式的 Excel 财务分析报告：<br>1. 生成 7 个 Sheet：原始数据、资产结构分析、负债与权益分析、利润结构分析、现金流分析、关键财务指标仪表盘（12 项）、分析结论与管理建议；<br>2. 除原始数据外，所有指标和变动率必须用 Excel 公式驱动，禁止静态死数；<br>3. 按 financial_ratios.md 参考区间自动标记“优良 / 一般 / 预警”，完成后核对营收、净利润与现金流净额是否与源文件一致。<br></p></th></tr></thead><tbody></tbody></table></div>

<ul>

<li><strong>替换说明</strong>：替换目标文件名；批量分析多家时，改为“对当前目录下所有子公司报表逐一执行分析并分别输出”。</li>

</ul>

<h2><span id="word-heading_79"></span><strong>4. 执行过程与交付物</strong></h2>

<ul>

<li><strong>动态科目行号映射</strong>：脚本按 row_mapping.md 关键词逐行匹配科目。即便子公司 1 利润表有 17 行、子公司 3 有 21 行，公式引用也能自动对准正确行号。</li>

</ul>

<p><img src="/images/whitepapers/workbuddy/e6c3788b4ca2-image26.png" alt="WorkBuddy办公实战指南操作示意图" width="818" height="310" loading="lazy" decoding="async"></p>

<p>财务报表分析 Skill 的标准目录与核心规范文件<br></p>

<ul>

<li><strong>生成 7 页公式工作簿与预警</strong>：自动创建 7 个 Sheet，写入联动公式（如变动率 =IF(C4=0,&quot;-&quot;,(B4-C4)/ABS(C4))）与图表，按 4 大维度计算 12 项核心指标（如资产负债率 &gt; 80% 标「预警」）。</li>

</ul>

<p><img src="/images/whitepapers/workbuddy/b872adace2b6-image27.png" alt="WorkBuddy办公实战指南操作示意图" width="1075" height="1000" loading="lazy" decoding="async"></p>

<p>WorkBuddy 自动生成的 7 页财务分析工作簿（含动态公式与数据图表）<br></p>

<ul>

<li><strong>自动交叉核验交付</strong>：生成后自动比对利润表、三大现金流净额及公式行号，确认无误后在本地目录交付可审计 .xlsx 成品。</li>

</ul>

<p><img src="/images/whitepapers/workbuddy/49b90b6d3dff-image28.png" alt="WorkBuddy办公实战指南操作示意图" width="1080" height="370" loading="lazy" decoding="async"></p>

<p>WorkBuddy 生成财报工作簿后的 4 项自动交叉核验清单<br></p>

<h2><span id="word-heading_80"></span><strong>5. 避坑与进阶提示</strong></h2>

<ul>

<li><strong>避坑</strong>：别用临时 Prompt 每次现算财报——版式和口径会飘移且静态死数无法审计。务必把公式、预警阈值和 7 页结构固化进 Skill，保证原始数据完整保留、公式可展开追溯。</li>

<li><strong>进阶</strong>：把 10 家子公司报表放进同一目录，跑完 10 份单表后追加一句“汇总这 10 份工作簿的 12 项核心指标，生成集团横向对比表并标出预警项”，一次交付管理层复盘底稿。</li>

</ul>
