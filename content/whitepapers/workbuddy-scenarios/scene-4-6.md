<h2><span id="word-heading_226"></span><strong>1. 应用场景与核心痛点</strong></h2>

<ul>

<li><strong>典型应用场景</strong>：</li>

<li><strong>个人 SOP 封装为可复用自定义 Skill</strong>：将高频重复的标准流程——如灵感自动分类归档、采购评标多文档比对打分、法务合同版本风控、HR 简历批量初筛、财务发票核验——沉淀为永久可复用的专属 Skill。</li>

<li><strong>书籍与课程视频“知识精馏”为可执行 Skill</strong>：借助开源 cangjie-skill + video-downloader skill，把经典方法论书籍（如《文案创作完全手册》）或前沿视频课（如吴恩达 2026 版《给所有人的 AI 入门课》26 集 4 小时视频，1 小时蒸馏出 25 个 Skill）提纯为带触发条件与边界控制的可执行 Skill 集合，解决“读了书/看了课却用不起来”的问题。</li>

<li><strong>多 Agent 专家团协作完成复杂大项目</strong>：通过 WorkBuddy 内置的 <strong>24 个专家团、160 位领域专家</strong>（覆盖产品宣传片、爆款内容、软件研发、深度研究、投资分析、SEO/财税/法律等）或自建专家团，实现“团长拆解任务 → Brief/分镜/素材/剪辑/配乐多角色并行接力 → 整合交付完整成片或可运行项目”。</li>

<li><strong>核心痛点</strong>：</li>

<li><strong>每次都要重新写长 Prompt，AI 容易“自由发挥”</strong>：把十几份 300 页投标书或合同丢给 AI，不固化审核标准就会输出泛泛而谈的长篇废话，且极易漏看资质过期、型号置换等致命细节。</li>

<li><strong>RAG 知识库只能“被动查”，不知道何时主动调用</strong>：人记不住书里有哪些框架，遇到真实问题时不知道该怎么问 AI。</li>

<li><strong>单 Agent 处理复杂大项目上下文过载、质量失控</strong>：一个人既做调研又写分镜、找素材、剪视频、配乐，既串行耗时又缺乏独立审核与角色隔离。</li>

</ul>

<h2><span id="word-heading_227"></span><strong>2. 前期准备</strong></h2>

<ul>

<li><strong>自定义 Skill 封装准备</strong>：</li>

<li>将标准源文件（如招标书、JD）与待审核多份材料（如多家投标书、简历）放入同一本地文件夹，作为对话工作空间。</li>

<li><strong>书/视频知识蒸馏准备</strong>：</li>

<li>准备方法论密度高的书籍电子文本，或视频链接（YouTube/B 站等，配合 video-downloader skill 内的 yt-dlp 与 ASR 转写 API，避免本地 Whisper 耗时过长）及开源 cangjie-skill。</li>

<li>建议先自行通读/看过一遍原材料，以便在关键筛选节点做人工判断；长上下文蒸馏推荐推理能力强的模型做编排、高性价比 Coding 模型做并行提取。</li>

<li><strong>多 Agent 专家团准备</strong>：</li>

<li>在 WorkBuddy「专家」页面选择现成专家团，或通过「专家 → 我的专家 → 创建专家」自定义专属专家。</li>

<li>若制作产品宣传片等重素材任务，提前将产品截图、Logo、演示视频放入当前工作空间。</li>

</ul>

<h2><span id="word-heading_228"></span><strong>3. 大概流程</strong></h2>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>flowchart TD<br>    subgraph 路径1: SOP 封装 Skill<br>        A1[锚定工作空间跑通一次标准流程] --&gt; A2[微调规则: 补依据/风险等级/模板] --&gt; A3[一句话封装为 Skill 永久复用]<br>    end<br>    subgraph 路径2: 书/视频知识蒸馏<br>        B1[整书理解/视频ASR转写] --&gt; B2[5个Agent并行提取框架/原则/案例/反例/术语] --&gt; B3[三重验证+构造触发条件+诱饵压力测试]<br>    end<br>    subgraph 路径3: 多Agent专家团协作<br>        C1[一句话召唤专家团并给清Brief] --&gt; C2[团长拆解任务+多角色并行/串行接力] --&gt; C3[关键节点人工拍板→团长整合交付]<br>    end</p></th></tr></thead><tbody></tbody></table></div>

