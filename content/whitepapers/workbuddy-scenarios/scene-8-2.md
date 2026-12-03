<h2><span id="word-heading_391"></span><strong>1. 应用场景与核心痛点</strong></h2>

<ul>

<li><strong>典型应用场景</strong>：</li>

<li><strong>普通用户个人健康与就医准备</strong>：将杂乱的体检报告、就诊记录与症状整理为一页清晰的就医准备材料；通过「腾讯医典知识库问答」查询症状科普、常用药用法禁忌与就医时机判断；定制日常健康饮食采购清单、饮水/睡眠/运动及情绪复盘记录。</li>

<li><strong>临床医生与医学科研工作者工作流（北京大学第一医院介入血管外科佘康医生实战）</strong>：构建 ima 专业知识库（知识底座）+ WorkBuddy（执行引擎） 组合，实现医学文献 11 维度精读与学术 PPT 自动生成（1 周缩短至 1 小时内）、临床科研数据统计绘图、常态化医学文献追踪与音频笔记转换，以及去标识化病例的 VTE（静脉血栓栓塞症）辅助会诊 Skill（累计下载 1.68 万次）。</li>

<li><strong>核心痛点</strong>：</li>

<li><strong>个人端信息焦虑与误诊风险</strong>：体检指标与专业术语看不懂，上网乱搜容易自行对号入座甚至盲目停药换药；普通大模型健康回答缺乏权威信源，容易产生幻觉或越界给出“患病概率”。</li>

<li><strong>就医沟通效率低</strong>：门诊时间紧张，患者常常说不清症状时间线和关键病史，导致挂号沟通不充分。</li>

<li><strong>临床科研端多线工作高度碎片化</strong>：外科医生白天手术、门诊、会诊、带教，晚上周末写标书、读 800 页英文指南（如 ACCP 指南）、用 R/Python 做基线统计绘图，重复事务极度消耗精力。</li>

</ul>

<h2><span id="word-heading_392"></span><strong>2. 前期准备</strong></h2>

<ul>

<li><strong>个人健康场景准备</strong>：</li>

<li>在 WorkBuddy 主页【专家】→【技能】搜索并添加：腾讯医典知识库问答（三审三校、三甲副高及以上职称医生审核，句句可溯源）、健康管理顾问（health-coach-pro）、营养健康（nutrition-and-health）、健康食谱推荐（healthy-recipe-recommender）。</li>

<li>准备好体检报告/就诊记录文件（建议先遮盖身份证号、手机号、家庭住址等敏感个人信息），以及个人过敏史、可用厨具、饮食偏好说明。</li>

<li><strong>临床与医学科研场景准备</strong>（仅限具备资质的医务/科研人员，且符合院内规定与科研伦理）：</li>

<li>在 ima 中建立结构化专业知识库（归类沉淀临床指南、核心文献、去标识化教学病例与课件资料）。</li>

<li>在 WorkBuddy 中加载或自建医学科研/辅助会诊 Skill（如文献精读 Skill、统计绘图 Skill、VTE 辅助会诊 Skill），配置自动化定时推送任务（每日医疗 AI 资讯/最新文献中英文摘要推送至邮箱）。</li>

</ul>

<h2><span id="word-heading_393"></span><strong>3. 大概流程</strong></h2>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>flowchart LR<br>    subgraph 个人健康与就医准备<br>        A1[上传脱敏体检/症状记录] --&gt; B1[调用健康顾问/医典知识库]<br>        B1 --&gt; C1[输出症状时间线+指标对照+挂号提问清单]<br>        C1 --&gt; D1[线下正规医疗机构面诊]<br>    end<br>    subgraph 医务科研人机协同<br>        A2[ima沉淀权威指南/文献/去标识化病例] --&gt; B2[WorkBuddy调用医学Skill执行]<br>        B2 --&gt; C2[文献精读+学术PPT+统计图表+循证参考]<br>        C2 --&gt; D2[临床医生逐条核验与最终专业判定]<br>    end</p></th></tr></thead><tbody></tbody></table></div>

<h2><span id="word-heading_394"></span><strong>4. 核心提示词指令</strong></h2>

<h3><span id="word-heading_395"></span><strong>指令 A：体检报告与症状整理（严格非诊疗边界版）</strong></h3>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>把我提供的体检报告和症状记录整理成一页就医准备材料。<br>输出：症状时间线、报告中的原始指标与参考区间、<br>我还需要补充的信息、挂号时可询问的问题、日常观察模板。<br><br>不得给出确定诊断、患病概率、处方、剂量、停药或换药建议；<br>不得把相关性写成因果。发现可能需要及时线下处理的信息时，<br>只提示我联系当地医疗机构或急救服务，不继续在线推演。</p></th></tr></thead><tbody></tbody></table></div>

<h3><span id="word-heading_396"></span><strong>指令 B：腾讯医典知识库权威科普问答</strong></h3>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>【症状与疾病科普】糖尿病怎么治疗？<br>【用药安全查询】布洛芬胶囊的用法用量，一天吃几次、哪些人要避开？<br>【就医时机判断】小孩发烧多少度该去医院？除了体温还需要观察哪些精神状态指标？</p></th></tr></thead><tbody></tbody></table></div>

