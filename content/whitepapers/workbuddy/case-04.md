<p><strong>提效对比</strong>：传统手动去重、拉透视表、画图写结论约半天 → WorkBuddy 实测约 5–10 分钟<strong>适用岗位</strong>：运营 / 市场 / 销售支持 / 业务分析<strong>核心能力</strong>：Craft 模式 + 本地表格读写与数据分析技能</p>

<h2><span id="word-heading_70"></span><strong>1. 痛点场景</strong></h2>

<p>每周从 ERP 或业务后台导出的销售明细表格式混乱：重复订单、空行、日期格式不统一堆在一起。每次复盘都要先手工清洗半小时，再拉透视表、调柱状图和趋势图、憋业务结论，算错一列公式整张表都得返工。</p>

<h2><span id="word-heading_71"></span><strong>2. 前置准备</strong></h2>

<ul>

<li><strong>工作目录</strong>：将待处理的原始 .xlsx 或 .csv 数据表放入独立工作目录并授权。</li>

<li><strong>运行模式</strong>：使用 Craft 模式，让 WorkBuddy 直接读写本地表格、生成新 Sheet 和可视化图表。</li>

<li><strong>依赖能力</strong>：默认自带数据分析技能；如需更深入的归因口径，可在对话中叠加召唤「数据分析专家」。</li>

</ul>

<h2><span id="word-heading_72"></span><strong>3. 核心指令（可直接复制）</strong></h2>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plain Text<br>请处理当前目录下的《Q3销售原始明细.xlsx》，生成新工作簿《Q3销售复盘汇总.xlsx》，原文件保持不动。要求：<br>1. Sheet1 完整保留原始数据，Sheet2 放清洗后的明细（去除完全重复行、剔除金额为空的无效单、统一日期为 YYYY-MM-DD，并在旁注列说明剔除条数）；<br>2. Sheet3 按“月份 × 区域”双维度透视汇总，所有合计与环比变动率必须使用 Excel 公式生成；<br>3. 基于汇总数据生成区域销售柱状图和月度趋势折线图；<br>4. 在当前目录额外输出《数据洞察简报.md》，用 3 条带具体数字的结论说明增长最好的区域、下滑异常的月份及可能原因。<br></p></th></tr></thead><tbody></tbody></table></div>

<ul>

<li><strong>替换说明</strong>：将 《Q3销售原始明细.xlsx》 和汇总维度（月份 × 区域）替换为你的实际表名与业务字段（如“渠道 × 商品类目”）。</li>

</ul>

<h2><span id="word-heading_73"></span><strong>4. 执行过程与交付物</strong></h2>

<ul>

<li><strong>自动清洗与留痕</strong>：WorkBuddy 扫描原始明细，自动去重、去空、统一日期与数值格式，并记录清洗前后的数据行数差异。</li>

<li><strong>公式汇总与图表生成</strong>：在新建 Excel 工作簿中按维度写入动态汇总公式，自动绘制柱状图与月度趋势图。</li>

<li><strong>可追问的洞察交付</strong>：同步交付带公式的 .xlsx 与《数据洞察简报.md》；若对某项指标存疑，可直接追问“华东区 8 月环比是怎么算出来的”，它会把筛选条件和公式展开讲清，不做黑箱计算。</li>

</ul>

<p>[缺图待补：此处需补充 WorkBuddy 生成的《Q3销售复盘汇总.xlsx》透视公式表、柱状图/趋势折线图及《数据洞察简报.md》实测截图]</p>

<h2><span id="word-heading_74"></span><strong>5. 避坑与进阶提示</strong></h2>

<ul>

<li><strong>避坑</strong>：千万不要让 AI 覆盖原始导出表，也不要接受只填静态死数的汇总表——指令中务必写死“保留原始数据 Sheet + 另存新文件 + 全公式驱动”，后续改原始数字就能自动重算。</li>

<li><strong>进阶</strong>：若每周/每月都要跑同一套分析口径，可直接让 WorkBuddy 把本次清洗规则、公式模板和简报结构沉淀为固定数分 Skill；下月换表只需说“用销售复盘 Skill 跑 10 月数据”即可一键复跑。</li>

</ul>
