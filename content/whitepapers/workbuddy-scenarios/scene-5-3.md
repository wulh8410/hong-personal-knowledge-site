<h2><span id="word-heading_255"></span><strong>1. 应用场景与核心痛点</strong></h2>

<ul>

<li><strong>海量跨平台账单对账崩溃</strong>：大型快消/电商企业（如上海家化）单是过去 18 个月的 B2C 物流账单就高达 6,000 万行，涵盖天猫、京东、抖音等平台及仓储、操作、快递等七大费用项，远超单个 Excel 100 万行上限，双 11/618 期间表格卡顿打不开；人工用公式对账每月耗费 5~6 人天，且领导、品牌方、财务看数维度不同，反复返工却仍只能报“对/错”，无法下钻归因。</li>

<li><strong>日常财务报销与采购制表极度琐碎</strong>：兼任采购的财务人员每天面临大量纸质/电子火车票报销手动录入、数千行电子元器件型号逐条上网查规格填表、每周固定规格（如 A4 纸 3 列 7 行、带二维码）的物料标签重复排版打印，且个人摸索的效率做法难以快速复制给团队同事。</li>

</ul>

<h2><span id="word-heading_256"></span><strong>2. 前期准备</strong></h2>

<ul>

<li><strong>原始业务数据与脱敏材料</strong>：整理各平台导出的原始账单文件、清晰拍摄且已对身份证号等敏感信息打码的报销凭证照片、待补全的元器件型号 Excel 表格。</li>

<li><strong>工具与 Skill 能力</strong>：WorkBuddy 桌面端（具备多模态识图、内置浏览器自动化检索、Python 脚本自动编写执行及 Skills Creator 技能打包导出能力）。</li>

<li><strong>固化规格清单</strong>：提前明确固定周期任务的输入/输出规格（如标签纸张大小、行列数、单张毫米尺寸、字体字号及二维码生成库要求）。</li>

</ul>

<h2><span id="word-heading_257"></span><strong>3. 大概流程</strong></h2>

<ul>

<li><strong>超大规模账单自动化对账与看板化</strong>：将每月手工对账步骤拆解并自然语言“喂”给 WorkBuddy → 自动生成 Python 批处理脚本跑通千万级历史数据校验 → 封装为专属数据仪表盘 Skill，一键产出可按品牌、平台、费用项自由筛选的交互式 HTML 仪表盘，并将每次发现的异常纠错规则回写进 Skill 持续进化。</li>

<li><strong>财务采购日常四步提效闭环</strong>：多模态拍照识别票据生成 Excel 报销表 → 浏览器自动化逐条检索公开网站补全数千行 Excel 物料分类 → 对话微调生成可打印 HTML 标签页 → 用 Skills Creator 将成功做法打包为 Skill 压缩包，导出共享给全团队一键导入复用。</li>

</ul>

<h2><span id="word-heading_258"></span><strong>4. 核心提示词指令</strong></h2>

<ul>

<li><strong>指令 1：报销凭证拍照识图生成 Excel</strong></li>

<li>帮我把图中六张报销凭证列出表格，内容为：车次 始发站 终到站 时间 金额，然后生成excel表格。<br>（通用版）这些发票图片，请识别车次号、起止站、时间、票价，整理成 Excel。</li>

<li><strong>指令 2：浏览器自动化批量查询补全数千行物料表</strong></li>

<li>元器件列表这个sheet的8-10行按照编码这一列，去立创商城（<a href="https://szlcsc.cn）搜索对应的元器件，并总结他是什么类型的元器件，填写到B、C列" target="_blank" rel="noreferrer">https://szlcsc.cn）搜索对应的元器件，并总结他是什么类型的元器件，填写到B、C列</a>。</li>

<li><strong>指令 3：生成精准规格的可打印 HTML 标签并微调样式</strong></li>

<li>{元器件表格} 帮我根据这个表格的元器件列表sheet，生成一个标签（html格式）的标签，纸张为A4大小，一张有3列7行标签，一张标签70mm*42.4mm，Excel件处.{excel处理skill}，二维码部分使用QRcode.js实现。<br>（细节微调）字体调大一些，编号12pt，类型8pt，品牌、封装、名称6pt。</li>

<li><strong>指令 4：将跑通的流程一键固化为可共享 Skill</strong></li>

<li>{选择skill：Skills Creator} 帮我根据我的打标签需求生成skills，下次我发送表格，就识别内容生成html。</li>

</ul>

<h2><span id="word-heading_259"></span><strong>5. 具体操作流程</strong></h2>