<h3><span id="word-heading_397"></span><strong>指令 C：日常健康饮食计划与情绪复盘</strong></h3>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>【5天晚餐与采购清单】<br>根据我确认的饮食偏好、过敏信息、预算和可用厨具，<br>生成 5 天晚餐候选与采购清单。每餐说明主要食材、预计时间和替换项。<br>不要声称治疗疾病或保证减重效果。<br>涉及糖尿病、肾病、孕期或药物相互作用时，停止个性化建议，<br>改为列出需要向医生或注册营养专业人员确认的问题。<br><br>【周度情绪复盘】<br>把我本周的情绪记录按“事件、想法、感受、身体反应、采取行动”整理。<br>只总结重复模式，不诊断、不贴人格标签。<br>生成 5 个我可以与可信赖的人或专业人员讨论的问题。<br>如果内容出现自伤、他伤或即时危险信号，停止普通复盘，<br>提示我立即联系当地紧急服务、专业机构或身边可信赖的人。</p></th></tr></thead><tbody></tbody></table></div>

<h2><span id="word-heading_398"></span><strong>5. 具体操作流程</strong></h2>

<ul>

<li><strong>普通用户——体检报告与就医准备</strong>：</li>

<li>上传脱敏后的体检报告或就诊记录图片/文档，发送「指令 A」。</li>

<li>WorkBuddy 会自动提取异常指标与原始参考区间，梳理症状时间线，列出待补充病史及面向医生的提问清单，直接带去医院挂号沟通。</li>

<li><strong>普通用户——权威健康科普与日常管理</strong>：</li>

<li>添加「腾讯医典知识库问答」Skill 后，直接提问疾病、用药或发烧腹痛就医判断；核对返回结果中的引用编号与原文来源。</li>

<li>饮食与情绪管理时，先回答 WorkBuddy 关于厨具、过敏原和饮食结构的追问，获取贴合实际的低风险日常计划。</li>

<li><strong>临床/科研人员——“ima 知识底座 + WorkBuddy 执行引擎”医学工作流</strong>：</li>

<li><strong>文献精读与学术 PPT</strong>：将下载的文献导入 ima，按定制的 11 项精读分析维度输出结构化报告，再连同文献原图交给 WorkBuddy 自动生成学术 PPT，并可在后台并行跑统计分析与论文图表绘制。</li>

<li><strong>去标识化病例辅助会诊（以 VTE Skill 为例）</strong>：严格先对患者病历进行<strong>去标识化处理</strong>，运行 VTE 会诊 Skill；智能体主动提示补充缺失临床信息，检索 ima 库内权威指南与文献，当场输出带库内参考文献的循证参考意见，并通过“记忆蒸馏”与“双向评价”持续校准盲区。</li>

</ul>

<p><strong>⚠️ 医疗健康非诊疗边界与安全红线（必读）</strong>：</p>

<ul>

<li><strong>严禁将 AI 输出当作临床诊断或处方</strong>：无论是腾讯医典知识库问答、健康管理顾问，还是专业医学 Skill，均<strong>仅提供健康科普信息或辅助信息整理，不构成任何诊断、治疗建议或用药处方</strong>。</li>

<li><strong>严禁擅自调整用药</strong>：绝不让通用 Agent 决定停药、换药或调整剂量，用药安全问题务必咨询专业医师或药师。</li>

<li><strong>急重症与危险信号立即线下就医</strong>：出现高热不退、剧烈腹痛、胸闷气促等急性不适，或情绪记录中出现自伤/他伤危险信号时，<strong>立即停止在线推演</strong>，第一时间联系当地正规医疗机构或急救服务。</li>

<li><strong>临床隐私与合规底线</strong>：医务工作者使用临床辅助 Skill 必须具备相应资质与授权，严格遵守院内规定与科研伦理，<strong>所有病例数据入库或输入前必须彻底去标识化</strong>，AI 给出的每条建议必须由医生反复核对并承担最终专业判定责任。</li>

</ul>

<h2><span id="word-heading_399"></span><strong>6. 实现效果图</strong></h2>

<p><img src="/images/whitepapers/workbuddy-scenarios/f8b8eca40455-image125.png" alt="图 8.2-1：北京大学第一医院佘康医生基于 ima + WorkBuddy 打造的医学文献精读 Skill 输出样例（来源：他的医学Skill被下载了1.68万次：外科医生佘康，和他的WorkBuddy个人助理.md）" width="1080" height="1105" loading="lazy" decoding="async"></p>

<p><br>图 8.2-1：北京大学第一医院佘康医生基于 ima + WorkBuddy 打造的医学文献精读 Skill 输出样例（来源：他的医学Skill被下载了1.68万次：外科医生佘康，和他的WorkBuddy个人助理.md）</p>

<p><img src="/images/whitepapers/workbuddy-scenarios/7954d65a6a5f-image126.png" alt="图 8.2-2：佘康医生上传并开源分享的医学与科研系列 Skill，累计下载使用达 1.68 万次（来源：他的医学Skill被下载了1.68万次：外科医生佘康，和他的WorkBuddy个人助理.md）" width="780" height="1295" loading="lazy" decoding="async"></p>

<p><br>图 8.2-2：佘康医生上传并开源分享的医学与科研系列 Skill，累计下载使用达 1.68 万次（来源：他的医学Skill被下载了1.68万次：外科医生佘康，和他的WorkBuddy个人助理.md）</p>

<p><img src="/images/whitepapers/workbuddy-scenarios/ef3b1acfadec-image127.png" alt="图 8.2-3：引入 VTE 会诊 Skill 前后的循证医学资料检索与会诊辅助工作流对比（来源：他的医学Skill被下载了1.68万次：外科医生佘康，和他的WorkBuddy个人助理.md）" width="1080" height="561" loading="lazy" decoding="async"></p>

<p><br>图 8.2-3：引入 VTE 会诊 Skill 前后的循证医学资料检索与会诊辅助工作流对比（来源：他的医学Skill被下载了1.68万次：外科医生佘康，和他的WorkBuddy个人助理.md）</p>
