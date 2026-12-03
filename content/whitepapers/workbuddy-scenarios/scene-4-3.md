<h2><span id="word-heading_190"></span><strong>1. 应用场景与核心痛点</strong></h2>

<ul>

<li><strong>典型应用场景</strong>：</li>

<li><strong>临时找电脑文件与出摘要</strong>：人在外面开会、出差或上班忘带电脑，合作方临时要办公室电脑里的项目汇报 PPT、合同版本或报价单，手机一句话让电脑端检索目录、提炼摘要并回传。</li>

<li><strong>通勤远程编程与长任务监控</strong>：离开工位后继续推进代码排错、批量文件转换、网站生成等耗时任务，手机端实时查看 Agent 正在读什么文件、远程审批授权，发现跑偏随时一键急停省 Token。</li>

<li><strong>双端协同采集与微信文件直处理</strong>：手机拍发票、传微信聊天里的 PDF/Excel，电脑端 Agent 自动识别归档录入；鸿蒙手机支持“碰一碰”直接把图片文档流转到电脑 WorkBuddy 对话框。</li>

<li><strong>多设备与可穿戴无屏交互</strong>：一部手机自由切换公司电脑与家用电脑；驾驶、提重物或会议访谈时，通过<strong>华为鸿蒙智能手表</strong>（及未来可扩展的 AI 眼镜等穿戴入口）抬手语音记待办、录音提炼要点、听取电脑端生成的长篇报告。</li>

<li><strong>核心痛点</strong>：</li>

<li><strong>传统远程软件手机上点鼠标极难操作</strong>：屏幕投屏到手机上字小难点，文件先传云端再处理又极其繁琐。</li>

<li><strong>离开工位任务变黑盒且易休眠断连</strong>：不知道电脑上 Agent 跑到哪一步、是否卡在授权环节；电脑一锁屏休眠远程就中断。</li>

<li><strong>多端数据割裂</strong>：微信里收到的文件、手机随手记的灵感和电脑工作空间互相孤立。</li>

</ul>

<h2><span id="word-heading_191"></span><strong>2. 前期准备</strong></h2>

<ul>

<li><strong>版本要求</strong>：</li>

<li><strong>多端同步（PC + App + 小程序）</strong>：WorkBuddy PC 端 ≥ <strong>5.3.8</strong>，手机 App ≥ <strong>1.2.0</strong>；多端登录<strong>同一账号</strong>即可自动打通（无需扫码配对），桌面端默认开启「允许移动端连接」。</li>

<li><strong>微信龙虾插件（ClawBot）</strong>：电脑端 WorkBuddy ≥ <strong>4.6.4</strong>，手机微信保持最新版本。</li>

<li><strong>华为智能手表端</strong>：适配 HUAWEI WATCH 多个系列（含华为 WATCH 6 系列），安装 WorkBuddy 鸿蒙手表端并登录同账号。</li>

<li><strong>电脑端常驻设置</strong>：</li>

<li>需访问本机文件时，保持目标电脑开机、WorkBuddy 处于运行状态，并在桌面端开启<strong>「允许锁屏远程」</strong>开关（防止电脑自动休眠与息屏断连）。</li>

</ul>

<h2><span id="word-heading_192"></span><strong>3. 大概流程</strong></h2>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>flowchart LR<br>    A[选择远程入口: App / 小程序 / 微信ClawBot / 华为手表] --&gt; B{判断执行模式}<br>    B --&gt;|公开调研/写提纲| C1[云端模式: 无需电脑在线]<br>    B --&gt;|读本机文件/调本地Skill| C2[本机模式: 选中在线电脑 绿点状态]<br>    C1 --&gt; D[语音/文字/拍照/发文件下达明确指令]<br>    C2 --&gt; D<br>    D --&gt; E[电脑端 WorkBuddy 按授权范围执行并实时回传进度]<br>    E --&gt; F[移动端验收摘要 / 远程授权确认 / 异常一键急停]</p></th></tr></thead><tbody></tbody></table></div>

<h2><span id="word-heading_193"></span><strong>4. 核心提示词指令</strong></h2>

<h3><span id="word-heading_194"></span><strong>（1）远程查找本机 PPT 并提炼内容摘要</strong></h3>

<p>你帮我看一下，我电脑上在我这个local long GPT里边有一个关于xx公司的一些PPT，然后你整理一下内容发给我。</p>

<h3><span id="word-heading_195"></span><strong>（2）跨端查找与版本确认后整理发送目录</strong></h3>

<p>请帮我查找电脑里名为 项目汇报 的 PPT 文件，确认版本后整理到一个便于发送的目录，并告诉我下一步如何完成跨端传输。</p>

<h3><span id="word-heading_196"></span><strong>（3）通勤时手机远程继续排查代码报错</strong></h3>

<p>我现在不在电脑前，请继续排查这个项目的报错问题，优先查看最近一次运行日志，并先告诉我原因和处理建议，再决定是否修改代码。</p>

