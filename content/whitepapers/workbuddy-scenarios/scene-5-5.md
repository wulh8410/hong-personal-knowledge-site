<h2><span id="word-heading_269"></span><strong>1. 应用场景与核心痛点</strong></h2>

<ul>

<li><strong>问卷搭建高频机械易错</strong>：专业调研团队一年需操盘 70+ 份专项问卷，一份 30 道题的问卷在后台手工复制粘贴需数百次，涉及跳转逻辑、分页、矩阵量表时极易出错且返工成本高。</li>

<li><strong>多源脏数据清洗极其耗时</strong>：从问卷平台导出的原始数据与注册人口学表、城市分级表分散在不同文件，存在 ID 格式不统一、重复作答、8 秒超短无效答卷、专注度检验题错答、城市写法混乱（“北京市/北京/beijing”）及开放题乱填等问题，人工在 Excel 里用 VLOOKUP 和透视表处理常耗费半天以上。</li>

<li><strong>静态图表交付难以深挖洞察</strong>：传统交付依赖 Excel 逐题画图（周期半天至一天），交付给业务方的是“能看不能动”的静态图片，客户无法按城市分级、收入段自由下钻筛选或并列对比差异。</li>

</ul>

<h2><span id="word-heading_270"></span><strong>2. 前期准备</strong></h2>

<ul>

<li><strong>启用连接器</strong>：打开 WorkBuddy → 左侧导航「连接器」安装 <strong>「腾讯问卷 MCP」</strong> → 进入「技能 → 已安装」确认已启用。</li>

<li><strong>准备输入文件</strong>：</li>

<li>建卷阶段：调研主题描述，或已定稿的问卷需求文档（Word / Markdown / PDF）；</li>

<li>数据处理阶段：导出的 注册数据表.csv、问卷数据表.csv 及 城市分级索引表；</li>

<li>搭建可视化平台阶段（仅 0→1 首次需要）：梳理包含分析目标、人群划分、图表口径、筛选条件与页面结构的 Markdown 格式 PRD 文档。</li>

</ul>

<h2><span id="word-heading_271"></span><strong>3. 大概流程</strong></h2>

<ul>

<li><strong>对话一键建卷</strong>：通过 WorkBuddy + 腾讯问卷 MCP，以“给主题自动设计”或“给定稿原样录入”两种模式，自动基于 DSL 在腾讯问卷平台建好问卷并直接返回可投放链接。</li>

<li><strong>原子化 Skills 流水线清洗分析</strong>：将数据处理拆分为 4 个单一职责 Skill——<strong>格式转换 Skill → 多表关联 Skill → 数据清洗 Skill → 统计分析 Skill</strong>，统一 I/O 目录与协议，并进一步封装为带交互界面的数据批处理工具（节省约 60% 数据处理人力）。</li>

<li><strong>零代码搭建可视化看板平台</strong>：首次以结构化 Markdown PRD 让 WorkBuddy 生成交互式数据可视化平台；后续每轮调研只需上传清洗后的标准分析表，即可一键全卷出图、支持顶栏多维筛选、多城市并列对比自动评级与单题深度编辑。</li>

</ul>

<h2><span id="word-heading_272"></span><strong>4. 核心提示词指令</strong></h2>

<ul>

<li><strong>指令 1：极简场景（给主题自动生成探索性问卷）</strong></li>

<li>帮我创建一份「Z世代职场焦虑」调研问卷，覆盖工作满意度、压力来源、应对方式三个维度，目标人群22-35岁白领，预计15题左右，包含1道专注度检验题。</li>

<li><strong>指令 2：精准场景（给定稿文档原样建卷并配置逻辑）</strong></li>

<li>附件是已经定稿的问卷（共 30 题，含完整题干、选项和跳转逻辑），帮我原样录入腾讯问卷平台，题目和选项的措辞不要改动。其中 Q1 是筛选题，选「否」直接结束问卷；Q8-Q12 用矩阵量表呈现；Q15 是开放题。每道题保留原题号，建好后把投放链接发我。</li>

</ul>

<h2><span id="word-heading_273"></span><strong>5. 具体操作流程</strong></h2>

<ul>

<li><strong>两步上手对话建卷</strong>：</li>

<li>在 WorkBuddy 主界面输入框点击右下角「连接器」选中 <strong>腾讯问卷 MCP</strong>；</li>

