<p><strong>提效对比</strong>：下班/周末忘带电脑临时被催要本地资料，传统只能干等回家或折返公司耗时 1–2 小时 → 手机微信发一句话，几分钟内遥控电脑找文件、打包并发邮件<strong>适用岗位</strong>：出差族 / 销售 / 项目管理 / 团队管理者 / 通用职场<strong>核心能力</strong>：Craft 模式 + 手机微信远程对话 + 电脑端执行 + 邮箱 SMTP 授权绑定</p>

<h2><span id="word-heading_166"></span><strong>1. 痛点场景</strong></h2>

<p>中午在外面吃饭、周末躺沙发上或刚坐上高铁，同事和老板突然催着要你公司电脑桌面上的那份汇总表。手边没带电脑，说“晚上回去发”又怕耽误事，折返公司拿更是折腾一两个小时。</p>

<h2><span id="word-heading_167"></span><strong>2. 前置准备</strong></h2>

<ul>

<li><strong>工作目录</strong>：保持公司或家里电脑开机且 WorkBuddy 客户端处于运行状态，提前放行需要远程取用的常用目录（如桌面、工作文件夹）的读写与执行权限。</li>

<li><strong>运行模式</strong>：电脑端保持 Craft 模式运行（已提前完成邮箱绑定与手机微信端打通，配置见第 3 章 3.4 节），外出时直接在手机微信发自然语言指令即可触发电脑端执行。</li>

<li><strong>依赖能力</strong>：以 QQ 邮箱为例，提前打开「QQ 邮箱」→「设置」→「账户」→ 开启「SMTP 服务」并生成授权码；回到电脑端 WorkBuddy 对话框输入邮箱号与授权码完成一次绑定即可长期使用。</li>

</ul>

<h2><span id="word-heading_168"></span><strong>3. 核心指令（可直接复制）</strong></h2>

<p><strong>前期在电脑端一次性绑定邮箱：</strong></p>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plain Text<br>我的邮箱号是 xxxxxxx@qq.com，授权码是 XXXXXXXXXXXXXXXX，请帮我绑定这个邮箱，用于后续通过 QQ 邮箱接收和发送带附件的邮件。<br></p></th></tr></thead><tbody></tbody></table></div>

<p><strong>外出时直接在手机微信发指令遥控电脑：</strong></p>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plain Text<br>请帮我把电脑桌面上命名为“功能更新汇总”的 Excel 表格找出来，打包压缩成 zip 文件，作为附件发送到邮箱 xxxxxxxxx@qq.com，邮件主题写“功能更新汇总表（最新）”，正文简单说明“附件为最新汇总表，请查收”。<br></p></th></tr></thead><tbody></tbody></table></div>

<ul>

<li><strong>替换说明</strong>：将邮箱号、授权码、目标文件名和收件人邮箱替换为实际信息；如果不记得完整文件名，也可只说关键词和大致存放位置让它先搜出来再发。</li>

</ul>

<h2><span id="word-heading_169"></span><strong>4. 执行过程与交付物</strong></h2>

<ul>

<li><strong>手机发令自动拆解</strong>：你在微信发出一句话指令后，电脑端 WorkBuddy 自动拆解为“检索本地文件 → 压缩打包 zip → 调用绑定邮箱发送”三个步骤。</li>

</ul>

<p>[缺图待补：此处需补充手机微信发送遥控指令后电脑端顺利执行完毕的干净脱敏实测截图]</p>

<ul>

<li><strong>后台自动执行并回执</strong>：电脑端在本地自动打包发送，全程无需代码和服务器部署，完成后微信端收到执行结果通知。</li>

<li><strong>收件箱查收交付</strong>：几分钟后打开手机邮箱，打包好的目标文件附件已经躺在收件箱里，直接转发同事或客户即可。</li>

</ul>

<p>[缺图待补：此处需补充手机邮箱收到带 zip 附件邮件的脱敏实测截图（确认时间戳晚于发令时间且无乱码）]</p>

<h2><span id="word-heading_170"></span><strong>5. 避坑与进阶提示</strong></h2>

<ul>

<li><strong>避坑</strong>：外出前除确认电脑未休眠断网外，还需在电脑端 WorkBuddy 提前放行常用工作目录的读写与执行权限，避免远程触发安全检查拦截、要求在电脑端手动确认而卡住任务；邮箱授权码属敏感凭证，绑定后切勿截图外传或在群聊发送。</li>

<li><strong>进阶</strong>：除了远程找文件发邮件，电脑端文件还没改完也可以直接用手机遥控——比如发一句“把桌面上《Q3汇总.xlsx》里华东区数据单独截出来转成 PDF 发我邮箱”，实现真正的移动救急办公。</li>

</ul>
