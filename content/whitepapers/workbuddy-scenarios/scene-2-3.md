<h2><span id="word-heading_77"></span><strong>1. 应用场景与核心痛点</strong></h2>

<ul>

<li><strong>典型场景</strong>：</li>

<li><strong>WorkBuddy × ima</strong>：个人移动知识入口与“会进化的 AI 工作流”（自动抓取公众号/行业情报入库、创作者风格画像沉淀、学生微信课件归档、求职者简历定制、一人公司项目资产复用）。</li>

<li><strong>WorkBuddy × 腾讯乐享</strong>：团队级与企业级多源知识治理与协作（创作者选题弹药库、科研文献综述、高校辅导员分级脱敏研判、医药/政务规范模板成稿、独立开发者自动沉淀开发日志、提炼老板决策风格“蒸馏 Skill”）。</li>

<li><strong>核心痛点</strong>：</li>

<li><strong>每次都要重新喂资料</strong>：传统 AI 问答呈“失忆状态”，身份背景、项目规则和历史参考每次都要重新粘贴。</li>

<li><strong>成果散落、经验归零</strong>：AI 生成的方案、PPT 和复盘被随手丢在聊天记录或本地文件夹，下次同类项目又从零开始。</li>

<li><strong>知识库沦为“文件垃圾堆”</strong>：手动上传与整理耗时费力，且缺乏清晰分区、权限边界与版本溯源，团队资料不敢放心给 AI 调用，也不知道 AI 生成的结论参考了哪一版文档。</li>

</ul>

<h2><span id="word-heading_78"></span><strong>2. 前期准备</strong></h2>

<ul>

<li><strong>接通 ima 知识库（两种方式）</strong>：</li>

<li><strong>原生内置连接器（推荐）</strong>：打开 WorkBuddy 左侧「更多」→「ima 知识库」→「立即前往授权」→ 微信扫码登录，<strong>完整勾选三项权限</strong>（查看资料库列表、查看和搜索资料、将文件添加到任务或保存回知识库）。</li>

<li><strong>ima Skills 部署（适合自动化抓取写入）</strong>：访问 <a href="https://ima.qq.com/agent-interface" target="_blank" rel="noreferrer">https://ima.qq.com/agent-interface</a> 获取 <strong>API Key</strong> 与 <strong>Client ID</strong>，在 WorkBuddy 中部署 ima-skill 并发送凭证完成授权；同时在技能页面安装 wechat-article-search 等采集技能。</li>

<li><strong>接通腾讯乐享知识库</strong>：</li>

<li>在腾讯乐享中规划好彼此独立的子知识库空间、目录树及分级权限（企业级/团队级/知识库级/单篇文档级），并在 WorkBuddy 中完成乐享知识库授权接入。</li>

<li><strong>规划知识库类型</strong>：</li>

<li>在 ima 中按需创建<strong>个人知识库</strong>（自用）、<strong>共享知识库</strong>（团队协作）或直接接入<strong>订阅知识库</strong>（行业现成知识库）。</li>

</ul>

<h2><span id="word-heading_79"></span><strong>3. 大概流程</strong></h2>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>flowchart LR<br>    A[信息采集与入库&lt;br/&gt;手动上传 / 定时抓取写入] --&gt; B[取：从 ima 或乐享&lt;br/&gt;按空间精准调用资料]<br>    B --&gt; C[用：WorkBuddy 专家团/技能&lt;br/&gt;执行分析、写作与多形态交付]<br>    C --&gt; D[存：产物一键上传云端&lt;br/&gt;回流至对应知识库]<br>    D --&gt; E[知识飞轮持续进化&lt;br/&gt;下次任务站在上次肩膀上]</p></th></tr></thead><tbody></tbody></table></div>

<p>核心逻辑：<strong>“取 · 用 · 存”闭环 + 六块积木（资料、理解、专家/技能/连接器、交付、自动化、沉淀）</strong>。ima / 乐享充当“资料底座与团队知识空间”，WorkBuddy 充当“任务引擎”，实现从“用完即丢”到“越用越厚”的知识复利。</p>

<h2><span id="word-heading_80"></span><strong>4. 核心提示词指令</strong></h2>

<h3><span id="word-heading_81"></span><strong>（1）自动抓取指定公众号内容并写入 ima 知识库</strong></h3>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>看一下腾讯、腾讯云、微信派、元宝、ima.copilot、腾讯安全、鹅厂技术派、QQ浏览器公众号最新的报道（域名必须是<a href="https://mp.weixin.qq.com/），把其中跟“claw”、“龙虾&quot;相关的内容加入到我的&quot;ima&quot;的&quot;龙虾知识库&quot;里" target="_blank" rel="noreferrer">https://mp.weixin.qq.com/），把其中跟“claw”、“龙虾&quot;相关的内容加入到我的&quot;ima&quot;的&quot;龙虾知识库&quot;里</a>。</p></th></tr></thead><tbody></tbody></table></div>

<h3><span id="word-heading_82"></span><strong>（2）定时自动汇总与分类推送 ima 知识库新增资料</strong></h3>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>扫描 AI 领域最新资讯，生成 300 字简报，以 md 文档形式交付</p></th></tr></thead><tbody></tbody></table></div>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>每周一上午10点，把上周ima知识库里新增的行业报告，汇总成一份摘要发给我。</p></th></tr></thead><tbody></tbody></table></div>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>每天早上8点半，整理ima“竞品动态”知识库的最新资料，发给我。</p></th></tr></thead><tbody></tbody></table></div>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>每天下班前6点，把今天存进ima的信息整理好，按主题分类发给我。</p></th></tr></thead><tbody></tbody></table></div>