<ul>

<li><strong>上海家化式“千万级账单对账”落地步骤</strong>：</li>

<li>非技术背景的运营/财务人员无需懂代码，只需将原有 Excel 手工清洗、匹配、计算七大费用项的步骤按顺序讲给 WorkBuddy；</li>

<li>让 WorkBuddy 自动编写并串联多个 Python 脚本（如上海家化案例中自动编写 10 个 Python 脚本），突破 Excel 行数限制，跑通全量历史数据并与历史人工结果交叉验证；</li>

<li>进一步生成交互式数据仪表盘与蝴蝶图底表，把过去 4.5~6 人天的月度对账压至 20 分钟以内（月度分析提效 67 倍、仪表盘提效 150 倍）；</li>

<li>将每次业务排查出的异常逻辑和技巧持续写入 Skill，打造越用越懂业务的“数字员工”。</li>

<li><strong>发票报销与批量查数操作步骤</strong>：</li>

<li>将火车票/发票集中拍照，对敏感信息（如身份证号）打码后直接拖入对话，指定提取字段并要求输出 .xlsx 文件，几分钟完成过去半小时的录入工作；</li>

<li>处理几千行物料/客户/竞品补全表时，先用 3~5 行样本测试浏览器自动检索与回填逻辑，确认字段准确无误后再全量批量运行。</li>

<li><strong>周期性制表封装 Skill 与团队共享</strong>：</li>

<li>第一次通过多轮自然语言微调（调整二维码位置、各字段 pt 字号等），将 HTML 标签页打磨至可直接打印的完美状态；</li>

<li>调用 Skills Creator 将输入表格、纸张尺寸、排版规则、二维码库与触发口令打包生成 Skill 压缩包并写入技能目录；</li>

<li>将压缩包发给同事，同事在 WorkBuddy 对话框点击「技能 → 导入技能」即可免配置复用，实现个人经验向团队资产的转化。</li>

<li><strong>关键检查点与避坑提示</strong>：</li>

<li><strong>严禁轻易开放全局删除权限</strong>：实战中曾有用户因授予过高权限导致本地文件被误删，涉及文件清理或批量修改操作时务必做好备份并限制权限边界。</li>

<li><strong>金额与税务数据必须人工终审</strong>：AI 擅长高速录入、批处理计算与格式排版，但涉及资金结算、税务申报、对账差异定性等核心环节，最终必须由财务人员核对确认。</li>

</ul>

<h2><span id="word-heading_260"></span><strong>6. 实现效果图</strong></h2>

<p><img src="/images/whitepapers/workbuddy-scenarios/72ae029859ed-image81.png" alt="图 5.3-1：上海家化用 WorkBuddy 搭建的 B2C 物流对账可视化仪表盘，支持按品牌、平台、费用项自由拆解下钻（来源：WorkBuddy x 上海家化：6000万行账单，交给了一个叫Billy的数字员工.md）" width="1080" height="500" loading="lazy" decoding="async"></p>

<p><br>图 5.3-1：上海家化用 WorkBuddy 搭建的 B2C 物流对账可视化仪表盘，支持按品牌、平台、费用项自由拆解下钻（来源：WorkBuddy x 上海家化：6000万行账单，交给了一个叫Billy的数字员工.md）</p>

<p><img src="/images/whitepapers/workbuddy-scenarios/2f1aace152be-image82.png" alt="图 5.3-2：多模态识图一键提取多张火车票关键信息并生成规范 Excel 报销表（来源：财务兼采购的他，靠WorkBuddy每天省3小时.md）" width="1080" height="550" loading="lazy" decoding="async"></p>

<p><br>图 5.3-2：多模态识图一键提取多张火车票关键信息并生成规范 Excel 报销表（来源：财务兼采购的他，靠WorkBuddy每天省3小时.md）</p>

<p><img src="/images/whitepapers/workbuddy-scenarios/9481a7619fbb-image83.png" alt="图 5.3-3：按 A4 纸 3×7 规格精准排版并带二维码的可打印 HTML 元器件标签，可固化为 Skill 团队共享（来源：财务兼采购的他，靠WorkBuddy每天省3小时.md）" width="1080" height="692" loading="lazy" decoding="async"></p>

<p><br>图 5.3-3：按 A4 纸 3×7 规格精准排版并带二维码的可打印 HTML 元器件标签，可固化为 Skill 团队共享（来源：财务兼采购的他，靠WorkBuddy每天省3小时.md）</p>
