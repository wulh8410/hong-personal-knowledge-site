<h2><span id="word-heading_135"></span><strong>1. 应用场景与核心痛点</strong></h2>

<ul>

<li><strong>应用场景</strong>：自媒体/运营做单张海报、公众号封面、小红书配图与风格统一的系列活动图；产品经理/独立开发者做多页面 APP/微信小程序原型并一键转应用代码；跨境与国内电商团队备战黑五/双十一大促（从 SKU 清洗选品到全套海报、多渠道尺寸延展、详情页与短视频）；以及商业级主题海报、3D 盲盒潮玩 IP 设定与品牌宣传片制作。</li>

<li><strong>核心痛点</strong>：</li>

<li><strong>专业软件门槛高，传统 AI 生图不可编辑</strong>：PS/Figma 学不会，普通文生图出的是“死位图”，改一个字或挪一下元素就得整张重抽卡，浪费大量 Token。</li>

<li><strong>系列图风格飘忽、AI 味重</strong>：模型天然向“平均值”靠拢，每次生图风格不统一，充斥廉价渐变、伪文字、错乱 Logo 和多余装饰。</li>

<li><strong>电商大促多 SKU 多尺寸物料耗时巨大</strong>：10 个主推品 × 3 个投放渠道（1:1 / 9:16 / 16:9）加上 5 屏详情页和短视频，人工套版极易出错且排期漫长。</li>

</ul>

<h2><span id="word-heading_136"></span><strong>2. 前期准备</strong></h2>

<ul>

<li><strong>入口切换</strong>：在 WorkBuddy 新建任务时选择<strong>「设计创意模式」</strong>（内嵌无限画布与顶部场景胶囊：视觉海报、网站、UI 设计、设计系统等），或在主页对话框上方点击<strong>「生图生视频」</strong>调用腾讯创意智能体 <strong>Miora</strong>（官网 <a href="https://miora.design/" target="_blank" rel="noreferrer">https://miora.design/</a>）。</li>

<li><strong>准备“四件帮手”提升出图精准度</strong>：</li>

<li><strong>内置模板与风格</strong>：直接选用顶部胶囊的 Prompt 骨架和预设设计风格（复古画报、极简、像素风等）。</li>

<li><strong>参考图</strong>：准备风格、排版或配色参考图（上传时须明确说明参考哪一维度）。</li>

<li><strong>设计规范 </strong><strong>design.md</strong>：写明配色（主色/辅助色/禁用色）、字体字号、风格调性与<strong>禁忌项</strong>（如禁止 Emoji、斜体、Logo 变形、安全区锁定）；写不出来可直接让 WorkBuddy 聊完生成。</li>

<li><strong>专业设计 Skill</strong>：在技能市场安装「UIUX 设计大师」或从开源合集（如 design-skills、director-skills）导入万圣节高级配色 Skill、3D 盲盒设定图 Skill、品牌宣传片策划 Skill。</li>

<li><strong>电商大促物料准备</strong>：店铺原始 SKU 毛坯表格、产品实拍白底图。</li>

</ul>

<h2><span id="word-heading_137"></span><strong>3. 大概流程</strong></h2>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>flowchart LR<br>    A[单图/系列图/UI：说清需求或喂入design.md] --&gt; B[先色块占位定骨架，多方向出初稿]<br>    B --&gt; C[选定方向后切AI生图/叠UIUX Skill美化]<br>    C --&gt; D[右侧无限画布双击改字/智能框选局部精修]<br>    D --&gt; E[导出矢量/播放演示/一键生成应用代码]<br>    F[电商大促：WorkBuddy洗SKU+市场调研选10主推品] --&gt; G[生成14列英文物料表含白底图与Prompt]<br>    G --&gt; H[Miora定第一版海报并延展3套布局]<br>    H --&gt; I[Miora表格改图批量替换10品+延展3渠道尺寸]<br>    I --&gt; J[继续生成5屏详情页与15s UGC短视频]</p></th></tr></thead><tbody></tbody></table></div>

