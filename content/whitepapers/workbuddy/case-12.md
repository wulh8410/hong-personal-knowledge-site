<p><strong>提效对比</strong>：传统手工复制录 30 题问卷 + 清洗脏数据 + Excel 逐题画图约半天到 1 天 → WorkBuddy 联调 MCP 与 Skills 自动跑通，实测数据处理环节节省约 60% 人力<strong>适用岗位</strong>：市场调研 / 用户研究 / 运营 / HR 行政<strong>核心能力</strong>：Craft 模式 + 「腾讯问卷 MCP」连接器 + 数据清洗 Skills 流水线</p>

<h2><span id="word-heading_118"></span><strong>1. 痛点场景</strong></h2>

<p>一年做几十份专项调研，一份 30 题的问卷要在后台手工复制粘贴几百次；回收后人口信息表和作答表分在不同 CSV 里，ID 格式对不上、有人 8 秒乱答、城市名写成“北京市/北京/beijing”，光清洗和画静态图表就要搭进大半天。</p>

<h2><span id="word-heading_119"></span><strong>2. 前置准备</strong></h2>

<ul>

<li><strong>工作目录</strong>：新建调研项目文件夹，存放定稿问卷文档、导出的 注册数据表.csv 与 问卷数据表.csv 并授权。</li>

<li><strong>运行模式</strong>：使用 Craft 模式，通过连接器在腾讯问卷平台建卷，并在本地运行多步骤数据清洗与分析。</li>

<li><strong>依赖能力</strong>：在左侧导航「连接器」安装「腾讯问卷 MCP」，进入「技能」→「已安装」确认已启用；对话时点击输入框左下角「+」→「连接器」，打开「腾讯问卷」开关（配置方法见第 3 章 3.3 节）。</li>

</ul>

<h2><span id="word-heading_120"></span><strong>3. 核心指令（可直接复制）</strong></h2>

<p><strong>第 1 步（对话直接建卷并拿投放链接）：</strong></p>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plain Text<br>附件是定稿问卷《AI工具使用调研_30题.docx》（含完整题干、选项与跳转逻辑）。请通过「腾讯问卷」MCP 原样录入平台，不要改动题目措辞：<br>1. Q1 为筛选题，选“否”直接结束问卷；<br>2. Q8–Q12 用矩阵量表呈现，Q15 为开放题；<br>3. 保留原题号，建好后直接返回可投放的问卷链接。<br></p></th></tr></thead><tbody></tbody></table></div>

<p><strong>第 2 步（回收脏数据自动格式转换、关联与清洗）：</strong></p>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plain Text<br>处理当前目录下的《注册数据表.csv》和《问卷数据表.csv》，执行三步清洗并输出《调研清洗汇总.xlsx》：<br>1. 转为标准 Excel，修复编码乱码并统一两张表的 ID 格式；<br>2. 按 ID 关联人口学字段，剔除同 ID 重复提交、答题时长不足 15 秒及专注度检验题未按要求作答的记录；<br>3. 将城市名统一标准化（如“北京市/beijing”统一为“北京”），清理开放题“无/111”等无效字符，并在独立 Sheet 列出剔除明细。<br></p></th></tr></thead><tbody></tbody></table></div>

<ul>

<li><strong>替换说明</strong>：如果是探索性摸底还没写题，第 1 步可直接给主题（如“创建一份 15 题左右的员工培训满意度调研，含 1 道专注度检验题”）。</li>

</ul>

<h2><span id="word-heading_121"></span><strong>4. 执行过程与交付物</strong></h2>

<ul>

<li><strong>免后台直接建卷</strong>：开启「腾讯问卷」连接器发出指令，WorkBuddy 解析题目与跳转逻辑并在平台生成问卷，回传投放链接。</li>

</ul>

<p><img src="/images/whitepapers/workbuddy/0d05f012be40-image39.png" alt="WorkBuddy办公实战指南操作示意图" width="1080" height="580" loading="lazy" decoding="async"></p>

<p>在 WorkBuddy 输入框左下角「+」→「连接器」中开启「腾讯问卷」MCP<br></p>

<p>[缺图待补：此处需补充腾讯问卷 MCP 建卷完成后返回可投放链接的实测截图]</p>

<ul>

<li><strong>多阶段清洗流水线</strong>：按“格式转换 → 多表关联 → 规则清洗 → 统计分析”跑完脏数据，输出干净 Excel 与剔除记录。</li>

</ul>

<p><img src="/images/whitepapers/workbuddy/3bfcd7f0d2a4-image40.png" alt="WorkBuddy办公实战指南操作示意图" width="1400" height="500" loading="lazy" decoding="async"></p>

<p>WorkBuddy 调研数据处理 4 阶段 Skills 流水线示意图<br></p>

<ul>

<li><strong>输出统计与交互看板</strong>：基于清洗后数据生成分维度交叉统计表，支持进一步搭成可筛选城市/人群的交互看板。</li>

</ul>

<h2><span id="word-heading_122"></span><strong>5. 避坑与进阶提示</strong></h2>

<ul>

<li><strong>避坑</strong>：腾讯问卷 MCP 依赖平台 DSL 能力，凡是复杂自定义样式或特殊逻辑，建卷后务必点开返回链接人工预览测试一遍，再正式投放。</li>

<li><strong>进阶</strong>：把“格式转换、多表关联、规则清洗、统计分析”拆成 4 个职责单一的 Skill 固化下来，后续每期调研直接复用同一条流水线，全团队共享清洗口径。</li>

</ul>
