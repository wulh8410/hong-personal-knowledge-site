<h2><span id="word-heading_10"></span><strong>1. 应用场景与核心痛点</strong></h2>

<ul>

<li><strong>适用人群与场景</strong>：数据分析师、经营/电商运营、财务对账人员、产品经理及项目管理者；适用于销售/流水账可视化分析、多区域多表合并与财务对账、复杂公式生成与报错排查、以及跨路径可追溯的深度业务复盘。</li>

<li><strong>核心痛点</strong>：</li>

<li><strong>脏数据多、口径混乱</strong>：原始表格常混杂合并单元格、空值、重复订单、日期格式不统一与临时备注，直接让 AI 出图容易得出“看似专业但无业务价值”的图表。</li>

<li><strong>多表合并对账极易出错</strong>：多区域周报/月报汇总时，列名、币种或主键稍有差异就会导致金额对不上，静默删除异常记录会埋下严重业务隐患。</li>

<li><strong>传统线性对话难以追溯推理链路</strong>：在常规 AI 对话框里做多分支数据分析时，看营收又想拉留存和渠道，上下文极易混乱；两周后同事追问结论出处，需要翻十几分钟聊天记录重新拼凑。</li>

</ul>

<h2><span id="word-heading_11"></span><strong>2. 前期准备</strong></h2>

<ul>

<li><strong>WorkBuddy 版本与模式</strong>：最新版 WorkBuddy（短任务可直接选用内置高性价比模型如 HY3，并善用输入框右下角“优化提示词”按钮）。</li>

<li><strong>推荐 Skill</strong>：Excel / XLSX Skill、Excel公式生成 Skill、Office Document Specialist Suite（如需同时输出 Word/PPT 报告）。</li>

<li><strong>本地素材准备</strong>：将待分析的 .xlsx / .csv 数据文件（或多区域分表文件夹如 input/sales）放入工作区；若需搭建自定义节点式分析工具，可准备一份样例业务数据集用于验证交互。</li>

</ul>

<h2><span id="word-heading_12"></span><strong>3. 大概流程</strong></h2>

<p>导入原始表格/多表目录 → 读表诊断（字段字典与脏数据检查） → 明确业务问题与统计口径 → 数据清洗、去重与金额对账 → 公式计算与可视化图表生成 → 进阶：节点式画布多分支交叉分析与溯源复盘</p>

<h2><span id="word-heading_13"></span><strong>4. 核心提示词指令</strong></h2>

<p><strong>① 单表销售数据深度分析与可视化：</strong></p>

<p>请读取 电商销售数据.xlsx，先不要修改原文件。<br>业务问题：分析本月各产品线的销售表现和盈利能力，判断哪些产品线贡献高、哪些利润表现较弱，并识别本月销售过程中的异常波动。<br>请输出：<br>说明数据字段含义，并检查缺失值、重复记录、异常值和字段格式问题；<br>按产品线统计销售额、毛利、毛利率、销售额占比和毛利贡献占比，并进行排名；<br>按日汇总销售额和毛利率，分析本月销售表现的日度变化；如果数据跨度和完整性允许，再补充按周统计；<br>生成柱状图对比各产品线销售额和毛利，生成折线图展示本月每日销售额变化；<br>识别销售额、毛利率或单笔订单金额明显异常的日期或记录，并结合数据说明异常表现，不要在缺少依据时推测业务原因；<br>总结本月表现最好的产品线、需要重点关注的产品线，以及 3 条可直接用于业务复盘的结论。<br>输出 output/sales-analysis.xlsx 和 output/summary.md。<br>要求：保留原始数据，统计过程和公式可追溯；图表标题直接表达主要结论；无法从数据中确认的原因明确标注为待核实，不要自行编造。</p>

<p><strong>② 多表合并、对账与异常清单：</strong></p>

<p>合并 input/sales 中 6 个区域的周销售表。<br>先检查列名、数据类型、日期范围、币种和主键，不一致时停止并列差异。<br>按订单号去重，但保留重复来源；汇总前输出总行数、空值、异常值和重复数。<br>生成 clean-sales.xlsx、exception-list.xlsx 和 reconciliation.md。<br>金额汇总必须与各源表合计对账，差异不为 0 时不生成管理结论。</p>

