<h2><span id="word-heading_65"></span><strong>1. 应用场景与核心痛点</strong></h2>

<ul>

<li><strong>典型场景</strong>：随时闪现的一句话灵感原样入库、定期批量导出与分类微信收藏及公众号文章、激活微信读书书架与划线笔记、量化个人阅读习惯、发现认知盲区，并将整理好的读书卡片一键归档至金山文档（WPS）、Obsidian 或 ima 长期复用。</li>

<li><strong>核心痛点</strong>：</li>

<li><strong>灵感易失真或流失</strong>：突发灵感来不及记录就忘；或者直接扔给普通 AI 后，AI 擅自过度扩写、曲解原意。</li>

<li><strong>“收藏即吃灰”</strong>：微信收藏里攒了成百上千篇文章，真正写作或思考时却根本搜不到、用不上。</li>

<li><strong>阅读数据沉睡在 App 里</strong>：微信读书里积累了大量书架记录、划线和想法，但分散在不同书籍中，人工复制粘贴、调格式、建文档极其繁琐，读过的书很难重新参与当下的思考与写作。</li>

<li><strong>陷入信息茧房</strong>：长期只读熟悉领域的书，难以客观复盘自身知识结构的空白点。</li>

</ul>

<h2><span id="word-heading_66"></span><strong>2. 前期准备</strong></h2>

<ul>

<li><strong>明确个人知识系统的“主版本”分工</strong>：</li>

<li>微信收藏 / 灵感工具作为低摩擦临时收件箱；</li>

<li>金山文档（WPS）/ Obsidian / ima 作为结构化沉淀的长期主版本，避免多头冗余。</li>

<li><strong>安装对应 Skill</strong>：</li>

<li><strong>灵感与微信收藏类</strong>：inspiration-hunter-skill（灵感捕手）、wechat-favorite（微信收藏知识库）、wxpublic-fetch（公众号内容提取）、url-to-obsidian。</li>

<li><strong>微信读书 Skill</strong>：访问 <a href="https://weread.qq.com/r/weread-skills" target="_blank" rel="noreferrer">https://weread.qq.com/r/weread-skills</a> 或在 WorkBuddy 技能中心安装（也可通过指令下载压缩包部署），并获取个人微信读书 <strong>API Key</strong>（路径：扫码登录微信读书 Skill 页面，或打开微信读书 App →「我」→ 右上角 →「微信读书 Skill」复制 wrk-xxxxxxxx 格式的 Key）。</li>

<li><strong>归档落地 Skill</strong>：在 WorkBuddy「技能」中搜索并安装 <strong>金山文档 Skill</strong>（首次调用需按提示在终端运行授权命令完成浏览器登录授权）。</li>

</ul>

<h2><span id="word-heading_67"></span><strong>3. 大概流程</strong></h2>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>flowchart LR<br>    A[多端碎片输入&lt;br/&gt;灵感 / 微信收藏 / 微信读书] --&gt; B[安装并授权对应 Skill&lt;br/&gt;API Key / OAuth]<br>    B --&gt; C[原始信息无损提取&lt;br/&gt;保留原话 / 只读导出]<br>    C --&gt; D[AI 结构化加工&lt;br/&gt;归类提炼 / 习惯量化 / 认知盲区分析]<br>    D --&gt; E[联动金山文档或笔记库&lt;br/&gt;一键沉淀为文档/表格/卡片]</p></th></tr></thead><tbody></tbody></table></div>

<p>核心链路：<strong>安装技能与账号授权 → 无损采集碎片灵感、微信收藏或微信读书划线 → AI 分类整理、量化分析与反推知识盲区 → 串联金山文档 Skill 等落地工具自动归档沉淀</strong>。</p>

<h2><span id="word-heading_68"></span><strong>4. 核心提示词指令</strong></h2>

<h3><span id="word-heading_69"></span><strong>（1）无损捕捉碎片灵感（不扩写、保留原话）</strong></h3>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>把下面内容记入“灵感收件箱”，保留我的原话，不扩写、不评价：“AI 工具真正的门槛不是提示词，而是验收结果。”</p></th></tr></thead><tbody></tbody></table></div>

<h3><span id="word-heading_70"></span><strong>（2）安全处理微信收藏（只读不删）</strong></h3>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>处理本周微信收藏，只读，不删除原收藏。</p></th></tr></thead><tbody></tbody></table></div>

<h3><span id="word-heading_71"></span><strong>（3）安装部署微信读书 Skill</strong></h3>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>下载 <a href="https://cdn.weread.qq.com/skills/weread-skills.zip" target="_blank" rel="noreferrer">https://cdn.weread.qq.com/skills/weread-skills.zip</a> 安装 skill</p></th></tr></thead><tbody></tbody></table></div>