<h3><span id="word-heading_83"></span><strong>（3）将选中文件精准存入指定 ima 知识库</strong></h3>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>将我刚选择的 3 份文件放入 ima“WorkBuddy 案例库”的收件箱。</p></th></tr></thead><tbody></tbody></table></div>

<h3><span id="word-heading_84"></span><strong>（4）调用知识库完成多形态接力交付（营销/求职/复盘）</strong></h3>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>把方案做成 PPT</p></th></tr></thead><tbody></tbody></table></div>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>画一张品牌传播矩阵图</p></th></tr></thead><tbody></tbody></table></div>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>做一个 HTML 预热落地页</p></th></tr></thead><tbody></tbody></table></div>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>把这个网页部署到线上</p></th></tr></thead><tbody></tbody></table></div>

<h3><span id="word-heading_85"></span><strong>（5）乐享知识库垂直实战（老板决策模拟 / 规范文档生成）</strong></h3>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>老板会怎么批这个方案？</p></th></tr></thead><tbody></tbody></table></div>

<h2><span id="word-heading_86"></span><strong>5. 具体操作流程</strong></h2>

<ul>

<li><strong>搭建知识底座（取之前先建库）</strong>：</li>

<li><strong>ima 端</strong>：新建项目或个人专属知识库（如“龙虾知识库”“个人创作素材库”“求职资料库”），上传本地文件、微信聊天文件（在 ima 小程序可一键选择微信文件防过期）、网页链接或腾讯文档。</li>

<li><strong>乐享端</strong>：按业务条线建立独立子空间和清晰目录树，设置好成员查看/编辑/下载权限，确保资料来源与版本日志可追溯。</li>

<li><strong>配置自动化入库与更新（以 ima 为例）</strong>：</li>

<li>在 WorkBuddy 对话框同时选中 ima-skill 和 Wechat Article Search 技能，输入监控公众号与关键词的 Prompt，测试自动搜索并写入目标知识库；</li>

<li>点击左侧「自动化」→「添加」，将每日/每周资讯抓取与知识库摘要固化为定时任务，勾选对应连接器与「推送到微信小程序」。</li>

<li><strong>在 WorkBuddy 中精准“取”与“用”</strong>：</li>

<li><strong>三种取用方式</strong>：在 ima 知识库页面悬停单文件点击「添加到任务」、多选文件批量「添加到任务」，或在对话框点击「+」→「添加文件」→「ima 知识库 / 乐享知识库」（WorkBuddy 小程序端同样支持调用）；</li>

<li><strong>先对齐再执行</strong>：复杂任务可先让 WorkBuddy 输出结构图/思维导图对齐方向，再召唤对应领域的「专家团」（如营销战役团队）一次性产出文档、PPT、矩阵图、可交互 HTML 网页并支持一键部署上线。</li>

<li><strong>成果一键“存”回知识库，跑通进化闭环</strong>：</li>

<li>任务完成后，在产物预览右上角点击「上传到云端」→ 选择目标 ima 或乐享知识库 → 确认回存；</li>

<li>例如创作者将提炼的「创作风格画像」和复盘数据回存，求职者将「模拟面试复盘报告」回存，开发者将「每日开发日志与交付 HTML」回存，确保下一次任务直接复用最新沉淀。</li>

</ul>

<p><strong>关键检查点与避坑提示</strong>：</p>

<ul>

<li><strong>授权务必全勾选</strong>：连接 ima 时若漏勾“保存到知识库”权限，会导致无法回存产物；设置自动化任务时同样需单独勾选连接器权限。</li>

<li><strong>限定域名与目标库名</strong>：让 WorkBuddy 自动抓取公众号入库时，务必在 Prompt 中写明域名限制（如 <a href="https://mp.weixin.qq.com/" target="_blank" rel="noreferrer">https://mp.weixin.qq.com/</a>）和准确的目标知识库名称，防止抓入杂乱转载源或写错库。</li>

<li><strong>团队敏感数据先分级脱敏</strong>：使用乐享管理学生台账、客户资料或企业核心文档时，务必先做好空间分级权限与必要脱敏，再交由 AI 分析。</li>

<li><strong>不要跳过“回存”动作</strong>：很多人生成结果后直接关闭窗口，导致知识飞轮断裂；养成“产物即资产、一键回存”的习惯才是让 AI 越用越懂你的核心。</li>

</ul>

<h2><span id="word-heading_87"></span><strong>6. 实现效果图</strong></h2>

<p><img src="/images/whitepapers/workbuddy-scenarios/fef02f4bc412-image27.png" alt="WorkBuddy应用场景速查手册操作示意图" width="1080" height="321" loading="lazy" decoding="async"></p>

<p><br>（来源：手把手教你用 WorkBuddy × ima 搭一套「会进化」的AI工作流.md）</p>

<p><img src="/images/whitepapers/workbuddy-scenarios/101b33ef8402-image28.png" alt="WorkBuddy应用场景速查手册操作示意图" width="856" height="489" loading="lazy" decoding="async"></p>

<p><br>（来源：还在手动整理ima？用WorkBuddy帮你自动更新、管理ima知识库.md）</p>

<p><img src="/images/whitepapers/workbuddy-scenarios/31ed7e836b73-image29.jpeg" alt="WorkBuddy应用场景速查手册操作示意图" width="962" height="657" loading="lazy" decoding="async"></p>

<p><br>（来源：这100位用户在WorkBuddy把乐享知识库玩出了新花样.md）</p>