<p><strong>③ 流水账快速可视化短任务：</strong></p>

<p>帮我可视化这份流水账数据并分析一下。<br>重点关注：</p>

<ul>

<li>每月收支趋势；</li>

<li>支出分类占比；</li>

<li>异常大额支出标注；</li>

<li>给出 3 条可操作的省钱建议。</li>

</ul>

<p><strong>④ 公开数据搜集 + 可视化报告两步法：</strong></p>

<p>第一步：请帮我搜集近 1 年国内 AI 办公工具相关的市场信息，重点关注用户规模、应用场景和代表产品，并整理成结构化数据。<br>第二步：请基于搜集到的数据生成一份可视化分析报告，包含核心结论、关键数据图表、趋势判断和行动建议，适合管理层阅读。</p>

<h2><span id="word-heading_14"></span><strong>5. 具体操作流程</strong></h2>

<ul>

<li><strong>Step 1：导入文件并先做“读表体检”</strong></li>

<li>将 Excel/CSV 拖入 WorkBuddy 对话框或指定工作区路径，要求<strong>不修改原文件</strong>，先输出字段含义、缺失值、重复值、异常值与格式问题清单。</li>

<li><strong>Step 2：定义业务问题与统计口径</strong></li>

<li>切忌只说“帮我分析一下”，必须明确要回答的业务问题、指标口径（如毛利率、ROI）、统计维度（按产品线/按日/按周）以及输出文件格式。</li>

<li><strong>Step 3：执行清洗、公式计算与对账校验</strong></li>

<li>多表合并时，要求先校验列名/币种/主键，不一致即暂停报差异；产出清洗表 clean-sales.xlsx、异常表 exception-list.xlsx 与对账单 reconciliation.md。</li>

<li><strong>人工检查点</strong>：核对输入总量、清洗变化和输出总量是否守恒；金额汇总与各源表合计差异必须为 0，公式需保持可刷新重算，严禁静默删除异常记录。</li>

<li><strong>Step 4：生成结论型图表与复盘报告</strong></li>

<li>生成柱状图、折线图等可视化图表（要求图表标题直接表达结论），并输出文字版复盘摘要；对数据无法证实的原因必须标注“待核实”。</li>

<li><strong>Step 5：进阶玩法——用 WorkBuddy 搭建节点式数分工具（解决多分支溯源）</strong></li>

<li>面对复杂多路径分析，可用 WorkBuddy 快速搭建三栏式「节点式数分工具」（左上对话输入、右侧拓扑画布、左下节点详情）：</li>

<li>用自然语言提问或将对话中关键结论直接拖入画布，生成包含“标题+核心结论+自动匹配图表+字段口径”的独立节点，并按推理依赖自动连线。</li>

<li>勾选画布上两个及以上节点（如“报名人数趋势”+“渠道转化率对比”），在重心弹出的提问框中合并上下文发起交叉分析。</li>

<li>通过拖拽悬停实现“节点分组（子合成）”或“节点融合”，两周后回溯任意结论只需沿连线 10 秒还原完整证据链。</li>

</ul>

<h2><span id="word-heading_15"></span><strong>6. 实现效果图</strong></h2>

<p><img src="/images/whitepapers/workbuddy-scenarios/e6bb0f35bfe6-image3.png" alt="WorkBuddy应用场景速查手册操作示意图" width="2755" height="1192" loading="lazy" decoding="async"></p>

<p><br>图片来源：实践三：数据分析并可视化.md</p>

<p><img src="/images/whitepapers/workbuddy-scenarios/c3b75dbcd02f-image4.png" alt="WorkBuddy应用场景速查手册操作示意图" width="1080" height="539" loading="lazy" decoding="async"></p>

<p><br>图片来源：【腾讯实践】手把手教你用 WorkBuddy 做节点式数分工具.md</p>

<p><img src="/images/whitepapers/workbuddy-scenarios/9e1eea86430b-image5.png" alt="WorkBuddy应用场景速查手册操作示意图" width="896" height="1296" loading="lazy" decoding="async"></p>

<p><br>图片来源：【腾讯实践】手把手教你用 WorkBuddy 做节点式数分工具.md</p>