<h3><span id="word-heading_72"></span><strong>（4）量化阅读习惯、整理笔记与发现认知盲区</strong></h3>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>我今年读了哪些书？请按月份、书籍类型和阅读进度整理成表格</p></th></tr></thead><tbody></tbody></table></div>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>把《某本书》的全部划线导出，按主题归类，并提炼 10 条核心观点</p></th></tr></thead><tbody></tbody></table></div>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>把《某本书》的划线全部导出，然后根据这些内容出 5 道题考我，看看我到底读懂了多少</p></th></tr></thead><tbody></tbody></table></div>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>基于我的阅读历史，给我一份认知补全书单，按文学、历史、科技、商业、社会学、哲学分类</p></th></tr></thead><tbody></tbody></table></div>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>结合我近期的对话记录，找出我最需要改进的地方，再从我的微信读书书架里定位到具体书籍和具体章节</p></th></tr></thead><tbody></tbody></table></div>

<h3><span id="word-heading_73"></span><strong>（5）微信读书 × 金山文档 Skill 串联归档</strong></h3>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>/微信读书助手 看看我的笔记</p></th></tr></thead><tbody></tbody></table></div>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>/金山文档 把刚才的笔记整理成文档，放进「读书笔记」文件夹，标题里注明日期。</p></th></tr></thead><tbody></tbody></table></div>

<h2><span id="word-heading_74"></span><strong>5. 具体操作流程</strong></h2>

<ul>

<li><strong>碎片灵感与微信收藏结构化处理</strong>：</li>

<li>安装 inspiration-hunter-skill、wechat-favorite 等技能；</li>

<li>记灵感时明确加上约束条件（“保留原话，不扩写、不评价”），写入 Markdown 收件箱；</li>

<li>每周定期执行微信收藏只读导出与主题分类，将筛选出的高价值文章归入主知识库。</li>

<li><strong>部署并授权微信读书 Skill</strong>：</li>

<li>在 WorkBuddy 新建对话，发送 下载 <a href="https://cdn.weread.qq.com/skills/weread-skills.zip" target="_blank" rel="noreferrer">https://cdn.weread.qq.com/skills/weread-skills.zip</a> 安装 skill（或在技能广场直接安装），等待几分钟部署完成；</li>

<li>扫码登录微信读书获取 API Key（格式如 wrk-xxxxxxxx），直接发给 WorkBuddy 完成配置，或通过环境变量 export WEREAD_API_KEY=你的API_Key 配置；</li>

<li>发送“查看我的微信读书书架”测试连接是否成功。</li>

<li><strong>深度激活个人阅读数据</strong>：</li>

<li><strong>习惯量化</strong>：生成年度书单表、阅读时段分布、连续阅读记录分析；</li>

<li><strong>笔记提炼与自测</strong>：导出指定书籍全部划线，按主题归类、提炼核心观点，甚至让 AI 出题检验理解深度；</li>

<li><strong>认知补全与定向检索</strong>：让 AI 反向分析书架未覆盖的盲区领域，或结合近期对话痛点直接定位书架中对应书籍的具体章节。</li>

<li><strong>串联金山文档 Skill 完成“最后一环”沉淀</strong>：</li>

<li>先用 /微信读书助手 拉取并整理历史划线和笔记；</li>

<li>再调用 /金山文档 指令将内容转为排版清晰的在线文档、表格或演示文稿，并指定归档目录与日期标题；</li>

<li>首次调用金山文档 Skill 时，将对话框自动生成的授权命令复制到终端（macOS 终端 / Windows 命令提示符或 PowerShell）运行，在弹出的浏览器页面完成登录授权后，即可自动写入金山文档。</li>

</ul>

<p><strong>关键检查点与避坑提示</strong>：</p>

<ul>

<li><strong>保护个人 API Key</strong>：微信读书 API Key 相当于账号读取凭证，切勿公开发布或泄露给不可信环境。</li>

<li><strong>明确“只读不删”原则</strong>：处理微信收藏等存量数据时，指令中务必声明“只读，不删除原收藏”，防止误操作丢失原始记录。</li>

<li><strong>克制 AI 的扩写冲动</strong>：记录个人原始灵感时，必须在 Prompt 中明确“不扩写、不评价”，保证后续回看时仍是自己最真实的思考火花。</li>

</ul>

<h2><span id="word-heading_75"></span><strong>6. 实现效果图</strong></h2>

<p><img src="/images/whitepapers/workbuddy-scenarios/380a09516f4d-image24.png" alt="WorkBuddy应用场景速查手册操作示意图" width="1080" height="1223" loading="lazy" decoding="async"></p>

<p><br>（来源：微信读书Skill冲上热搜，快用WorkBuddy体验这热门 skill.md）</p>

<p><img src="/images/whitepapers/workbuddy-scenarios/b51ace742a3f-image25.png" alt="WorkBuddy应用场景速查手册操作示意图" width="1080" height="822" loading="lazy" decoding="async"></p>

<p><br>（来源：微信读书Skill冲上热搜，快用WorkBuddy体验这热门 skill.md）</p>

<p><img src="/images/whitepapers/workbuddy-scenarios/a89bc14d1326-image26.png" alt="WorkBuddy应用场景速查手册操作示意图" width="1080" height="648" loading="lazy" decoding="async"></p>

<p><br>（来源：整理微信读书笔记，试试WorkBuddy+金山文档Skill.md）</p>
