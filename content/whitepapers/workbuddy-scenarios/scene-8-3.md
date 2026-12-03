<h2><span id="word-heading_401"></span><strong>1. 应用场景与核心痛点</strong></h2>

<ul>

<li><strong>典型应用场景</strong>：</li>

<li><strong>大促选品与理性比价（618/日常家电选购）</strong>：跨 8 大电商平台全网比价、查历史价格曲线防“先涨后降”、设定目标价降价自动提醒、拍照跨平台搜同款，以及建立基于官网参数与说明书的客观对比表（如对比扫地机器人）。</li>

<li><strong>AI 一句话点单与安全支付</strong>：结合「美团生活助手」专家与「微信支付 AI 专属卡」，一句话完成选店、领券、团购与安全代付；支持定时自动领美团外卖/到店券、麦当劳点单算热量。</li>

<li><strong>办公 BGM 与轻量生活娱乐</strong>：通过「QQ音乐 Skill」根据当前工作/学习任务（写周报、赶论文、背单词）自动梳理待办并生成专属专注歌单；结合天气与现有衣柜单品提供每日穿搭灵感；体验理性克制的传统文化趣味解读（八字/星盘等）。</li>

<li><strong>核心痛点</strong>：</li>

<li><strong>大促套路深、比价耗时</strong>：先涨后降、复杂凑单、同款不同价，且网上充斥软文和带货测评，普通消费者很难分辨营销话术与真实参数。</li>

<li><strong>传统 AI 只能“给建议”不能“办成事”</strong>：点餐、领券、团购仍需手动切 App 翻找，而直接把主支付账户交给 AI 又担心资金安全。</li>

<li><strong>日常小决策消耗注意力</strong>：每天纠结穿什么、工作时听什么歌，看似小事却反复打断心流。</li>

</ul>

<h2><span id="word-heading_402"></span><strong>2. 前期准备</strong></h2>

<ul>

<li><strong>版本与支付环境</strong>：</li>

<li>如需体验「AI 一句话点单 + 微信支付」，请将 WorkBuddy 升级至 <strong>5.1.1 及以上版本</strong>（注：微信支付 AI 专属卡目前优先支持 Mac 端，后续逐步扩展更多端侧）。</li>

<li>首次下单时，按引导在微信零钱中开通「微信支付 AI 专属卡」（与主账户资金隔离、不碰主账户密码、支持额度限制与笔笔确认）。</li>

<li><strong>按需添加生活消费与娱乐 Skill</strong>：</li>

<li><strong>618 与日常省钱</strong>（主页【专家】→【技能】→【618购物】专区）：什么值得买购物管家、价格查询助手、全网比价（买手）、价格优惠监控助手、唯品会技能集、美团惠省优惠助手、美团红包助手、麦当劳助手（电商从业者另可选 EcomSeer TikTok 电商数据、电商爆款文案生成器、中国电商搜索）。</li>

<li><strong>点单专家</strong>：在专家市场搜索“美团”，一键召唤「美团生活助手」专家。</li>

<li><strong>穿搭与音乐</strong>：添加 每日穿搭灵感（daily-outfit-inspiration）；安装「QQ音乐 Skill」——将安装指令 npx skills add tencentmusic/qqmusic-skills -g 发送给 WorkBuddy 自动安装，并按提示完成 QQ 音乐账号授权。</li>

</ul>

<h2><span id="word-heading_403"></span><strong>3. 大概流程</strong></h2>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>flowchart LR<br>    A[明确日常需求&lt;br/&gt;购物比价/点单/穿搭/BGM] --&gt; B[自动触发对应Skill或专家&lt;br/&gt;比价/美团/QQ音乐/天气穿搭]<br>    B --&gt; C{是否涉及资金交易?}<br>    C -- 是 --&gt; D[候选团购/商品确认&lt;br/&gt;微信支付AI专属卡额度内笔笔确认]<br>    C -- 否 --&gt; E[输出客观参数表 / 专属歌单 / 穿搭方案]<br>    D --&gt; F[订单同步至美团App&lt;br/&gt;到店扫码核销]</p></th></tr></thead><tbody></tbody></table></div>

<h2><span id="word-heading_404"></span><strong>4. 核心提示词指令</strong></h2>

<h3><span id="word-heading_405"></span><strong>指令 A：客观理性的大件商品对比（分离营销话术与可验证参数）</strong></h3>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>比较 3 款扫地机器人，只使用厂商官网、说明书和我提供的报价。<br>表格列出清洁结构、避障、耗材、隐私、保修、价格和不确定项。<br>把营销表述与可验证参数分开，不根据销量自动推荐。<br>最后根据“家中有宠物、门槛 2cm、重视隐私”给条件性建议，<br>不要代替我下单或接受服务条款。</p></th></tr></thead><tbody></tbody></table></div>

