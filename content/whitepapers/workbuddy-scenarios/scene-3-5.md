<h2><span id="word-heading_142"></span><strong>1. 应用场景与核心痛点</strong></h2>

<ul>

<li><strong>应用场景</strong>：家装装修、工程施工、线下门店、制造业工厂、探店实体等每天产生大量现场实拍照片/视频的行业，将一线实拍素材自动转化为“发给客户看的专业进度日报”以及“朋友圈、小红书、视频号多平台营销内容”。</li>

<li><strong>核心痛点</strong>：</li>

<li><strong>真实好素材躺在相册吃灰</strong>：水电、泥工、防水、木工等节点照片散落在施工、销售、运营不同人的手机里，缺乏统一入口，难以持续产出。</li>

<li><strong>专业工艺不会讲成“客户人话”</strong>：一线人员发朋友圈只会写“今天施工已完成”，无法体现横平竖直、冷热水管分色铺设等专业工艺价值，难以建立客户信任。</li>

<li><strong>多平台重复改写耗时费力</strong>：同一批工地照片，既要写客户群日报，又要改写朋友圈、小红书和抖音文案，运营每天耗时 2~3 小时。</li>

</ul>

<h2><span id="word-heading_143"></span><strong>2. 前期准备</strong></h2>

<ul>

<li><strong>素材中台配置</strong>：注册并安装 <strong>ima 知识库</strong>，在 WorkBuddy 指引下完成 ima 知识库的 API 连接配置，作为每天上传工地实拍照片的统一入口。</li>

<li><strong>创建专属工作空间</strong>：在 WorkBuddy 中新建独立工作空间，集中管理 ima 连接规则、图片视觉分析指令、施工日报字段要求与多平台文案模板。</li>

<li><strong>打通移动端推送</strong>：绑定 <strong>WorkBuddy 微信小程序</strong>，用于接收每日定时生成的日报并一键微信转发给客户。</li>

</ul>

<h2><span id="word-heading_144"></span><strong>3. 大概流程</strong></h2>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>flowchart LR<br>    A[施工人员晚间上传工地实拍图至 ima 知识库] --&gt; B[次日早9点 WorkBuddy 定时任务触发]<br>    B --&gt; C[调用 ima API 自动下载新增图片]<br>    C --&gt; D[AI 视觉识图：判断施工工种/进度/工艺亮点/达标情况]<br>    D --&gt; E[生成通俗专业的客户施工日报]<br>    E --&gt; F[自动推送至 WorkBuddy 微信小程序并转发客户]<br>    D --&gt; G[一图多用：1分钟批量生成朋友圈/小红书营销文案]<br>    G --&gt; H[持续排查修复 Bug 并打包沉淀为可复用 Skill]</p></th></tr></thead><tbody></tbody></table></div>

<h2><span id="word-heading_145"></span><strong>4. 核心提示词指令</strong></h2>

<ul>

<li><strong>指令 1：需求对齐与自动化流程规划（启动阶段）</strong></li>

</ul>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>工地每天产生大量照片和视频，能不能让它们自动变成对客户有用的内容？<br>请先和我确认整个自动化流程：素材从哪里来（如接入 ima 知识库）、输出到哪里、哪一步可以完全自动化，帮我规划一条能长期稳定运行的方案。</p></th></tr></thead><tbody></tbody></table></div>

<ul>

<li><strong>指令 2：工地实拍图 AI 视觉分析与专业施工日报生成</strong></li>

</ul>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>请从 ima 知识库自动下载最新上传的工地照片，进行 AI 视觉分析并生成一份发给客户的施工日报。<br>日报内容必须包含：当前施工工种（如水电改造、防水施工、泥工铺贴等）、工艺与工作亮点、当前工作进度、对应工程标准以及是否符合标准。<br>请结合装修专业知识，把工艺价值用客户听得懂的通俗语言表达出来。</p></th></tr></thead><tbody></tbody></table></div>

<ul>

<li><strong>指令 3：一图多用转化为多平台营销内容与自我排错</strong></li>

</ul>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>基于刚才生成的施工日报和这批工地照片，帮我测试生成 5 条带图和专业工艺分析的营销内容，分别适配微信朋友圈和小红书风格；如果有平台限制做不到的地方请直接告诉我原因。</p></th></tr></thead><tbody></tbody></table></div>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>请帮我全面排查当前这条自动化工作流中的漏洞和报错原因，逐一列出问题清单并协助我逐步修复，直到整条定时任务能够每天稳定跑通。最后请把这套完整流程打包沉淀成一个可复用的 Skill。</p></th></tr></thead><tbody></tbody></table></div>

<h2><span id="word-heading_146"></span><strong>5. 具体操作流程</strong></h2>

<ul>

<li><strong>第一步：先对齐全局，不急着要单条文案</strong>：与 WorkBuddy 明确数据入口、输出终端和自动化边界，避免陷入“每天手动丢图求文案”的低效循环。</li>

<li><strong>第二步：接入 ima 知识库并建专属工作空间</strong>：按 WorkBuddy 指引配置 ima API，此后施工人员只需每天把现场照传进知识库，无需反复调整工作流；所有规则统一收口在专属工作空间中。</li>

<li><strong>第三步：AI 深度识图出专业日报</strong>：触发指令 2，WorkBuddy 不仅识别画面内容，还能自动判断所处施工阶段并用专业又通俗的语言解读工艺细节（如“线路横平竖直，冷热水管采用分色铺设，后续维护更加方便”）。</li>

<li><strong>第四步：配置定时任务与小程序推送</strong>：在电脑端设定每日早上 9:00 定时任务，自动拉取前一晚上传的工地照片，生成日报并推送至 WorkBuddy 微信小程序，打开微信即可直接转发客户群。</li>

<li><strong>第五步：一键裂变多平台营销文案</strong>：同一批实拍图同步产出朋友圈、小红书种草文案（实测 1 分钟生成 5 条带图专业营销内容），实现“一套素材，多次利用”。</li>

<li><strong>第六步：让 AI 自我排查修复 Bug（关键检查点）</strong>：零代码用户遇到脚本报错无需懂技术，直接把报错丢给 WorkBuddy 轮番排查（实战中成功排查修复 8 个关键漏洞），确保工作流不仅能“跑通一次”，更能“每天稳定运行”。</li>

<li><strong>第七步：打包沉淀为企业 Skill 资产</strong>：跑顺后将整条流程封装为标准 Skill，团队其他成员或同行加载后即可直接复用。</li>

</ul>

<h2><span id="word-heading_147"></span><strong>6. 实现效果图</strong></h2>

<p><img src="/images/whitepapers/workbuddy-scenarios/9348668f52e9-image48.jpeg" alt="WorkBuddy应用场景速查手册操作示意图" width="1080" height="6683" loading="lazy" decoding="async"></p>

<p><br>（来源：他用7步搭出AI工作流，把工地照片自动变成营销内容.md）</p>

<p><img src="/images/whitepapers/workbuddy-scenarios/f48a21289579-image49.png" alt="WorkBuddy应用场景速查手册操作示意图" width="1080" height="1046" loading="lazy" decoding="async"></p>

<p><br>（来源：他用7步搭出AI工作流，把工地照片自动变成营销内容.md）</p>

<p><img src="/images/whitepapers/workbuddy-scenarios/2ca0056e6ac3-image50.png" alt="WorkBuddy应用场景速查手册操作示意图" width="1080" height="472" loading="lazy" decoding="async"></p>

<p><br>（来源：他用7步搭出AI工作流，把工地照片自动变成营销内容.md）</p>
