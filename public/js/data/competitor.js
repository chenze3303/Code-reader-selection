/**
 * 竞品分析模块
 * 依赖：index.html 中 id="page-competitor" 页面结构
 */

(function() {
  'use strict';

  // ─── i18n 辅助 ───
  function _t(key, n) {
    if (window._i18n && window._i18n.t) return window._i18n.t(key, n);
    return key;
  }

  // ======================= 竞品数据库 =======================
  var competitorDB = [
  {
    "brand": "KEYENCE基恩士",
    "model": "SR-700",
    "subseries": "SR-700HA\nSR-700\nSR-710",
    "hikModel": "ID2000M",
    "competitorDesc": "1）SR-700属于超小型化工业固定式读码器，体积小巧；\n2）0.36MP分辨率，按工作距离划分三款：38mm/60mm/100mm；\n3）光源、偏振、镜头等选配件几乎没有，应用场景较简单；\n4）需要额外搭配通信单元用于通讯；\n5）最大读取速度170m/min(标签测试)。",
    "advantageDesc": "优势：无极调焦，无需配件支持工业协议，可选不同光源灯板、偏振、YAG等型号，性能方面优于SR-700；\n劣势：无明显劣势项\n总结：相比于竞品SR-700，ID2000在关键参数性能更优，在满足客户需求的情况下，ID2000系列拥有更高性价比。"
  },
  {
    "brand": "KEYENCE基恩士",
    "model": "SR-750",
    "subseries": "SR-750HA\nSR-750\nSR-751\nSR-752",
    "hikModel": "ID2000M",
    "competitorDesc": "1）SR-750属于紧凑型工业读码产品，可通过ID2000M系列对标；\n2）0.36MP分辨率，按工作距离分6款：38/60/100/250mm，搭配配件可延长至400/600mm；\n3）标配高亮度红色LED光源，无其他光源选配，除镜头外，无其他配件，视野范围较小无法满足大视野应用。\n4）新增多种图像处理算法来修正成像质量\n5）支持主从组网、轮询等功能\n6）支持POE供电、远距离配件",
    "advantageDesc": "优势：无极调焦，一体化线缆，体积小巧灵活安装，可选不同光源灯板、偏振、YAG等型号；\n劣势：易用性上较竞品稍差，不支持POE供电\n总结： SR-750市场占有率不高，性能一般，尺寸较大， ID2000系列可完全对标，且方案性价比更优。"
  },
  {
    "brand": "KEYENCE基恩士",
    "model": "SR-1000",
    "subseries": "SR-1000\nSR-1000W",
    "hikModel": "ID3013PM",
    "competitorDesc": "1）SR-1000是基恩士首款自动对焦款，搭配双核处理器；\n2）1.3MP分辨率，三款型号分别为标准型，广视野型和高分辨型号\n3）采用高聚光设计，工作距离和视野较大，对焦距离在50mm~1000mm，读取范围很大\n4）支持实体按键一键自动对焦及自动调参，机身带屏幕显示\n5）自带红色光源，半偏半透\n6）提供高分辨率配件，支持最小0.025mm小码；提供匀光罩配件。",
    "advantageDesc": "优势：算法性能处于同梯度，性价比高，配件丰富，支持红白蓝红外紫外光源选择，一体化线缆集成度更高\n劣势：易用性上较竞品稍差\n总结：SR1000原先市场占有率很高，尤其在锂电和汽车行业，当前主推SR-X100做平替；可通过超高性价比和产品稳定性切换。"
  },
  {
    "brand": "KEYENCE基恩士",
    "model": "SR-2000",
    "subseries": "SR-2000\nSR-2000W",
    "hikModel": "ID5050M",
    "competitorDesc": "1）SR-2000为基恩士高端型号，除工业场景也广泛应用在物流场景\n2）3.1MP分辨率，三款型号分别为标准型，广视野型和高分辨型号。标准型最大读取距离到2000mm，广视野型最大距离为1000mm。\n3）自带14颗灯珠，半偏半透，可选全偏。\n3）配件价格昂贵，通常一个配件价格在2K左右\n4）支持一键调参和屏幕展示，易用性高；\n5）配件有全偏镜头罩、极小码配件（支持最小0.012mm）、扩展光源。",
    "advantageDesc": "优势：算法性能处于同梯度，超高性价比，型号选择更丰富，支持红白蓝红外紫外光源选择\n劣势：易用性上较竞品稍差\n总结：SR2000为2022年前主打的产品，口碑好，在性能和易用性上受到广泛客户认可，可通过超高性价比和疑难码能力进行切换。"
  },
  {
    "brand": "KEYENCE基恩士",
    "model": "SR-X300",
    "subseries": "SR-X300\nSR-X300W",
    "hikModel": "ID3030XM / ID3050XM",
    "competitorDesc": "1）SR-X300系列是基恩士2022年新推出的一款产品，机身小巧，性能强大，算法性能要强于SR2000，主打AI、小体型、高性能。\n2）2.3MP分辨率，有三款型号分别为标准型，广视野型和高分辨型号\n3）6核并行处理系统，核数是SR-2000(3核)的2倍，支持AI滤镜功能；\n4）自带直接照明、偏光照明、扩散照明，多台互联功能、高分辨率配件（最小支持0.）、ESD配件、激光防护配件、旋转连接器\n5）产品售价高，主要用于应对疑难场景读码；",
    "advantageDesc": "优势：性价比高，性能完全对标，配件对标且更丰富应对各种场景，分辨率、焦距选择更丰富。\n劣势：无Web端，易用性劣于友商\n总结： SR-X300作为高端产品，在读码能力、配件和易用性均有提升，对标时突出我司产品超高性价比和产品交付；另外，我司AI解码与友商AI滤镜两者方案互有适配场景。"
  },
  {
    "brand": "KEYENCE基恩士",
    "model": "SR-X100",
    "subseries": "SR-X100\nSR-X100W",
    "hikModel": "ID2023XM",
    "competitorDesc": "1）SR-X100系列是基恩士2022年新推出的一款产品，机身小巧，性能强大，算法性能要强于SR1000，主打AI、小体型、高性能。\n2）1.4MP分辨率，只有两款型号，分为标准型，广视野型；\n3）5核并行处理系统，核数高于SR-1000(2核)，不支持AI滤镜功能；\n4）不支持SR-X300一些高级功能(扩散照明、旋转连接器等)，主要是作为SR-1000的升级款，体积更小巧；",
    "advantageDesc": "优势：性价比高，疑难码读取能力更优，配件对标能更丰富应对各种场景，旋转连接器等。\n劣势：无Web端，易用性劣于友商\n总结： SR-X100系列相比X300做了减配，对标时突出我司产品超高性价比、产品交付以及适配更多场景；价格敏感的项目可以考虑ID2013XM对标。"
  },
  {
    "brand": "KEYENCE基恩士",
    "model": "SR-X80",
    "subseries": "SR-X80\nSR-X80W",
    "hikModel": "ID2013XM",
    "competitorDesc": "1）SR-X80系列是基恩士推出的一款低价产品。\n2）销售定点推广，官网无资料，主要面向食药品包装行业；\n3）0.8MP分辨率，只有两款型号，分别为标准型，广视野型；\n4）红光标配；支持分路控制，不支持4颗灯珠同时亮；光源超过500mm需要外置光源；\n5）软件功能做了进一步阉割，不支持SR-X Link System等功能；",
    "advantageDesc": "优势：性价比高，整体性能更优，配件更丰富应对各种场景，一体化线缆、旋转连接器、机械/液态对焦等。\n劣势：易用性劣于友商\n总结： SR-X80是一款低价产品，精准推广的方式获客，做新项目突破和老客户留存。ID2013XM整体性能更优，可作为主要对标产品。价格敏感的项目可以考虑ID2020RM对标。"
  },
  {
    "brand": "KEYENCE基恩士",
    "model": "SR-5000",
    "subseries": "SR-5000\nSR-5000W\nSR-5000X",
    "hikModel": "ID5000M",
    "competitorDesc": "1）SR-5000系列是基恩士高端产品，适配大视野场景，在汽车行业和物流行业应用广泛；\n2）有三个型号，SR-5000(5MP)、SR-5000W(8.9MP)、SR-5000X(16.8MP)，最大工作距离分别为2米、3米、4米，机械自动对焦；\n3）产品一体化光源设计，随分辨率增加灯珠分别为48颗、96颗、192颗，瞄准指示便于调试；\n4）产品售价昂贵，终端拿价一般介于10W+",
    "advantageDesc": "优势：超高性价比，高分辨率(25MP)，配件齐全，读码能力对标，C口镜头方案灵活性高；\n劣势：外置光源需搭配物流大灯对标，不支持一键调参，无瞄准\n总结：SR-5000系列产品，为竞品超高性能的产品，在读码能力、配件和易用性均根据大视野场景做了提升，在客户现场空间可行的情况下，可进行对标，突出我司产品超高性价比和产品交付"
  },
  {
    "brand": "COGNEX康耐视",
    "model": "DataMan 70",
    "subseries": "DMR-70S\nDMR-70L\nDMR-70QL\nDMR-70Q",
    "hikModel": "ID2013EMI",
    "competitorDesc": "1）DM70系列是康耐视的小型工业读码器，是原DM50/60的升级款；\n2）按照分辨率分为70（0.36MP）和72（1.2MP）两个型号，又根据算法分为四款：S、L、QL、Q;\n3）6.2mm采用三焦距镜头（聚焦位置40/65/105mm），16mm支持80~1000mm；\n4）线缆可选USB+RS232功能，工业以太网协议需购买通信模块；",
    "advantageDesc": "优势：超高性价比，网口标配工业协议，光源颜色选择多，IO接口丰富，性能可直接对标Q系列\n劣势：最大读码速度劣于竞品，DM70有手动对焦款可选\n总结：相比DM70系列，ID2013EMI整体能力在同一梯度，在性价比、工业协议、配件等方面优势显而易见。"
  },
  {
    "brand": "COGNEX康耐视",
    "model": "DataMan 72",
    "subseries": "DMR-72S\nDMR-72L\nDMR-72QL\nDMR-72Q",
    "hikModel": "ID2013EMI",
    "competitorDesc": "1）DM70系列是康耐视的小型工业读码器，是原DM50/60的升级款；\n2）按照分辨率分为70（0.36MP）和72（1.2MP）两个型号，又根据算法分为四款：S、L、QL、Q;\n3）6.2mm采用三焦距镜头（聚焦位置40/65/105mm），16mm支持80~1000mm；\n4）线缆可选USB+RS232功能，工业以太网协议需购买通信模块；",
    "advantageDesc": "优势：超高性价比，网口标配工业协议，光源颜色选择多，IO接口丰富，性能可直接对标Q系列\n劣势：最大读码速度劣于竞品，DM70有手动对焦款可选\n总结：相比DM70系列，ID2013EMI整体能力在同一梯度，在性价比、工业协议、配件等方面优势显而易见。"
  },
  {
    "brand": "COGNEX康耐视",
    "model": "DataMan 80",
    "subseries": "DMR-80S\nDMR-80L\nDMR-80QL\nDMR-80Q\nDMR-80X",
    "hikModel": "ID2013XM",
    "competitorDesc": "1）DM80系列是23年的小型工业读码器，应对国内价格冲击；\n2）分辨率为1.6MP，提供U口和POE供电选型，POE型号中国市场出货少；\n3）算法性能1DMax、2DMax，用于狭小空间疑难码读取；\n4）焦距以6.2mm和16mm为主，支持识别DPM码，含蜂鸣器；",
    "advantageDesc": "优势：整体性能更优，配件更丰富应对各种场景，一体化线缆、旋转连接器、机械/液态对焦等。\n劣势：分辨率劣于竞品，DM80提供USB-C接口\n总结：相比DM80系列，ID2013XM整体可以全面对标，同时配件丰富度优势明显。针对部分项目工作距离合适、价格敏感的，可以考虑使用ID2013EMI对标。"
  },
  {
    "brand": "COGNEX康耐视",
    "model": "DataMan 150",
    "subseries": "DMR-150S\nDMR-150QL\nDMR-150Q\nDMR-150X",
    "hikModel": "ID2004M / ID2016M",
    "competitorDesc": "1）DM150/260作为原有老型号DM100/200的同规格升级产品；\n2）DM150采用USB线缆，260采用航空插头线缆可选择POE供电；\n3）单系列分为0.36MP和1.2MP两个分辨率，又根据算法新跟那个分为四款：S、QL、Q、X;\n4）直线或90度安装选项，能够安装到最狭小的空间；\n5）性能出色：可高速、可靠读取标签1D/2D码、支持识别DPM码；",
    "advantageDesc": "优势：性能可直接对标X系列，复杂场景读码率一般更高\n劣势：不含蜂鸣器，不支持液态对焦，不支持PoE供电\n总结：ID2000M算法性能优于DM 150/260，对标时突出性价比、交付、定制服务、线缆匹配等优势；\n价格不敏感客户可用ID2023XM应对，性能、体积优势明显。"
  },
  {
    "brand": "COGNEX康耐视",
    "model": "DataMan 152",
    "subseries": "DMR-152S\nDMR-152QL\nDMR-152Q\nDMR-152X",
    "hikModel": "ID2004M / ID2016M",
    "competitorDesc": "1）DM150/260作为原有老型号DM100/200的同规格升级产品；\n2）DM150采用USB线缆，260采用航空插头线缆可选择POE供电；\n3）单系列分为0.36MP和1.2MP两个分辨率，又根据算法新跟那个分为四款：S、QL、Q、X;\n4）直线或90度安装选项，能够安装到最狭小的空间；\n5）性能出色：可高速、可靠读取标签1D/2D码、支持识别DPM码；",
    "advantageDesc": "优势：性能可直接对标X系列，复杂场景读码率一般更高\n劣势：不含蜂鸣器，不支持液态对焦，不支持PoE供电\n总结：ID2000M算法性能优于DM 150/260，对标时突出性价比、交付、定制服务、线缆匹配等优势；\n价格不敏感客户可用ID2023XM应对，性能、体积优势明显。"
  },
  {
    "brand": "COGNEX康耐视",
    "model": "DataMan 260",
    "subseries": "DMR-260S\nDMR-260QL\nDMR-260Q\nDMR-260X",
    "hikModel": "ID2004M / ID2016M",
    "competitorDesc": "1）DM150/260作为原有老型号DM100/200的同规格升级产品；\n2）DM150采用USB线缆，260采用航空插头线缆可选择POE供电；\n3）单系列分为0.36MP和1.2MP两个分辨率，又根据算法新跟那个分为四款：S、QL、Q、X;\n4）直线或90度安装选项，能够安装到最狭小的空间；\n5）性能出色：可高速、可靠读取标签1D/2D码、支持识别DPM码；",
    "advantageDesc": "优势：性能可直接对标X系列，复杂场景读码率一般更高\n劣势：不含蜂鸣器，不支持液态对焦，不支持PoE供电\n总结：ID2000M算法性能优于DM 150/260，对标时突出性价比、交付、定制服务、线缆匹配等优势；\n价格不敏感客户可用ID2023XM应对，性能、体积优势明显。"
  },
  {
    "brand": "COGNEX康耐视",
    "model": "DataMan 262",
    "subseries": "DMR-262S\nDMR-262QL\nDMR-262Q\nDMR-262X",
    "hikModel": "ID2004M / ID2016M",
    "competitorDesc": "1）DM150/260作为原有老型号DM100/200的同规格升级产品；\n2）DM150采用USB线缆，260采用航空插头线缆可选择POE供电；\n3）单系列分为0.36MP和1.2MP两个分辨率，又根据算法新跟那个分为四款：S、QL、Q、X;\n4）直线或90度安装选项，能够安装到最狭小的空间；\n5）性能出色：可高速、可靠读取标签1D/2D码、支持识别DPM码；",
    "advantageDesc": "优势：性能可直接对标X系列，复杂场景读码率一般更高\n劣势：不含蜂鸣器，不支持液态对焦，不支持PoE供电\n总结：ID2000M算法性能优于DM 150/260，对标时突出性价比、交付、定制服务、线缆匹配等优势；\n价格不敏感客户可用ID2023XM应对，性能、体积优势明显。"
  },
  {
    "brand": "COGNEX康耐视",
    "model": "DataMan 280",
    "subseries": "DMR-280S\nDMR-280L\nDMR-280QL\nDMR-280Q\nDMR-280X",
    "hikModel": "ID2023XM",
    "competitorDesc": "1）DM280系列是22年推出的读码产品，2023年推出DM282系列；\n2）DM280是1.6MP分辨率，4颗高亮LED灯，红/蓝/白/红外/紫外可选，采用6.2和16mm高速液态镜头；\n3）DM282是2MP分辨率，4个多色LED灯(红/蓝/绿/白)，可搭配穹顶罩，采用8/12/16mm高速液态镜头；\n4）采用USB-C 连接实现与计算机、触摸屏或显示器等设备无缝通信；\n5）性能出色：集成HotBars 和 PowerGrid算法，搭配穹顶罩来处理金属DPM疑难场景；",
    "advantageDesc": "优势：超高性价比，一体化线缆，机械/液态调焦，焦距可选多，工作距离完全覆盖\n劣势：无USB-C调试方式，无Web端\n总结：相比DM280/282系列，ID2023XM整体在同一梯度，突出性价比、一体化线缆、定制服务等方面优势；\n多色灯板应用场景不多，有红蓝双色灯板应对，穹顶罩正在开发"
  },
  {
    "brand": "COGNEX康耐视",
    "model": "DataMan 282",
    "subseries": "DMR-282S\nDMR-282L\nDMR-282QL\nDMR-282Q\nDMR-282X",
    "hikModel": "ID2023XM",
    "competitorDesc": "1）DM280系列是22年推出的读码产品，2023年推出DM282系列；\n2）DM280是1.6MP分辨率，4颗高亮LED灯，红/蓝/白/红外/紫外可选，采用6.2和16mm高速液态镜头；\n3）DM282是2MP分辨率，4个多色LED灯(红/蓝/绿/白)，可搭配穹顶罩，采用8/12/16mm高速液态镜头；\n4）采用USB-C 连接实现与计算机、触摸屏或显示器等设备无缝通信；\n5）性能出色：集成HotBars 和 PowerGrid算法，搭配穹顶罩来处理金属DPM疑难场景；",
    "advantageDesc": "优势：超高性价比，一体化线缆，机械/液态调焦，焦距可选多，工作距离完全覆盖\n劣势：无USB-C调试方式，无Web端\n总结：相比DM280/282系列，ID2023XM整体在同一梯度，突出性价比、一体化线缆、定制服务等方面优势；\n多色灯板应用场景不多，有红蓝双色灯板应对，穹顶罩正在开发"
  },
  {
    "brand": "COGNEX康耐视",
    "model": "DataMan 290",
    "subseries": "DM290X-16-LM\nDM290X-06-LM\nDM290X-16-SP\nDM290X-06-SC",
    "hikModel": "ID2023XM",
    "competitorDesc": "1）DM290系列是康耐视新型24年底发布产品，集成性高；\n2）分辨率为1.6MP，用于一般视野读码；\n3）解码算法首次采用全链路深度学习，解码速度低，较海康算法看性能优势不足，我司图像量级为百万级；\n4）按照照明分为多灯和迷你灯款，没有搭配可旋转尾部。\n5）镜头采用高速液态，布局6mm和16mm焦距；",
    "advantageDesc": "优势：超高性价比，一体化线缆，机械/液态调焦，旋转尾部，焦距可选多，工作距离完全覆盖\n劣势：无USB-C调试方式，无Web端\n总结：相比DM290系列，ID2023XM整体在同一梯度，突出性价比、一体化线缆、定制服务等方面优势；\n穹顶罩正在开发中，三重照明需求可用ID3016XM应对。"
  },
  {
    "brand": "COGNEX康耐视",
    "model": "DataMan 374",
    "subseries": "DMR-374L\nDMR-374QL\nDMR-374Q\nDMR-374X",
    "hikModel": "ID3050PM",
    "competitorDesc": "1）DM370系列中高端读码器，为DM360同规格硬件升级后产品；\n2）分辨率分为3MP(DataMan 374)和5MP(DataMan 375)\n3）新增高亮光源配件(HPIT、HPIL、HPIA等)，HPIT支持距离传感器和液态对焦技术；集成HDR技术，针对暗场带来的低对比度场景。\n4）镜头支持液态镜头和C口镜头，液态支持8/10/16/24/35mm；\n5）性能出色：集成HotBars 和 PowerGrid算法；",
    "advantageDesc": "优势：高性价比，性能可直接对标，高度集成线缆，体积小巧\n劣势：集成度不如友商，无HDR技术加持，ID5050XM已集成\n总结：产品为康耐视次顶级产品，功能均为工业场景较尖端配置，ID3050PM可根据场景通过高性价比切换；\n特定爆闪场景用ID5050XM应对。"
  },
  {
    "brand": "COGNEX康耐视",
    "model": "DataMan 375",
    "subseries": "DMR-375L\nDMR-375QL\nDMR-375Q\nDMR-375X",
    "hikModel": "ID3050PM",
    "competitorDesc": "1）DM370系列中高端读码器，为DM360同规格硬件升级后产品；\n2）分辨率分为3MP(DataMan 374)和5MP(DataMan 375)\n3）新增高亮光源配件(HPIT、HPIL、HPIA等)，HPIT支持距离传感器和液态对焦技术；集成HDR技术，针对暗场带来的低对比度场景。\n4）镜头支持液态镜头和C口镜头，液态支持8/10/16/24/35mm；\n5）性能出色：集成HotBars 和 PowerGrid算法；",
    "advantageDesc": "优势：高性价比，性能可直接对标，高度集成线缆，体积小巧\n劣势：集成度不如友商，无HDR技术加持，ID5050XM已集成\n总结：产品为康耐视次顶级产品，功能均为工业场景较尖端配置，ID3050PM可根据场景通过高性价比切换；\n特定爆闪场景用ID5050XM应对。"
  },
  {
    "brand": "COGNEX康耐视",
    "model": "DataMan 474",
    "subseries": "DMR-474L\nDMR-474QL\nDMR-474Q\nDMR-474X",
    "hikModel": "ID5000M",
    "competitorDesc": "1） DM470系列作为康耐视最强大的DM系列读码器，价格昂贵，性能更强，自带多项专利，属于顶配竞品；\n2）分辨率分为3MP(DataMan 474)和5MP(DataMan 475)\n3） 集成HDR+技术，实现更大的景深、更快的生产线速度。\n4）支持高速转向镜和Xpand配件来扩展视野覆盖，以更少的读码器实现更高视野；\n5）镜头支持液态镜头和C口镜头，液态支持10/16/24mm；\n6）性能出色：集成HotBars 和 PowerGrid算法；",
    "advantageDesc": "优势：对标型号选择丰富，分辨率更大，视野更广，并在ID5050机身集成HDR功能\n劣势：集成性劣于竞品，HDR技术陆续覆盖中\n总结：型号属于竞品高端产品，可通过场景对标，一般场景用ID5050/ID5060自带光源对标；Xpand和高速转向镜等配件扩展视野项目，通过ID5200/ID5250超高分辨率，单台设备替换竞品多台设备或者搭配配件方案"
  },
  {
    "brand": "COGNEX康耐视",
    "model": "DataMan 475",
    "subseries": "DMR-475L\nDMR-475QL\nDMR-475Q\nDMR-475X",
    "hikModel": "ID5000M",
    "competitorDesc": "1） DM470系列作为康耐视最强大的DM系列读码器，价格昂贵，性能更强，自带多项专利，属于顶配竞品；\n2）分辨率分为3MP(DataMan 474)和5MP(DataMan 475)\n3） 集成HDR+技术，实现更大的景深、更快的生产线速度。\n4）支持高速转向镜和Xpand配件来扩展视野覆盖，以更少的读码器实现更高视野；\n5）镜头支持液态镜头和C口镜头，液态支持10/16/24mm；\n6）性能出色：集成HotBars 和 PowerGrid算法；",
    "advantageDesc": "优势：对标型号选择丰富，分辨率更大，视野更广，并在ID5050机身集成HDR功能\n劣势：集成性劣于竞品，HDR技术陆续覆盖中\n总结：型号属于竞品高端产品，可通过场景对标，一般场景用ID5050/ID5060自带光源对标；Xpand和高速转向镜等配件扩展视野项目，通过ID5200/ID5250超高分辨率，单台设备替换竞品多台设备或者搭配配件方案"
  },
  {
    "brand": "COGNEX康耐视",
    "model": "DataMan 394X",
    "subseries": "DM394X-10-TP\nDM394X-24-TP \nDM394X-0000",
    "hikModel": "ID5050M",
    "competitorDesc": "1）DM390系列是康耐视新型25年初发布产品，成像方案沿用DM370系列,包括sensor、镜头、光源HPIT等，解码方案改成嵌入式AI方案；\n2）分辨率分为3MP(DataMan 474)和5MP(DataMan 475)\n3）解码算法首次采用全链路深度学习，解码速度低，较海康算法看性能优势不足，我司图像量级为千万级；\n4）使用两个独立的以太网接口，用于独立通讯和影像调试，。\n5）镜头支持液态镜头和C口镜头，液态支持10/16/24mm ；",
    "advantageDesc": "优势：高性价比，性能可直接对标，高度集成线缆，体积小巧\n劣势：不支持液态对焦，没有双以太网，无Web端\n总结：产品为康耐视高端产品，功能均为工业场景尖端配置，ID5050M可根据场景通过高性价比切换；\n特定爆闪场景用ID5050XM应对。"
  },
  {
    "brand": "COGNEX康耐视",
    "model": "DataMan 395X",
    "subseries": "DM395X-16-TP\nDM395X-24-TP \nDM395X-0000",
    "hikModel": "ID5050M",
    "competitorDesc": "1）DM390系列是康耐视新型25年初发布产品，成像方案沿用DM370系列,包括sensor、镜头、光源HPIT等，解码方案改成嵌入式AI方案；\n2）分辨率分为3MP(DataMan 474)和5MP(DataMan 475)\n3）解码算法首次采用全链路深度学习，解码速度低，较海康算法看性能优势不足，我司图像量级为千万级；\n4）使用两个独立的以太网接口，用于独立通讯和影像调试，。\n5）镜头支持液态镜头和C口镜头，液态支持10/16/24mm ；",
    "advantageDesc": "优势：高性价比，性能可直接对标，高度集成线缆，体积小巧\n劣势：不支持液态对焦，没有双以太网，无Web端\n总结：产品为康耐视高端产品，功能均为工业场景尖端配置，ID5050M可根据场景通过高性价比切换；\n特定爆闪场景用ID5050XM应对。"
  },
  {
    "brand": "COGNEX康耐视",
    "model": "DataMan 3808",
    "subseries": "DM3808QL\nDM3808X",
    "hikModel": "ID5120M / ID5200M / ID5200PM",
    "competitorDesc": "1）DM380系列作为康耐视2023年推出的超大分辨率读码器，单价过高，国内基本无出货；\n2）分辨率有8MP/12MP/16MP，C口镜头，可搭配C口液态镜头和普通镜头；\n3）HDR+技术，增加对比度实现更大的景深、更快的生产线速度。\n4）支持高功率集成式火炬形光源，可最大化扫描覆盖范围；\n5）性能出色：集成1D/2D QuickSort™算法，支持嵌入式AI快速定位条码，提升解码速度；",
    "advantageDesc": "ID5120/ID5200/ID5250对标：\n优势：超高性价比，型号选择丰富，分辨率更大，视野更广；\n劣势：集成性劣于竞品，HDR技术陆续覆盖中\n总结：型号属于竞品高端产品，但单价过高，我司整体方案性价比优势明显；集成度层面，正在规划ID5120XM 增加爆闪光源来应对。"
  },
  {
    "brand": "COGNEX康耐视",
    "model": "DataMan 3812",
    "subseries": "DM3812QL\nDM3812X",
    "hikModel": "ID5120M / ID5200M / ID5200PM",
    "competitorDesc": "1）DM380系列作为康耐视2023年推出的超大分辨率读码器，单价过高，国内基本无出货；\n2）分辨率有8MP/12MP/16MP，C口镜头，可搭配C口液态镜头和普通镜头；\n3）HDR+技术，增加对比度实现更大的景深、更快的生产线速度。\n4）支持高功率集成式火炬形光源，可最大化扫描覆盖范围；\n5）性能出色：集成1D/2D QuickSort™算法，支持嵌入式AI快速定位条码，提升解码速度；",
    "advantageDesc": "ID5120/ID5200/ID5250对标：\n优势：超高性价比，型号选择丰富，分辨率更大，视野更广；\n劣势：集成性劣于竞品，HDR技术陆续覆盖中\n总结：型号属于竞品高端产品，但单价过高，我司整体方案性价比优势明显；集成度层面，正在规划ID5120XM 增加爆闪光源来应对。"
  },
  {
    "brand": "COGNEX康耐视",
    "model": "DataMan 3816",
    "subseries": "DM3816QL\nDM3816X",
    "hikModel": "ID5120M / ID5200M / ID5200PM",
    "competitorDesc": "1）DM380系列作为康耐视2023年推出的超大分辨率读码器，单价过高，国内基本无出货；\n2）分辨率有8MP/12MP/16MP，C口镜头，可搭配C口液态镜头和普通镜头；\n3）HDR+技术，增加对比度实现更大的景深、更快的生产线速度。\n4）支持高功率集成式火炬形光源，可最大化扫描覆盖范围；\n5）性能出色：集成1D/2D QuickSort™算法，支持嵌入式AI快速定位条码，提升解码速度；",
    "advantageDesc": "ID5120/ID5200/ID5250对标：\n优势：超高性价比，型号选择丰富，分辨率更大，视野更广；\n劣势：集成性劣于竞品，HDR技术陆续覆盖中\n总结：型号属于竞品高端产品，但单价过高，我司整体方案性价比优势明显；集成度层面，正在规划ID5120XM 增加爆闪光源来应对。"
  },
  {
    "brand": "DATALOGIC得利捷",
    "model": "GFS4450",
    "subseries": "GFS4450\nGFS4470",
    "hikModel": "ID803M",
    "competitorDesc": "1）入门级读码器；\n2）0.36MP分辨率，标准工作距离，提供串口和U口型号；\n3）2颗红光照明，1颗绿光瞄准，支持蜂鸣器。",
    "advantageDesc": "优势：暖白光更适应人工半人工场景，十字激光瞄准，体积小巧，提供偏振、网口等型号\n劣势：无明显劣势项；\n总结：ID803M可完全对标，提供更多型号适配各种场景需求。"
  },
  {
    "brand": "DATALOGIC得利捷",
    "model": "Matrix 100",
    "subseries": "MATRIX 100 210-000\nMATRIX 100 210-010",
    "hikModel": "ID813M",
    "competitorDesc": "1）Matrix 120系列是得利捷2024年新推出的入门级的图像读码器；\n2）1MP分辨率，固定焦距，标准工作距离，视野51°H * 32°V；提供串口和U口型号；\n3）单颗红光LED照明，单颗蓝色LED瞄准，支持蜂鸣器；\n4）适合入门级应用场景，支持码制较多；",
    "advantageDesc": "优势：暖白光更适应人工半人工场景，十字激光瞄准，体积小巧，提供偏振、网口等型号\n劣势：无明显劣势项；\n总结：Matrix100属于入门级产品；ID813M可完全对标，提供更多型号来适配各种场景需求。"
  },
  {
    "brand": "DATALOGIC得利捷",
    "model": "Matrix 120",
    "subseries": "MATRIX 120 210\nMATRIX 120 310\nMATRIX 120 311",
    "hikModel": "ID2000M",
    "competitorDesc": "1）Matrix 120系列是得利捷最小的固定式图像读码器，适合中高性能的应用场景；\n2）0.36/1.2MP分辨率，镜头支持无级调焦，三个预校准位置(45/70/125mm)；\n3）接口：支持串口+USB、串口+网口型号；\n4）算法：支持1D+2D条码读取，提供只支持1D条码的特性型号；",
    "advantageDesc": "优势：照明设计优于竞品；复杂码识别强于竞品\n劣势：无蜂鸣器\n总结：Matrix120系列，是我们在客户处进行PK较多的型号，Matrix 120是读码模组型产品，照明设计和性能方面会低于其他国外竞品；ID2000系列与之相比，对标低端型号性价比优势不明显，在性能和成像上，具有一定的优势；"
  },
  {
    "brand": "DATALOGIC得利捷",
    "model": "Matrix 210",
    "subseries": "MATRIX 210N 211\nMATRIX 210N 212\nMATRIX 210N 213\nMATRIX 210N 235",
    "hikModel": "ID2000M",
    "competitorDesc": "1）Matrix 210系列属于紧凑型工业2D读码器，目前基本退市\n2）0.36MP分辨率，帧率高达60fps\n3）光源、接口和配件选型丰富，具有液态镜头型号\n4）结构具有90°弯折设计，适应不同极限场景",
    "advantageDesc": "优势：算法性能处于同个梯度，体积小巧，镜头/光源选择更多，配件更加丰富，一体化线缆集成度高\n劣势：不支持液态对焦\n总结：Matrix210系列算法性能一般，体积较大，基本退市。ID2000系列具备更强的算法性能和更小体积。"
  },
  {
    "brand": "DATALOGIC得利捷",
    "model": "Matrix 220",
    "subseries": "MATRIX 220 302\nMATRIX 220 305\nMATRIX 220 322\nMATRIX 220 325\nMATRIX 220 345\nMATRIX 220 352\nMATRIX 220 355\nMATRIX 220 382\nMATRIX 220 385\nMATRIX 220 392\nMATRIX 220 395",
    "hikModel": "ID2013XM",
    "competitorDesc": "1）Matrix 220系列分为标准型号和DPM型号，后续升级款Matrix 220 XAI只有DPM型号；\n2）1.2MP分辨率，提供7/12mm电子对焦型号；\n3）光源设计更丰富，支持红白蓝三种光源，适用场景更加广泛\n4）结构具有90°弯折设计，适应不同极限场景\n5）配件丰富，具有ESD静电防护和YAG配件选择",
    "advantageDesc": "优势：算法性能优于友商，镜头/光源选择更多，配件更加丰富，一体化线缆集成度高\n劣势：扩散光源需搭配匀光罩应对；\n总结：Matrix220系列，是竞品销量最高的一款产品，产品高集成度和易用性。用ID3013PM对标时，突出疑难码能力和场景适配性。"
  },
  {
    "brand": "DATALOGIC得利捷",
    "model": "Matrix 300",
    "subseries": "MATRIX 300N 423\nMATRIX 300N 483\nMATRIX 300N 434\nMATRIX 300N 435\nMATRIX 300N 472\nMATRIX 300N 412\nMATRIX 300N 453\nMATRIX 300N 712\nMATRIX 300N 752\nMATRIX 300N 772\nMATRIX 300N 726\nMATRIX 300N 776\nMATRIX 300N 796",
    "hikModel": "ID3013PM",
    "competitorDesc": "1）Matrix 300系列属于得利捷的中高端型号，目前基本退市\n2）支持1.3MP/2MP两种分辨率可选；有手动和液态两种调焦型号；\n3）光源配置更丰富，多种光源配置型号（全透、偏振、扩散)\n4）产品结构：90°弯折结构，可在极限场景安装\n5）交互友好，提供蜂鸣器、按钮、7个LED",
    "advantageDesc": "优势：算法性能优于友商，模块化设计，标配半偏适配性更高，体积小巧，一体化线缆\n劣势：无旋转结构，扩散光源需搭配扩散罩应对；\n总结：Matrix300N系列是友商中端产品，对标可突出我司产品易用性，更小体积，更大工作距离，更多镜头选配，拥有更高性价比和更稳定的交付周期"
  },
  {
    "brand": "DATALOGIC得利捷",
    "model": "Matrix 320",
    "subseries": "Matrix 320 700\nMatrix 320 800",
    "hikModel": "ID3050PM / ID5060M",
    "competitorDesc": "1）Matrix 320系列属于得利捷的高端型号\n2）支持2MP/5MP两种分辨率可选；2MP提供14 LED和36 LED型号，5MP提供36 LED和72 LED型号；\n3）支持液态镜头和C口的方案，红白蓝三色光源选择，选配偏振罩和激光防护罩，红色瞄准\n4）产品结构：90°弯折结构，可在极限场景安装\n5）交互友好，360°视觉反馈，配备红点和绿点LED作为状态指示",
    "advantageDesc": "优势：算法能力强，产品结构紧凑，分辨率完全覆盖，镜头和光源选择更广，配件更多\n劣势：无蜂鸣器，无360°视觉反馈，机身状态指示无竞品明显\n总结： Matrix320系列，是一款交互友好的读码产品，目前我司读码产品也在不断提升与用户的交互感。14 LED型号可用ID3050PM对标，算法性能和配件丰富作为突破点；36 LED和72 LED型号考虑ID5060搭配物流大灯应对"
  },
  {
    "brand": "DATALOGIC得利捷",
    "model": "AV500",
    "subseries": "AV500-166W\nAV500-257W\nAV500-258W\nAV500-357W\nAV500-358W\nAV500-166R\nAV500-257R\nAV500-258R\nAV500-357R\nAV500-358R",
    "hikModel": "ID5000M",
    "competitorDesc": "1）AV500/AV900在物流上应用的面阵读码器型号，例如自动分拣、DWS、机场物流等场景；\n2）分别是5MP、9MP分辨率，帧率均达到32 FPS；\n3）自带圆形光源，可选红色/白色，配套机械调焦系统（可选C口）。\n4）采用intel 奔腾4核处理器，8G运行内存，Linux系统；分别有2个独立网口和串口，便于主从模式连接和数据多点传输；\n5）PACKTRACK专利技术：可以在同一图片中读取多个包裹上的条码，同时做到一一匹配",
    "advantageDesc": "优势：算法能力强，产品结构紧凑，分辨率完全覆盖，镜头和光源选择更广，配件更多，性价比高\n劣势：光源分体设计，对现场安装空间有要求\n总结：该系列是一款物流行业常见型号，分辨率不高，功耗低，切换策略可从性价比及产品优势弥补劣势，作为切换突破口"
  },
  {
    "brand": "DATALOGIC得利捷",
    "model": "AV900",
    "subseries": "AV900-257W\nAV900-257R\nAV900-358W\nAV900-358R",
    "hikModel": "ID5000M",
    "competitorDesc": "1）AV500/AV900在物流上应用的面阵读码器型号，例如自动分拣、DWS、机场物流等场景；\n2）分别是5MP、9MP分辨率，帧率均达到32 FPS；\n3）自带圆形光源，可选红色/白色，配套机械调焦系统（可选C口）。\n4）采用intel 奔腾4核处理器，8G运行内存，Linux系统；分别有2个独立网口和串口，便于主从模式连接和数据多点传输；\n5）PACKTRACK专利技术：可以在同一图片中读取多个包裹上的条码，同时做到一一匹配",
    "advantageDesc": "优势：算法能力强，产品结构紧凑，分辨率完全覆盖，镜头和光源选择更广，配件更多，性价比高\n劣势：光源分体设计，对现场安装空间有要求\n总结：该系列是一款物流行业常见型号，分辨率不高，功耗低，切换策略可从性价比及产品优势弥补劣势，作为切换突破口"
  },
  {
    "brand": "Honeywell霍尼韦尔",
    "model": "V3320g",
    "subseries": "3310G\n3320G\n3320GHD\n3320GER",
    "hikModel": "ID2013EMI",
    "competitorDesc": "1）V3320g属于紧凑型入门级读码器，主要应对零售场景；\n2）0.5MP分辨率，固定焦距，标准工作距离，视野42.4°H * 33°V，提供串口和U口型号；\n3）10颗红光照明，支持蜂鸣器，IP53防护。\n4）支持OCR字符识别",
    "advantageDesc": "优势：整体性能更优，提供白光/偏振/U口/3mm等型号，场景适配性更强\n劣势：读码无明显劣势项；\n总结：相比V3320g系列，ID2013EMI整体性能更优，对标时突出型号可选性强等优势；"
  },
  {
    "brand": "Honeywell霍尼韦尔",
    "model": "HF800",
    "subseries": "HF800HD\nHF800SR\nHF800ER",
    "hikModel": "ID2013EMI",
    "competitorDesc": "1）HF800系列是霍尼推出的工业级读码器；\n2）0.5MP分辨率，60fps，提供0度和90度两个版本以及HD，SR，ER 三个距离版本；\n3）支持RS232，RS485和以太网接口，光耦隔离的2入2出；\n4）10颗红光LED照明，支持蜂鸣器，IP65；",
    "advantageDesc": "优势：高性价比，体积更小巧，功耗更低，提供白光/偏振/U口/3mm等型号，场景适配性更强\n劣势：无RS485接口(需外接转换模块)，IP54\n总结：相比HF800系列，ID2013EMI整体性能更优，对标时突出高性价比、型号可选性强、功耗等优势；"
  },
  {
    "brand": "Honeywell霍尼韦尔",
    "model": "HF81X",
    "subseries": "HF811",
    "hikModel": "ID3030XM",
    "competitorDesc": "1）HF81X系列是霍尼推出的高性能固定式读码器；\n2）2MP分辨率，60fps，液态对焦，提供大视野/小视野两个版本；\n3）支持RS232，RS485和以太网接口，光耦隔离的2入3出；\n4）12颗LED照明(红/蓝/白)，提供偏振配件；\n5）提供可旋转的尾部设计，支持蜂鸣器，IP65",
    "advantageDesc": "优势：整体性能更优，镜头/光源选择更多，体积小巧，配件更加丰富\n劣势：无RS485接口(需外接转换模块)\n总结：HF81X系列是霍尼推出的高性能读码器，随巴枪一起销售，有一定的客户群体；ID3030XM整体性能更优，对标时突出疑难码能力、型号可选性强、体积小巧等优势。"
  },
  {
    "brand": "SmartMore思谋科技",
    "model": "VS500MAX",
    "subseries": "VS500M-14B-SR-UR\nVS500M-14B-NR-UR\nVS500M-14B-HD-UR",
    "hikModel": "ID800",
    "competitorDesc": "1）极致性价比款式，超小型机身；\n2）1.4MP分辨率，1颗白色LED光源，定焦，提供SR/NR/HD型号；\n3）一图多码，最大支持单帧30个条码读取；\n4）支持USB及RS232通讯。",
    "advantageDesc": "优势：整体性能更优，体型更小巧，提供网口型号；\n劣势：项目低价冲击"
  },
  {
    "brand": "SmartMore思谋科技",
    "model": "VS600",
    "subseries": "VS600-NR-W\nVS600-NR-WP\nVS600-NR-R\nVS600-NR-RP\nVS600-SR--W\nVS600-SR-WP\nVS600-SR-R\nVS600-SR-RP\nVS600-HD--W\nVS600-HD-WP\nVS600-HD-R\nVS600-HD-RP",
    "hikModel": "ID2013EMI",
    "competitorDesc": "1）高性价比极小型读码器，入门级，即插即用；\n2）1MP分辨率，60fps，4.9mm大景深定焦，提供SR/NR/HD型号\n3）4颗照明可选红/白光源，提供偏振型号，2颗绿点瞄准，蜂鸣器；\n4）支持RS232、RS45、USB接口，非隔离的2入2出，IP54。",
    "advantageDesc": "优势：整体性能更优，光源分控，光耦隔离2入2出，提供侧出线/3mm等型号，通用性强；\n劣势：项目低价冲击"
  },
  {
    "brand": "SmartMore思谋科技",
    "model": "VS600P",
    "subseries": "VS600P-NR-W\nVS600P-NR-WP\nVS600P-NR-R\nVS600P-NR-RP\nVS600P-SR-W\nVS600P-SR-WP\nVS600P-SR-R\nVS600P-SR-RP\nVS600P-HD-W\nVS600P-HD-WP\nVS600P-HD-R\nVS600P-HD-RP\nVS680PS\nVS618",
    "hikModel": "ID2013EMI",
    "competitorDesc": "1）基于VS600升级的高性价比极小型读码器；\n2）1.4MP分辨率，定焦，提供SR/NR/HD型号，最高支持2m/s速度\n3）4颗照明可选红/白光源，提供偏振型号，可选匀光罩，2颗绿点瞄准，蜂鸣器；\n4）支持RS232、RS45、USB接口，非隔离的2入2出，IP54。",
    "advantageDesc": "优势：整体性能更优，光源分控，光耦隔离2入2出，提供侧出线/3mm等型号，通用性强；\n劣势：项目低价冲击"
  },
  {
    "brand": "SmartMore思谋科技",
    "model": "VS800P / VS900",
    "subseries": "VS800P-100-000\nVS800P-100-001\nVS800P-100-002\nVS800P-100-003\nVS800P-100-030\nVS800P-100-031\nVS800P-100-032\nVS800P-100-033\nVS800P-103-030\nVS800P-103-031\nVS800P-103-032\nVS800P-103-033",
    "hikModel": "ID2016M",
    "competitorDesc": "1）极小型读码器，VS800P是标准型号，VS900是扩散照明型号；\n2）1.4MP，60fps，手动(6mm)/液态(6/16mm)对焦；\n3）4颗照明可选红/白光源，提供偏振型号，2颗绿点瞄准，蜂鸣器；\n4）支持RS232、RS45，非隔离的2入2出，IP67；\n5）提供匀光罩、放大镜等配件",
    "advantageDesc": "优势：整体性能更优，光源/焦距选择多，提供YAG/U口等型号，适配性好；\n劣势：不支持液态对焦，项目低价冲击"
  },
  {
    "brand": "SmartMore思谋科技",
    "model": "VS1000P",
    "subseries": "VS1000P-111-022\nVS1000P-112-022\nVS1000P-113-022\nVS1000P-111-020\nVS1000P-112-020\nVS1000P-113-020\nVS1000P-111-023\nVS1000P-112-023\nVS1000P-113-023\nVS1000P-211-121\nVS1000P-212-121\nVS1000P-213-121\nVS1000P-211-122\nVS1000P-212-122\nVS1000P-213-122\nVS1000P-211-120\nVS1000P-212-120\nVS1000P-213-120\nVS1000P-211-123\nVS1000P-212-123\nVS1550P",
    "hikModel": "ID2023XM",
    "competitorDesc": "1）高性能读码器，应对中大视野读码场景需求；\n2）1/2.3/5MP分辨率，帧率60fps，机械对焦(8/12/16mm)；\n3）8颗照明，可选红/白光源，4组光源独立控制，光源亮度可调，提供偏振型号，1颗绿点瞄准，蜂鸣器；\n4）光耦隔离2入3出，IP67\n5）VS1550P硬件完全同VS1000P，算法根据汽车行业样本专项优化。",
    "advantageDesc": "优势：算法性能处于同梯度，性价比高，光源/镜头/配件旋转多，灵活搭配，体积更加小巧，一体化线缆集成度高\n劣势：4颗照明\n总结：友商1/2.3MP中小视野场景，ID2023XM可基本对标；5MP型号，考虑ID3060RM应对。"
  },
  {
    "brand": "SmartMore思谋科技",
    "model": "VS2000",
    "subseries": "VS2000-2022-023\nVS2000P-521-020\nVS2000P-521-021\nVS2000P-521-022\nVS2000P-521-023\nVS2000P-521-026\nVS2000P-521-027\nVS2000P-522-020\nVS2000P-522-021\nVS2000P-522-022\nVS2000P-522-023\nVS2000P-522-026\nVS2000P-522-027\nVS2000P-523-020\nVS2000P-523-021\nVS2000P-523-022\nVS2000P-523-023\nVS2000P-523-026\nVS2000P-523-027\nVS2000P-523-030\nVS2000P-523-031\nVS2000P-523-032\nVS2000P-523-033\nVS2000P-523-036\nVS2000P-523-037\nVS2000P-52C\nVS2000P-202C\nVS2000P-202HC",
    "hikModel": "ID5000M",
    "competitorDesc": "1）全功能大视野读码器，应对大视野读码场景需求；\n2）5/8/20MP分辨率，机械/液态(5MP)/C口，支持TOF测距\n3）提供16/34 LED型号，提供偏振型号，1颗绿点瞄准，蜂鸣器；\n4）光耦隔离2入3出，IP67",
    "advantageDesc": "优势：整体性能更优，分辨率更大更广(5/6/12/20/25MP)；\n劣势：不支持液态对焦，大分辨率型号需要搭配物流大灯"
  },
  {
    "brand": "SmartMore思谋科技",
    "model": "VX620",
    "subseries": "VX620",
    "hikModel": "IDM-B08",
    "competitorDesc": "1）VX620P是专门用于批量采集药品追溯码的快速读码平台，基于VS600型号开发，1MP分辨率；\n2）即插即用，多系统无缝兼容；\n3）标配语音播报，快速核对药盒数量；",
    "advantageDesc": "优势：整体性能处于同一梯度，分辨率更大(2MP)，高度可调；\n劣势：低价冲击，HID速度劣于友商"
  },
  {
    "brand": "SmartMore思谋科技",
    "model": "VX680",
    "subseries": "VX680-200\nVX680-300",
    "hikModel": "IDM-C08 / IDM-E10",
    "competitorDesc": "1）VX680P是专门用于批量采集药品追溯码的快速读码平台，基于VS1000P型号开发，2.3/6MP分辨率；\n2）大视野识读范围及景深：350mm@10mil；\n3）即插即用，多系统无缝兼容；\n4）标配语音播报，快速核对药盒数量；",
    "advantageDesc": "优势：整体性能处于同一梯度，高度可调范围更大；\n劣势：低价冲击，HID速度劣于友商\n总结：2.3MP型号或医院场景推荐IDM-C08，5MP型号或者药批仓库推荐IDM-E10应对"
  },
  {
    "brand": "iRAYPLE华睿科技",
    "model": "R3000",
    "subseries": "R3004MG-05-DEE110\nR3004MG-05H-DEE01\nR3004MG-05H-WEE01\nR3013MG-05H-DEE01\nR3013MG-05-DEE110\nR3013MG-05H-WEE01\nRC13EG-05DE110\nR3013MG-07H-PRO\nRC13EG-05HDE1\nRC13EG-05HWE1\nR3013MU-05-DEE110\nR3013MU-05H-DEE01\nR3013MU-05H-WEE01\nR3016PMG-07H-WGN01\nR3016PMG-07H-RGF01\nR3016PMG-16H-RGF01\nR3016PMG-16H-WGN01",
    "hikModel": "ID2000M",
    "competitorDesc": "1）0.4/1.3/1.6MP，帧率60fps，结构紧凑，满足狭小空间安装；\n2）包括定焦/手动调焦机型，手动调焦范围40-150mm；\n3）6颗照明，可选红/白/红白双色型号；\n4）提供RS232、RJ45、USB型号，IO隔离1入1出1可配；",
    "advantageDesc": "优势：整体性能更优，疑难码读取效果更好，POE供电配件；\n劣势：低价冲击，价格敏感项目推荐使用ID2013EMI应对。"
  },
  {
    "brand": "iRAYPLE华睿科技",
    "model": "R4000",
    "subseries": "R4013MG-07M-WGG01\nR4013MG-12M-WGG01\nR4013MG-07M-BGG01\nR4013MG-12M-BGG01\nR4013MG-07M-RGG01\nR4013MG-12M-RGG01",
    "hikModel": "ID2013XM",
    "competitorDesc": "1）1.3MP，帧率60fps，7/12mm机械对焦；\n2）标配3路多重照明(全透/偏振/扩散)，支持红/白/蓝三色可选；\n3）可旋转连接器，体积小巧，IO隔离2入3出，IP65；",
    "advantageDesc": "优势：性价比高，算法性能更优，光源/镜头/其他配件/调焦方式等选择多，体积更加小巧，一体机线缆易走线；\n劣势：扩散照明需搭配匀光罩"
  },
  {
    "brand": "iRAYPLE华睿科技",
    "model": "R5000",
    "subseries": "R5013MG-00C-NGV01\nR5013MG-00C-NGG01\nR5016MG-06M-WGG01\nR5016MG-08M-WGG01\nR5016MG-12M-WGG01\nR5016MG-16M-WGG01\nR5016MG-25M-WGG01\nR5016MG-06M-RGG01\nR5016MG-08M-RGG01\nR5016MG-12M-RGG01\nR5016MG-16M-RGG01\nR5016MG-25M-RGG01\nR5016MG-06M-BGG01\nR5016MG-12M-BGG01\nR5016MG-12M-RGG01\nR5016PMG-12M-RGG01 \nR5016PMG-12M-WGG01 \nR5016PMG-05M-RGG01\nR5016PMG-05M-WGG01 \nR5030PMG-12M-RGG01 \nR5030PMG-12M-WGG01\nR5030PMG-05M-RGG01 \nR5030PMG-05M-WGG01 \nR5050MG-08M-WGG02\nR5050MG-08M-RGG02\nR5050MG-12M-WGG02\nR5050MG-12M-RGG02\nR5050MG-16M-WGG02\nR5050MG-16M-RGG02\nR5050MG-00C-NGV01 \nR5050MG-00C-NGG01\nR5050PMG-12M-RGG01\nR5050PMG-12M-WGG01 \nR5060MG-08M-WGG01\nR5060MG-12M-WGG01\nR5060MG-16M-WGG01\nR5060MG-25M-WGG01\nR5060MG-08M-RGG01\nR5060MG-12M-RGG01\nR5060MG-16M-RGG01\nR5060MG-25M-RGG01\nR5060MG-12M-BGG01\nR5060MG-00C-NGG01\nR5060MG-00C-NGV01\nR5016PMG-12L-RGG01\nR5016PMG-12L-WGG01\nR5030PMG-12L-RGG01\nR5030PMG-12L-WGG01\nR5050PMG-12L-RGG01\nR5050PMG-12L-WGG01",
    "hikModel": "ID2023XM",
    "competitorDesc": "1）产品形态分成两种，老款R5000MG和新款R5000PMG；\n2）老款提供1.3/1.6/5/6MP分辨率，机械对焦，红/白/蓝多色光源可选，4路光源可独立控制；\n3）新款提供1.6/3/5MP分辨率，3路多重照明，红/白多色光源可选，多路光源可独立控制，可旋转连接器；\n4）液态对焦型号、工作距离最大2000mm、读取速度120个/s、最大速度3m/s、最大帧率60fps",
    "advantageDesc": "优势：算法性能处于同梯度，性价比高，体积更加小巧，液态对焦，一体化线缆易走线；\n劣势：4颗照明，扩散照明需搭配匀光罩\n总结：友商1.3~3MP中小视野场景，ID2023XM可基本对标；\nR5000子型号较多，针对更细分一点的需求，有以下几个对标选择供参考：\n①常规运动读码场景，考虑分辨率及视野选择ID3016PM或ID3050PM对标。\n②静态大分辨率场景，考虑ID3060RM应对。\n③面光源/液态快速对焦场景，考虑ID3016XM/ID3050XM应对。"
  },
  {
    "brand": "iRAYPLE华睿科技",
    "model": "R7000",
    "subseries": "R7201MG-00C-NGG01\nR7200MG-00C-NGG01\nR7200MG-00C-NGV01\nR7250MG-00C-NGG01",
    "hikModel": "ID5200M / ID6200EM / ID6200M",
    "competitorDesc": "1）全功能大视野读码器，应对大视野读码场景需求；\n2）20/25MP超高分辨率，C口镜头，无自带光源；\n3）光耦隔离2入3出，IP67。",
    "advantageDesc": "工业读码使用ID5200对标：\n优势：整体性能更优，软件功能更全更易用；\n劣势：低价冲击\n物流行业使用ID6200EM/ID6200M对标：\n优势：整体性能更优，物流场景方案成熟\n劣势：通常在物流项目低价竞争"
  },
  {
    "brand": "iRAYPLE华睿科技",
    "model": "RD3000",
    "subseries": "RD3000-07HWF1\nRD3000-07HWF2\nRD3000-08HWF1\nRD3000-08HWF2",
    "hikModel": "IDM-B08",
    "competitorDesc": "1）RD3000是专门用于批量采集药品追溯码的快速读码平台，基于R3016PMG-07H型号开发，1.6MP分辨率；\n2）大视野识读范围及景深：250mm@10mil；\n3）即插即用，多系统无缝兼容；\n4）标配语音播报，快速核对药盒数量；",
    "advantageDesc": "优势：整体性能更优，易用性强；支持高度可调，支持脚本编辑，过滤规则数据处理更便利；\n劣势：低价冲击"
  },
  {
    "brand": "iRAYPLE华睿科技",
    "model": "RD5000",
    "subseries": "RD5000-08HWN1",
    "hikModel": "IDM-E10",
    "competitorDesc": "1）RD5000是专门用于批量采集药品追溯码的快速读码平台，基于R5060MG-08M型号开发，6MP分辨率；\n2）大视野识读范围及景深：300mm@10mil；\n3）即插即用，多系统无缝兼容；\n4）标配语音播报，快速核对药盒数量；\n5）设备高度无极调节，灵活适应场景切换",
    "advantageDesc": "优势：整体性能更优，易用性强；支持高度可调，支持脚本编辑，过滤规则数据处理更便利；\n劣势：低价冲击"
  },
  {
    "brand": "Newland AIDC新大陆",
    "model": "FM415",
    "subseries": "NLS-FM415",
    "hikModel": "ID803M",
    "competitorDesc": "1）经济款读码器，0.3MP，1颗白光照明，1颗红光瞄准；\n2）固定焦距，视场角42°/31.5°，蜂鸣器；\n3）支持RS232、USB，IP54防护。",
    "advantageDesc": "优势：整体性能更优，暖白光更适应人工半人工场景，体积更小巧，提供网口型号，1入1出1可配；\n劣势：无明显劣项；"
  },
  {
    "brand": "Newland AIDC新大陆",
    "model": "FM430EX",
    "subseries": "NLS-FM430EX-SR\nNLS-FM430EX-HD",
    "hikModel": "ID813M",
    "competitorDesc": "1）1MP，4颗白光照明，1颗绿光/激光瞄准，蜂鸣器；\n2）固定焦距，SR/HD型号，视场角51°/32°；\n3）提供RS232、USB型号，1入，IP54",
    "advantageDesc": "优势：整体性能更优，暖白光更适应人工半人工场景，体积更小巧，提供网口型号，1入1出1可配；\n劣势：1颗照明"
  },
  {
    "brand": "Newland AIDC新大陆",
    "model": "NVF200",
    "subseries": "NLS-NVF200-SR\nNLS-NVF200-HD\nNLS-NVF200-HHD\nNLS-NVF200-HP\nNLS-NVF200-AP",
    "hikModel": "ID813M",
    "competitorDesc": "1）1MP，4颗白光/红光照明，1颗绿光瞄准，蜂鸣器；\n2）固定焦距，SR/HD/HHD型号，视场角48.5°/30.7°；\n3）提供RS232、USB型号，1入2出，IP54",
    "advantageDesc": "优势：整体性能更优，暖白光更适应人工半人工场景，体积更小巧，提供网口型号，1入1出1可配；\n劣势：1颗照明"
  },
  {
    "brand": "Newland AIDC新大陆",
    "model": "NVF230 / 1200左右",
    "subseries": "NLS-NVF230-SR\nNLS-NVF230-HD\nNLS-NVF230-HHD\nNLS-NVF230-AP",
    "hikModel": "ID2013EMI",
    "competitorDesc": "1）1MP，4颗白光照明，十字激光，蜂鸣器；\n2）固定焦距，SR/HD型号，视场角51°/32°；\n3）支持RS232/USB/网口接口，1入2出，IP54；\n4）提供反射镜、扩散罩、放大镜等配件",
    "advantageDesc": "优势：整体性能更优，光源分控，分辨率更大(1.3MP)，提供3mm/测出线型号，光耦隔离2入2出；\n劣势：暂无反射镜、扩散罩、放大镜等配件"
  },
  {
    "brand": "Newland AIDC新大陆",
    "model": "NVF800",
    "subseries": "NLS-NVF800N-P-R\nNLS-NVF800N-P-W",
    "hikModel": "ID2023XM",
    "competitorDesc": "1）1MP，4颗半偏照明(红白可选)，2颗绿光瞄准，蜂鸣器；\n2）手动调焦(50~180mm)，视场角42°/27°；\n3）提供RS232/USB/网口，1入2出，IP65。",
    "advantageDesc": "优势：整体性能更优，分辨率更大(2.3MP)，体积小巧，光源/镜头等选择性多，自动对焦，出线灵活，IO2入2出；\n劣势：无明显劣项；"
  },
  {
    "brand": "Newland AIDC新大陆",
    "model": "Soldier100",
    "subseries": "NLS-Soldier100-SR\nNLS-Soldier100-ER\nNLS-Soldier100-HD\nNLS-Soldier100-HHD",
    "hikModel": "ID2013EMI",
    "competitorDesc": "1）0.36MP，20颗红色环形光源/单颗白色光源，单点激光，蜂鸣器；\n2）固定焦距，SR/ER/HD/HHD型号，视场角38.5°/25.2°；\n3）提供RS232/USB/网口，2入2出，IP65。",
    "advantageDesc": "优势：整体性能更优，分辨率更大(1.3MP)，光源分控，提供3mm/测出线型号，一体化线缆；\n劣势：无红白双色型号"
  },
  {
    "brand": "Newland AIDC新大陆",
    "model": "Soldier160",
    "subseries": "NLS-Soldier160N-HD\nNLS-Soldier160N-ER\nNLS-Soldier160S-ER",
    "hikModel": "ID2013EMI",
    "competitorDesc": "1）1MP，20颗红色环形光源/单颗白色光源，单点激光，蜂鸣器；\n2）固定焦距，ER/HD型号，视场角分为41°/31°和25°/18.5°；\n3）提供RS232/USB/网口，2入2出，IP65。",
    "advantageDesc": "优势：整体性能更优，分辨率更大(1.3MP)，光源分控，提供测出线型号，一体化线缆；\n劣势：无红白双色型号"
  },
  {
    "brand": "Newland AIDC新大陆",
    "model": "Soldier180 / Soldier180X",
    "subseries": "NLS-Soldier180S-P\nNLS-Soldier180N-P\nNLS-Soldier180XS-P\nNLS-Soldier180XN-P",
    "hikModel": "ID2013XM",
    "competitorDesc": "1）1.2/2MP，4颗红光半偏，白/蓝/红外/紫外可选，1颗红点瞄准；\n2）液态调焦，提供6.8/13.7mm镜头；\n3）提供RS232、网口接口，2入2出，IP65，蜂鸣器。\n4）提供反射镜、扩散罩、放大镜等配件",
    "advantageDesc": "优势：整体性能更优，分辨率更大(2.3MP)，镜头/调焦方式等可选性强，体积小巧，一体化线缆；\n劣势：无反射镜"
  },
  {
    "brand": "Newland AIDC新大陆",
    "model": "Soldier300",
    "subseries": "NLS-Soldier300W\nNLS-Soldier300N\nNLS-Soldier300S",
    "hikModel": "ID2023XM",
    "competitorDesc": "1）2MP，14颗红光半偏，白/蓝/红外/紫外可选，2颗红光瞄准；\n2）液态调焦，提供6/9/15mm镜头；\n3）提供RS232、网口接口，2入2出，IP67，蜂鸣器。\n4）提供扩散罩、全偏振、放大镜、激光防护镜等配件",
    "advantageDesc": "优势：整体性能更优，性价比高，镜头/调焦/U口等可选性强，体积小巧，一体化线缆易走线，YAG防护标配；\n劣势：无蜂鸣器，4颗照明；"
  },
  {
    "brand": "Newland AIDC新大陆",
    "model": "Soldier300X",
    "subseries": "NLS-Soldier300XW\nNLS-Soldier300XS",
    "hikModel": "ID3060RM",
    "competitorDesc": "1）5MP，14颗红光半偏，白/蓝/红外/紫外可选，2颗红光瞄准；\n2）液态调焦，提供6/15mm镜头；\n3）提供RS232、网口接口，2入2出，IP67，蜂鸣器。\n4）提供扩散罩、全偏振、放大镜等配件",
    "advantageDesc": "优势：整体性能更优，性价比高，分辨率更大(6MP)，镜头可选性强，体积小巧；\n劣势：机械调焦，无蜂鸣器，4颗照明；"
  },
  {
    "brand": "SHIJIE上海视界",
    "model": "ICW61",
    "subseries": "ICW61N-SR\nICW61L-SR",
    "hikModel": "ID803M",
    "competitorDesc": "1）0.3MP，60FPS，高亮红/蓝/白光可选，自带Aimer瞄准点；\n2）固定焦距，视场角40°/22°，蜂鸣器；\n3）支持RS232、USB、以太网，1入1出，IP54防护\n4）支持8个ROI 区域解码",
    "advantageDesc": "优势：整体性能更优，体积更小巧，1入1出1可配；\n劣势：支持4个ROI绘制"
  },
  {
    "brand": "SHIJIE上海视界",
    "model": "ICW62",
    "subseries": "ICW62N\nICW62L",
    "hikModel": "ID803M",
    "competitorDesc": "1）0.3MP，60FPS，高亮红/蓝/白光可选；\n2）固定焦距(30/70/100/150mm)，视场角40°/22°；\n3）支持RS232、USB、以太网，1入1出，IP54防护\n4）支持8个ROI 区域解码",
    "advantageDesc": "优势：整体性能更优，体积更小巧，1入1出1可配；\n劣势：支持4个ROI绘制"
  },
  {
    "brand": "SHIJIE上海视界",
    "model": "ICW64E",
    "subseries": "ICW64E-01\nICW64E-QL\nICW64E-SRN10\nICW64ES-SR",
    "hikModel": "ID813M",
    "competitorDesc": "1）1MP，60FPS，8颗高亮红/白光可选，自带Aimer瞄准点；\n2）固定焦距(30/70/100/150mm)，视场角40°；\n3）支持RS232、以太网，1入1出，IP54防护\n4）提供支持Vericode码制型号",
    "advantageDesc": "优势：整体性能更优，体积更小巧，U口型号，1入1出1可配；\n劣势：不支持Vericode，1颗暖白光照明"
  },
  {
    "brand": "SHIJIE上海视界",
    "model": "ICW70",
    "subseries": "ICW70N\nICW70L\nICW70X\nICW70CX",
    "hikModel": "ID813M",
    "competitorDesc": "1）0.3/1MP，60FPS，8颗高亮红白双色，自带Aimer瞄准点；\n2）固定焦距(30/70/100/150mm)，视场角44°/22°；\n3）支持RS232、以太网，1入1出，IP54防护",
    "advantageDesc": "优势：整体性能更优，分辨率更大(1.3MP)，体积更小巧，1入1出1可配；\n劣势：1颗暖白光照明"
  },
  {
    "brand": "SHIJIE上海视界",
    "model": "ICW50DE/ICW50DU",
    "subseries": "/",
    "hikModel": "ID2013EMI",
    "competitorDesc": "1）1.3MP，60fps，2颗红色LED光源\n2）固定焦距(30/70/100/150mm)，视场角39°/33度\n3）支持USB、RS232、TCP/IP、UDP、Modbus TCP/RTU\n4）ICW50DE/ICW50DU的区别是工业协议及IO个数",
    "advantageDesc": "优势：整体性能更优，光源分控，提供3mm/测出线型号；\n劣势：无"
  },
  {
    "brand": "SHIJIE上海视界",
    "model": "ICW64DE",
    "subseries": "ICW64DE-RN\nICW64DE-RJ",
    "hikModel": "ID2013EMI",
    "competitorDesc": "1）1.3MP，60fps，4颗LED，支持红/白光源可选\n2）分为定焦和变焦款，个别子型号支持自动对焦\n3）2路光耦隔离输入2路光耦隔离输出",
    "advantageDesc": "优势：整体性能更优，光源分控，提供3mm/测出线型号；\n劣势：有自动对焦款"
  },
  {
    "brand": "SHIJIE上海视界",
    "model": "ICW72",
    "subseries": "ICW72N-ER\nICW72N-SR",
    "hikModel": "ID2013EMI",
    "competitorDesc": "1）1.3MP，60FPS，4颗红/蓝/白光可选；\n2）固定焦距(80/120/200mm)，标配4.8mm；\n3）支持RS232、USB、以太网，2入2出，IP65防护",
    "advantageDesc": "优势：整体性能更优，光源分控，提供3mm/测出线型号；\n劣势：无"
  },
  {
    "brand": "SHIJIE上海视界",
    "model": "ICW74",
    "subseries": "ICW74XS-SR\nICW74XS-SRT\nICW74XS-SR-P\nICW74V",
    "hikModel": "ID2013EMI",
    "competitorDesc": "1）1MP，60FPS，8颗高亮红/白可选，自带Aimer瞄准点；\n2）固定焦距(30/70/100/150mm)，视场角40°/35°；\n3）支持RS232、USB、以太网，1入1出，IP65防护\n4）码制丰富，提供支持Vericode码制型号",
    "advantageDesc": "优势：整体性能更优，分辨率更大(1.3MP)，光耦隔离2入2出，光源分控，提供测出线型号；\n劣势：无红白双色型号"
  },
  {
    "brand": "SHIJIE上海视界",
    "model": "ICW74E",
    "subseries": "ICW74E-SRN07\nICW74ES-BRI",
    "hikModel": "ID2013EMI",
    "competitorDesc": "1）1MP，60FPS，8颗高亮红/白/蓝/紫外可选，自带Aimer瞄准点；\n2）支持自动对焦，提供6/12mm镜头；\n3）支持RS232、以太网，1入3出，IP65防护\n4）码制丰富，提供支持Vericode码制型号",
    "advantageDesc": "优势：整体性能更优，分辨率更大(1.3MP)，光耦隔离2入2出，光源分控，提供测出线/背出线/U口型号；\n劣势：4颗照明"
  },
  {
    "brand": "SHIJIE上海视界",
    "model": "ICW74DE",
    "subseries": "/",
    "hikModel": "ID2013EMI",
    "competitorDesc": "1）1.3MP，60fps，8颗LED，支持红/白/蓝/紫光源可选\n2）4.2mm/15mm定焦和6mm/12mm变焦款，支持自动变焦\n3）支持一键调参，支持主流工业协议",
    "advantageDesc": "优势：整体性能更优，光源分控，提供测出线/背出线/U口型号；\n劣势：8颗照明"
  },
  {
    "brand": "SHIJIE上海视界",
    "model": "ICW74EPro",
    "subseries": "ICW74EP-BRS\nICW74EP-BRI",
    "hikModel": "ID2016M",
    "competitorDesc": "1）1.3/2.3MP，120FPS，双光源照明系统，4颗红/白可选；\n2）支持液态调焦，提供6/12mm镜头；\n3）提供RS232、网口接口，1入1出，IP65；\n4）码制丰富，支持Vericode码制型号。",
    "advantageDesc": "优势：整体性能更优，光源/焦距/U口等可选性强，IO2入2出，体积小巧，一体化线缆易走线；\n劣势：不支持液态对焦；"
  },
  {
    "brand": "SHIJIE上海视界",
    "model": "ICW76",
    "subseries": "ICW76LS-BRS\nICW76LS-BRI\nICW76XS-ARJ\nICW76V",
    "hikModel": "ID2023XM",
    "competitorDesc": "1）1.3/2.3MP，60FPS，28颗红/白双色光源；\n2）提供手动调焦/自动调焦型号，提供6/12mm镜头；\n3）支持RS232、RS485、网口接口，2入3出，IP65；\n4）码制丰富，支持Vericode码制型号\n5）支持动态读取，最快可达2m/s",
    "advantageDesc": "优势：整体性能更优，性价比高，镜头/调焦/U口等可选性强，体积小巧，一体化线缆易走线；\n劣势：RS485需搭配转接模块；"
  },
  {
    "brand": "SHIJIE上海视界",
    "model": "ICW76P",
    "subseries": "ICW76PL-BRS\nICW76PL-BRI\nICW76PL-BRJ\nICW76PL-BRK\nICW76PX-BRS\nICW76PX-BRI\nICW76PX-BRJ\nICW76PX-BRK\nICW76PV",
    "hikModel": "ID3000XM",
    "competitorDesc": "1）1.3/2.3/5MP，120FPS，28颗红/白可选，标配半偏振、半柔光；\n2）提供手动调焦/自动调焦/C口型号，提供6/12/16/25mm镜头；\n3）支持RS232、RS485、网口接口，2入3出，IP65；\n4）码制丰富，支持Vericode码制型号。\n5）四核高性能处理器，动态节拍可达6m/s",
    "advantageDesc": "优势：整体性能更优，更高读取速度(10m/s)，光源/镜头罩等可选性强，IO3入3出，体积更小巧；\n劣势：RS485需搭配转接模块；"
  },
  {
    "brand": "OPT奥普特",
    "model": "IDT1",
    "subseries": "OPT-IDT1-M010G-LP05",
    "hikModel": "ID813",
    "competitorDesc": "1）紧凑经济型读码器，1.3MP，最大10fps，定焦（4.89mm）工作距离为70~120mm\n2）串口RS232及网口，支持主流工业协议\n3）1颗白色LED，标配全透，可选偏振\n4）一路隔离输入一路隔离输出",
    "advantageDesc": "优势：读码性能更优，处理帧率更高60fps对10fps；\n劣势：输入输出无隔离，支持协议更少；"
  },
  {
    "brand": "OPT奥普特",
    "model": "IDB1",
    "subseries": "OPT-IDB1-M010G-L06\nOPT-IDB1-M010G-L25\nOPT-IDB1-M023G-L06\nOPT-IDB1-M023G-L25",
    "hikModel": "ID2016M",
    "competitorDesc": "1）1/2.3MP分辨率，60/50FPS，4颗红/蓝/白光可选，2颗绿光瞄准；\n2）手动焦距，提供6/25mm镜头，读取距离50~2000mm；\n3）支持RS232、以太网，光耦隔离2入2出，IP62防护；\n4）可搭配偏振片、漫射板等配件",
    "advantageDesc": "优势：整体性能更优，光源/镜头/U口等可选性强；\n劣势：无2.3MP型号，项目低价冲击"
  },
  {
    "brand": "OPT奥普特",
    "model": "IDS2",
    "subseries": "OPT-IDS2-M010G-L06\nOPT-IDS2-M023G-L06",
    "hikModel": "ID2013EMI",
    "competitorDesc": "1）1/2.3MP分辨率，50/40FPS，4颗红/蓝/白光可选，2颗绿光瞄准；\n2）固定焦距，6mm镜头，读取范围30~200mm；\n3）提供RS232、USB、以太网接口，2入2出(U口不支持)，IP62防护\n4）可搭配偏振片、漫射板等配件",
    "advantageDesc": "优势：整体性能更优，光源分控，提供测出线/背出线/3mm型号，U口型号支持IO输出输入；\n劣势：无2.3MP型号"
  },
  {
    "brand": "OPT奥普特",
    "model": "OPT-IDS3",
    "subseries": "OPT-IDS3-M023G-LM25\nOPT-IDS3-M023G-LM16\nOPT-IDS3-M023G-LM12\nOPT-IDS3-M023G-LM06\nOPT-IDS3-M023G-LT16\nOPT-IDS3-M023G-LT12\nOPT-IDS3-M023G-LT06\nOPT-IDS3-M010G-LM25\nOPT-IDS3-M010G-LM16\nOPT-IDS3-M010G-LM12\nOPT-IDS3-M010G-LM06\nOPT-IDS3-M010G-LT16\nOPT-IDS3-M010G-LT12\nOPT-IDS3-M010G-LT06",
    "hikModel": "ID2016M",
    "competitorDesc": "1）紧凑型读码器，可选手动对焦或固态对焦\n2）1MP/3MP，最大60fps，最大工作距离2000mm\n3）标配红光，可选白光、蓝光，支持全透和偏振",
    "advantageDesc": "优势：整体性能更优，镜头/U口等可选性强；\n劣势：无3MP型号"
  },
  {
    "brand": "OPT奥普特",
    "model": "OPT-IDC1",
    "subseries": "OPT-IDC1-M050R-L25\nOPT-IDC1-M050R-L16\nOPT-IDC1-M050R-L12\nOPT-IDC1-M050R-L08\nOPT-IDC1-M050G-L25\nOPT-IDC1-M050G-L16\nOPT-IDC1-M050G-L12\nOPT-IDC1-M050G-L08\nOPT-IDC1-M023G-L25\nOPT-IDC1-M023G-L16\nOPT-IDC1-M023G-L12\nOPT-IDC1-M023G-L08",
    "hikModel": "ID2023XM / ID3060RM",
    "competitorDesc": "1）2.3MP/5MP，5MP分为卷帘型号和全局型号，分别最大45fps和60fps\n2）全系为机械对焦，全系支持TOF距离传感器及自动对焦\n3）2颗全透、2颗偏振、扩散三路照明\n4）点光源支持红白蓝可选，最大工作距离2000mm，最快3m/s速度",
    "advantageDesc": "ID2023XM对标2.3MP型号\n优势：算法性能更优，体积更小巧，光源/调焦方式/U口型号可选性强，体积小巧，一体化线缆易走线；\n劣势：没有5MP全局款\nID3060RM对标5MP型号\n优势：算法性能更优，体积更小巧，光学选择多，配件更丰富，体积小巧；\n劣势：4颗照明，无面光源"
  },
  {
    "brand": "OPT奥普特",
    "model": "IDD1",
    "subseries": "OPT-IDD1-M010G-L06\nOPT-IDD1-M010G-L12\nOPT-IDD1-M010G-L16\nOPT-IDD1-M010G-L25\nOPT-IDD1-M023G-L08\nOPT-IDD1-M023G-L12\nOPT-IDD1-M023G-L16\nOPT-IDD1-M023G-L25\nOPT-IDD1-M050G-L08\nOPT-IDD1-M050G-L12\nOPT-IDD1-M050G-L16\nOPT-IDD1-M050G-L25\nOPT-IDD1-M050G-LC\nOPT-IDD1-M050R-L08\nOPT-IDD1-M050R-L12\nOPT-IDD1-M050R-L16\nOPT-IDD1-M050R-L25\nOPT-IDD1-M080R-L08\nOPT-IDD1-M080R-L12\nOPT-IDD1-M080R-L16\nOPT-IDD1-M080R-L25\nOPT-IDD1-M080R-LC",
    "hikModel": "ID2023XM / ID3060RM",
    "competitorDesc": "1）1/2.3/5/8MP分辨率，40/40/20/20FPS，读码速度40个/秒；\n2）8颗红/蓝/白光可选，2颗绿光瞄准；\n3）机械对焦，6/8/12/16/25mm镜头，5/8MP型号提供C口型号；\n4）支持RS232、以太网，3入3出，IP62防护\n5）搭载深度学习OCR算法，检测并识别7000多种中英文字符",
    "advantageDesc": "ID2023XM对标1/2.3MP型号\n优势：算法性能更优，体积更小巧，光源/调焦方式/U口型号可选性强，体积小巧，一体化线缆易走线；\n劣势：不支持OCR识别，4颗照明\nID3060RM对标5/8MP型号\n优势：算法性能更优，体积更小巧，光学选择多，配件更丰富，体积小巧；\n劣势：不支持OCR识别，4颗照明，无8MP型号，6MP足够覆盖"
  },
  {
    "brand": "OPT奥普特",
    "model": "IDE1",
    "subseries": "OPT-IDE1-M120R-L08\nOPT-IDE1-M120R-L12\nOPT-IDE1-M120R-L16\nOPT-IDE1-M120R-L25\nOPT-IDE1-M120R-LC\nOPT-IDE1-M200R-LC",
    "hikModel": "ID5120M / ID5200M / ID5250PM",
    "competitorDesc": "1）12/20MP分辨率，20/10FPS，读码速度110/120个/秒；\n2）12MP型号提供8颗红/蓝/白光可选，2颗绿光瞄准；\n3）12MP提供机械对焦(8/12/16/25mm)/C口，20MP只有C口型号；\n4）支持RS232、以太网，3入3出，IP62防护",
    "advantageDesc": "优势：整体性能更优，分辨率更大(25MP)，防护等级更高；\n劣势：无自带光源，需搭配物流大灯"
  },
  {
    "brand": "Seuic东集",
    "model": "X3G",
    "subseries": "X3G HD\nX3G SR\nX3G-HD\nX3G-SR",
    "hikModel": "ID813M",
    "competitorDesc": "1）1MP分辨率，60FPS，4颗红光照明，红色线性瞄准；\n2）固定焦距，SR/HD型号，视场角46°*29°；\n3）支持RS-232、USB，IP54防护，蜂鸣器；",
    "advantageDesc": "优势：整体性能更优，暖白光更适应人工半人工场景，体积更小巧，提供偏振、网口型号；\n劣势：1颗照明"
  },
  {
    "brand": "Seuic东集",
    "model": "X4",
    "subseries": "X4",
    "hikModel": "ID2013XM",
    "competitorDesc": "1）1.3MP分辨率，8颗红光4颗蓝光双色LED，激光双点瞄准；\n2）自动对焦，读取范围50~450mm；\n3）提供RS232、RS485、以太网接口，2入3出，IP65防护\n4）支持图像处理算法，最快可读1.5m/s动态码",
    "advantageDesc": "优势：整体性能更优，分辨率更大(2.3MP)，光源/镜头/调焦方式等可选性强，体积小巧/旋转尾部/一体化线缆，灵活安装；\n劣势：RS485需搭配转接模块，红蓝双色需配置灯板"
  },
  {
    "brand": "Seuic东集",
    "model": "X4 AI",
    "subseries": "X4 AI\nX4 AIW",
    "hikModel": "ID3013PM",
    "competitorDesc": "1）1.3MP分辨率，12颗半偏照明，红/白/蓝可选，激光双点瞄准；\n2）自动对焦，分为X4 AI标准型和X4W AI 广视野型；\n3）提供RS232、RS485、以太网接口，2入3出，IP67防护\n4）AI加持，最快可读3m/s动态码",
    "advantageDesc": "优势：整体性能更优，光源/镜头/配件等可选性强，支持更快动态码读取，一体化线缆易走线，3入3出；\n劣势：RS485需搭配转接模块"
  },
  {
    "brand": "Seuic东集",
    "model": "X5",
    "subseries": "X5",
    "hikModel": "ID3013PM",
    "competitorDesc": "1）2MP分辨率，12颗半偏照明，红/白/蓝可选，激光双点瞄准；\n2）自动对焦，读取范围60~2000mm；\n3）提供RS232、RS485、以太网接口，2入3出，IP67防护\n4）AI加持，最快可读3m/s动态码",
    "advantageDesc": "优势：整体性能更优，光源/镜头/配件等可选性强，支持更快动态码读取，一体化线缆易走线，3入3出；\n劣势：RS485需搭配转接模块，分辨率略低但小码能力强"
  },
  {
    "brand": "Seuic东集",
    "model": "X5mini",
    "subseries": "X5mini",
    "hikModel": "ID2013EMI",
    "competitorDesc": "1）1.3MP分辨率*2，4颗红光2颗蓝光双色LED，单颗圆点瞄准；\n2）固定焦距，双模组智能切换(TOF测距)，读取范围30~350mm；\n3）提供RS232、以太网接口，2入2出，IP65防护\n4）支持动态读码，最快可读50cm/s动态码",
    "advantageDesc": "优势：整体性能更优，超大景深，提供SR/NR/HD型号，光源分控，光耦隔离2入2出；\n劣势：无双模组，可通过大景深以及具体选型兼容；无红蓝双色，场景需求少可定制支持"
  },
  {
    "brand": "Seuic东集",
    "model": "X5Pro",
    "subseries": "X5Pro（标准型）\nX5ProW（广视野型）",
    "hikModel": "ID3050PM",
    "competitorDesc": "1）5MP，16/32颗灯珠，白/红/蓝可选\n2）支持TOF自动对焦\n3）宣称8核9T算力\n4）补光和处理性能较强，主打大视野、远距离、高速",
    "advantageDesc": "优势：算法性能更优，体积更小，光学配件更丰富；\n劣势：不支持TOF全自动对焦，工作距离范围较小"
  },
  {
    "brand": "EVOC研祥金码",
    "model": "R1000",
    "subseries": "R-1005H\nR-1013H\nR-1013H/C",
    "hikModel": "ID2013EMI",
    "competitorDesc": "1）0.4MP/1.3MP分辨率，4颗红色LED补光灯，2颗绿色瞄准。\n2）带隔离的一路输入一路输出。\n3）只有串口和网口没有U口。",
    "advantageDesc": "优势：整体性能更优，提供SR/NR/HD型号，光耦隔离2入2出，码制更丰富，支持U口。\n劣势：无"
  },
  {
    "brand": "EVOC研祥金码",
    "model": "R3000",
    "subseries": "R-3300H\nR-3350H\nR-3380H \nR-3013H/A/C\n R-3013H/A\n R-3013H/A/S\nR-3013H/M\nR-3013H/M/S\nR-3050H\nR-3050H/A \n R-3050H/A/S\n R-3050H/S",
    "hikModel": "ID2016M",
    "competitorDesc": "1）1.3MP/2.3MP，4颗红/白LED照明；\n2）分为手动对焦和自动对焦款；\n3）2路带隔离输入输出，只有网口串口没有U口；\n4）宣称可兼容一定的高速读码。",
    "advantageDesc": "优势：整体性能更优，光源/焦距/U口等可选性强，体积小巧\n劣势：没有2.3MP分辨率型号"
  },
  {
    "brand": "EVOC研祥金码",
    "model": "R5000",
    "subseries": "R-5300H\nR-5350H\nR-5380H\nR-5550H\nR-5600H\nR-5650H\nR-5680H",
    "hikModel": "ID3000XM",
    "competitorDesc": "1）产品形态分为两种，分别是4颗灯珠+面光源以及8灯珠款；\n2）1.3MP/3.1MP/5MP，红/白光源可选；\n3）支持液态自动对焦，主打疑难码识别。",
    "advantageDesc": "优势：整体性能更优，光源/镜头/配件等可选性强，支持更快动态码读取；\n劣势：无"
  },
  {
    "brand": "EVOC研祥金码",
    "model": "R6000",
    "subseries": "R-6300H\nR-6350H\nR-6380H\nR-6500H\nR-6550H\nR-6580H\nR-6680H",
    "hikModel": "ID3000XM",
    "competitorDesc": "1）1.3MP/2.3MP/5MP，14颗灯珠红/白可选；\n2）带隔离2入2出；\n3）主打高速及疑难码，根据支持的码制和协议又细分了更多型号。",
    "advantageDesc": "优势：整体性能更优，光源/镜头/配件等可选性强，支持更快动态码读取，3入3出；\n劣势：无"
  },
  {
    "brand": "EVOC研祥金码",
    "model": "R7000",
    "subseries": "R-7600H\nR-7650H\nR-7680H\nR-7800H\nR-7850H\nR-7880H\nR-7120H\n R-7200H",
    "hikModel": "ID5120RM",
    "competitorDesc": "1）5MP/12MP/20MP分辨率，14颗灯珠红/白可选；\n2）手动对焦/液态对焦，选型小像元sensor；\n3）主打大视野，大景深。",
    "advantageDesc": "优势：整体性能更优，光源/镜头/配件等可选性强，工作距离更远，3入3出；\n劣势：无"
  },
  {
    "brand": "EVOC研祥金码",
    "model": "医疗专用读码器",
    "subseries": "R-MED230\n R-MED500",
    "hikModel": "MED-C08 / MED-C09",
    "competitorDesc": "1）2.3MP/5MP分辨率，\n2）数据处理等方面做过医疗专项优化，支持TOF实时对焦；\n3）矩阵型光源，支持偏振。",
    "advantageDesc": "优势：整体性能更优，体积更小，可选配件更多，有套包选择，3入3出；\n劣势：没有TOF型号"
  }
];

  var currentDisplayData = competitorDB.slice();
  var allCardsExpanded = false;

  function normalize(str) {
    return (str || '')
      .toLowerCase()
      .replace(/^mv-?/i, '')       // 去掉 MV- 前缀
      .replace(/[\s\-_\/]+/g, ''); // 去掉空格、横线、下划线、斜杠
  }

  function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/[&<>"]/g, function(m) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m];
    });
  }

  function autoFilter() {
    var brand = document.getElementById('cpBrandSelect').value;
    var kw = normalize(document.getElementById('cpSearchInput').value.trim());
    var filtered = competitorDB.filter(function(item) {
      var brandOK = (brand === 'all') || (item.brand === brand);
      var kwOK = !kw ||
        normalize(item.brand + ' ' + item.model + ' ' + item.competitorDesc).indexOf(kw) !== -1 ||
        normalize(item.hikModel).indexOf(kw) !== -1;
      return brandOK && kwOK;
    });
    currentDisplayData = filtered;
    renderCardList();
  }

  function renderCardList() {
    var resultArea = document.getElementById('cpResultArea');
    var statsMsg = document.getElementById('cpStatsMsg');
    var expandBtn = document.getElementById('cpExpandAllBtn');

    if (!resultArea) return;

    if (currentDisplayData.length === 0) {
      resultArea.innerHTML = '<div class="cp-empty cp-empty-state">' +
        '<span class="cp-empty-icon">' + (window.uiIcon ? window.uiIcon('search') : '') + '</span>' +
        '<p>' + _t('cpNoMatch') + '<br><span>' + _t('cpNoMatchHint') + '</span></p>' +
      '</div>';
      if (statsMsg) statsMsg.textContent = _t('cpStats', 0);
      return;
    }

    var html = '<div class="cp-grid">';
    currentDisplayData.forEach(function(item, idx) {
      var cardId = 'cpcard_' + idx;
      var isOpen = allCardsExpanded;
      html += '<div class="cp-card">' +
        '<div class="cp-card-header" data-card="' + cardId + '">' +
          '<div class="cp-card-left">' +
            '<span class="cp-brand-tag">' + escapeHtml(item.brand) + '</span>' +
            '<span class="cp-model-name">' + escapeHtml(item.model) + '</span>' +
            '<span class="cp-hik-badge">' + (window.uiIcon ? window.uiIcon('link') : '') + ' ' + escapeHtml(item.hikModel) + '</span>' +
          '</div>' +
          '<span class="cp-expand-icon" id="icon_' + cardId + '">' + (isOpen ? '▼' : '▶') + '</span>' +
        '</div>' +
        '<div class="cp-card-detail' + (isOpen ? ' open' : '') + '" id="' + cardId + '">' +
          '<div class="cp-detail-row">' +
            '<div class="cp-detail-label competitor">' + (window.uiIcon ? window.uiIcon('pin') : '') + ' ' + _t('cpFeatLabel') + '</div>' +
            '<div class="cp-detail-value competitor-desc">' + escapeHtml(item.competitorDesc) + '</div>' +
          '</div>' +
          '<div class="cp-detail-row">' +
            '<div class="cp-detail-label advantage">' + (window.uiIcon ? window.uiIcon('sparkles') : '') + ' ' + _t('cpAdvLabel') + '</div>' +
            '<div class="cp-detail-value advantage-text">' + escapeHtml(item.advantageDesc) + '</div>' +
          '</div>' +
          '<div class="cp-detail-row last">' +
            '<div class="cp-detail-label">' + (window.uiIcon ? window.uiIcon('target') : '') + ' ' + _t('cpRecLabel') + '</div>' +
            '<div class="cp-detail-value"><strong class="cp-hik-model">' + escapeHtml(item.hikModel) + '</strong></div>' +
          '</div>' +
        '</div>' +
      '</div>';
    });
    html += '</div>';
    resultArea.innerHTML = html;

    if (statsMsg) {
      statsMsg.textContent = _t('cpStats', currentDisplayData.length);
    }
    if (expandBtn) {
      expandBtn.textContent = allCardsExpanded ? _t('cpCollapse') : _t('cpExpand');
    }

    // 事件委托绑定展开/折叠
    resultArea.querySelectorAll('.cp-card-header').forEach(function(header) {
      header.addEventListener('click', function() {
        var cardId = header.dataset.card;
        var detail = document.getElementById(cardId);
        var icon = document.getElementById('icon_' + cardId);
        if (!detail) return;
        var isOpen = detail.classList.toggle('open');
        if (icon) icon.textContent = isOpen ? '▼' : '▶';
        if (allCardsExpanded && !isOpen) {
          allCardsExpanded = false;
          if (expandBtn) expandBtn.textContent = _t('cpExpand');
        }
      });
    });
  }

  function resetAll() {
    document.getElementById('cpSearchInput').value = '';
    document.getElementById('cpBrandSelect').value = 'all';
    allCardsExpanded = false;
    autoFilter();
  }

  function initCompetitor() {
    var searchInput = document.getElementById('cpSearchInput');
    var brandSelect = document.getElementById('cpBrandSelect');
    var expandBtn = document.getElementById('cpExpandAllBtn');

    if (!searchInput) return; // 页面未就绪

    // 搜索防抖（200ms）
    var searchTimer;
    searchInput.addEventListener('input', function() {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(function() {
        allCardsExpanded = false;
        autoFilter();
      }, 200);
    });
    brandSelect.addEventListener('change', function() {
      allCardsExpanded = false;
      autoFilter();
    });
    expandBtn.addEventListener('click', function() {
      allCardsExpanded = !allCardsExpanded;
      renderCardList();
    });

    resetAll();
    console.log('✅ 竞品分析模块初始化，共 ' + competitorDB.length + ' 条记录');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCompetitor);
  } else {
    initCompetitor();
  }

  window.COMPETITOR = { reset: resetAll, getData: function() { return competitorDB; } };

})();
