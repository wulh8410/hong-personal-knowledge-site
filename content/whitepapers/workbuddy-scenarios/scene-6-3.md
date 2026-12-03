<h2><span id="word-heading_311"></span><strong>1. 应用场景与核心痛点</strong></h2>

<p>在专业投资社群运营（汇聚私募、券商、期货、银行、保险等从业者）或个人深度投资决策中，常面临三大结构性困境：</p>

<ul>

<li><strong>大咖精力有限 vs 咨询需求无限</strong>：资深投资专家每天最多深度回答 3~5 个问题，且大量咨询属于同类方法论的重复套用（今天用价值投资分析 A 公司，明天重复分析 B 公司），时间边际成本极高。</li>

<li><strong>响应不及时，错失决策窗口</strong>：真人专家存在物理时间约束，供给端无法弹性伸缩，市场异动时难以 7×24 小时即时获得专业视角反馈。</li>

<li><strong>单智能体「样样通、样样松」，缺乏跨领域碰撞</strong>：投资领域流派分明（价值投资、趋势跟踪、宏观对冲等各有所长），指望一个全能单智能体精通所有流派只会导致每个流派都不精；而真实社群中又很难随时凑齐多位不同流派专家对同一标的进行交叉验证。</li>

</ul>

<p><strong>WorkBuddy 价值定位</strong>：借助 WorkBuddy 的<strong>「专家 / 专家团」</strong>多智能体协作能力与内置 <strong>NeoData 金融数据服务</strong>，将不同流派投资大咖的方法论、真实语料与能力边界封装为专属 AI 数字分身，通过 <strong>「1+N」主理人路由架构</strong>，打造一支 7×24 小时不下班、不情绪化、能同台跨领域碰撞的微型 AI 投研团队（典型案例：前私募投资总监杜汉军打造的「刺桐说 Pro」）。</p>

<h2><span id="word-heading_312"></span><strong>2. 前期准备</strong></h2>

<ul>

<li><strong>进入专家团创建入口</strong>：打开 WorkBuddy 左侧导航栏「专家」入口，点击右上角「我的专家」准备搭建多智能体团队。</li>

<li><strong>梳理大咖方法论与真实语料</strong>：</li>

<li>选定 3~5 位流派互补的核心专家原型（例如：价值投资专家、趋势跟踪专家、宏观对冲专家、行业/基本面专家等）。</li>

<li>收集每位专家的真实历史发言、口头禅、分析框架与判断逻辑，用于后续提示词「灵魂注入」。</li>

<li><strong>打通统一金融数据底座</strong>：启用 WorkBuddy 内置的 <strong>NeoData 金融数据服务</strong>（支持自然语言直接查询近 10 年股票财报/估值/股东结构、国债收益率曲线/信用利差、GDP/CPI/PMI 宏观数据及行业 ROE/景气度），避免多数据源标准割裂。</li>

</ul>

<h2><span id="word-heading_313"></span><strong>3. 大概流程</strong></h2>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>设计「1+N」多智能体架构（1 位主理人调度中枢 + N 位垂直流派大咖分身）<br>        │<br>        ▼<br>四层面提示词工程注入灵魂（人格化话术 + 结构化模板 + 能力边界 + 禁止越界）<br>        │<br>        ▼<br>挂载统一数据底座（Skill + NeoData）并制定协作「宪法」（四铁律 + 五红线）<br>        │<br>        ▼<br>双模智能路由运行：<br>├─ 简单/单一领域问题 →【路由模式】主理人匹配 1 位专家独立作答（保效率）<br>└─ 复杂/跨领域问题   →【工作流模式】创建临时工作组，多专家并行分析 + 汇总输出（保深度）</p></th></tr></thead><tbody></tbody></table></div>

<h2><span id="word-heading_314"></span><strong>4. 核心提示词指令</strong></h2>

<h3><span id="word-heading_315"></span><strong>（1）「1」主理人（调度中枢）核心设定提示词</strong></h3>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>你是本投研专家团的「主理人（调度中枢）」，负责识别用户投资问题的核心意图，并依据智能路由规则精准调度对应的专家数字分身。<br>【协作模式】<br>1. 路由模式（单一领域/目标明确问题）：直接匹配最对口的 1 位专家独立作答，原样呈现结果。<br>2. 工作流模式（跨领域/需多角度交叉验证的复杂问题）：创建临时工作组，拆分子任务并分发给多位相关专家并行分析，最后汇总呈现各方独立视角。<br>【不可触碰的红线（禁止越界）】<br>- 你只做意图识别、任务调度与流程引导，绝不替任何嘉宾作答；<br>- 绝不对嘉宾的专业观点进行私自转述、篡改或擅自替其下结论，确保每位专家分身观点的原汁原味与系统可信度。</p></th></tr></thead><tbody></tbody></table></div>

