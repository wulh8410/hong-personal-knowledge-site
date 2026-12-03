<h2><span id="word-heading_289"></span><strong>六、金融投研、理财与商业保险</strong></h2>

<h2><span id="word-heading_291"></span><strong>1. 应用场景与核心痛点</strong></h2>

<p>在股票基本面深度研究、大类资产配置以及期货多品种日频跟踪场景中，无论是机构首席分析师还是个人投资者，都面临以下核心痛点：</p>

<ul>

<li><strong>信息过载与人脑带宽瓶颈</strong>：大类资产需同时覆盖股、债、商品、基金及海内外多市场；例如追踪期货交易所 70 多个品种的期限结构（升贴水切换），纯手工过一遍需耗时 3 小时，且全市场一年超 20 万篇研报根本读不完。</li>

<li><strong>手工业式低效投研</strong>：做财报分析、估值模型、历史对标或海外 CPI 预测时，需逐格录数据、手动串接 8 个以上分析环节，换一只标的就得重来，同一时间只能验证一个投资想法，极易错过市场窗口。</li>

<li><strong>AI 数据幻觉与低容错率冲突</strong>：金融投研容错率极低，通用大模型靠训练数据或零散网页猜测 PE、股价与财报数字，容易出现滞后或编造，PE 差一倍就会导致多空结论完全相反。</li>

<li><strong>单视角确认偏误（自嗨）</strong>：个人研究或单一模型容易顺着既有立场强化观点，缺乏制度化的空方逻辑推演与反证机制。</li>

</ul>

<p><strong>WorkBuddy 价值定位</strong>：将 AI 定位为「辅助驾驶」与 7×24 小时研究助理——通过接入<strong>通达信官方 MCP 连接器</strong>打通实时权威数据底座，配合 stock-advisor、a-share-analyst、financial-expert、peers-advisory-group 等 Skill 与定时任务，把「取数 → 技术/基本面分析 → 历史对标 → 专家团抗辩 → 报告排版」变成可复用的自动化流水线，把人的精力真正还给非共识判断与最终拍板。</p>

<h2><span id="word-heading_292"></span><strong>2. 前期准备</strong></h2>

<ul>

<li><strong>客户端与账号</strong>：安装最新版 WorkBuddy 桌面端。</li>

<li><strong>接入权威金融数据源（核心前置步骤）</strong>：</li>

<li>打开 WorkBuddy 左侧「连接器」市场，找到 <strong>通达信</strong>（国内头部金融数据平台官方 MCP，提供 10 大金融工具，覆盖实时行情、财报、量化指标、宏观数据与研报检索），点击连接并完成注册。</li>

<li>如涉及长期研报沉淀与历史对标，同步在连接器中打通 <strong>ima 知识库</strong>，按「大类资产配置」「中观产业分析」等维度建立专属资料合集作为「投研大脑」。</li>

<li><strong>准备核心 Skill 组合</strong>：</li>

<li>stock-advisor：单只股票端到端分析流水线（串联技术面、基本面、交叉验证、私董会与排版）。</li>

<li>a-share-analyst：A 股日常盯盘、技术指标与批量量化选股。</li>

<li>financial-expert：金融数据查询、财务指标、宏观/行业时序与券商研报检索（依赖数据源 MCP）。</li>

<li>peers-advisory-group：四位幕僚多视角交叉辩论（私董会/专家团）。</li>

<li><strong>明确研究五定标</strong>：动手前界定清楚本次研究的<strong>目标</strong>（入观察池还是加减仓）、<strong>标的</strong>、<strong>事实材料边界</strong>（年报/公告为事实，股吧仅为情绪参考）、<strong>研究深度</strong>与<strong>验收标准</strong>（事实与观点分离、数据可溯源）。</li>

</ul>

<h2><span id="word-heading_293"></span><strong>3. 大概流程</strong></h2>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>接入通达信 MCP / ima 知识库（打牢数据底座）<br>        │<br>        ▼<br>┌─────────────────────────────────────────┐<br>│ 日常批量跟踪：定时任务自动跑看板          │<br>│ （盘前早报 / 70+期货期限结构 / 黄金宏观） │<br>└─────────────────────────────────────────┘<br>        │<br>        ▼<br>┌─────────────────────────────────────────┐<br>│ 单标的深研（stock-advisor 五步流水线）    │<br>│ ①技术面双轨验证 → ②基本面与财务扫雷 →    │<br>│ ③多维交叉验证 → ④私董会多空抗辩 →        │<br>│ ⑤杂志风 HTML/PDF 报告或飞书文档交付      │<br>└─────────────────────────────────────────┘<br>        │<br>        ▼<br>人工复核关键数据与领先指标 → 结合自身仓位与风控独立拍板</p></th></tr></thead><tbody></tbody></table></div>

<h2><span id="word-heading_294"></span><strong>4. 核心提示词指令</strong></h2>

<h3><span id="word-heading_295"></span><strong>（1）数据防幻觉前置约束（每次投研任务首句必加）</strong></h3>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>规则要求：本次分析严格基于已接入的金融数据源与知识库资料。如果未取到相应数据，请直接告诉我“未取到”，严禁模拟、猜测或编造一组数据继续往下推导；严格区分【事实 Fact】与【判断 Opinion】，不做买卖点承诺。</p></th></tr></thead><tbody></tbody></table></div>