<h3><span id="word-heading_197"></span><strong>（4）将手机端作为长任务进度看板</strong></h3>

<p>请启动这个批量处理任务，并把手机端当作进度看板。</p>

<h3><span id="word-heading_198"></span><strong>（5）远程调用本机硬件（如摄像头查看桌面环境）</strong></h3>

<p>你控制摄像头拍张照片，描述一下电脑前面的画面</p>

<h2><span id="word-heading_199"></span><strong>5. 具体操作流程</strong></h2>

<ul>

<li><strong>先分清「云端模式」与「本机模式」</strong></li>

<li>公开资料调研、写提纲等轻量任务用<strong>云端模式</strong>（无需电脑在线）；涉及查找电脑目录、读取私有资料、调用本地软件或 Skill 时，务必切换至<strong>本机模式</strong>并确认设备区域显示<strong>「绿色圆点」</strong>（代表已连接且 Agent 在线）。</li>

<li><strong>三类主流入口配置与联动</strong></li>

<li><strong>WorkBuddy App / 小程序</strong>：与 PC 端登录同一账号即可自动同步「任务」与「工作空间」双分组列表；若有多台电脑（公司电脑 / 家用电脑），在设备列表中直接一键切换。</li>

<li><strong>微信 ClawBot 插件（微信直接发语音/图/文件遥控）</strong>：电脑端 WorkBuddy → 左侧「Claw」栏 → 设置 ⚙️ → 找到<strong>「微信ClawBot集成」</strong> → 点击「配置」生成二维码 → 手机微信扫码绑定，微信即变 24 小时远程遥控器。</li>

<li><strong>华为鸿蒙智能手表</strong>：抬腕语音记录待办、开启手表端会议录音自动提炼要点，或直接查阅/开启音频模式“听”完电脑端生成的长篇分析报告；支持扫码一键流转回手机细读，或用鸿蒙手机与电脑「碰一碰」直传素材至电脑对话框。</li>

<li><strong>高安全远程文件检索四步法</strong></li>

<li>① 先限定目录（如桌面、Downloads、指定项目文件夹）；② 让 WorkBuddy <strong>只读扫描</strong>并列出候选文件、修改时间与大小；③ 确认版本后再读取内容生成手机可转发摘要；④ 需要传文件时要求单独复制到输出目录，<strong>不移动、不覆盖原文件</strong>。</li>

<li><strong>远程监控、授权与一键急停</strong></li>

<li>耗时超过 3 分钟的任务，可在手机端随时点进对话查看 Agent 正在读取的文件与下一步计划，远程点击授权放行。</li>

<li>若发现 Agent 理解跑偏或需求变更，在手机对话运行中直接点击<strong>「停止」</strong>，电脑端立即终止执行并留痕当前进度，修改指令后继续推进，避免浪费 Token。</li>

<li><strong>避坑提示</strong>：远程状态下严禁直接下达“批量删除/覆盖/直接外发给客户”等不可逆高风险指令，务必在提示词中要求<strong>先预览清单、暂停等待人工确认</strong>。</li>

</ul>

<h2><span id="word-heading_200"></span><strong>6. 实现效果图</strong></h2>

<p><img src="/images/whitepapers/workbuddy-scenarios/51586a63c5c5-image63.png" alt="图 4.3-1：手机端实时监控电脑端 Agent 执行细节并支持远程授权与操控（来源：上班忘带电脑？别慌，WorkBuddy打通手机和电脑了.md）" width="1080" height="690" loading="lazy" decoding="async"></p>

<p><br>图 4.3-1：手机端实时监控电脑端 Agent 执行细节并支持远程授权与操控（来源：上班忘带电脑？别慌，WorkBuddy打通手机和电脑了.md）</p>

<p><img src="/images/whitepapers/workbuddy-scenarios/83fd77378e7d-image64.png" alt="图 4.3-2：手机端采集信息与电脑端 Agent 自动归档整理的双端联动场景（来源：上班忘带电脑？别慌，WorkBuddy打通手机和电脑了.md）" width="960" height="1708" loading="lazy" decoding="async"></p>

<p><br>图 4.3-2：手机端采集信息与电脑端 Agent 自动归档整理的双端联动场景（来源：上班忘带电脑？别慌，WorkBuddy打通手机和电脑了.md）</p>

<p><img src="/images/whitepapers/workbuddy-scenarios/c82c240d3070-image65.jpeg" alt="图 4.3-3：WorkBuddy 鸿蒙手表端随身查阅与收听电脑端生成的 AI 总结报告（来源：抬手即用！我们把WorkBuddy装进了华为智能手表.md）" width="1080" height="300" loading="lazy" decoding="async"></p>

<p><br>图 4.3-3：WorkBuddy 鸿蒙手表端随身查阅与收听电脑端生成的 AI 总结报告（来源：抬手即用！我们把WorkBuddy装进了华为智能手表.md）</p>
