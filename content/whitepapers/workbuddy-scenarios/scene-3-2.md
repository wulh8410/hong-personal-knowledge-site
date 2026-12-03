<h2><span id="word-heading_121"></span><strong>1. 应用场景与核心痛点</strong></h2>

<ul>

<li><strong>应用场景</strong>：小红书博主及内容矩阵运营（长文转竖版图文卡片、封面制作与发布前体检），以及“超级个体/一人公司（OPC）”式全链路增长运营（每日行业与竞品洞察日报、多平台广告投放分析、日常创意素材批量生产、企微私域用户反馈整理与经验复利）。</li>

<li><strong>核心痛点</strong>：</li>

<li><strong>小红书搬运水土不服</strong>：直接把公众号长文截短加 Emoji 铺成九张图，封面缺乏钩子、第二页没承接、尾页无行动引导，移动端字号拥挤难读。</li>

<li><strong>多平台增长琐事淹没核心决策</strong>：一人管广告投放、活动策划、私域群聊和数据分析时，每天光切后台、翻群聊、导表格、追资讯就耗掉大半天，无暇思考增长策略。</li>

<li><strong>AI 生图品牌资产失真 &amp; 经验无法沉淀</strong>：纯 AI 生成广告素材容易画歪品牌 Logo 和吉祥物；且各环节踩过的坑和跑赢的打法留在个人脑子里，无法跨场景复用。</li>

</ul>

<h2><span id="word-heading_122"></span><strong>2. 前期准备</strong></h2>

<ul>

<li><strong>小红书专项 Skill 准备</strong>：在 SkillHub 安装 xiaohongshu-cover（小红书封面图制作）、any2xiaohongshu（结构化内容渲染为竖版长图/卡片）、xhs-ops-copilot（小红书运营副驾，负责发布前体检与复盘）。</li>

<li><strong>增长运营“拆活-蒸馏-装脑”准备</strong>：</li>

<li><strong>认知层</strong>：引入行业资讯专家能力（如 AIHOT 日报），叠加自定义竞品清单、场景关键词与自家产品视角，封装为 workbuddy-growth-briefing 技能并配置每日定时任务。</li>

<li><strong>执行层</strong>：将主流广告平台（腾讯、Google、百度、360、Bing）接口或企业微信会话存档 API、公司内部数据平台封装为 MCP / 专职 Skill；精修海报与品牌宣发图可配合腾讯创意智能体 Miora。</li>

<li><strong>记忆中枢</strong>：在工作区创建共享记忆文件 运营经验库.md，设定“开工前先读、收工后必写”两条规则。</li>

</ul>

<h2><span id="word-heading_123"></span><strong>3. 大概流程</strong></h2>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>flowchart LR<br>    A[小红书：长文事实包提取] --&gt; B[设计8页滑动节奏与逐页线框]<br>    B --&gt; C[调用封面与长图Skill渲染卡片]<br>    C --&gt; D[手机端可读性校验与发布体检]<br>    E[增长运营：认知洞察日报] --&gt; F[获客：对话式投放+AI背景/代码合成素材]<br>    F --&gt; G[转化：SOP出方案+0代码落地页]<br>    G --&gt; H[留存：企微会话存档自动出用反日周报]<br>    H --&gt; I[数据复盘写回 运营经验库.md]<br>    I --&gt; E</p></th></tr></thead><tbody></tbody></table></div>

<h2><span id="word-heading_124"></span><strong>4. 核心提示词指令</strong></h2>

<ul>

<li><strong>指令 1：长文重构为 8 页高互动小红书图文（先线框后出图）</strong></li>

</ul>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>把 approved-article.md 改造成 8 页小红书图文，不新增事实。<br>第 1 页只表达一个承诺；第 2 页写读者正在经历的问题；<br>第 3-6 页每页只讲一个动作并给一个例子；第 7 页写常见误区；<br>第 8 页给可保存的检查清单。<br>先返回逐页文案、视觉层级和预计字数，我确认后再调用封面与长图 Skill。</p></th></tr></thead><tbody></tbody></table></div>

<ul>

<li><strong>指令 2：小红书种草笔记快速生成（官方实践模板）</strong></li>

</ul>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>请根据我提供的产品卖点，帮我写 3 个适合小红书发布的选题，并为其中 1 个选题生成标题、正文、话题标签和封面文案，语气自然、真实、适合种草场景。</p></th></tr></thead><tbody></tbody></table></div>

<ul>

<li><strong>指令 3：每日自动化增长洞察 HTML 日报（增长运营认知层）</strong></li>

