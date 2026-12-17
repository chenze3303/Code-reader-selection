# beUI 设计与动效规范 · 海康读码器工具箱

范围为 [Web 注册表](https://beui.dev/r/registry.json) 的 243 个非主题条目。排除独立的 Native、Pro。下文来源按整行标注。D 是文档，C 是源码，L 是[工具箱本地实现](css/beui.css)。像素均指 CSS px。未把源码参数写成浏览器实测值。

## 一、视觉语言

|编号|对象|参数|来源|
|---|---|---|---|
|V1|亮色画布、正文、辅助字、线条|oklch(99% 0 0)、oklch(15% 0 0)、oklch(50% 0 0)、oklch(15% 0 0 / 6%)|[D 主题](https://beui.dev/docs/theme)|
|V2|暗色画布、正文、辅助字|#151515、oklch(96% 0 0)、oklch(62% 0 0)|D 主题|
|V3|标准玻璃|oklch(99% 0 0 / 55%)，模糊 20px，饱和度 160%，描边 oklch(15% 0 0 / 8%)|D 主题|
|V4|强、薄玻璃|白色 #fff 透明通道 70% / 45%，模糊 16px / 12px|D 主题|
|V5|标准玻璃阴影|内侧 0 1px 0 0 rgb(255 255 255 / 6%)，外侧 0 24px 60px -24px rgb(0 0 0 / 45%)|D 主题|
|V6|卡片与按钮|卡片 rounded-2xl 按默认主题折算 16px，按钮 rounded-full 取高度的一半|[C Card](https://beui.dev/r/card.json)、[C Button](https://beui.dev/r/button-base.json)|
|V7|工具箱原配色|顶栏 #0A1628，导航 #1A2B4A，主色 #f76504，画布 #EEF1F6，面板 #F5F7FA，正文 #1A2332。暗色沿用原主题|[C 原站样式](css/style.css)|

## 二、组件核心交互

下表每行的链接是该行全部参数的 C 来源。按注册表顺序列出动作和第三节参数索引。扫描主文件中直接声明的 duration（秒转 ms）、公用曲线与弹簧引用、显式刚度 k、阻尼 c、质量 m。多值是不同阶段的候选集合，不跨阶段配对。音效条目只列事件，避免把合成器包络当成界面过渡。可用组件英文名搜索。


### 布局与控件

|源码 C|触发及反馈|时长 ms|曲线、弹簧及局部参数|
|---|---|---|---|
|[bookshelf](https://beui.dev/r/bookshelf.json)|点击书脊翻转封面|420, 500, 0, 200|EASE_OUT, SPRING_MOUSE|
|[dropdown-menu](https://beui.dev/r/dropdown-menu.json)|打开菜单并选择|100|SPRING_PANEL|
|[before-after-slider](https://beui.dev/r/before-after-slider.json)|拖分界线比较|—|EASE_IN_OUT, SPRING_GLIDE, SPRING_MOUSE, SPRING_PRESS|
|[timeline](https://beui.dev/r/timeline.json)|沿时间轴浏览|—|k=120, c=24, m=1|
|[alert](https://beui.dev/r/alert.json)|显示警示|120, 180, 200, 100|EASE_OUT, EASE_OUT_CSS, SPRING_LAYOUT, SPRING_PRESS|
|[collapsible](https://beui.dev/r/collapsible.json)|展开收起内容|0|EASE_OUT, SPRING_LAYOUT|
|[aspect-ratio](https://beui.dev/r/aspect-ratio.json)|按比例适配容器|—|SPRING_LAYOUT|
|[arc-picker](https://beui.dev/r/arc-picker.json)|沿弧线选值|—|SPRING_GLIDE, SPRING_LAYOUT|
|[sortable-stack](https://beui.dev/r/sortable-stack.json)|拖动重排|0|SPRING_LAYOUT|
|[morphing-lightbox](https://beui.dev/r/morphing-lightbox.json)|放大图片再还原|280, 100, 0|EASE_DRAWER, EASE_OUT, SPRING_LAYOUT, SPRING_PRESS|
|[date-range-picker](https://beui.dev/r/date-range-picker.json)|选择起止日期|—|—|
|[card](https://beui.dev/r/card.json)|容纳标题与内容|—|SPRING_PRESS|
|[color-picker](https://beui.dev/r/color-picker.json)|拾取颜色|120, 500, 400, 200, 300, 0, 100, 160|EASE_OUT, SPRING_GLIDE, SPRING_LAYOUT, SPRING_PRESS, k=520, c=24, m=0.6, b=0.2|
|[color-selector](https://beui.dev/r/color-selector.json)|切换色样|—|SPRING_LAYOUT, SPRING_PRESS|
|[pagination](https://beui.dev/r/pagination.json)|翻页|—|EASE_OUT, SPRING_LAYOUT|
|[avatar-group](https://beui.dev/r/avatar-group.json)|聚合头像|140, 180, 160|EASE_OUT, SPRING_LAYOUT, SPRING_PRESS|
|[breadcrumb](https://beui.dev/r/breadcrumb.json)|沿路径返回|200|EASE_OUT, SPRING_LAYOUT|
|[tilt-card](https://beui.dev/r/tilt-card.json)|指针移动带动倾斜|—|SPRING_MOUSE|
|[button-metallic](https://beui.dev/r/button-metallic.json)|金属按钮按压|8000, 900, 0|EASE_IN_OUT, EASE_OUT|
|[button-base](https://beui.dev/r/button-base.json)|按压并释放|800|EASE_OUT, SPRING_PRESS|
|[button-stateful](https://beui.dev/r/button-stateful.json)|提交后切换状态|160, 150, 0|EASE_OUT, SPRING_SWAP|
|[button-magnetic](https://beui.dev/r/button-magnetic.json)|指针吸附按钮|—|—|
|[expanding-arrow-button](https://beui.dev/r/expanding-arrow-button.json)|悬停伸展箭头|0|EASE_OUT, SPRING_LAYOUT, SPRING_PRESS|
|[hold-action-button](https://beui.dev/r/hold-action-button.json)|长按完成|1100|EASE_OUT, SPRING_PRESS|
|[slide-action-button](https://beui.dev/r/slide-action-button.json)|滑动确认|—|EASE_OUT, SPRING_LAYOUT, SPRING_PRESS|
|[expandable-control](https://beui.dev/r/expandable-control.json)|展开控制项|0|k=220, c=17, m=0.85|
|[adaptive-stepper](https://beui.dev/r/adaptive-stepper.json)|切换步骤|600000, 0|EASE_OUT, SPRING_PRESS|
|[marquee](https://beui.dev/r/marquee.json)|循环平移|—|—|
|[tabs](https://beui.dev/r/tabs.json)|点击切换指示块|0, 180|EASE_OUT, SPRING_SWAP, k=245, c=36, m=1.2|
|[switch](https://beui.dev/r/switch.json)|切换开关|600, 0|k=800, c=80, m=4|
|[input](https://beui.dev/r/input.json)|聚焦输入|450, 350, 200|EASE_OUT|
|[select](https://beui.dev/r/select.json)|打开选项并回填|150, 0, 180, 120, 80|EASE_OUT, b=0.12|
|[select-morph](https://beui.dev/r/select-morph.json)|触发器变形为选单|350, 0|SPRING_MORPH, b=0|
|[combobox](https://beui.dev/r/combobox.json)|输入过滤并选择|—|—|
|[multi-select](https://beui.dev/r/multi-select.json)|增删多个选项|—|—|
|[checkbox](https://beui.dev/r/checkbox.json)|勾选反选|0, 160|EASE_OUT, SPRING_PRESS|
|[radio](https://beui.dev/r/radio.json)|互斥选择|0|SPRING_LAYOUT, SPRING_PRESS|
|[bottom-sheet](https://beui.dev/r/bottom-sheet.json)|从底部拉出|500, 180|EASE_DRAWER|
|[pull-to-refresh](https://beui.dev/r/pull-to-refresh.json)|下拉松手刷新|900, 1200, 160|EASE_IN_OUT, EASE_OUT, SPRING_PANEL, SPRING_SWAP|
|[shared-layout-bg](https://beui.dev/r/shared-layout-bg.json)|背景跟随选项|0|SPRING_LAYOUT|
|[bounce-sidebar](https://beui.dev/r/bounce-sidebar.json)|侧栏弹性切换|0|k=280, c=18, m=0.3|
|[animated-sidebar](https://beui.dev/r/animated-sidebar.json)|侧栏展开收起|0, 120|SPRING_LAYOUT|
|[file-tree](https://beui.dev/r/file-tree.json)|展开目录|220, 300, 0|EASE_OUT, SPRING_LAYOUT, SPRING_SWAP|
|[preview-rail](https://beui.dev/r/preview-rail.json)|选择预览项|0, 120|EASE_OUT, SPRING_LAYOUT|
|[dock](https://beui.dev/r/dock.json)|悬停放大图标|0|SPRING_LAYOUT|
|[tooltip](https://beui.dev/r/tooltip.json)|悬停显示提示|—|—|
|[context-menu](https://beui.dev/r/context-menu.json)|右击打开菜单|0, 100, 80|EASE_OUT, SPRING_PANEL|
|[popover](https://beui.dev/r/popover.json)|锚点弹出|150, 120, 0|b=0.15|
|[popover-morph](https://beui.dev/r/popover-morph.json)|锚点变形展开|260, 200, 120|EASE_OUT, SPRING_PANEL, b=0|
|[morphing-modal](https://beui.dev/r/morphing-modal.json)|触发器展开对话框|150, 200, 180, 240, 140, 160|EASE_OUT, SPRING_PANEL|
|[center-morph-modal](https://beui.dev/r/center-morph-modal.json)|居中展开对话框|430, 300, 140, 100|EASE_OUT|
|[text-scramble](https://beui.dev/r/text-scramble.json)|字符扰动还原|—|—|
|[chromatic-text-reveal](https://beui.dev/r/chromatic-text-reveal.json)|分色显字|0, 280, 360|EASE_IN_OUT, EASE_OUT|
|[text-reveal](https://beui.dev/r/text-reveal.json)|逐步显字|250, 700, 900|EASE_OUT, k=140, c=26, m=1.2|
|[text-shimmer](https://beui.dev/r/text-shimmer.json)|高光扫字|—|—|
|[text-cascade](https://beui.dev/r/text-cascade.json)|依次显字|—|—|
|[digit-swap](https://beui.dev/r/digit-swap.json)|数位替换|—|EASE_OUT|
|[number-ticker](https://beui.dev/r/number-ticker.json)|数值滚动|0|EASE_OUT|
|[animated-number](https://beui.dev/r/animated-number.json)|数值插值|—|EASE_OUT|
|[animated-badge](https://beui.dev/r/animated-badge.json)|徽标状态更新|140, 0, 1600, 1000|EASE_IN_OUT, EASE_OUT, SPRING_LAYOUT, SPRING_SWAP|
|[action-swap-cascade](https://beui.dev/r/action-swap-cascade.json)|逐级换动作|—|—|
|[action-swap-blur](https://beui.dev/r/action-swap-blur.json)|模糊换动作|—|—|
|[action-swap-roll](https://beui.dev/r/action-swap-roll.json)|滚动换动作|—|—|
|[animated-toast-stack](https://beui.dev/r/animated-toast-stack.json)|叠放通知并滑除|220, 160, 120, 0|EASE_OUT|
|[theme-toggle](https://beui.dev/r/theme-toggle.json)|切换主题|—|EASE_OUT_CSS|
|[wave-reveal](https://beui.dev/r/wave-reveal.json)|波形揭示|—|EASE_IN_OUT, EASE_OUT, SPRING_PRESS|
|[qr-code](https://beui.dev/r/qr-code.json)|编码生成图码|—|—|
|[bouncy-accordion](https://beui.dev/r/bouncy-accordion.json)|弹性展开面板|550, 580, 180, 420, 0|EASE_OUT, b=0.38,0.32,0.28|
|[drawer](https://beui.dev/r/drawer.json)|从边缘拉出|450, 300, 200, 250, 150|EASE_DRAWER, EASE_OUT|
|[smooth-scroll](https://beui.dev/r/smooth-scroll.json)|平滑滚动|—|EASE_SCROLL|
|[scroll-progress](https://beui.dev/r/scroll-progress.json)|滚动更新进度|—|k=120, c=30, m=0.6|
|[parallax](https://beui.dev/r/parallax.json)|随滚动分层移动|—|k=120, c=30, m=0.6|
|[scroll-to](https://beui.dev/r/scroll-to.json)|跳转锚点|—|—|
|[scroll-reveal](https://beui.dev/r/scroll-reveal.json)|进入视口显示|—|EASE_OUT|
|[range-slider-inline](https://beui.dev/r/range-slider-inline.json)|行内拖动选值|—|SPRING_BOUNCY, SPRING_GLIDE, k=500, c=14, m=0.7|
|[range-slider](https://beui.dev/r/range-slider.json)|拖滑块选值|—|SPRING_BOUNCY, SPRING_GLIDE, k=500, c=14, m=0.7|
|[range-slider-fluid](https://beui.dev/r/range-slider-fluid.json)|拖动改变填充|—|SPRING_GLIDE, SPRING_PRESS|
|[range-slider-wave](https://beui.dev/r/range-slider-wave.json)|波形反馈|0|SPRING_BAR, k=420, c=20, m=0.5|
|[range-slider-bubble](https://beui.dev/r/range-slider-bubble.json)|浮标跟随|120|SPRING_GLIDE, SPRING_PANEL, SPRING_PRESS, SPRING_TILT, k=260, c=22, m=0.4|
|[range-slider-ruler](https://beui.dev/r/range-slider-ruler.json)|刻度对齐|—|SPRING_SNAP, k=500, c=40, m=0.6|
|[wheel-picker](https://beui.dev/r/wheel-picker.json)|滚轮吸附|—|—|
|[table](https://beui.dev/r/table.json)|按行列读数|—|—|
|[table-editable](https://beui.dev/r/table-editable.json)|编辑单元格|—|—|
|[table-async](https://beui.dev/r/table-async.json)|异步刷新行|—|—|
|[shader-background](https://beui.dev/r/shader-background.json)|着色器绘制背景|—|—|
|[cylinder-carousel](https://beui.dev/r/cylinder-carousel.json)|转动轮播|—|k=40, c=20, m=3|
|[loader](https://beui.dev/r/loader.json)|等待时循环|1400|EASE_IN_OUT|

### 数据图形

|源码 C|触发及反馈|时长 ms|曲线、弹簧及局部参数|
|---|---|---|---|
|[line-chart](https://beui.dev/r/line-chart.json)|沿折线读值|—|—|
|[bar-chart](https://beui.dev/r/bar-chart.json)|比较柱高|—|—|
|[sparkline](https://beui.dev/r/sparkline.json)|观察趋势|0, 120|EASE_OUT, SPRING_LAYOUT|
|[sankey-chart](https://beui.dev/r/sankey-chart.json)|沿流向读权重|—|—|
|[treemap](https://beui.dev/r/treemap.json)|按面积比重读值|—|—|
|[candlestick-chart](https://beui.dev/r/candlestick-chart.json)|比较开收高低|—|—|
|[donut-chart](https://beui.dev/r/donut-chart.json)|按扇区读占比|—|—|
|[volume-profile](https://beui.dev/r/volume-profile.json)|按价位读成交量|—|—|
|[status-bar](https://beui.dev/r/status-bar.json)|分段读状态|—|—|
|[composition-chart](https://beui.dev/r/composition-chart.json)|比较组成|—|—|
|[funnel-chart](https://beui.dev/r/funnel-chart.json)|比较阶段损耗|—|EASE_OUT|
|[liquidity-heatmap](https://beui.dev/r/liquidity-heatmap.json)|读流动性分布|280|EASE_OUT|
|[bump-chart](https://beui.dev/r/bump-chart.json)|跟踪排名|—|—|
|[order-book](https://beui.dev/r/order-book.json)|查看买卖盘|0|SPRING_PANEL|
|[heat-calendar](https://beui.dev/r/heat-calendar.json)|按日读强度|—|—|
|[returns-calendar](https://beui.dev/r/returns-calendar.json)|按日读收益|—|—|
|[price-target-fan](https://beui.dev/r/price-target-fan.json)|查看预测区间|—|—|

### 游戏

|源码 C|触发及反馈|时长 ms|曲线、弹簧及局部参数|
|---|---|---|---|
|[crash](https://beui.dev/r/crash.json)|启动并在坠落前退出|150, 200, 600, 250|EASE_IN, EASE_OUT|
|[crash-balloon](https://beui.dev/r/crash-balloon.json)|气球破裂前退出|200, 0, 600, 250|EASE_IN, EASE_IN_OUT, EASE_OUT|
|[crash-tower](https://beui.dev/r/crash-tower.json)|逐层挑战|350, 600, 150, 300|EASE_IN, EASE_OUT, b=0.25,0.3|
|[mines](https://beui.dev/r/mines.json)|揭格避雷|300, 350, 120, 200, 450, 150, 400, 250, 0|EASE_OUT, b=0,0.4,0.15,0.3|
|[plinko](https://beui.dev/r/plinko.json)|落球碰撞|300, 120, 150|EASE_IN, EASE_OUT|
|[slide-game](https://beui.dev/r/slide-game.json)|滑动开奖|350, 400|EASE_OUT, b=0.2|

### 动作反馈

|源码 C|触发及反馈|时长 ms|曲线、弹簧及局部参数|
|---|---|---|---|
|[like-button](https://beui.dev/r/like-button.json)|点赞切换|320, 180, 420, 400, 0|EASE_OUT, SPRING_PRESS|
|[bookmark-button](https://beui.dev/r/bookmark-button.json)|收藏切换|200, 220, 100, 0, 150|EASE_IN, EASE_OUT, SPRING_PRESS, k=520, c=26, m=0.7|
|[upvote-button](https://beui.dev/r/upvote-button.json)|投票计数|160, 340, 240, 600, 0|EASE_OUT, SPRING_PRESS, SPRING_SWAP|
|[copy-button](https://beui.dev/r/copy-button.json)|复制并确认|120, 280, 0|EASE_OUT, SPRING_PRESS, SPRING_SWAP|
|[text-morph](https://beui.dev/r/text-morph.json)|文字变形|160, 120, 0|EASE_OUT, SPRING_LAYOUT, SPRING_LETTER, SPRING_SWAP, k=520, c=22, m=0.6|
|[follow-button](https://beui.dev/r/follow-button.json)|关注切换|120, 260, 800, 0|EASE_OUT, SPRING_PRESS, SPRING_SWAP|
|[star-rating](https://beui.dev/r/star-rating.json)|选星评分|280, 180, 120, 420, 450, 0|EASE_OUT, SPRING_PRESS|
|[add-to-cart](https://beui.dev/r/add-to-cart.json)|加入购物车|140, 120, 0|EASE_OUT, SPRING_SWAP|
|[delete-button](https://beui.dev/r/delete-button.json)|删除确认|120, 300, 800, 0|EASE_OUT, SPRING_SWAP|
|[download-button](https://beui.dev/r/download-button.json)|下载进度反馈|140, 160, 320, 900, 700, 300, 0|EASE_IN, EASE_IN_OUT, EASE_OUT, SPRING_GLIDE, SPRING_PRESS, SPRING_SWAP|
|[send-button](https://beui.dev/r/send-button.json)|发送反馈|140, 160, 280, 550, 800, 600, 0|EASE_IN, EASE_IN_OUT, EASE_OUT, SPRING_PRESS, SPRING_SWAP|
|[refresh-button](https://beui.dev/r/refresh-button.json)|刷新旋转|140, 160, 280, 180, 500, 650, 1100, 0, 300|EASE_IN, EASE_IN_OUT, EASE_OUT, SPRING_PRESS|
|[message-status](https://beui.dev/r/message-status.json)|切换送达状态|160, 120, 2400, 180, 240, 340, 0|EASE_IN, EASE_OUT, SPRING_PRESS, SPRING_SWAP|
|[notification-bell](https://beui.dev/r/notification-bell.json)|通知提醒|800, 400, 320, 600, 180, 300, 120|EASE_IN, EASE_OUT, SPRING_PRESS|
|[reaction-picker](https://beui.dev/r/reaction-picker.json)|选择表情|140, 500, 120|EASE_IN, EASE_IN_OUT, EASE_OUT, SPRING_BLOB, SPRING_HOVER, SPRING_JELLY, SPRING_PANEL, SPRING_PRESS, SPRING_REVEAL, SPRING_RISE, SPRING_SWAP, k=520,600,340,620, c=22,26,32,34,14, m=0.6,0.5,0.8|
|[share-button](https://beui.dev/r/share-button.json)|打开分享|180, 120|EASE_OUT, SPRING_FAN, SPRING_HOVER, SPRING_PRESS, SPRING_SWAP, k=480,600, c=24,26, m=0.6,0.5|
|[mute-toggle](https://beui.dev/r/mute-toggle.json)|静音切换|160, 220, 600, 0, 300, 340|EASE_IN, EASE_OUT, SPRING_PRESS|
|[lock-toggle](https://beui.dev/r/lock-toggle.json)|锁定切换|500, 460, 340, 200, 0|EASE_IN_OUT, EASE_OUT, SPRING_PRESS|
|[poll-vote](https://beui.dev/r/poll-vote.json)|投票显示结果|700, 260, 200, 220, 0, 140, 100|EASE_IN, EASE_OUT, SPRING_LAYOUT, SPRING_PRESS|
|[status-icon](https://beui.dev/r/status-icon.json)|切换状态图标|400, 1400, 500, 240, 300, 140, 120, 150|EASE_IN_OUT, EASE_OUT, SPRING_SWAP, b=0|
|[confetti](https://beui.dev/r/confetti.json)|撒彩纸|—|—|
|[click-burst](https://beui.dev/r/click-burst.json)|点击扩散|600|EASE_OUT|
|[clap-button](https://beui.dev/r/clap-button.json)|鼓掌计数|260, 240, 220, 320, 360, 160|EASE_OUT, SPRING_PRESS, k=520, c=15, m=0.6|
|[password-reveal](https://beui.dev/r/password-reveal.json)|显隐密码|200, 120, 150, 0|EASE_OUT, SPRING_MOUSE, SPRING_PRESS, k=520,640,480,600, c=13,15,17,14, m=0.6,0.5|
|[task-check](https://beui.dev/r/task-check.json)|勾选任务|0, 140, 220, 120, 450, 300, 160, 360, 200, 80, 50, 40|EASE_OUT, SPRING_PRESS, k=520,600,260, c=14,13,11, m=0.6,0.5|
|[resend-button](https://beui.dev/r/resend-button.json)|重发倒计时|120, 160, 240, 800, 0|EASE_OUT, SPRING_PRESS, SPRING_SWAP, k=300,520, c=12,14, m=0.8,0.6|
|[pin-button](https://beui.dev/r/pin-button.json)|固定切换|120, 140, 300, 240, 400, 200, 0|EASE_OUT, SPRING_PRESS, k=640, c=12, m=0.6|
|[back-to-top](https://beui.dev/r/back-to-top.json)|回到页首|180, 150, 160, 360, 0|EASE_IN, EASE_OUT, SPRING_PRESS, k=420,520, c=15,14, m=0.7,0.6|

### 声音

|源码 C|触发及反馈|时长 ms|曲线、弹簧及局部参数|
|---|---|---|---|
|[sound-kit](https://beui.dev/r/sound-kit.json)|选择并试听音效|音频|—|
|[tap-sound](https://beui.dev/r/tap-sound.json)|触发 tap 事件时播放对应音效|音频|—|
|[press-sound](https://beui.dev/r/press-sound.json)|触发 press 事件时播放对应音效|音频|—|
|[type-sound](https://beui.dev/r/type-sound.json)|触发 type 事件时播放对应音效|音频|—|
|[select-sound](https://beui.dev/r/select-sound.json)|触发 select 事件时播放对应音效|音频|—|
|[toggle-sound](https://beui.dev/r/toggle-sound.json)|触发 toggle 事件时播放对应音效|音频|—|
|[open-sound](https://beui.dev/r/open-sound.json)|触发 open 事件时播放对应音效|音频|—|
|[close-sound](https://beui.dev/r/close-sound.json)|触发 close 事件时播放对应音效|音频|—|
|[navigate-sound](https://beui.dev/r/navigate-sound.json)|触发 navigate 事件时播放对应音效|音频|—|
|[success-sound](https://beui.dev/r/success-sound.json)|触发 success 事件时播放对应音效|音频|—|
|[error-sound](https://beui.dev/r/error-sound.json)|触发 error 事件时播放对应音效|音频|—|
|[warning-sound](https://beui.dev/r/warning-sound.json)|触发 warning 事件时播放对应音效|音频|—|
|[notify-sound](https://beui.dev/r/notify-sound.json)|触发 notify 事件时播放对应音效|音频|—|
|[copy-sound](https://beui.dev/r/copy-sound.json)|触发 copy 事件时播放对应音效|音频|—|
|[delete-sound](https://beui.dev/r/delete-sound.json)|触发 delete 事件时播放对应音效|音频|—|
|[drop-sound](https://beui.dev/r/drop-sound.json)|触发 drop 事件时播放对应音效|音频|—|
|[tick-sound](https://beui.dev/r/tick-sound.json)|触发 tick 事件时播放对应音效|音频|—|
|[bell-sound](https://beui.dev/r/bell-sound.json)|触发 bell 事件时播放对应音效|音频|—|
|[bubble-sound](https://beui.dev/r/bubble-sound.json)|触发 bubble 事件时播放对应音效|音频|—|
|[burst-sound](https://beui.dev/r/burst-sound.json)|触发 burst 事件时播放对应音效|音频|—|
|[buzz-sound](https://beui.dev/r/buzz-sound.json)|触发 buzz 事件时播放对应音效|音频|—|
|[camera-sound](https://beui.dev/r/camera-sound.json)|触发 camera 事件时播放对应音效|音频|—|
|[check-sound](https://beui.dev/r/check-sound.json)|触发 check 事件时播放对应音效|音频|—|
|[chime-sound](https://beui.dev/r/chime-sound.json)|触发 chime 事件时播放对应音效|音频|—|
|[coin-sound](https://beui.dev/r/coin-sound.json)|触发 coin 事件时播放对应音效|音频|—|
|[collapse-sound](https://beui.dev/r/collapse-sound.json)|触发 collapse 事件时播放对应音效|音频|—|
|[connect-sound](https://beui.dev/r/connect-sound.json)|触发 connect 事件时播放对应音效|音频|—|
|[disconnect-sound](https://beui.dev/r/disconnect-sound.json)|触发 disconnect 事件时播放对应音效|音频|—|
|[dismiss-sound](https://beui.dev/r/dismiss-sound.json)|触发 dismiss 事件时播放对应音效|音频|—|
|[dock-sound](https://beui.dev/r/dock-sound.json)|触发 dock 事件时播放对应音效|音频|—|
|[expand-sound](https://beui.dev/r/expand-sound.json)|触发 expand 事件时播放对应音效|音频|—|
|[heart-sound](https://beui.dev/r/heart-sound.json)|触发 heart 事件时播放对应音效|音频|—|
|[lift-sound](https://beui.dev/r/lift-sound.json)|触发 lift 事件时播放对应音效|音频|—|
|[lock-sound](https://beui.dev/r/lock-sound.json)|触发 lock 事件时播放对应音效|音频|—|
|[ping-sound](https://beui.dev/r/ping-sound.json)|触发 ping 事件时播放对应音效|音频|—|
|[pop-sound](https://beui.dev/r/pop-sound.json)|触发 pop 事件时播放对应音效|音频|—|
|[receive-sound](https://beui.dev/r/receive-sound.json)|触发 receive 事件时播放对应音效|音频|—|
|[refresh-sound](https://beui.dev/r/refresh-sound.json)|触发 refresh 事件时播放对应音效|音频|—|
|[reveal-sound](https://beui.dev/r/reveal-sound.json)|触发 reveal 事件时播放对应音效|音频|—|
|[send-sound](https://beui.dev/r/send-sound.json)|触发 send 事件时播放对应音效|音频|—|
|[shutter-sound](https://beui.dev/r/shutter-sound.json)|触发 shutter 事件时播放对应音效|音频|—|
|[snap-sound](https://beui.dev/r/snap-sound.json)|触发 snap 事件时播放对应音效|音频|—|
|[star-sound](https://beui.dev/r/star-sound.json)|触发 star 事件时播放对应音效|音频|—|
|[swipe-sound](https://beui.dev/r/swipe-sound.json)|触发 swipe 事件时播放对应音效|音频|—|
|[switch-sound](https://beui.dev/r/switch-sound.json)|触发 switch 事件时播放对应音效|音频|—|
|[timer-sound](https://beui.dev/r/timer-sound.json)|触发 timer 事件时播放对应音效|音频|—|
|[trash-sound](https://beui.dev/r/trash-sound.json)|触发 trash 事件时播放对应音效|音频|—|
|[unlock-sound](https://beui.dev/r/unlock-sound.json)|触发 unlock 事件时播放对应音效|音频|—|
|[whisper-sound](https://beui.dev/r/whisper-sound.json)|触发 whisper 事件时播放对应音效|音频|—|

### 对话

|源码 C|触发及反馈|时长 ms|曲线、弹簧及局部参数|
|---|---|---|---|
|[voice-orb](https://beui.dev/r/voice-orb.json)|音量驱动球体|—|SPRING_GLIDE|
|[voice-note](https://beui.dev/r/voice-note.json)|播放语音|140, 200, 100, 160, 550, 500, 0, 1200|EASE_OUT, SPRING_PRESS, b=0.34,0.25|
|[context-meter](https://beui.dev/r/context-meter.json)|显示上下文占用|500, 400, 0, 550, 120, 220|EASE_OUT, SPRING_MORPH, b=0.2,0.12,0.18|
|[message-bubble](https://beui.dev/r/message-bubble.json)|呈现消息气泡|120, 320, 0|EASE_OUT, SPRING_LAYOUT, SPRING_SWAP, k=520, c=27, m=0.52|
|[message](https://beui.dev/r/message.json)|呈现消息内容|120, 1050|EASE_OUT, k=480, c=32, m=0.62|
|[message-scroller](https://beui.dev/r/message-scroller.json)|滚动跟随消息|200, 140|EASE_OUT|
|[prompt-input](https://beui.dev/r/prompt-input.json)|编辑并提交提示|180, 120, 100, 160, 0, 150, 200, 1000|EASE_OUT, SPRING_LAYOUT, SPRING_SWAP|
|[todo-list](https://beui.dev/r/todo-list.json)|更新任务状态|0, 240, 180, 1100, 200, 140, 280|EASE_OUT, SPRING_LAYOUT, SPRING_SWAP|
|[code-block](https://beui.dev/r/code-block.json)|查看代码|—|SPRING_PRESS|
|[approval-card](https://beui.dev/r/approval-card.json)|批准或拒绝|200, 120, 140, 0|EASE_OUT, SPRING_SWAP|
|[file-diff](https://beui.dev/r/file-diff.json)|对比文件差异|180, 0|EASE_OUT, SPRING_PRESS, SPRING_SWAP|
|[tool-result](https://beui.dev/r/tool-result.json)|查看工具输出|0|SPRING_PRESS, SPRING_SWAP|
|[streaming-response](https://beui.dev/r/streaming-response.json)|增量显示响应|0|EASE_OUT, SPRING_PRESS, SPRING_SWAP|
|[image-generation](https://beui.dev/r/image-generation.json)|展示生成进度|2400, 0, 400|EASE_IN_OUT, EASE_OUT, SPRING_PRESS|
|[tool-approval](https://beui.dev/r/tool-approval.json)|确认工具调用|0|EASE_OUT, SPRING_PRESS, SPRING_SWAP|
|[citations](https://beui.dev/r/citations.json)|打开引文|0, 180|EASE_OUT, SPRING_LAYOUT, SPRING_SWAP|
|[agent-activity](https://beui.dev/r/agent-activity.json)|查看活动|0, 180|EASE_OUT, SPRING_LAYOUT, SPRING_SWAP|
|[reasoning-text](https://beui.dev/r/reasoning-text.json)|展示推理内容|140, 300, 100|EASE_OUT, SPRING_SWAP|
|[thinking-shimmer](https://beui.dev/r/thinking-shimmer.json)|等待时扫光|—|—|
|[agent-progress](https://beui.dev/r/agent-progress.json)|更新进度|1550|EASE_IN_OUT|
|[ai-sidebar](https://beui.dev/r/ai-sidebar.json)|切换会话|—|—|
|[chat-app](https://beui.dev/r/chat-app.json)|发送与接收|—|—|

### 复合界面

|源码 C|触发及反馈|时长 ms|曲线、弹簧及局部参数|
|---|---|---|---|
|[infinite-masonry](https://beui.dev/r/infinite-masonry.json)|触底追加卡片|200|EASE_OUT, SPRING_PANEL|
|[notification-stack](https://beui.dev/r/notification-stack.json)|叠放通知|0, 320, 260|EASE_OUT, SPRING_LAYOUT|
|[project-folder](https://beui.dev/r/project-folder.json)|展开项目文件夹|0, 180|SPRING_LAYOUT, SPRING_PRESS|
|[card-folder](https://beui.dev/r/card-folder.json)|展开卡片组|280, 160, 0, 120, 300|EASE_IN_OUT, EASE_OUT, SPRING_LAYOUT, SPRING_PRESS, b=0|
|[knockout-wheel](https://beui.dev/r/knockout-wheel.json)|转盘淘汰|180, 0, 240, 300|SPRING_PANEL|
|[knockout-bracket](https://beui.dev/r/knockout-bracket.json)|更新对阵|280, 0|EASE_OUT, SPRING_LAYOUT, k=260, c=32, m=0.9|
|[availability-scheduler](https://beui.dev/r/availability-scheduler.json)|选择可用时间|—|—|
|[flight-seat-map](https://beui.dev/r/flight-seat-map.json)|选座|0, 700, 160, 150, 120, 200|EASE_OUT, SPRING_PANEL, SPRING_SWAP, k=90, c=19, m=1|
|[swap](https://beui.dev/r/swap.json)|交换方向|—|—|
|[dynamic-island](https://beui.dev/r/dynamic-island.json)|展开状态区域|800, 100, 80, 150, 0|EASE_OUT, b=0.2,0.35|
|[command-palette](https://beui.dev/r/command-palette.json)|搜索执行命令|180, 140, 150, 0|EASE_OUT|
|[morphing-search-chips](https://beui.dev/r/morphing-search-chips.json)|搜索条件转标签|100, 120, 180, 80, 160, 200, 0, 150|EASE_OUT, SPRING_LAYOUT, SPRING_MORPH, SPRING_SWAP, k=380,520, c=28,40, m=0.8,0.6|
|[morphing-search](https://beui.dev/r/morphing-search.json)|展开搜索框|580, 320, 0, 160, 100|EASE_OUT, SPRING_LAYOUT, b=0.22|
|[expandable-action-bar](https://beui.dev/r/expandable-action-bar.json)|展开操作栏|0|SPRING_LAYOUT, SPRING_SWAP|
|[overflow-actions](https://beui.dev/r/overflow-actions.json)|收纳溢出操作|180, 0|EASE_OUT, k=220, c=17, m=0.85|
|[expandable-tabs](https://beui.dev/r/expandable-tabs.json)|展开选项标题|580, 460, 380, 160, 80, 0, 150|EASE_OUT, b=0.06,0.04,0.03,0.08|
|[morphing-tabs](https://beui.dev/r/morphing-tabs.json)|变形切换标签|0, 80, 120|EASE_OUT, SPRING_GLIDE, SPRING_PRESS|
|[swipe-deck](https://beui.dev/r/swipe-deck.json)|滑动切卡|200, 150|EASE_OUT, SPRING_BACK, SPRING_LAYOUT, SPRING_PRESS, k=180,260,320, c=30,12,16, m=0.6,0.8|
|[swipeable-list](https://beui.dev/r/swipeable-list.json)|侧滑显示操作|—|k=560, c=48, m=0.82|
|[attachment-upload](https://beui.dev/r/attachment-upload.json)|添加附件|—|SPRING_PRESS|
|[file-upload](https://beui.dev/r/file-upload.json)|上传文件|220, 160, 280|EASE_OUT|
|[prediction-market-card](https://beui.dev/r/prediction-market-card.json)|查看预测卡|0, 250, 220|EASE_OUT, SPRING_PRESS|
|[prediction-market](https://beui.dev/r/prediction-market.json)|选择预测结果|180, 380|EASE_OUT|
|[wallet-card](https://beui.dev/r/wallet-card.json)|展开钱包|—|—|
|[otp-input](https://beui.dev/r/otp-input.json)|分格输入验证码|450, 1000, 0, 220, 350|EASE_OUT, SPRING_PRESS|
|[signup-form](https://beui.dev/r/signup-form.json)|填表注册|180, 0, 200|EASE_OUT, SPRING_LAYOUT|
|[card-dealer](https://beui.dev/r/card-dealer.json)|发牌|0|b=0.18,0.2|
|[bloom-menu](https://beui.dev/r/bloom-menu.json)|展开扇形菜单|150, 200, 450|EASE_OUT, SPRING_FOLDER, SPRING_SWAP, k=300, c=32, m=0.9|
|[feedback-widget](https://beui.dev/r/feedback-widget.json)|提交反馈|0, 180, 240, 140, 160, 600, 350|EASE_OUT, SPRING_PRESS|
|[not-found-glitch](https://beui.dev/r/not-found-glitch.json)|故障闪动|—|—|
|[not-found-magnetic](https://beui.dev/r/not-found-magnetic.json)|指针吸附|—|—|
|[not-found-spotlight](https://beui.dev/r/not-found-spotlight.json)|指针照亮|—|—|
|[not-found-stacked](https://beui.dev/r/not-found-stacked.json)|错位堆叠|—|SPRING_PANEL|
|[not-found-terminal](https://beui.dev/r/not-found-terminal.json)|终端展示|—|k=320, c=30, m=0.6|

## 三、动画参数

### 时间和曲线

- M1 · [D 动效指南](https://beui.dev/docs/motion-patterns) 建议按压 100–160ms，提示及气泡 125–200ms，下拉选择 150–250ms，抽屉与对话框 200–500ms。
- M2 · [C lib/ease.ts](https://beui.dev/r/tabs.json) 的 cubic-bezier 控制点依次为 EASE_OUT / EASE_OUT_CSS (0.16,1,0.3,1)，EASE_IN (0.55,0,1,0.45)，EASE_IN_OUT (0.77,0,0.175,1)，EASE_DRAWER (0.32,0.72,0,1)。
- M3 · [C Drawer](https://beui.dev/r/drawer.json) 进入 450ms、退出 300ms，均用 EASE_DRAWER。减弱动态时进入改为 200ms，使用 EASE_OUT。
- M4 · [D 主题 press](https://beui.dev/docs/theme) 按下缩到 0.97，释放恢复 1，120ms EASE_OUT。[C Button](https://beui.dev/r/button-base.json) 的 800ms 是波纹，按压另用 SPRING_PRESS。

### 弹簧

以下各行来自 [C lib/ease.ts](https://beui.dev/r/tabs.json)，最后一行来自同包 tabs.tsx。按 Motion 参数原值填写，禁止把 k 当成毫秒。

|编号与用途|刚度 k|阻尼 c|质量 m|
|---|---:|---:|---:|
|M5 SPRING_PRESS 按压|500|30|0.6|
|M6 SPRING_SWAP 图文换位|460|30|0.55|
|M7 SPRING_PANEL 面板|420|40|0.5|
|M8 SPRING_GLIDE 滑块|700|50|0.5|
|M9 Tabs 选中指示块|245|36|1.2|

SPRING_MORPH 采用 500ms、bounce 0.22（C lib/ease.ts）。本地导航图标从 Y +4px、缩放 0.9 回到原位及 1 倍，按 M5 零初速每 10ms 采样，400ms 归位。减弱动态时取消新增位移与缩放（L）。

### 无法直接量化与证据边界

- 第二节的「—」表示主文件未发现该列的直接常量，可能由调用者、共享依赖或运行时计算决定，不代表 0ms。局部命名常量以各行源码为准。未逐个录制演示或测量设备帧率。
- 物理弹簧的停止时间受初速度、行程及停止阈值影响。只有 duration 与 bounce 时无法唯一还原刚度和阻尼。拖拽、滚动、音频响应和网络等待由外部输入驱动。
- 背景透过玻璃后的最终颜色取决于底图。V3–V4 记录合成前参数。图表和游戏的容器宽度由宿主决定。

## 四、布局规则

[C Button](https://beui.dev/r/button-base.json) 按默认根字号 16px、间距单位 4px 折算。下表单位均为 px，顺序为高度、单侧横向内边距、字号、图文间距、可见半径。

|档位|高度|内边距|字号|间距|半径|
|---|---:|---:|---:|---:|---:|
|B1 sm|32|12|12|6|16|
|B2 md|40|20|14|8|20|
|B3 lg|48|24|16|8|24|
|B4 icon|32|居中，宽 32|无|无|16|

- B5 · [C Tabs](https://beui.dev/r/tabs.json) 胶囊组内边距 4px、间隔 4px，分段组内边距 2px、间隔 0px。沿用上表换算基准。
- B6 · L 外框半径 20px，导航侧距 8px、半径 16px。视口 ≤768px 时分别改为 0px、0px、10px。输入框半径 10px，焦点轮廓 2px、偏移 2px。首页介绍最大宽度 560px。

## 迁移应用方案

|优先级|模块|条目与本地状态|验收动作|
|---|---|---|---|
|P0|外框、导航、首页|保留 V7，应用 V6、B6。首页卡片悬停上移 2px，用 200ms EASE_OUT，按下用 M4（L）|切换页面、主题和语言，检查激活项与图标，开启减少动态再试|
|P0|智能选型、多相机拼接|共享卡片应用 V6，主按钮采用 B2 最小高度 40px 与 M4（L）|切换候选型号，核对视野；检查无方案提示|
|P0|配单表、产品表、PDA|共享输入控件采用 B6，保留原表格业务色与列宽|双击主机，核对标配蓝与选配橙，检查冻结列|
|P1|竞品对标、状态码查询、方案解决|沿用 V7 和按钮反馈 M4。复制成功提示与下载状态后续可采用 M6|检查复制内容、过滤及链接目标|
|P2|独立调试页、弹层、移动抽屉|调试页已采用 V6、M4，弹层用 12px 模糊与 250ms M2 入场，移动抽屉保留原逻辑|检查画布拖动、关闭后焦点返回与减弱动态|

本地入口为 [src/main.js](src/main.js)。移除对 css/beui.css 的引入即可对照原版。未引入 React、音效或运行时远程资源。

### 本地深化版

- [首页](src/components/PageHome.vue)按全部、方案选型、产品配单、技术支持切换。分段按钮采用 B5，标签字 12px，600px 及以下 11px（L）。
- [选型](src/components/PageSelection.vue)按系列和关键字取交集，当前选择与推荐标记独立。结果更新、拼接失败提示及竞品详情进入用 200ms EASE_OUT，起始 Y +6px（L）。
- [配单](src/components/PageBom.vue)显示本类已选数量，不随弹窗过滤缩小分母。[PDA](src/components/PagePda.vue)显示已启用条件数并提供重置。选中反馈 200ms cubic-bezier(.2,1.3,.4,1)（L）。
- 产品目录列宽变化 300ms EASE_DRAWER，产品和状态码行的首格强调线宽 3px，资源链接箭头移动 3px 用 180ms EASE_OUT（L）。
- [调试查看器](public/debug-viewer.html)保留独立文件，面板圆角 16px，工具按钮按压 120ms，缩放至 0.97（本地内联样式）。