<h2><span id="word-heading_229"></span><strong>4. 核心提示词指令</strong></h2>

<h3><span id="word-heading_230"></span><strong>（1）直接创建个人日常自定义 Skill（灵感记录）</strong></h3>

<p>请帮我创建一个用于记录灵感的自定义 Skill。当我输入灵感、想法或待验证创意时，自动识别内容类型，整理成结构化记录，并保存到指定目录。</p>

<p>（触发示例）记一条灵感：做一个能自动整理会议纪要并同步到知识库的工具。</p>

<h3><span id="word-heading_231"></span><strong>（2）多文档评标审核 SOP 跑通与封装为 Skill</strong></h3>

<p>请帮我按照这个流程进行评标：拆解招标文件，提取硬性指标 → 逐项比对投标书并标注偏差 → 多家横向对比交叉验证 → 模拟打分，最后输出可存档的审查报告（word格式）。重点识别隐蔽异常——资质时效、名称口径、型号置换、附带条件、报价异常。</p>

<p>（微调追溯依据）我想要每处判断都标注依据（如：招标文件第X页第X条）。</p>

<p>（封装复用）把这次的评标审核过程，制作为一个技能文件。</p>

<h3><span id="word-heading_232"></span><strong>（3）召唤产品宣传片多 Agent 专家团（全自动出片）</strong></h3>

<p>我希望你做一个产品宣传片，具体的话，是宣传腾讯的workbuddy最新的专家团，主打opc场景。当前空间下我放了一些素材，成片风格可以偏apple风格、真实软件界面。整个过程全自动</p>

<h3><span id="word-heading_233"></span><strong>（4）多 Agent 复杂任务标准 Brief 模板</strong></h3>

<p>目标：为 [产品名称] 制作一支 [时长] 的产品宣传片。<br>风格：[参考风格，如 Apple 风、极简风]。<br>素材：[素材空间路径或已提供的图片/视频]。<br>角色：主理人、Brief、分镜师、素材师、剪辑师、配乐师。<br>确认节点：Brief 完成后、分镜完成后、BGM 选择时，需用户确认后继续。<br>模型：Agent 模型 [指定]；图像生成模型 [指定]。<br>全自动/半自动：[说明是否需要中间节点人工介入]。</p>

<h2><span id="word-heading_234"></span><strong>5. 具体操作流程</strong></h2>

<h3><span id="word-heading_235"></span><strong>模块 A：三步把业务 SOP 封装为自己的专属 Skill</strong></h3>

<ul>

<li><strong>一句话跑通标准流程</strong>：将招标书 + 多家投标书放入同一工作空间，明确指定四步流水线（拆硬性指标清单 → 三态标记偏差 ▲符合 / △偏差 / ✗废标风险 → 横向交叉排查串标与隐蔽异常 → 模拟打分出 Word 审查报告）。</li>

<li><strong>按行业习惯微调打磨</strong>：要求每处结论强制标注依据（如“招标文件第 X 页第 X 条”），形成可追溯审核轨迹，把“翻页比对的体力活”交给 AI，把“最终裁决的判断力”留给人。</li>

<li><strong>一键封装与复用</strong>：调试满意后，直接发送“把这次的评标审核过程，制作为一个技能文件”，WorkBuddy 会自动调用 skill creator 完成封装；下次新项目直接调用该 Skill 即可自动干活。</li>

</ul>

<h3><span id="word-heading_236"></span><strong>模块 B：六阶段将书本与视频蒸馏为可执行 Skill（</strong><strong>cangjie-skill</strong><strong>）</strong></h3>

