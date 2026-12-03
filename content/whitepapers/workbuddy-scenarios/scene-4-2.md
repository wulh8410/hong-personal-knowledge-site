<h2><span id="word-heading_177"></span><strong>1. 应用场景与核心痛点</strong></h2>

<ul>

<li><strong>典型应用场景</strong>：</li>

<li><strong>个人与轻量化工具</strong>：食物热量计算器（如「干饭不超标」）、打卡记账、室友拼单、个人订单查询（微信一键登录，各看各的数据）。</li>

<li><strong>业务收集与协同管理</strong>：活动报名表、工单与资产登记、报修拍照上报、作品投稿、一线日常巡检（照片与表单数据直存云数据库）。</li>

<li><strong>政务与一线实战应急</strong>：如北京市密云区基层干部谢局长用 WorkBuddy + CodeBuddy 在近 1 个月内手搓上线的<strong>「叫应」防汛小程序</strong>，将全区隐患点、受威胁险户、包保人员与转移导航装进手机，直接投入暴雨防汛实战。</li>

<li><strong>核心痛点</strong>：</li>

<li><strong>代码与工具链劝退</strong>：传统小程序开发需要学习 WXML/WXSS/JS、配置微信开发者工具、搭建后端服务器与数据库，非技术人员难以入门。</li>

<li><strong>前后端与上线链路割裂</strong>：即便生成了前端页面，账号注册、AppID 绑定、类目选择、微信认证、ICP 备案、代码上传与审核依然步骤繁琐。</li>

<li><strong>报错不会修</strong>：导入微信开发者工具后一旦出现红色报错，新手完全无从下手。</li>

</ul>

<h2><span id="word-heading_178"></span><strong>2. 前期准备</strong></h2>

<ul>

<li><strong>方案 A（推荐，全栈直出上线链路）</strong>：</li>

<li>将 WorkBuddy PC 端升级至 <strong>5.6.1 及以上版本</strong>，支持内置「应用生成 → 自动连接云服务 → 一键分享发布体验版/14天试用版」全链路，常规流程无需提前装开发者工具。</li>

<li><strong>方案 B（传统本地代码 + 微信开发者工具链路）</strong>：</li>

<li>在 WorkBuddy 左侧「专家」栏准备好<strong>「微信小程序开发者」</strong>专家。</li>

<li>下载并安装官方<strong>微信开发者工具</strong>（扫码登录）。</li>

<li><strong>正式上线必备资质（长期运营需提前准备）</strong>：</li>

<li>前往微信公众平台（<a href="https://mp.weixin.qq.com" target="_blank" rel="noreferrer">https://mp.weixin.qq.com</a>）注册正式小程序账号获取 <strong>AppID</strong>（注意：<strong>测试号无法上传代码提交审核</strong>）。</li>

<li>完善小程序名称、头像、功能介绍与主营类目（游戏需单独选游戏类目），并完成<strong>微信认证</strong>（个人认证 30 元 / 企业认证 300 元）与 <strong>小程序备案</strong>（审核约需 5 个工作日）。</li>

</ul>

<h2><span id="word-heading_179"></span><strong>3. 大概流程</strong></h2>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>flowchart TD<br>    A[明确需求: 谁用 / 存什么数据 / 跑通什么流程] --&gt; B{选择开发路径}<br>    B --&gt;|路径A: 5.6.1+全栈直出| C1[代码开发→小程序 生成全栈应用]<br>    C1 --&gt; D1[一键关联云数据库/登录认证/文件存储/AI调用]<br>    D1 --&gt; E1[点击「分享」绑定账号发体验版 或 创建14天试用版]<br>    B --&gt;|路径B: 召唤专家+本地导入| C2[召唤「微信小程序开发者」生成项目目录]<br>    C2 --&gt; D2[定位 app.json 所在目录并导入微信开发者工具]<br>    D2 --&gt; E2[复制报错回传 WorkBuddy 修复 → 预览并上传代码]<br>    E1 --&gt; F[微信公众平台提交审核 1-7 天 → 正式发布上线]<br>    E2 --&gt; F</p></th></tr></thead><tbody></tbody></table></div>

<h2><span id="word-heading_180"></span><strong>4. 核心提示词指令</strong></h2>

<h3><span id="word-heading_181"></span><strong>（1）召唤「微信小程序开发者」生成工具型小程序</strong></h3>

<p>帮我做一个小程序。它的主要功能是通过输入摄入食物来计算碳水、脂肪、蛋白质的含量，面向普通群众和健身爱好者，页面简单干净。</p>

<h3><span id="word-heading_182"></span><strong>（2）全栈小程序生成（需明确带上「微信小程序」与数据/交互诉求）</strong></h3>

<p>帮我做一个活动报名与日常巡检微信小程序。面向对象为团队内部成员，需要支持微信登录、填写巡检表单、上传现场照片附件、数据长期保存在云端，并支持管理员查看汇总记录。</p>

<h3><span id="word-heading_183"></span><strong>（3）已有网页一键转微信小程序</strong></h3>

<p>请把当前已经生成好的网页应用改造成微信小程序版本，保留原有核心功能与数据结构。</p>

<h3><span id="word-heading_184"></span><strong>（4）开发者工具报错回传自动修复</strong></h3>

<p>在微信开发者工具中编译时调试器出现以下报错信息：【直接粘贴错误日志段】，请直接在本地生成的文件中帮我定位并修改错误代码。</p>