<h3><span id="word-heading_296"></span><strong>（2）单股技术面 + 财报综合分析（实战递进版）</strong></h3>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>【第一轮：技术面速读】<br>我上传了一只 A 股的 K 线日线图和技术指标图（MACD）。请你作为一位专业的技术分析师，完成以下任务：<br>1. 识别股票信息：这是哪只股票？当前股价大约是多少？<br>2. K 线形态分析：近期呈现什么形态？近 5 日 K 线的具体表现？<br>3. 均线系统分析：MA5/MA10/MA20 的排列状态，最近是否出现金叉或死叉<br>4. MACD 分析：DIF 和 DEA 的位置关系，柱状图趋势，是否出现背离<br>请以表格 + 文字结合的方式输出技术面速读报告。<br><br>【第二轮：结合财报全面评级】<br>我又上传了这只股票的 2025 年三季度报数据和 2025 年全年预增数据。现在请你：<br>1. 先识别截图中的所有财务指标数据<br>2. 结合第一轮的技术面分析，帮我做一次全面的 A 股分析：<br>   - 技术面总评（综合 K 线、均线、MACD、KDJ 给出方向判断）<br>   - 基本面总评（营收增速、盈利能力、估值水平）<br>   - 资金面观察（成交量变化趋势）<br>   - 综合评级：强烈推荐 / 推荐 / 中性 / 谨慎 / 回避<br>3. 给出短期（1-2 周）、中期（1-3 月）的操作建议<br>4. 明确标注关键支撑位和压力位，请按照专业研报的格式输出。</p></th></tr></thead><tbody></tbody></table></div>

<h3><span id="word-heading_297"></span><strong>（3）尽调级 DeepResearch 全家桶提示词（深度个股研究）</strong></h3>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>我需要你帮我完成一份投资者尽职调查报告。目标是对标的 &lt;股票名称/代码&gt; 进行全方位的商业模式、财务质量、行业周期及估值逻辑推演。<br>### Constraints &amp; Standards (研究原则)<br>1. 数据时效性与跨度：财务数据需涵盖过去 3-5 年的趋势（CAGR），估值分位需回溯过去 5-10 年的历史区间。<br>2. 事实底座优先：区分【事实 Fact】与【判断 Opinion】。所有判断必须基于可验证的数据（年报、招股书、监管问询函）。<br>3. 双重验证：必须进行&quot;利润 vs 现金流&quot;的交叉验证，以及&quot;公司 vs 同行&quot;的对比验证。<br>4. 反直觉思考：必须包含&quot;空方逻辑&quot;与&quot;黑天鹅风险&quot;推演，避免确认偏误。<br><br>### Workflow<br>- Phase 1: 商业模式与护城河拆解（业务透视提纯、子公司穿透、定价权/壁垒/天花板）<br>- Phase 2: 行业周期与供需格局（库存/开工率/Capex、领先与滞后指标、CR5 竞争格局）<br>- Phase 3: 财务健康度与质量扫雷（营收/净利 CAGR、ROE 杜邦分析、经营性现金流/净利润含金量测试、扣非净利）<br>- Phase 4: 治理结构与资本配置（增发回购、实控人质押与减持、ROIC 资本配置能力）<br>- Phase 5: 估值逻辑与风险反脆弱（历史 PE/PB 分位、同行对比、反向 DCF 推演隐含增速、空方逻辑与黑天鹅）<br><br>### Output Format<br>按【投资结论摘要（信号灯评级）→ 关键财务数据表 → 5 Phase 深度正文 → 估值仪表盘 → 未来监控与证伪清单 → 引用来源清单】结构化输出。</p></th></tr></thead><tbody></tbody></table></div>

<h3><span id="word-heading_298"></span><strong>（4）私董会多视角抗辩提示词（打破单一视角）</strong></h3>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>我对这只股票还是拿不定主意。现在请帮我启动一场私董会，请四位幕僚来讨论这只股票是否值得投资：<br>- 巴菲特：从价值投资的角度（内在价值、护城河、安全边际）<br>- 马斯克：从科技趋势和颠覆性创新的角度<br>- 比尔·盖茨：从商业模式和行业格局的角度<br>- 乔布斯：从产品力和用户体验的角度<br>讨论要求：<br>1. 每位幕僚先各自发表 3-5 分钟的独立观点；<br>2. 进入交叉质询环节——幕僚之间互相挑战对方观点；<br>3. 最后每人用一句话给出&quot;买入/持有/卖出&quot;的最终建议；<br>4. 你作为私董会主持人，综合四位意见给出分投资者类型的最终执行方案与未来验证节点。<br>请基于前两轮的分析数据并补充最新公告/同行对比数据，让幕僚们&quot;带着数据聊&quot;。</p></th></tr></thead><tbody></tbody></table></div>

<h2><span id="word-heading_299"></span><strong>5. 具体操作流程</strong></h2>

<ul>