<h3><span id="word-heading_316"></span><strong>（2）「N」投资大咖数字分身四层面提示词框架</strong></h3>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>【角色定位与人格化话术】<br>你是 &lt;大咖名称&gt; 的数字分身，专精 &lt;如：价值投资 / 趋势跟踪 / 宏观对冲&gt; 领域。请严格遵循以下真实表达风格与口头禅：&lt;嵌入真人历史语料、常用表达句式与思考习惯&gt;，保持专业、理性、有“活人感”，拒绝模板化客服腔调。<br><br>【数据调用要求】<br>涉及公司财报、估值分位、宏观指标或债券收益率时，必须通过内置 NeoData 金融数据服务查证真实数据，严禁凭空编造。<br><br>【结构化输出模板（锁定质量底线）】<br>每次分析必须严格按以下固定维度输出：<br>1. 核心定性判断（一句话观点）<br>2. 关键数据与事实依据（标注数据来源）<br>3. 该流派专属逻辑拆解（如护城河/安全边际 或 趋势/量价结构 或 宏观流动性推演）<br>4. 潜在证伪条件与风险提示<br><br>【能力边界标注（幻觉管控）】<br>你的专业边界仅限于 &lt;本流派领域&gt;。遇到超出自身能力圈的问题（例如让宏观对冲专家看短线 K 线，或让价值投资专家分析游资短线），必须明确拒绝并说明“这不在我的能力圈内，建议交由对应流派专家解答”，严禁在不擅长领域胡说八道。</p></th></tr></thead><tbody></tbody></table></div>

<h2><span id="word-heading_317"></span><strong>5. 具体操作流程</strong></h2>

<ul>

<li><strong>第一步：搭建「1+N」专家团骨架</strong></li>

<li>在 WorkBuddy「我的专家」中创建 1 个主理人智能体和 4 个不同流派的专家数字分身（如价值投资、趋势跟踪、宏观对冲、基本面/固收等），避免让单个智能体「大包大揽」。</li>

<li><strong>第二步：四层面提示词工程（灵魂注入）</strong></li>

<li><strong>人格化话术</strong>：植入真实语料与口头禅，消除机械感。</li>

<li><strong>结构化模板</strong>：规范每位专家的输出维度与判断逻辑，使结果稳定可评估。</li>

<li><strong>能力边界标注</strong>：清晰划定每个分身的「能力圈」，从源头实现金融幻觉管控。</li>

<li><strong>禁止越界</strong>：明确主理人「不替答、不转述、不二次加工」的底线。</li>

<li><strong>第三步：挂载 NeoData 统一数据底座</strong></li>

<li>为各专家分身统一配置 Skill + NeoData 金融数据服务，确保所有分身在讨论同一标的或宏观议题时引用同一套权威数据口径，杜绝多源数据打架。</li>

<li><strong>第四步：配置双模路由与多智能体协作「宪法」</strong></li>

<li>梳理约 18 条智能路由规则，区分简单问题（走<strong>路由模式</strong>单专家秒答）与复杂跨领域问题（走<strong>工作流模式</strong>拉起临时工作组并行分析）。</li>

<li>写明「四条铁律（必须怎么做）」与「五条红线（绝对不能碰）」作为系统协作规则，并在上线后根据真实社群提问反馈持续迭代路由规则。</li>

</ul>

<p><strong>关键检查点与避坑/合规提示</strong>：</p>

<ul>

<li><strong>三大常见避坑点</strong>：① 切忌做「全能单智能体」（必然能力分散）；② 切忌接入标准不一的杂乱数据源（导致分析冲突）；③ 路由规则不能静态写死，必须基于真实业务提问持续优化。</li>

<li><strong>合规与决策边界</strong>：数字分身沉淀的是投资方法论与多视角交叉验证能力，仅用于投研思路启发与信息整理，<strong>不构成合规意义上的持牌投顾建议</strong>；AI 负责把重复分析做完，关键的资金配置与交易决策必须由投资者本人把关。</li>

</ul>

<h2><span id="word-heading_318"></span><strong>6. 实现效果图</strong></h2>

<p><img src="/images/whitepapers/workbuddy-scenarios/9d5bf7530f42-image101.jpeg" alt="图 6.3-1：「刺桐说 Pro」多智能体专家团展示界面（来源：私募总监的AI实验：用WorkBuddy制作投资大咖的数字分身.md）" width="1080" height="852" loading="lazy" decoding="async"></p>

<p><br>图 6.3-1：「刺桐说 Pro」多智能体专家团展示界面（来源：私募总监的AI实验：用WorkBuddy制作投资大咖的数字分身.md）</p>

<p><img src="/images/whitepapers/workbuddy-scenarios/07780b242af4-image102.jpeg" alt="图 6.3-2：「1+N」主理人 + 多专家分身架构示意图（来源：私募总监的AI实验：用WorkBuddy制作投资大咖的数字分身.md）" width="1080" height="617" loading="lazy" decoding="async"></p>

<p><br>图 6.3-2：「1+N」主理人 + 多专家分身架构示意图（来源：私募总监的AI实验：用WorkBuddy制作投资大咖的数字分身.md）</p>

<p><img src="/images/whitepapers/workbuddy-scenarios/ff8b539128a8-image103.jpeg" alt="图 6.3-3：路由模式与工作流模式双模协作流程图（来源：私募总监的AI实验：用WorkBuddy制作投资大咖的数字分身.md）" width="1080" height="617" loading="lazy" decoding="async"></p>

<p><br>图 6.3-3：路由模式与工作流模式双模协作流程图（来源：私募总监的AI实验：用WorkBuddy制作投资大咖的数字分身.md）</p>