<h2><span id="word-heading_185"></span><strong>5. 具体操作流程</strong></h2>

<h3><span id="word-heading_186"></span><strong>路径 A：WorkBuddy 5.6.1+ 全栈生成与一键上线（最省心）</strong></h3>

<ul>

<li><strong>选择入口并明确写明「微信小程序」</strong>：打开 WorkBuddy → 切到<strong>「代码开发」</strong>模式 → 选择<strong>「小程序」</strong>推荐场景，或直接在对话框输入需求（务必写清「微信小程序」避免生成普通网页，并说明是否需要长期存数据、登录、传图、多人参与）。</li>

<li><strong>自动关联云服务</strong>：生成后如涉及数据保存、手机号/微信登录、图片上传或大模型调用，WorkBuddy 会主动提示接入云数据库、登录认证、文件存储与 AI 调用；确认后自动完成连接。点击预览区应用名旁的<strong>「云服务」</strong>标签即可实时查看数据、文件、用户与访问统计。</li>

<li><strong>分享发布与真机测试</strong>：点击应用空间右上角<strong>「分享」</strong>进入发布流程：</li>

<li>已有小程序账号：扫码绑定 → 发布体验版真机测试 → 按微信官方流程提交审核发布正式版。</li>

<li>暂无账号：先创建 <strong>14 天试用版</strong>快速验证功能（注意：试用版仅用于体验验证，暂不支持直接转为正式版）。</li>

<li><strong>上线后持续运营管理</strong>：从左下角<strong>「设置 → 数据管理 → 应用」</strong>统一管理已发布的小程序、云服务数据，或一键跳转回对应任务继续迭代；如需深度调试，也可从 WorkBuddy 直接唤起微信开发者工具。</li>

</ul>

<h3><span id="word-heading_187"></span><strong>路径 B：召唤「微信小程序开发者」+ 微信开发者工具手动导入发布</strong></h3>

<ul>

<li><strong>召唤专家并生成代码</strong>：在左侧「专家」栏（或对话框下方「Craft → 召唤专家」）搜索并召唤<strong>「微信小程序开发者」</strong>，输入需求后等待任务列表（基础结构 → 核心逻辑 → UI → 存储）执行完毕。</li>

<li><strong>精准定位项目根目录（关键检查点！）</strong>：点击任务右侧 ... →「打开文件夹」，<strong>务必找到 </strong><strong>app.json</strong><strong> 所在的文件夹/一级目录</strong>（有时 WorkBuddy 会在任务文件夹下再建一层子目录），记住该路径。</li>

<li><strong>导入微信开发者工具</strong>：打开微信开发者工具扫码登录 → 点击「+」新建项目 → 目录选择 app.json 所在文件夹 → 填入已注册的正式 <strong>AppID</strong> → 创建进入开发界面。</li>

<li><strong>排错与预览</strong>：若下方调试器出现红色感叹号报错，直接复制报错片段粘贴回 WorkBuddy 原任务对话让它直接修改本地文件，改完后在微信开发者工具中依次点击<strong>「资源管理器刷新」</strong>和<strong>「编译刷新」</strong>，再点「预览 / 编译并预览」进行真机模拟操作。</li>

<li><strong>上传与提审</strong>：确认无误后点击右上角「上传」填写版本号 → 登录微信公众平台「版本管理」在开发版本中点击「提交审核」（约 1–7 天）→ 审核通过后点击「发布」上线。</li>

<li><strong>避坑提示</strong>：正式上线前务必匹配正确的<strong>主营类目</strong>（直接影响审核是否通过），且不可使用测试号上传代码。</li>

</ul>

<h2><span id="word-heading_188"></span><strong>6. 实现效果图</strong></h2>

<p><img src="/images/whitepapers/workbuddy-scenarios/586159e59887-image60.gif" alt="图 4.2-1：零代码生成的食物热量计算小程序「干饭不超标」交互演示（来源：0基础小程序搭建教程：从开发到注册手把手教你.md）" width="500" height="744" loading="lazy" decoding="async"></p>

<p><br>图 4.2-1：零代码生成的食物热量计算小程序「干饭不超标」交互演示（来源：0基础小程序搭建教程：从开发到注册手把手教你.md）</p>

<p><img src="/images/whitepapers/workbuddy-scenarios/7ed0d179e13c-image61.png" alt="图 4.2-2：WorkBuddy 全栈小程序预览与「云服务」数据/文件/用户一体化管理界面（来源：WorkBuddy里能直接生成、上线小程序啦！.md）" width="1080" height="821" loading="lazy" decoding="async"></p>

<p><br>图 4.2-2：WorkBuddy 全栈小程序预览与「云服务」数据/文件/用户一体化管理界面（来源：WorkBuddy里能直接生成、上线小程序啦！.md）</p>

<p><img src="/images/whitepapers/workbuddy-scenarios/00926950ad41-image62.png" alt="图 4.2-3：基层干部借助 WorkBuddy 开发并投入防汛实战的“叫应”微信小程序报道截图（来源：手搓“叫应”防汛小程序，Buddy为这位局长点赞！.md）" width="1066" height="1192" loading="lazy" decoding="async"></p>

<p><br>图 4.2-3：基层干部借助 WorkBuddy 开发并投入防汛实战的“叫应”微信小程序报道截图（来源：手搓“叫应”防汛小程序，Buddy为这位局长点赞！.md）</p>