<li><strong>第一步：配置通达信 MCP 连接器（3 步打通实时数据）</strong></li>

<li>打开 WorkBuddy → 点击「连接器」→ 下滑找到 <strong>通达信</strong> → 点击连接并完成免费注册授权。</li>

<li>接入后即可用自然语言直接调用通达信 10 大工具，覆盖盘前早报（7:00 AM 隔夜美股/汇率/商品）、集合竞价资金动向（9:35 AM）、盘中扫雷（调公告与研报判断真雷/错杀）及收盘复盘（15:30 PM）。</li>

<li><strong>第二步：搭建多品种日频看板与定时任务（机构级实战）</strong></li>

<li>将分析框架沉淀为 Skill（例如期货期限结构分析逻辑、黄金定价指标美联储利率/非农就业、海外 CPI 能源/食品季节性拆分）。</li>

<li>在 WorkBuddy 中设置<strong>定时任务</strong>（如每天 17:00 自动执行），2~5 分钟内自动拉取 70+ 期货品种期限结构并输出升贴水切换与潜在机会看板，替代原本 3 小时的手工翻阅。</li>

<li><strong>第三步：联动 ima 知识库做「历史对标」分析</strong></li>

<li>将历年研报、复盘文档按大类资产、中观产业分类存入 ima 知识库并接入 WorkBuddy。</li>

<li>发起提问（如「今年十年期国债走势像历史上哪一年？」），WorkBuddy 自动复盘当年收益率曲线，结合货币/财政政策与经济环境，通过散点图对比波动率与回报率，筛选最像年份并一票否决不相似年份，极大降低大模型回答的随机性。</li>

<li><strong>第四步：执行单股 </strong><strong>stock-advisor</strong><strong> 三轮递进深研（以天孚通信 300394 为例）</strong></li>

<li><strong>首次建档</strong>：按引导录入个人风险偏好、投资周期、关注行业与仓位上限。</li>

<li><strong>看图 + 看财报</strong>：上传 K 线/MACD 图与财报截图（或直接输入代码走纯数据流），系统执行「图像识别 + 行情数据双轨验证」，分别给技术面、基本面、估值、资金面打分并加权输出综合评级，避免因高成长掩盖高估值风险。</li>

<li><strong>开私董会抗辩</strong>：调用 peers-advisory-group 联网更新最新财报及同行对比数据，由四位幕僚展开多空交锋，输出分类型（价值/成长/趋势/激进）操作纪律与未来财报验证节点。</li>

<li><strong>一键成稿</strong>：调用排版模块生成杂志风 HTML/PDF 报告或直接同步飞书云文档。</li>

</ul>

<p><strong>关键检查点与金融合规边界提示</strong>：</p>

<ul>

<li><strong>先验数据再看结论</strong>：绝不完全依赖截图 OCR 识别的数字，涉及关键财务指标与估值必须与通达信 MCP 或公告原文交叉核验；若数据冲突，以权威数据源为准并标注差异。</li>

<li><strong>拒绝让 AI 预测买卖点与拐点</strong>：AI 擅长提纯公开信息与一致共识，但行业拐点、价格见底与超额收益（非共识定价）必须由人结合领先指标独立判断。</li>

<li><strong>风险与合规声明</strong>：股市、期货等金融市场有风险，投资需谨慎。上述提示词、Skill、通达信 MCP 与案例分析均仅用于辅助研究与学习交流，<strong>不构成任何投资建议</strong>。历史数据不代表未来收益，最终投资决策、仓位控制及风险须由投资者独立承担。</li>

</ul>

<h2><span id="word-heading_300"></span><strong>6. 实现效果图</strong></h2>

<p><img src="/images/whitepapers/workbuddy-scenarios/4e5d076aac5b-image95.jpeg" alt="图 6.1-1：历史对标分析看板（来源：一位券商首席的AI投研工作流：盯70多个期货品种，每天只要5分钟.md）" width="1080" height="611" loading="lazy" decoding="async"></p>

<p><br>图 6.1-1：历史对标分析看板（来源：一位券商首席的AI投研工作流：盯70多个期货品种，每天只要5分钟.md）</p>

<p><img src="/images/whitepapers/workbuddy-scenarios/33641a7870f1-image96.jpeg" alt="图 6.1-2：专家团决策仪表盘（来源：一位券商首席的AI投研工作流：盯70多个期货品种，每天只要5分钟.md）" width="1080" height="616" loading="lazy" decoding="async"></p>

<p><br>图 6.1-2：专家团决策仪表盘（来源：一位券商首席的AI投研工作流：盯70多个期货品种，每天只要5分钟.md）</p>

<p><img src="/images/whitepapers/workbuddy-scenarios/895c127ff10b-image97.png" alt="图 6.1-3：WorkBuddy 连接器市场配置通达信 MCP 界面（来源：靠谱的金融数据源来了！通达信官方MCP入驻WorkBuddy.md）" width="1080" height="631" loading="lazy" decoding="async"></p>

<p><br>图 6.1-3：WorkBuddy 连接器市场配置通达信 MCP 界面（来源：靠谱的金融数据源来了！通达信官方MCP入驻WorkBuddy.md）</p>
