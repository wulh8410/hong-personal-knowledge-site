<h2><span id="word-heading_128"></span><strong>1. 应用场景与核心痛点</strong></h2>

<ul>

<li><strong>应用场景</strong>：AI 资讯周报、产品更新播报、知识科普、行业分析与产品评测短视频的自动化批量生产，以及针对竞品/行业爆款视频的拉片拆解、口播转录、镜头语言分析与仿拍手册沉淀。</li>

<li><strong>核心痛点</strong>：</li>

<li><strong>单条视频生产链条过长</strong>：从刷热点、定选题、写口播脚本、画分镜、配音、对字幕到剪辑渲染，一个人往往耗时半天甚至一天。</li>

<li><strong>长文硬转口播缺乏镜头感</strong>：简单把文章压缩成朗读稿，缺乏前 3 秒钩子、景别变化、证据画面与情绪停顿。</li>

<li><strong>爆款拉片全靠肉眼硬扒</strong>：逐句听写口播、手动记录每个镜头的景别、运镜、转场和时长极其枯燥，且难形成可复用的拍摄规律反哺自家生产。</li>

</ul>

<h2><span id="word-heading_129"></span><strong>2. 前期准备</strong></h2>

<ul>

<li><strong>在 WorkBuddy 中准备两支 AI 专家团</strong>：</li>

<li><strong>视频生成团队</strong>（4 个专职角色）：主理人/团长「凌导」、信息采集员「灵阅」、内容策划师「灵枢」、视频制作师「灵映」。</li>

<li><strong>爆款视频拆解团队</strong>（3 个专职角色）：团长/总控「阿爆」、音频处理与转录「小凯」、视频理解与镜头裁切「小淼」。</li>

<li><strong>底层工具与技能配置</strong>：</li>

<li>视频渲染引擎：基于 <strong>HyperFrames</strong>（用 HTML 结构化渲染 MP4，集成 CLI 工具链、Azure TTS 配音、Whisper 字幕对齐与转场组件）。</li>

<li>视频下载与拆解 Skill：在 SkillHub 安装零成本技能 tl_video_downloader（支持 Bilibili、YouTube 视频下载、音频与字幕提取），拆解团队底层配置“官方 API → Playwright → yt-dlp”三层降级下载策略，以及 ffmpeg、ASR 语音识别与视频理解 API。</li>

<li>长文转口播可选配：short-video-topic-research、shortvideo-content-factory-cn-v1-zt、seedance-director。</li>

</ul>

<h2><span id="word-heading_130"></span><strong>3. 大概流程</strong></h2>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>flowchart LR<br>    A[爆款视频链接] --&gt; B[爆款拆解团队：三层降级下载]<br>    B --&gt; C[小凯：ffmpeg提音频+ASR转完整文案]<br>    C --&gt; D[小淼：视频理解分析景别/运镜/节奏并切片]<br>    D --&gt; E[沉淀拍摄手册与仿拍规律]<br>    E --&gt; F[视频生成团队：灵阅采集热点去重]<br>    F --&gt; G[灵枢写脚本/分镜/旁白/BGM节奏]<br>    G --&gt; H[人工检查脚本钩子与信息密度]<br>    H --&gt; I[灵映转HTML并调用HyperFrames渲染MP4]<br>    I --&gt; J[人工成片验收与确认发布]<br>    J --&gt; A</p></th></tr></thead><tbody></tbody></table></div>

<h2><span id="word-heading_131"></span><strong>4. 核心提示词指令</strong></h2>

<ul>

<li><strong>指令 1：一句话召唤视频生成团队生产短视频</strong></li>

</ul>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>召唤视频生成团队，制作一条 46 秒 AI 周报短视频。</p></th></tr></thead><tbody></tbody></table></div>

<ul>

<li><strong>指令 2：长文改写为带时间轴与素材清单的 60 秒真人口播脚本</strong></li>

</ul>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>把这篇文章改造成 60 秒真人口播，目标是让第一次使用 WorkBuddy 的人<br>理解“为什么任务简报比一句模糊需求更重要”。<br>输出时间轴表格：时长、景别、画面、口播、屏幕文字、素材来源、转场。<br>前 3 秒必须提出真实问题，不夸大收益；20 秒前展示一次产品过程证据；<br>结尾给一个可以立即尝试的指令，不做虚假互动承诺。<br>同时列出必须实拍、可用产品截图、可由 AI 生成的画面，禁止伪造用户反馈。</p></th></tr></thead><tbody></tbody></table></div>

