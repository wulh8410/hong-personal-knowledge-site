<h2><span id="word-heading_112"></span><strong>三、内容创作、自媒体运营与视觉设计</strong></h2>

<h2><span id="word-heading_114"></span><strong>1. 应用场景与核心痛点</strong></h2>

<ul>

<li><strong>应用场景</strong>：个人自媒体博主、企业新媒体团队、内容创业者，覆盖微信公众号、小红书、短视频等多平台日常内容策划、选题挖掘、标题打磨、封面制作、合规排版入草稿箱及发布后数据复盘迭代。</li>

<li><strong>核心痛点</strong>：</li>

<li><strong>选题靠拍脑袋</strong>：每天刷热榜仍不知道该写什么，盲目跟热点容易陷入同质化，且忽略“低粉爆款”的选题参考价值。</li>

<li><strong>标题党与正文脱节</strong>：直接让 AI 生成“20 个爆款标题”，往往充满夸大承诺和虚假悬念，读者点进来预期落空，拉低完读率与账号信任度。</li>

<li><strong>多环节割裂与 AI 味重</strong>：从素材整理、大纲、初稿、去 AI 味、违禁词检测、封面制作到公众号排版入草稿箱，全靠人工来回切换工具，且直接生成的文章套话连篇。</li>

<li><strong>发完不复盘，次次从零开始</strong>：人工修改后的终稿经验没有沉淀下来，下一篇 AI 依然会犯同样的风格和结构错误。</li>

</ul>

<h2><span id="word-heading_115"></span><strong>2. 前期准备</strong></h2>

<ul>

<li><strong>明确账号定位与风格样本</strong>：准备一份账号定位说明（目标受众、核心价值、语气风格）及 1~2 篇个人代表性文章作为风格样本（后续写入 style-guide.md 或 Skill 的“文案风格参考”模块）。</li>

<li><strong>按需安装核心 Skill 栈</strong>（来自 SkillHub 或 GitHub 开源库）：</li>

<li><strong>选题与热点层</strong>：gzh-explosive-content-detector（公众号热门文章查询）、xhs-hotnotes（小红书爆款笔记查询）、xhs-comment-insights（小红书评论洞察）、inspiration-hunter-skill（灵感捕手）、viral-topic（跨平台低粉爆款挖掘）。</li>

<li><strong>标题与封面层</strong>：gzh-official-account-title-generator（公众号标题生成与评分）、viral-title（公众号爆款标题）、explosive-cover-generator-gzh（公众号爆款封面生成）、generate-wechat-official-account-images（公众号大小封面与配图）。</li>

<li><strong>审核与排版层</strong>：gzh-prohibited-word（公众号违禁词检测）、unclecheng-reduce-ai-perception-v2（文章去 AI 味）、md-to-wechat（Markdown 排版并推送至公众号草稿箱）。</li>

<li><strong>复盘与流水线层</strong>：skill-article-evolution（公众号写作自我迭代）；进阶用户还可配置“三只虾”自建内容流水线 Skill（xuan-ti-xia 选题虾、wen-an-xia 文案虾、审核虾）。</li>

</ul>

<h2><span id="word-heading_116"></span><strong>3. 大概流程</strong></h2>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>flowchart LR<br>    A[热点/评论/低粉爆款/口水稿] --&gt; B[跨平台选题池与评分看板]<br>    B --&gt; C[事实包与观点大纲]<br>    C --&gt; D[初稿生成与去AI味润色]<br>    D --&gt; E[爆款标题生成与承诺校验]<br>    E --&gt; F[公众号封面与配图生成]<br>    F --&gt; G[违禁词合规体检与排版入草稿箱]<br>    G --&gt; H[人工终审发布]<br>    H --&gt; I[数据回流与终稿对比复盘]<br>    I --&gt; J[沉淀规则至 style-guide.md]<br>    J --&gt; B</p></th></tr></thead><tbody></tbody></table></div>

<h2><span id="word-heading_117"></span><strong>4. 核心提示词指令</strong></h2>

<ul>

<li><strong>指令 1：建立跨平台选题池（不直接写文章）</strong></li>

</ul>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>围绕“AI 办公自动化”建立本周选题池，不直接写文章。<br>分别收集公众号与小红书近 30 天的高互动内容，记录标题、发布日期、<br>核心承诺、内容结构、互动信号和原链接。<br>再从评论中提取：重复问题、反对意见、失败经历和用户原话。<br><br>结合我的账号定位：面向非技术职场人，强调真实流程和结果验收。<br>输出 12 个候选选题，每个包含：目标读者、真实问题、已有内容缺口、<br>我能提供的新证据、适合平台、制作成本和时效性。<br>不要把阅读量高直接解释成选题一定适合我。</p></th></tr></thead><tbody></tbody></table></div>

<ul>

<li><strong>指令 2：基于正文事实生成防“标题党”爆款标题</strong></li>

</ul>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>读取 approved-article.md，只根据正文已经出现的事实生成标题。<br>分别生成：公众号标题 8 个、小红书标题 8 个、短视频开场钩子 5 个。<br><br>每个候选都输出：<br>1. 面向谁；2. 承诺什么；3. 正文哪一段能够兑现；<br>4. 采用的问题/结果/清单/案例/反常识角度；<br>5. 可信度、具体性、平台适配和夸大风险评分。<br><br>删除无法证明的数字、绝对化承诺、虚假稀缺和与正文不一致的结论。<br>不要自动选择最终标题，先让我确认内容承诺。</p></th></tr></thead><tbody></tbody></table></div>

