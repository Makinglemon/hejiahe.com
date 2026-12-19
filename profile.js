// Each localized field holds [简体中文, English]. All content is local.
const profile = {
  email: 'jiahe_he@outlook.com', phone: '15574915376',
  bio: [
    '我在新加坡高测负责土耳其市场，走访当地工厂，协调国内团队推进光伏设备订单。此前在 eBay，我和中国家具供应商一起选品、定价，开拓海外市场。',
    'I manage business development in Türkiye for Gaoce Singapore, working with local factories and production teams in China. At eBay, I helped Chinese furniture suppliers choose and price products for overseas markets.'
  ],
  name:['何嘉禾','Joren He'],
  jobs: [
    {
      id:'gaoce', date:'2026.06', org:['新加坡高测','Gaoce Singapore'],
      role:['商务拓展经理','Business Development Manager'],
      intro:['负责土耳其光伏切片设备、耗材及工厂代运营业务。驻场走访客户，协调采购、技术和生产团队，推进报价、签约与交付。','I manage key accounts in Türkiye for solar wafer slicing equipment, consumables and factory operations services. I visit customers on site and coordinate quotes, contracts and delivery with teams in China.'],
      points:[
        ["Kalyon｜耗材业务拓展","Kalyon · Consumables supply","多次走访客户生产、采购及技术负责人，将谈判重点从耗材单价转向切片良率与产能，提出并推动签署切片厂代运营协议。双方约定以 <strong>2 个月内将切片良率提升至 96%</strong> 为目标，达标后客户向高测采购指定耗材，期限为 <strong>12 个月</strong>。","Shifted negotiations from unit price to wafer yield and throughput. Proposed and helped secure an operating agreement under which Kalyon will buy specified consumables from Gaoce for <strong>12 months</strong> if wafer yield reaches <strong>96% within two months</strong>."],
        ["CW｜紧急设备订单签约","CW · Equipment order","驻场土耳其安塔利亚，协调客户与中方代运营团队确认技术协议、付款条款及 CE 认证要求，促成 <strong>4 台切片机及配套自动化改造订单，合同总额约 200 万美元</strong>。与国内工厂评估提前备料方案，跟进组装和调试进度，及时向客户更新交期。","Helped secure an order worth <strong>approximately US$2 million</strong> for <strong>four wafer slicing machines and automation upgrades</strong>. In Antalya, Türkiye, agreed on specifications, payment terms and CE requirements with CW and its operator. Reviewed early sourcing options and tracked production in China to keep CW informed of delivery dates."],
        ["Tesla｜美国光伏设备项目","Tesla · U.S. solar equipment project","全程用英语陪同 Tesla 采购人员、工程师及项目经理考察中国工厂，协调内部技术、生产及培训团队确认来华培训人数和设备交期，回应客户对延期风险的关切，推动设备订单签署。","Hosted Tesla buyers, engineers and project managers at a factory in China, leading the visit in English. Confirmed trainee numbers and delivery dates with internal teams and addressed potential delays to move the order toward signing."]
      ]
    },
    {
      id:'meituan',date:'2025.04 – 2025.09',org:['美团','Meituan'],role:['策略产品经理 · 大众点评中台','Product Strategy · Dianping'],
      intro:['为大众点评统一内容标签标准，跟踪模型识别质量。','I worked on content classification and model quality for Dianping.'],
      points:[
        ['标准制定','Classification','协同业务、算法和审核团队统一 4 类标签的判定标准，用 SQL 和 Python 构建覆盖 1 万多个地点的训练数据集。','Aligned business, machine learning and review teams on four label definitions. Used SQL and Python to build a training set covering over 10,000 places.'],
        ['质量监控','Quality','搭建质量看板，排查识别异常并推动模型优化，精确率与召回率均提升至 90% 以上。','Built a monitoring dashboard and investigated classification errors, helping the team raise both precision and recall above 90%.']
      ]
    },
    {
      id:'ebay',date:'2024.09 – 2025.04',org:['eBay','eBay'],role:['品类经理 · 家具与家居用品','Category Management · Home & Furniture'],
      intro:['协助中国家具及家居用品供应商拓展海外市场，参与商家入驻、大促选品、价格谈判和商品上线。','I worked with Chinese home and furniture sellers on onboarding, assortment planning, promotional pricing and product launches.'],
      points:[
        ['供应商开发','Supplier development','对接有出海需求的中国家具供应商，了解产品与定价目标，洽谈乐歌（FlexiSpot）座椅、COSTWAY 家具等产品的入驻条件、上架要求和平台费率。','Worked with Chinese furniture suppliers to understand their export plans and target prices. Discussed onboarding, listing requirements and fees for products including FlexiSpot chairs and COSTWAY furniture.'],
        ['大促选品','Assortment','用 SQL 分析销量和库存周转，结合商家的让利空间，从座椅、梳妆台和桌面化妆镜中筛选适合参加大促的款式。','Used SQL to review sales and inventory turnover for chairs, dressing tables and tabletop mirrors. Shortlisted products based on how much room sellers had to discount.'],
        ['价格谈判','Negotiation','与商家逐款测算不同折扣下的售价及扣除平台费用后的利润，争取 eBay 专属折扣。双方敲定活动清单和报价后，多款商品上线。','Compared margins after platform fees at different discounts and negotiated campaign prices with sellers, including requests for eBay-exclusive offers. Several products went live.'],
        ['小家电','Small appliances','与品牌方谈判，争取到新品首发权及额外 5% 的市场推广费用支持。','Secured early launch rights for a new appliance and 5% more marketing support from brand partners.']
      ]
    },
    {
      id:'zulution',date:'2024.03 – 2024.08',org:['Zulution.ai','Zulution.ai'],role:['内容运营与模型评测 · Museland','Content & Model Evaluation · Museland'],
      intro:['负责海外 AI 应用 Museland 的内容运营及语言模型质量评估。','I worked on content and language model evaluation for Museland, an AI character app.'],
      points:[
        ['内容增长','Growth','策划产品演示与用户案例，累计吸引 600 多名粉丝，优化 App Store 和 Google Play 的关键词、截图与应用描述。','Created product demos and user stories that attracted over 600 followers. Refined keywords, screenshots and descriptions for both major app stores.'],
        ['模型评测','Evaluation','制定连贯性、角色一致性和安全性评测标准，完成 10 余轮测试，提交评测报告与产品建议。','Defined criteria for coherence, character consistency and safety. Ran more than ten test rounds and reported findings to the product team.']
      ]
    },
    {
      id:'yeehai',date:'2022.12 – 2023.03',org:['Yeehai Global','Yeehai Global'],role:['海外数字营销','International Digital Marketing'],
      intro:['用搜索和社交媒体数据了解海外消费者，参与内容本地化与广告投放。','I used search and social data to plan localized content and campaigns for overseas audiences.'],
      points:[
        ['内容策划','Content','结合 Google Analytics 和 Facebook 互动数据，策划 3 篇本地化文章，用 Canva 设计 6 张海报。测评文章阅读量超过 2,000，社媒粉丝增长 10%。','Used Google Analytics and Facebook engagement data to plan three localized articles and design six posters in Canva. A review drew 2,000+ reads and social following grew 10%.'],
        ['搜索营销','Search','优化官网关键词和常见问题页面，协助在加拿大投放 Google Ads。一个月内自然流量增长 30%，网站域名评级提升 32%，核心关键词升至 Google 第 8 位，付费搜索转化率达 8%。','Improved product page keywords and FAQs and supported Google Ads in Canada. In one month, organic traffic grew 30% and domain rating increased 32%. A target keyword ranked eighth on Google and paid search converted at 8%.']
      ]
    }
  ],
  studies:[
    {
      job:0, tag:['商务谈判','Negotiation'], artwork:'wafer', name:'Kalyon',
      title:['让切片良率决定耗材采购','Tying supply terms to wafer yield'],
      story:[
        ['高测耗材的报价偏高，常规送样很难说服客户更换供应商。要推进合作，得先弄清楚工厂最希望解决什么问题。','Our consumables carried a price premium. Product samples alone gave the customer little reason to switch suppliers. I needed to understand where the plant was losing value.'],
        ['我多次拜访生产、采购和技术负责人。采购关心单价，生产团队关心每批合格硅片的数量和产线效率。高测也有运营切片厂的经验，我据此提出代运营方案，与客户确认良率和产能指标。','I met the production, purchasing and technical leads. Purchasing focused on unit price, while the plant needed more usable wafers and better throughput. I proposed drawing on Gaoce’s plant operations experience and worked with the customer to define the production targets.'],
        ["双方签署切片厂代运营协议，约定以 2 个月内将切片良率提升至 96% 为目标。达标后，Kalyon 将向高测采购指定耗材，为期 12 个月。","We signed a plant operations agreement with a target of 96% wafer yield within two months. If we meet that target, Kalyon will purchase specified consumables from Gaoce for 12 months."]
      ]
    },
    {
      job:0, tag:['跨国项目','Project delivery'], artwork:'machine', name:'CW',
      title:['为四台切片机协调紧急交期','Planning a rush order for four machines'],
      story:[
        ['客户急需 4 台切片机和配套自动化改造。技术协议、付款条件和 CE 认证要求都影响排期，现场运营团队也需要参与确认。','The customer needed four wafer slicing machines and automation upgrades on short notice. Specifications, payment terms and CE requirements all affected the timeline. The on-site operator also had a say.'],
        ['我在土耳其安塔利亚驻场，协调客户与中方运营团队确认技术和商务条款。同时跨时区对接国内工厂，评估能否提前采购关键物料，逐项核对组装与调试节点。','In Antalya, I worked through the terms with the customer and its Chinese operating partner. Across time zones, I checked whether our factory in China could order key materials early and reviewed assembly and testing dates.'],
        ["我协助促成了 4 台切片机及配套自动化改造订单，合同总额约 200 万美元。此后，我跟进国内工厂的组装和调试进度，及时向 CW 更新交期。","I helped secure an order worth approximately US$2 million for four wafer slicing machines and automation upgrades. I then tracked assembly and testing at our factory in China and kept CW informed of delivery dates."]
      ]
    },
    {
      job:2, tag:['选品与定价','Assortment & pricing'], artwork:'chair', name:'eBay',
      title:['哪些家具值得参加大促？','Which pieces belong in a promotion?'],
      story:[
        ['大促需要有吸引力的价格，商家也要在扣除平台费用后保留足够的利润。我参与的选品涉及办公座椅、梳妆台和桌面化妆镜。','A promotion needs attractive prices, but sellers need enough margin after marketplace fees. The assortment I worked on included office chairs, dressing tables and tabletop mirrors.'],
        ['我用 SQL 看每款商品的销售和库存周转，再和商家比较不同折扣下的到手收入与利润。对有议价空间的款式，我进一步争取 eBay 专属优惠。','I reviewed sales and inventory turnover using SQL, then compared proceeds and margins at different discounts with sellers. Where the numbers allowed, I asked for an eBay-exclusive offer.'],
        ['与商家敲定活动商品清单与最终报价，推动多款商品上线。这个项目让我学会同时从平台和供应商的角度评估一笔交易。','We agreed on the assortment and final campaign prices, and several products went live. The work taught me to evaluate a deal from both sides of a marketplace.']
      ]
    }
  ],
  school:['上海理工大学','University of Shanghai for Science and Technology'],
  degree:['数据科学与大数据技术 · 学士','Bachelor’s degree in Data Science and Big Data Technology'],
  courses:['数据库原理与设计 99、统计分析技术 95、机器学习与数据挖掘 90','Database Design 99, Statistical Analysis 95, Machine Learning & Data Mining 90'],
  perspective:['我学的是数据科学。做电商时，我用销量和库存判断哪些商品值得促销。走进工厂后，我开始关注另一组数字，比如良率、产能和交期。它们决定了我该和客户谈什么。','I studied data science. At eBay, sales and stock levels helped me decide which products to promote. On the factory floor, I pay attention to yield, throughput and lead times. Those numbers shape what I discuss with customers.'],
  article:['在 eBay 官方微信公众号发表全球家电市场分析，研究行业趋势、竞争格局与中国品牌的出海机会。','Published an analysis of the global appliance market on eBay’s official WeChat account, covering industry trends, competition and opportunities for Chinese brands.'],
  skills:[
    ['商务拓展','Business development','客户开发、供应商合作、商务谈判、选品定价、跨国项目协调','Account development, supplier relations, commercial negotiation, pricing and cross-border delivery'],
    ['数据分析','Analytics','SQL, Python, R, Tableau, Excel (PivotTables, XLOOKUP), Spark, Google Analytics'],
    ['营销与设计','Marketing & design','Google Ads, Facebook Ads, SEO / SEM, Canva, Figma, Axure, PowerPoint, 墨刀, XMind','Google Ads, Facebook Ads, SEO / SEM, Canva, Figma, Axure, PowerPoint, Mockplus, XMind'],
    ['语言与海外经历','Languages & fieldwork','中文、英语（雅思 7 分） · 一年海外生活经历 · C2 驾照','Chinese and English (IELTS 7.0) · One year living abroad · Chinese C2 driver’s license']
  ]
};