<h2><span id="word-heading_138"></span><strong>4. 核心提示词指令</strong></h2>

<ul>

<li><strong>指令 1：万能出图公式（单张海报与系列图）</strong></li>

</ul>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>做一张咖啡店周年庆的海报，温暖复古风，主标题是“第二杯半价”，副标题写店名和时间，尺寸 A3 竖版。</p></th></tr></thead><tbody></tbody></table></div>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>帮我生成风格统一的三张团建招募海报，目的地分别是成都、长沙、杭州，主标题是城市名，副标题统一为“夏日团建招募”，其他信息为报名截止时间和出行时间。</p></th></tr></thead><tbody></tbody></table></div>

<ul>

<li><strong>指令 2：电商大促 SKU 清洗、选品与 14 列物料表生成（WorkBuddy）</strong></li>

</ul>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>附件是我店铺的 SKU 清单（毛坯表，有点乱）。帮我整理成结构化表格：①统一命名格式：子品类+核心功能+关键属性；②按子品类归组排序；③加价格带分层：$10-25 引流 / $25-60 主推 / $60+ 利润；④找出重复和缺字段的行，单独列问题清单；⑤加毛利估算列。输出新 xlsx。</p></th></tr></thead><tbody></tbody></table></div>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>把 10 个主推品落成一张全英文 xlsx，供 Miora 批量作图：14 列 = Category / Sub-category / No. / Product Name / Hook / Variants / Image / Role / Price / BF Offer / Platform / Data Basis / Ad Copy / Miora Image Prompt。Ad Copy ≤8 词；生图 Prompt 统一风格段（soft warm beige studio background, soft natural light, premium aesthetic），只换产品主体；每品生成白底参考图嵌入表格；表头冻结加筛选。</p></th></tr></thead><tbody></tbody></table></div>

<ul>

<li><strong>指令 3：Miora 布局裂变、多渠道尺寸延展与 5 屏详情页</strong></li>

</ul>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>为这张海报生成 3 套完全不同的布局方案。每套版本保持内容不变，但构图、字体排版体系、间距处理方式、配色以及视觉层级必须各具特色。</p></th></tr></thead><tbody></tbody></table></div>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>这几张图，每张都帮我延展 3 个不同尺寸：1:1（社媒帖）、9:16（短视频封面 / Story）、16:9（EDM 头图）。每个比例都帮我调整合适的构图。</p></th></tr></thead><tbody></tbody></table></div>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>给 Supper Club 智能喂食器出一套 Amazon 详情页，共 5 屏：① 首屏：产品主图 + 核心卖点 Dinner, served on time；② 使用场景：上班族远程喂猫；③ 功能拆解：摄像头 / 定时 / 4L 容量三卖点；④ 规格参数表；⑤ 信任屏：评价 + FAQ。风格延续黑五海报的品牌规范。</p></th></tr></thead><tbody></tbody></table></div>

<ul>

<li><strong>指令 4：IP 形象重绘为 3D 盲盒潮玩风格</strong></li>

</ul>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>将图中的【拳套袋鼠】形象重新设计为3D盲盒潮玩IP风格，头身比约1:1，头部圆润夸张，躯干饱满呈蛋形，四肢短促圆柱状，线条简洁流畅。面部特征极简，大号圆形眼睛，表情克制呆萌。全身哑光磨砂软胶质感，无高光无反射，配色控制在2-3色，局部色与主体色保持低对比度和谐关系。柔和摄影棚散射光，无强投影，商业产品级渲染精度。</p></th></tr></thead><tbody></tbody></table></div>

<h2><span id="word-heading_139"></span><strong>5. 具体操作流程</strong></h2>

<ul>

<li><strong>单图 / 系列海报 / 多页 UI 设计五步法（设计创意模式）</strong>：</li>