<h3><span id="word-heading_406"></span><strong>指令 B：618 全网比价、AI 一句话点单与办公 BGM</strong></h3>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>【AI 一句话点单（召唤美团生活助手专家）】<br>帮我点个烤鱼。<br><br>【618 查价与降价监控（含关键词自动触发 Skill）】<br>帮我查询这款商品近半年的历史价格曲线，并在全网 8 大平台比价计算叠加优惠券后的到手价；如果当前高于目标价 XXX 元，帮我设置降价监控提醒。<br><br>【QQ音乐办公 BGM】<br>我今天下午要写季度复盘报告和整理数据分析表，请先帮我梳理任务框架和待办事项，再结合当前深度专注场景和我的听歌偏好，通过 QQ音乐生成一张专属专注歌单。</p></th></tr></thead><tbody></tbody></table></div>

<h3><span id="word-heading_407"></span><strong>指令 C：传统文化娱乐解读（清晰边界版）</strong></h3>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plaintext<br>使用传统文化娱乐方式，根据我主动提供的信息生成一份八字文化解读。<br>开头明确“仅供娱乐与文化体验，不预测确定未来”。<br>区分排盘计算、传统说法和现代反思问题，不把传统解释写成事实。<br>不提供医疗、投资、法律、婚恋或职业决策建议。<br>结尾把每个结论改写成可验证的自我提问，并提供至少一个反例角度。<br>不要长期保存出生时间和地点，任务结束后提醒我清理输入。</p></th></tr></thead><tbody></tbody></table></div>

<h2><span id="word-heading_408"></span><strong>5. 具体操作流程</strong></h2>

<ul>

<li><strong>大促比价与消费决策</strong>：</li>

<li>在【618购物】专区添加所需比价、查史价与领券 Skill（添加后只要 Prompt 包含关键词即可自动触发）。</li>

<li>选购高客单价商品时，使用「指令 A」强制要求分离营销表述与官网参数，输出多维对比表；日常外卖/到店前调用「美团惠省优惠助手」或「美团红包助手」领券，甚至配置定时自动领券。</li>

<li><strong>AI 一句话点单与安全支付</strong>：</li>

<li>召唤「美团生活助手」专家，输入“帮我点个烤鱼”等自然语言需求。</li>

<li>WorkBuddy 基于位置列出附近高性价比到店团购选项；用户回复确认选哪一个。</li>

<li>首次下单按弹窗指引扫码开通「微信支付 AI 专属卡」（设好专款专用额度），确认金额后发起代付；下单完成后直接进入美团 App「我的订单」出示券码或扫码核销。</li>

<li><strong>每日穿搭与办公 BGM 提效</strong>：</li>

<li>穿搭场景下，输入城市、场合、现有衣柜单品与雷区，要求优先复用已有衣物而非默认推荐购买。</li>

<li>办公/学习前，通过 npx skills add tencentmusic/qqmusic-skills -g 安装并授权「QQ音乐 Skill」，告知当前任务即可一边拆解待办、一边播放适配心流的专属歌单，还支持听歌报告解析与热门榜单速递。</li>

</ul>

<p><strong>关键检查点与避坑提示</strong>：</p>

<ul>

<li><strong>资金安全隔离</strong>：体验 AI 支付务必使用「微信支付 AI 专属卡」并设置合理消费限额，坚持“专款专用、笔笔确认”，切勿向不明第三方 Skill 泄露主账户支付密码。</li>

<li><strong>防范消费误导</strong>：商品对比中需将广告软文、联盟链接与商家评分单独标记，下单前务必回到官方页面核实真实保修与退换政策。</li>

<li><strong>娱乐不越界与隐私清理</strong>：八字、星盘等仅作文化体验与自我提问，绝不作为医疗、投资、婚恋或职业决策依据；任务结束后及时清理出生时间、地点等个人敏感信息。</li>

</ul>

<h2><span id="word-heading_409"></span><strong>6. 实现效果图</strong></h2>

<p><img src="/images/whitepapers/workbuddy-scenarios/be3c02a5d6b2-image128.png" alt="图 8.3-1：WorkBuddy 按“官网参数与营销表述分离”原则生成的 3 款扫地机器人消费对比表（来源：第 14 章 生活助手的价值，是减少琐碎.md）" width="2388" height="1798" loading="lazy" decoding="async"></p>

<p><br>图 8.3-1：WorkBuddy 按“官网参数与营销表述分离”原则生成的 3 款扫地机器人消费对比表（来源：第 14 章 生活助手的价值，是减少琐碎.md）</p>

<p><img src="/images/whitepapers/workbuddy-scenarios/de2465e8214f-image129.png" alt="图 8.3-2：带有明确娱乐边界声明与反思提问的传统文化娱乐解读界面（来源：第 14 章 生活助手的价值，是减少琐碎.md）" width="2346" height="1748" loading="lazy" decoding="async"></p>

<p><br>图 8.3-2：带有明确娱乐边界声明与反思提问的传统文化娱乐解读界面（来源：第 14 章 生活助手的价值，是减少琐碎.md）</p>