</ul>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>请使用 workbuddy-growth-briefing 技能，生成今天的 WorkBuddy 增长洞察日报。<br><br>完整执行以下步骤：<br>1. 拉取 AI HOT 今日日报导语（lead.title + lead.leadParagraph + sections 结构）<br>2. 拉取最近 7 天日报归档做趋势对比（持续热点/新兴话题/消退话题）<br>3. 拉取最近 24 小时精选动态（mode=selected, take=50）<br>4. 竞品关键词搜索（国内：xxx；海外：xxxx）<br>5. 场景关键词搜索（Agent/智能体/MCP/RAG/知识库/代码生成/Copilot/多模态/图像生成/视频生成）<br>6. 去重 + 按框架分类（竞品动态/技术风向/市场信号/商业化参考）<br>7. 增长洞察提炼（机会点+紧迫度+运营动作+商业化建议）<br>8. 生成 HTML 日报文件<br><br>HTML 日报结构（按阅读优先级）：<br>1. 今日全景 = AI 圈概览 + 核心判断高亮卡片（最大机会/最紧迫威胁/立即行动）<br>2. 本周趋势（7日对比 + 时间线可视化）<br>3. TOP 3 必看 / 4. 竞品动态 / 5. 技术风向 / 6. 市场信号 / 7. 商业化机会<br>8. Action Items 汇总表 / 9. 全量资讯索引（按五大版块）<br><br>核心判断卡片必须视觉突出（渐变背景+白字+大号），第一眼就能看到。<br>每条资讯必须保留原文链接。时间转北京时间+人话格式。<br>Action Items 必须具体到“明天就能启动”的粒度，不说废话。<br>所有 API 调用必须带 User-Agent header，串行调用，sleep 0.2s 间隔。<br>输出文件保存到当前工作目录。</p></th></tr></thead><tbody></tbody></table></div>

<h2><span id="word-heading_125"></span><strong>5. 具体操作流程</strong></h2>

<ul>

<li><strong>小红书图文全链路实操</strong>：</li>

<li><strong>事实包降噪</strong>：从长文中抽出不带平台语气的纯事实包，仅聚焦 1 个核心问题，砍掉无关支线。</li>

<li><strong>先审线框再出图</strong>：发送指令 1，按“封面承诺 → 问题共鸣 → 单页单动作+示例 → 常见误区 → 可保存清单”的滑动节奏审核逐页字数与层级，确认无误后再调用 xiaohongshu-cover 与 any2xiaohongshu 渲染竖版卡片。</li>

<li><strong>移动端验收</strong>：在真实手机宽度下检查字号、断行与边距，逐一核对标题、正文、标签与图片中的数字及专有名词。</li>

<li><strong>多平台增长运营“专人专职”落地</strong>：</li>

<li><strong>认知层（每日洞察）</strong>：通过定时任务运行指令 3，每天早上自动收到带核心判断卡片与可执行 Action Items 的 HTML 增长日报。</li>

<li><strong>获客层（对话投放 + 品牌零误差出图）</strong>：通过封装好的广告平台 MCP 直接对话调价与止损（如“品牌词出价提 10%”“ROI 低于 1.5 的计划全停”）；批量产出日常广告素材时，采用<strong>“AI 生图仅画场景背景 + 代码精确合成品牌 Logo 与吉祥物”</strong>的组合方案，兼顾批量效率与品牌零误差；高质感品牌宣发与小红书/跨界精修图则交由 Miora 处理。</li>

<li><strong>转化与留存层</strong>：将活动 SOP、法务条款、风控 Checklist 喂给 WorkBuddy 快速产出方案与 0 代码活动页（遵循“分步聚焦、一次只做一件事”防指令污染）；通过企微会话存档 Skill 自动产出 P0 止血日报与高频痛点周报，顺手提炼用户好评 UGC 作为口碑素材。</li>

<li><strong>记忆中枢飞轮复利（避坑与进阶）</strong>：</li>

<li>在各专职 Skill 中写入铁律：<strong>开工前先读 </strong><strong>运营经验库.md</strong>（查历史高 CTR 标题、避坑关键词），<strong>收工后必写有效结论</strong>（不记流水账，只记可复用判断）。</li>

<li><strong>边界提醒</strong>：切忌试图用一个“全能 Agent”包揽所有运营活（指令过多会导致打架与质量下滑）；同时，情感温度打磨、跨部门利益对齐与最终拍板收敛必须由人掌舵。</li>

</ul>

<h2><span id="word-heading_126"></span><strong>6. 实现效果图</strong></h2>

<p><img src="/images/whitepapers/workbuddy-scenarios/a787ee4b0a12-image39.png" alt="WorkBuddy应用场景速查手册操作示意图" width="2336" height="1568" loading="lazy" decoding="async"></p>

<p><br>（来源：第 20 章 自媒体不只是靠努力，而是一条增长闭环.md）</p>

<p><img src="/images/whitepapers/workbuddy-scenarios/20b7ec145f73-image40.png" alt="WorkBuddy应用场景速查手册操作示意图" width="1080" height="753" loading="lazy" decoding="async"></p>

<p><br>（来源：WorkBuddy增长运营的AI工作流实践.md）</p>

<p><img src="/images/whitepapers/workbuddy-scenarios/5cadaa6b4a14-image41.png" alt="WorkBuddy应用场景速查手册操作示意图" width="1080" height="752" loading="lazy" decoding="async"></p>

<p><br>（来源：WorkBuddy增长运营的AI工作流实践.md）</p>