<li><strong>Step 1 分轮说清需求</strong>：先立骨架（用途+受众+风格+内容+尺寸），再补文案素材。做复杂界面时，先聊产品架构文字方案，再出 HTML MVP，切忌第一句话就砸十个要求。</li>

<li><strong>Step 2 省 Token 技巧与定调</strong>：方案未定型前，在生图模式选<strong>「色块占位」</strong>，大方向敲定后再切<strong>「AI 生图」</strong>；系列图先选内置设计风格或喂入 design.md 与 @UIUX 设计大师 Skill；生成时建议手动选择稳定模型。</li>

<li><strong>Step 3 右侧画布零成本精修</strong>：生成的画布是结构化矢量元素，<strong>直接双击改字、拖动排版、选中改色</strong>（不消耗 Token）；局部区域调整用<strong>「智能框选」</strong>只重绘框内部分。</li>

<li><strong>Step 4 衍生与转代码</strong>：点击顶部「播放演示」免费预览交互；满意后点击右上角「生成应用」一键转 HTML/小程序代码；复杂多人协作可点击「用浏览器打开」无缝跳至腾讯设计 Ardot 独立端；还可通过「复制分享链接」跨对话框联通设计稿。</li>

<li><strong>电商大促全链路实操（WorkBuddy × Miora）</strong>：</li>

<li><strong>选品与物料表</strong>：用 WorkBuddy 清洗 SKU 表 → 结合 TikTok Shop 等真实市场数据做四维调研（年体量、近月增速、起势新品、去年大促验证）→ 筛选 10 个“已有货 × 市场已验证”的主推品 → 输出包含嵌入白底图与统一风格 Prompt 的 14 列英文物料表。</li>

<li><strong>批量制图与延展</strong>：先做对第一张海报并用指令 3 生成 3 套布局选优 → 在 Miora 中<strong>选中图片 → 点击「表格改图」→ 上传物料表 → 映射产品名/价格/图片字段 → 一键批量生成 10 品海报</strong> → 再一键延展 1:1、9:16、16:9 三种渠道构图（共 30 张），并继续生成 5 屏详情页和 15 秒 UGC 短视频。</li>

<li><strong>高级商业视觉与品牌宣传片（配合开源 Skill）</strong>：</li>

<li>挂载高级配色 Skill 后，WorkBuddy 会先出无字底图并自动对照目标 HEX 配色面积表自检纠偏，再叠加 Logo 与 poster.html 排版（彻底告别 AI 乱码）。</li>

<li>制作宣传片时，按 Skill 引导放入实拍图出分镜、写视频提示词，WorkBuddy 会在耗积分生视频前弹出预算确认框；<strong>避坑提示</strong>：若生成的视频片段无声，须明确要求开启视频模型音频开关并补充音效、BGM 与旁白提示词。</li>

</ul>

<h2><span id="word-heading_140"></span><strong>6. 实现效果图</strong></h2>

<p><img src="/images/whitepapers/workbuddy-scenarios/38b0aefc0a2d-image45.jpeg" alt="WorkBuddy应用场景速查手册操作示意图" width="1080" height="673" loading="lazy" decoding="async"></p>

<p><br>（来源：从一句话到一整套设计稿：玩转 WorkBuddy 设计创意模式.md）</p>

<p><img src="/images/whitepapers/workbuddy-scenarios/fb7db9b1e043-image46.png" alt="WorkBuddy应用场景速查手册操作示意图" width="876" height="639" loading="lazy" decoding="async"></p>

<p><br>（来源：从选品到营销，WorkBuddy × Miora 帮你备战电商大促.md）</p>

<p><img src="/images/whitepapers/workbuddy-scenarios/039009416d9c-image47.png" alt="WorkBuddy应用场景速查手册操作示意图" width="1024" height="1280" loading="lazy" decoding="async"></p>

<p><br>（来源：WorkBuddy+Miora，下一代高级设计工作台来了！（再附3个神仙Skill）.md）</p>