<ul>

<li><strong>指令 3：定制公众号封面 Brief 与防错检查</strong></li>

</ul>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>为文章《收藏不是知识管理，能再次用起来才是》制作公众号封面 brief。<br>目标读者：知识工作者；核心信息：从收藏走向可复用知识流。<br>品牌色：#1677FF、白、黑；禁止紫色渐变、夸张科技光效和虚构产品界面。<br><br>先输出 3 个构图方向，每个包含：主体、层级、封面文案、色彩、留白、<br>大小封面裁切风险和正文对应段落。我确认后再生成图片。<br>生成后检查：文字是否准确、Logo 是否变形、主体是否被小封面裁掉、<br>是否使用未经授权的人物或素材。不要直接上传公众号。</p></th></tr></thead><tbody></tbody></table></div>

<ul>

<li><strong>指令 4：发布前合规检测、去 AI 味与自动排版</strong></li>

</ul>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>检查本次公众号文章是否有违禁词，如有请标记出来，并对每个违禁词给出修改建议。检查整体内容的 AI 味，并降低AI味，最后把文章排版。</p></th></tr></thead><tbody></tbody></table></div>

<ul>

<li><strong>指令 5：发布后复盘与写作规则自我迭代</strong></li>

</ul>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>读取本期内容数据、发布版本和人工修改记录，生成复盘。<br>先陈述数据事实，再列出最多 3 个可验证假设，不把相关性写成因果。<br>把表现按选题、标题、封面、开头、结构、发布时间和渠道拆开。<br>为下轮设计 2 个单变量实验，并说明成功指标和停止条件。<br>将长期有效的修改规则写入 style-guide.md；一次性热点不要写入永久规则。</p></th></tr></thead><tbody></tbody></table></div>

<h2><span id="word-heading_118"></span><strong>5. 具体操作流程</strong></h2>

<ul>

<li><strong>阶段一：热点与低粉爆款选题筛选</strong></li>

<li>发送指令 1，WorkBuddy 自动抓取公众号、小红书高互动内容及评论痛点，输出按“热度、账号匹配度、新增价值、证据充足度、制作成本”评分的选题看板。</li>

<li>起号阶段可配合 viral-topic Skill 专项检索公众号、X、YouTube 最近 7 天的低粉爆款，借鉴其选题切入点（切忌照搬原文）。</li>

<li><strong>阶段二：事实包整理与流水线撰稿</strong></li>

<li>选定主题后，采用“角色拆分 + 流程闭环”思路推进：先由选题环节梳理观点大纲，再由文案环节调用内容创作方法生成初稿并经 Humanizer 去 AI 味，最后进入 6 维度审核（问题不清零不放行）。</li>

<li>也可直接发口水稿或语音转文字给 WorkBuddy，让其提炼核心观点并按 style-guide.md 还原“个人味道”。</li>

<li><strong>阶段三：标题承诺校验与封面制作</strong></li>

<li>发送指令 2 生成多平台候选标题；<strong>关键检查点</strong>：将候选标题单独给不了解正文的人看，核对其预期与正文能否兑现，不一致则坚决弃用。做 A/B 测试时每次仅改动一个主要变量（如“问题式”对比“结果式”）。</li>

<li>发送指令 3 先确认 3 个构图方向 Brief，再生成图片，重点核查小封面裁切安全区与汉字准确性。</li>

<li><strong>阶段四：发布前体检与停在草稿箱</strong></li>

<li>发送指令 4，依次完成违禁词扫描、套话清理和 Markdown 渲染排版，并自动推送至公众号草稿箱。</li>

<li><strong>避坑提示</strong>：自动化流程务必停在草稿箱，严禁未经人工确认直接群发，也不要触碰自动点赞、批量私信、刷评论等平台风控红线；人工须完成事实检查、引用版权确认及手机端预览后再发布。</li>

<li><strong>阶段五：数据复盘与风格库进化</strong></li>

<li>文章发布获得数据反馈后，将 AI 初稿、人工修改终稿及后台数据一同喂给 WorkBuddy，发送指令 5 生成复盘报告，并将长期有效的表达习惯写入 style-guide.md，实现越写越贴合个人风格。</li>

</ul>

<h2><span id="word-heading_119"></span><strong>6. 实现效果图</strong></h2>

<p><img src="/images/whitepapers/workbuddy-scenarios/abbf6dd605e3-image36.png" alt="WorkBuddy应用场景速查手册操作示意图" width="2344" height="1760" loading="lazy" decoding="async"></p>

<p><br>（来源：第 20 章 自媒体不只是靠努力，而是一条增长闭环.md）</p>

<p><img src="/images/whitepapers/workbuddy-scenarios/dfce85895741-image37.png" alt="WorkBuddy应用场景速查手册操作示意图" width="2302" height="1772" loading="lazy" decoding="async"></p>

<p><br>（来源：第 20 章 自媒体不只是靠努力，而是一条增长闭环.md）</p>

<p><img src="/images/whitepapers/workbuddy-scenarios/e58174b954ee-image38.png" alt="WorkBuddy应用场景速查手册操作示意图" width="2316" height="1746" loading="lazy" decoding="async"></p>

<p><br>（来源：第 20 章 自媒体不只是靠努力，而是一条增长闭环.md）</p>