<ul>

<li><strong>指令 3：零成本下载视频提取音频字幕并做摘要（</strong><strong>tl_video_downloader</strong><strong>）</strong></li>

</ul>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>请帮我下载这个视频的字幕和音频，并在完成后整理一份重点摘要给我。</p></th></tr></thead><tbody></tbody></table></div>

<h2><span id="word-heading_132"></span><strong>5. 具体操作流程</strong></h2>

<ul>

<li><strong>路径 A：爆款视频拆解学习（先学规律）</strong></li>

<li>将目标爆款视频链接交给<strong>爆款视频拆解团队</strong>（或先用 tl_video_downloader 提取音频与字幕）。</li>

<li>团长「阿爆」调度三层降级策略（官方 API / Playwright / yt-dlp）稳定获取视频；「小凯」用 ffmpeg 提取 audio.mp3 并经 ASR 转录完整逐字稿；「小淼」调用视频理解 API 分析景别、运镜、转场、色调、镜头时长并裁切关键片段，输出拆解报告与仿拍建议。</li>

<li><strong>合规边界</strong>：严格遵守平台服务条款与版权法规，拆解仅用于学习镜头语言与节奏规律，严禁直接搬运原视频。</li>

<li><strong>路径 B：一句话召唤视频生成团队（自动成片）</strong></li>

<li>发送指令 1，主理人「凌导」自动拆解任务并调度上下游交接：</li>

<li><strong>热点采集</strong>：信息采集员「灵阅」抓 RSS、搜新闻与社媒，输出包含标题、来源、发布时间、事件时间、原链接与热度线索的结构化摘要。</li>

<li><strong>脚本与分镜</strong>：内容策划师「灵枢」结合拆解学到的爆款节奏，输出脚本、分镜、旁白、转场、素材清单、BGM 与字幕停顿节点。</li>

<li><strong>关键检查点（脚本把关）</strong>：在进入配音渲染前务必人工检查——前 3 秒是否有钩子、46 秒内是否塞入过多信息、旁白事实是否准确、画面是否支撑观点；脚本不过关绝不进入渲染。</li>

<li><strong>自动化渲染</strong>：视频制作师「灵映」将确认后的脚本转为 HTML 工程，调用 HyperFrames 自动完成 Azure TTS 配音、Whisper 字幕对齐、动画转场与 MP4 渲染。</li>

<li><strong>成片验收与发布把关</strong>：</li>

<li>成片不仅要看“能否播放”，必须核对：旁白与字幕是否完全一致、镜头时长是否匹配、字幕是否遮挡主体、BGM 版权是否可用、画面是否避开抖音/视频号/B 站的平台 UI 安全区。</li>

<li><strong>避坑提示</strong>：尽管发布 Agent 可自动生成标题、标签并借助云手机分发至多平台，但默认应关闭全自动直发，必须经人工确认账号、素材与合规边界后再发布。</li>

</ul>

<h2><span id="word-heading_133"></span><strong>6. 实现效果图</strong></h2>

<p><img src="/images/whitepapers/workbuddy-scenarios/d52f66004993-image42.png" alt="WorkBuddy应用场景速查手册操作示意图" width="1080" height="670" loading="lazy" decoding="async"></p>

<p><br>（来源：第 19 章 一句话召唤 AI 视频团队.md）</p>

<p><img src="/images/whitepapers/workbuddy-scenarios/dce4ff4e3e81-image43.png" alt="WorkBuddy应用场景速查手册操作示意图" width="632" height="908" loading="lazy" decoding="async"></p>

<p><br>（来源：第 19 章 一句话召唤 AI 视频团队.md）</p>

<p><img src="/images/whitepapers/workbuddy-scenarios/d616d072abbb-image44.png" alt="WorkBuddy应用场景速查手册操作示意图" width="1920" height="1223" loading="lazy" decoding="async"></p>

<p><br>（来源：tl_video_downloader.md）</p>
