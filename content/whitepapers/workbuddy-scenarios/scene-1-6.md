<h2><span id="word-heading_38"></span><strong>1. 应用场景与核心痛点</strong></h2>

<ul>

<li><strong>适用人群与场景</strong>：邮件高频收发的职场人士、经常出差或外出需要临时发本地文件的打工人、订阅大量行业周刊/Newsletter 的知识工作者。</li>

<li><strong>核心痛点</strong>：</li>

<li><strong>个人邮箱权限顾虑</strong>：把私人工作邮箱全部权限交给 AI 存在隐私与安全风险。</li>

<li><strong>未读邮件与订阅泛滥</strong>：开会或出差回来面对几十封未读邮件和一堆技术/行业订阅邮件，逐封点开、下载查看合同/报价单附件耗时费力，且容易漏掉紧急事项。</li>

<li><strong>人不在电脑前急需发文件</strong>：下班路上或午休时被同事催要电脑桌面上的某个表格或资料，只能干着急说“等我回去发”。</li>

</ul>

<h2><span id="word-heading_39"></span><strong>2. 前期准备</strong></h2>

<ul>

<li><strong>方案 A：接入 QQ 邮箱 Agent Mail（推荐，独立 AI 邮箱身份，与个人邮箱完全隔离）</strong></li>

<li>访问 agent.qq.com 微信扫码登录，创建专属 xxxxx@agent.qq.com 邮箱地址（内测期每个微信号最多可建 2 个）。</li>

<li>复制页面生成的 CLI 安装配置提示词。</li>

<li><strong>方案 B：绑定个人 QQ 邮箱 SMTP + 微信远程遥控（适合手机遥控电脑发本地文件）</strong></li>

<li>登录网页版 QQ 邮箱 → 设置 → 账户 → 开启 SMTP 服务 并生成 16 位授权码。</li>

<li>在 WorkBuddy 中配置好微信远程对话通道（保持电脑开机且 WorkBuddy 在线）。</li>

</ul>

<h2><span id="word-heading_40"></span><strong>3. 大概流程</strong></h2>

<p><strong>方案 A（Agent Mail 自动处理）</strong>：注册 Agent Mail 独立邮箱 → 复制引导提示词交由 WorkBuddy 自动安装 CLI 与 Skill → 微信扫码完成授权绑定 → 自然语言查邮件/读附件/订阅摘要/重要度排序与起草回复（发送前二次确认）</p>

<p><strong>方案 B（手机遥控发邮件）</strong>：开启 QQ 邮箱 SMTP 授权码 → 在 WorkBuddy 绑定个人邮箱 → 外出时微信发一句话指令 → 电脑端自动定位文件、打包压缩并发送至目标邮箱</p>

<h2><span id="word-heading_41"></span><strong>4. 核心提示词指令</strong></h2>

<p><strong>① 一键安装并配置 Agent Mail CLI：</strong></p>

<p>请阅读 <a href="https://agent.qq.com/doc/cli-setup.md" target="_blank" rel="noreferrer">https://agent.qq.com/doc/cli-setup.md</a> 文档，按照步骤为我安装并配置 Agent Mail CLI。</p>

<p><strong>② 订阅邮件自动分类摘要（可设为定时自动化任务）：</strong></p>

<p>帮我整理今天收到的所有订阅邮件，按来源分类，每封用一句话总结重点，整理生成摘要发给我。</p>

<p><strong>③ 出差/开会后邮件自动按重要度排序并起草回复：</strong></p>

<p>帮我总结一下今天收到的所有邮件，按重要程度排个序，把最新这封邮件的内容总结一下，帮我起草一个回复。</p>

<p><strong>④ 邮件汇总一键生成周报/日报草稿：</strong></p>

<p>帮我整理本周/今天收到的项目相关邮件，生成一份周报/日报草稿。</p>

<p><strong>⑤ 绑定个人 QQ 邮箱并手机微信遥控打包发送本地文件：</strong></p>

<p>绑定指令：这是邮箱号为 xxxxxxx@qq.com，帮我绑定一下我的邮箱，用于通过QQ邮箱本身长期接收和发送邮件。这是我的授权码：<br>远程发件指令：请帮我把桌面上命名为“功能更新汇总”的Excel表格变成压缩包，然后发到我的邮箱，邮箱号是 xxxxxxxxx@qq.com。</p>

<h2><span id="word-heading_42"></span><strong>5. 具体操作流程</strong></h2>

<ul>

<li><strong>Step 1：5 分钟完成 Agent Mail 接入（独立隔离模式）</strong></li>

<li>打开 agent.qq.com 微信扫码并注册专属 @agent.qq.com 邮箱；将页面弹出的配置提示词直接粘贴给 WorkBuddy，几分钟内它会自动完成 CLI 安装与 Skill 部署，最后点击返回的授权链接微信扫码绑定即可。</li>

<li><strong>Step 2：日常邮件一站式收发与附件速读</strong></li>

<li>在同一对话框里直接下达“找上周关于 XX 的邮件”“预览并下载附件”“给老板发邮件汇报项目完成”等指令；WorkBuddy 可直接读取方案、合同、报价单等附件并提炼重点，无需逐个下载打开。</li>

<li><strong>人工检查点</strong>：涉及对外发邮件时，WorkBuddy 会在发送前弹出二次确认，请务必核对收件人、主题、正文语气与附件是否正确。</li>

<li><strong>Step 3：进阶自动化——订阅摘要与周报沉淀</strong></li>

<li>将日常产品更新、技术周刊改投至 Agent Mail，配合定时任务每天自动输出分类摘要；每周五一键读取本周项目往来邮件，直接生成周报草稿。</li>

<li><strong>Step 4：外出应急——手机微信遥控电脑发文件</strong></li>

<li>提前在 QQ 邮箱开通 SMTP 授权码并告知 WorkBuddy 完成绑定；外出时只需在微信里发出文件位置与目标邮箱，电脑端 WorkBuddy 会自动拆解任务（查找文件 → 压缩为 .zip → 调用 SMTP 发送），几分钟后即可在邮箱查收。</li>

<li><strong>避坑提示</strong>：SMTP 授权码属于高敏感凭证，请勿泄露给他人；涉及重要外部客户或商务合同邮件，建议先让 AI 起草回复草稿，人工审阅后再放行发送。</li>

</ul>

<h2><span id="word-heading_43"></span><strong>6. 实现效果图</strong></h2>

<p><img src="/images/whitepapers/workbuddy-scenarios/9f0d7bf074d4-image15.png" alt="WorkBuddy应用场景速查手册操作示意图" width="1080" height="1156" loading="lazy" decoding="async"></p>

<p><br>图片来源：5分钟接入Agent Mail，教你让WorkBuddy自动处理邮件.md</p>

<p><img src="/images/whitepapers/workbuddy-scenarios/6cfecd1e8f10-image16.png" alt="WorkBuddy应用场景速查手册操作示意图" width="1080" height="1156" loading="lazy" decoding="async"></p>

<p><br>图片来源：5分钟接入Agent Mail，教你让WorkBuddy自动处理邮件.md</p>

<p><img src="/images/whitepapers/workbuddy-scenarios/45f7fe682ffb-image17.png" alt="WorkBuddy应用场景速查手册操作示意图" width="282" height="548" loading="lazy" decoding="async"></p>

<p><br>图片来源：手把手教会你：用WorkBuddy手机遥控电脑发邮件.md</p>