<ul>

<li><strong>阶段 0（整书/整片理解）</strong>：通读骨架、论证链与作者盲点（视频先通过 video-downloader skill 下载并用 ASR 转写为文案，支持多视频合并去重）。</li>

<li><strong>阶段 1（5 个 Agent 并行提取）</strong>：分别从<strong>框架、原则、案例、反例、术语词典</strong>五个维度同步扫描。</li>

<li><strong>阶段 1.5（三重验证筛选）</strong>：依次通过<strong>跨域验证</strong>（非孤证）、<strong>预测力测试</strong>与<strong>独特性检验</strong>（淘汰常识），通常从 50–100 个候选单元中精简保留 10–25 个。</li>

<li><strong>阶段 2–5（构造触发条件 → 建立依赖/对比/组合链接网 → 压力测试）</strong>：通过<strong>诱饵测试</strong>确保不该触发时忍住不乱激活，输出自带 tests/ 测试用例的 Skill 集合（兼容 darwin-skill 持续自动进化），并可开源分享给他人复用。</li>

</ul>

<h3><span id="word-heading_237"></span><strong>模块 C：多 Agent 专家团协作设计与避坑指南</strong></h3>

<ul>

<li><strong>判断何时用专家团</strong>：只改邮件、总结单份 PDF 用单 Agent 即可；当任务含至少 2 个可独立并行子任务、需要不同专业角色/工具权限、且能定义清晰交接格式时，再召唤专家团。</li>

<li><strong>建立共享产物层与角色契约</strong>：如产品宣传片专家团中，所有角色通过统一目录（brief.md → storyboard.md → assets/ → clips/ → bgm/ → output/final.mp4）交接，下游只读上游已确认产物，不靠零散对话传细节。</li>

<li><strong>守住三个必须由人拍板的节点</strong>：<strong>Brief 确认</strong>（定位卖点是否准确）、<strong>分镜确认</strong>（节奏与叙事结构）、<strong>BGM 选择</strong>（情绪调性），并明确单角色失败时的降级交付规则，防止错误在角色间滚雪球传播。</li>

</ul>

<h2><span id="word-heading_238"></span><strong>6. 实现效果图</strong></h2>

<p><img src="/images/whitepapers/workbuddy-scenarios/e12a6eba0df5-image72.png" alt="图 4.6-1：通过自然语言创建自定义 Skill 后，在技能栏「已安装」目录中查看与复用（来源：实践八：自我进化—创建自己的Skills（技能）.md）" width="2602" height="1618" loading="lazy" decoding="async"></p>

<p><br>图 4.6-1：通过自然语言创建自定义 Skill 后，在技能栏「已安装」目录中查看与复用（来源：实践八：自我进化—创建自己的Skills（技能）.md）</p>

<p><img src="/images/whitepapers/workbuddy-scenarios/7bc9d1d59086-image73.png" alt="图 4.6-2：多文档评标审核工作流自动输出的逐项打分汇总与可存档审查报告（来源：打工人必备！教你用WorkBuddy制作自己的文件审核Skill.md）" width="1080" height="675" loading="lazy" decoding="async"></p>

<p><br>图 4.6-2：多文档评标审核工作流自动输出的逐项打分汇总与可存档审查报告（来源：打工人必备！教你用WorkBuddy制作自己的文件审核Skill.md）</p>

<p><img src="/images/whitepapers/workbuddy-scenarios/ad956be5dee2-image74.png" alt="图 4.6-3：WorkBuddy 自动调用 Skill Creator 将评标审核流程封装为可永久复用的自定义技能（来源：打工人必备！教你用WorkBuddy制作自己的文件审核Skill.md）" width="1080" height="274" loading="lazy" decoding="async"></p>

<p><br>图 4.6-3：WorkBuddy 自动调用 Skill Creator 将评标审核流程封装为可永久复用的自定义技能（来源：打工人必备！教你用WorkBuddy制作自己的文件审核Skill.md）</p>
