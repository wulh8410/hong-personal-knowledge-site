<p><strong>提效对比</strong>：传统逐份翻看数十上百份简历并准备面试题约半天 → WorkBuddy 实测约 5–10 分钟<strong>适用岗位</strong>：HR / 用人部门负责人 / 业务主管<strong>核心能力</strong>：Craft 模式 + 本地简历批处理（可选「QQ 邮箱」连接器）</p>

<h2><span id="word-heading_94"></span><strong>1. 痛点场景</strong></h2>

<p>招聘高峰期，邮箱和本地文件夹里一次涌进几十上百份 PDF、Word 简历，格式五花八门。一份份点开对着 JD 筛半天，看到后面眼睛发花容易漏掉好苗子；好不容易约了面试，还得临时逐个憋针对性提问。</p>

<h2><span id="word-heading_95"></span><strong>2. 前置准备</strong></h2>

<ul>

<li><strong>工作目录</strong>：将待筛选简历统一放入本地文件夹（如桌面【简历】），并把 岗位JD.docx（或 .md）放在同一目录完成授权。</li>

<li><strong>运行模式</strong>：使用 Craft 模式，批量解析全部简历并在本地输出汇总报告与面试方案。</li>

<li><strong>依赖能力</strong>：本地筛选默认自带；如需直接从收件箱拉取简历附件，先在连接器中绑定「QQ 邮箱」（配置见第 3 章 3.3 节）。</li>

</ul>

<h2><span id="word-heading_96"></span><strong>3. 核心指令（可直接复制）</strong></h2>

<p><strong>第 1 步（批量初筛、打分与排序）：</strong></p>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plain Text<br>读取当前目录的《岗位JD.docx》及【简历】文件夹内全部 Word、PDF 简历，按任职要求初筛并生成《简历初筛汇总报告.md》（同时导出 .xlsx 表格）：<br>1. 统计总简历数、符合要求与不符合要求人数；<br>2. 按“专业技能、项目经验、加分项”打分（满分 100）并从高到低排序；<br>3. 为每位候选人写出 2 条核心亮点和 1–2 条面试需核实疑点；<br>4. 单独列出 Top 5 推荐约面名单。<br></p></th></tr></thead><tbody></tbody></table></div>

<p><strong>第 2 步（为 Top 候选人定制面试题）：</strong></p>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plain Text<br>基于刚才的筛选报告，为排名前 3 的候选人各设计 5 道针对性面试题，深挖其项目实操细节与疑点；同时整理该岗位可复用的标准化面试题库，保存为《面试问题与题库.md》。<br></p></th></tr></thead><tbody></tbody></table></div>

<ul>

<li><strong>替换说明</strong>：若需直接读邮箱，把第 1 步开头改为“通过「QQ 邮箱」连接器读取收件箱近 7 天带简历附件的邮件，下载到本地并按以下要求筛选”。</li>

</ul>

<h2><span id="word-heading_97"></span><strong>4. 执行过程与交付物</strong></h2>

<ul>

<li><strong>批量解析与统计</strong>：WorkBuddy 遍历所有 Word/PDF 简历，提取学历、工作年限、核心项目与技能标签。</li>

<li><strong>打分排序与亮点标出</strong>：对照 JD 逐一评分，输出合格统计及候选人优劣势对比报告。</li>

</ul>

<p><img src="/images/whitepapers/workbuddy/c2192998cc04-image31.png" alt="WorkBuddy办公实战指南操作示意图" width="1080" height="805" loading="lazy" decoding="async"></p>

<p>WorkBuddy 从邮箱抓取 19 份简历并按岗位 JD 生成汇总评估报告示例<br></p>

<ul>

<li><strong>输出定制面试方案</strong>：结合 Top 候选人背景输出针对性面试题与标准题库，面完后还可喂入面试记录直接生成面评。</li>

</ul>

<p><img src="/images/whitepapers/workbuddy/1a71aa3d1307-image32.png" alt="WorkBuddy办公实战指南操作示意图" width="1080" height="805" loading="lazy" decoding="async"></p>

<p>基于筛选报告自动生成的候选人针对性面试题与标准题库<br></p>

<h2><span id="word-heading_98"></span><strong>5. 避坑与进阶提示</strong></h2>

<ul>

<li><strong>避坑</strong>：简历含候选人隐私，务必全程使用本地文件夹处理；不要盲信总分，需人工抽查边缘候选人。另外，单次超过 50 份 PDF 简历时，建议拆成每批 20–30 份分批跑完再合并汇总表，避免上下文过长导致漏读。</li>

<li><strong>进阶</strong>：可直接打开「探索」广场，选用「候选人面试评估报告」「新人入职引导」等精选案例一键套用，替换岗位信息即可复用。</li>

</ul>
