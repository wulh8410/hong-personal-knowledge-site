<p><strong>提效对比</strong>：传统对着截图手动逐条录入整季排期或整学期课表约 40–60 分钟 → WorkBuddy 识图生成脚本自动写入苹果日历并自动同步手机<strong>适用岗位</strong>：通用职场（项目排期/培训日程） / 讲师 / 高校师生（Mac + iPhone 用户）<strong>核心能力</strong>：Craft 模式 + 多模态识图 + 自动生成 AppleScript 脚本</p>

<h2><span id="word-heading_178"></span><strong>1. 痛点场景</strong></h2>

<p>收到公司季度培训排期表、项目里程碑截图或新学期课程表图片，想把几十条日程录进苹果日历设提醒，却发现一条条手填时间、地点和重复周期本身就成了体力活，录到一半就放弃了。</p>

<h2><span id="word-heading_179"></span><strong>2. 前置准备</strong></h2>

<ul>

<li><strong>工作目录</strong>：把清晰的日程表或课程表截图放入本地目录（或直接拖进 WorkBuddy 对话框）。</li>

<li><strong>运行模式</strong>：使用 Craft 模式，让 WorkBuddy 识别图片中的日程字段并输出可直接运行的 AppleScript 代码（Windows 用户可改为生成通用 .ics 日历文件）。</li>

<li><strong>依赖能力</strong>：默认自带多模态识图与代码生成能力，无需安装额外 Skill；Mac 端使用系统自带「脚本编辑器」与「日历」应用。</li>

</ul>

<h2><span id="word-heading_180"></span><strong>3. 核心指令（可直接复制）</strong></h2>

<p><strong>Mac 苹果日历一键导入指令：</strong></p>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plain Text<br>识别这张日程/课表截图中的全部信息（事项或课程名称、开始与结束时间、地点、每周重复规律），生成一段可在 Mac「脚本编辑器」中运行的 AppleScript 代码，将全部日程批量添加到苹果日历【工作排期】中，生效时间从 2026.03.02 到 2026.06.30。生成代码前先用表格列出识别结果供我核对。<br></p></th></tr></thead><tbody></tbody></table></div>

<ul>

<li><strong>替换说明</strong>：替换日期区间与日历名；使用 Windows、飞书或企业微信日历时，把“AppleScript 代码”改为“标准 .ics 日历导入文件”，双击生成的文件即可一键导入。</li>

</ul>

<h2><span id="word-heading_181"></span><strong>4. 执行过程与交付物</strong></h2>

<ul>

<li><strong>自动识图并出脚本</strong>：WorkBuddy 提取截图中的名称、起止时间与地点（若指令要求核对，会先列出确认清单），随后输出可直接复制的 AppleScript 代码（图示以高校课表为例）。</li>

</ul>

<p><img src="/images/whitepapers/workbuddy/59ddb90d1dc2-image50.png" alt="WorkBuddy办公实战指南操作示意图" width="1080" height="1110" loading="lazy" decoding="async"></p>

<p>WorkBuddy 识别课表截图后自动生成可直接复制的 AppleScript 代码<br></p>

<ul>

<li><strong>粘贴运行自动写入</strong>：在 Mac 按 Command + 空格 打开「脚本编辑器」，粘贴代码点击运行；首次运行若系统弹出授权提示，点击「允许」授权「脚本编辑器」访问「日历」。</li>

<li><strong>跨设备自动同步</strong>：打开苹果日历即可看到整季排期或整学期课表完整就位；借助 iCloud 同步，iPhone 手机日历自动更新。</li>

</ul>

<p><img src="/images/whitepapers/workbuddy/22274d50db26-image51.png" alt="WorkBuddy办公实战指南操作示意图" width="1080" height="856" loading="lazy" decoding="async"></p>

<p>脚本运行完成后全部日程自动写入苹果日历并同步至手机<br></p>

<h2><span id="word-heading_182"></span><strong>5. 避坑与进阶提示</strong></h2>

<ul>

<li><strong>避坑</strong>：首次运行脚本导入后，务必快速核对日历三处细节——识别有无漏行、单双周重复规则是否准确、以及同一时间段是否有重叠日程叠在一起。</li>

<li><strong>进阶</strong>：把项目截止日清单、客户拜访计划或考证复习表丢给 WorkBuddy，加一句“每条日程提前 30 分钟加闹钟提醒”，即可生成带提醒的 .ics 文件分发给全团队导入。</li>

</ul>