<li>发送调研主题或附上定稿问卷文档，发出指令后等待 MCP 自动调用腾讯问卷 DSL 完成题目创建与跳转逻辑配置，直接拿到可投放链接；人工只需快速复核并补全 DSL 暂不支持的极少数特殊样式设置。</li>

<li><strong>搭建 4 阶段模块化数据处理 Skills 流水线</strong>：</li>

<li><strong>阶段 1（格式转换 Skill）</strong>：不做业务判断，统一将 CSV 转为标准 .xlsx，分离题号与题干，修复编码乱码与时间格式；</li>

<li><strong>阶段 2（多表关联 Skill）</strong>：按标准化后的 ID 拼接注册人口学表与问卷作答表，自动匹配城市分级索引表，支持多波次回收追加合并；</li>

<li><strong>阶段 3（数据清洗 Skill）</strong>：按固化阈值自动去重、剔除超短时长无效卷、校验专注度题、清洗异常人口学逻辑与无意义开放题字符；</li>

<li><strong>阶段 4（统计分析 Skill）</strong>：自动输出人口学交叉分析、指定题交叉分析及样本加权统计，直接生成带封面、统计表与明细的标准交付表；</li>

<li>将 4 个 Skill 封装为可视化交互工具，既支持全链路一键跑完，也支持单步独立调用。</li>

<li><strong>编写一次性 PRD 生成交互式可视化看板</strong>：</li>

<li>先用 Markdown 写清 6 类核心规范（分析目标、人群口径、图表类型、筛选维度、页面布局、差异评级规则），交给 WorkBuddy 一次生成数据可视化平台，省去反复口语化拉扯；</li>

<li>平台就绪后，每轮调研导入标准分析表即可自动生成全卷 30 题图表：支持顶部搜题、按收入段/城市分级实时切换样本、多列并列对比自动计算百分点差异并给出“较小/中等/较大”评级结论，以及单题切换图表类型、Rebase 与一键下载。</li>

<li><strong>关键检查点与避坑提示</strong>：</li>

<li><strong>Skill 必须原子化拆分且统一 I/O 协议</strong>：切忌把清洗、关联、出表揉进一个巨型 Skill，应保持单一职责，废弃 clean_v2_final_真的最终版 等模糊命名，为每个 Skill 编写含异常处理逻辑的说明文档。</li>

<li><strong>先单元测试再全链路联调</strong>：先用小样本验证每个 Skill 独立输出无误，再串联全链路并与人工标准样本比对校验，确保口径 100% 精准。</li>

</ul>

<h2><span id="word-heading_274"></span><strong>6. 实现效果图</strong></h2>

<p><img src="/images/whitepapers/workbuddy-scenarios/45e7d0e938d4-image87.png" alt="图 5.5-1：将格式转换、多表关联、数据清洗与统计分析 4 个自研 Skill 封装为交互式数据处理工具（来源：问卷调研还在手动做？看腾讯员工如何用WorkBuddy省时间.md）" width="1080" height="872" loading="lazy" decoding="async"></p>

<p><br>图 5.5-1：将格式转换、多表关联、数据清洗与统计分析 4 个自研 Skill 封装为交互式数据处理工具（来源：问卷调研还在手动做？看腾讯员工如何用WorkBuddy省时间.md）</p>

<p><img src="/images/whitepapers/workbuddy-scenarios/f06abf2ed760-image88.png" alt="图 5.5-2：可视化看板支持 30 题全卷自动出图、题目搜索及收入段/城市分级等顶栏实时多维筛选（来源：问卷调研还在手动做？看腾讯员工如何用WorkBuddy省时间.md）" width="1080" height="584" loading="lazy" decoding="async"></p>

<p><br>图 5.5-2：可视化看板支持 30 题全卷自动出图、题目搜索及收入段/城市分级等顶栏实时多维筛选（来源：问卷调研还在手动做？看腾讯员工如何用WorkBuddy省时间.md）</p>

<p><img src="/images/whitepapers/workbuddy-scenarios/c3e5e5027227-image89.png" alt="图 5.5-3：并列展示不同城市统计结果，自动计算各选项百分点差异并输出“较小/中等/较大”评级结论（来源：问卷调研还在手动做？看腾讯员工如何用WorkBuddy省时间.md）" width="1080" height="682" loading="lazy" decoding="async"></p>

<p><br>图 5.5-3：并列展示不同城市统计结果，自动计算各选项百分点差异并输出“较小/中等/较大”评级结论（来源：问卷调研还在手动做？看腾讯员工如何用WorkBuddy省时间.md）</p>
