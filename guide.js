// Prices in the guide are examples. Only the App Store can confirm a subscription charge.
const fees = {
  network: 900,
  halfHour: 100,
  google: 50,
  apple: 100,
  plans: [
    { name: "Pro", usd: 20 },
    { name: "Max", usd: 125 },
    { name: "Ultra", usd: 250 }
  ]
};

const guide = {
  zh: {
    chapters: [
      ["防护", "网络检测、断网保护与专线"],
      ["账号与订阅", "自己管理账号，在 iPhone 上订阅"],
      ["费用", "区分服务费与订阅费，试算首月和续费"],
      ["常见问题", "服务风险、费用、准备与交付，共 10 问"]
    ],
    protection: [
      ["WebRTC、IP 与 DNS 检测", "使用前检查浏览器是否暴露本地 IP，核对出口 IP 和 DNS 解析路径是否与所选线路一致。"],
      ["断网保护", "开启后，专线意外断开时会暂停电脑的网络连接，避免 Claude 自动切换到本地网络。"],
      ["专属客户端与专线", "通过专属客户端接入网络。每条专线最多由 3 人共用，每人使用自己的 Claude 账号。"]
    ],
    checks: [
      "已确认客户端连接到所选专线",
      "已在客户端核对 WebRTC、IP 和 DNS 结果",
      "已确认断网保护处于开启状态"
    ],
    account: [
      ["注册人", "你本人"],
      ["登录方式", "自己的 Google 账号"],
      ["订阅付款", "自己的 Apple 账户"],
      ["密码和验证码", "仅自己保管"]
    ],
    subscription: [
      ["选择方案", "在 iPhone 上打开 Claude，登录自己的账号，查看可选套餐和每月价格。"],
      ["确认付款", "在 App Store 确认付款账号、金额和续订日期，再按系统提示完成验证。订阅费直接付给 Apple。"],
      ["管理续订", "在「设置」中轻点你的姓名，打开「订阅」找到 Claude。若不想续费，建议在续订前至少一天取消。"]
    ],
    groups: ["全部", "服务与风险", "费用与订阅", "准备与交付"],
    questions: [
      ["具体提供哪些服务？",
        "服务包括按月提供的网络环境、首次远程配置、环境检测工具和使用指导。技术人员还会指导你用自己的 iPhone 订阅和续费。",
        "Claude 账号由你本人注册和管理，订阅费直接付给 Apple。我们不出售 Claude 账号，也不代充。"],
      ["使用专线后，账号还会受限吗？",
        "仍有可能。网络检测和断网保护只能帮助发现连接异常，无法保证账号不会触发身份验证（KYC）或受到限制。",
        "账号审核由平台决定。若遇到异常，可在客户交流群查看是否有其他人同时遇到问题，再把个人情况发给专属客服。"],
      ["账号受限怎么办？费用能退吗？",
        "在专属包厢里说明受限时间、设备和错误提示。发截图前请遮住个人信息。账号申诉需通过 Claude 官方支持渠道处理。",
        "网络环境按月预先采购，当月费用不退。通过 Apple 购买的订阅可以向 Apple 申请退款。是否获批、退款时间和退回方式均由 Apple 决定。"],
      ["首月和以后每月分别要付多少？",
        "网络环境每月 ¥900。首次远程配置按每半小时 ¥100 计费，2 小时为 ¥400。如需另计 Google 老账号 ¥50 和美国 Apple ID 老账号 ¥100，首月人民币合计 ¥1,450。如果已有这两个账号，首月人民币部分为 ¥1,300。",
        "Claude 订阅另付。以 Max 每月约 $125 为例，首月为 ¥1,450 加 $125，第二个月起为每月 ¥900 加 $125。实际订阅金额以 App Store 为准。"],
      ["以后网络环境费会涨吗？",
        "原线路采购价不变时，老用户按原价续费。需要续费时联系原来对接的客服即可。",
        "如果有新的线路可选，费用可能不同。你可以先确认报价，再决定是否更换，也可以继续使用原线路。"],
      ["为什么用 iPhone 订阅？和官网同价吗？",
        "用自己的 Apple 账户订阅，可以直接查看账单、管理续订或申请退款。操作时由你确认每笔付款，客服只提供指导。",
        "App Store 与官网的价格可能不同。付款前请核对套餐、币种和续订金额。实际额度和使用限制以 Claude 的规则为准。"],
      ["iOS 提示等待 72 小时怎么办？",
        "先查看提示要求。如果需要联系 Apple 支持，请按提示提交申请并保留工单编号。等待期间留意邮件和账户通知。",
        "72 小时是提示中的等待时间，处理结果以 Apple 回复为准。确认恢复购买权限后，再联系技术人员继续订阅。"],
      ["我已经有 Claude 账号了怎么办？",
        "先确认现有账号的登录方式、订阅渠道和下一次续费日期。建议优先使用自己原有的账号，避免重复付费或频繁切换账号。",
        "如果要更换订阅渠道，先确认原订阅的到期时间，再和客服商定安排。咨询时无需提供密码或验证码。"],
      ["要准备什么？远程配置要多久？",
        "准备要使用的电脑和一台 iPhone。无需预装 Claude Code。已有 Google 账号和美国 Apple ID 的，可先确认是否适用，避免重复计费。",
        "通常预留 2 小时。已有复杂网络配置的电脑可能需要约 3 小时。开始前先确认收费方式，远程期间请在场，密码和验证码由你本人输入。"],
      ["如何下单、交付和申请售后？",
        "通过微信或 QQ 联系客服，确认报价和服务范围。付款后，客服会发送 Discord 邀请。进服后告知客服你的用户名，技术人员会在专属包厢里和你预约时间。",
        "通过 UU 远程或腾讯会议完成配置。交付后可在客户群交流，或向「售后服务台」提交请求。涉及订单或设备的信息请在专属包厢中沟通。"]
    ]
  },
  en: {
    chapters: [
      ["Protection", "Connection checks, the kill switch and the dedicated line"],
      ["Account and subscription", "Manage your account and subscribe on iPhone"],
      ["Costs", "Estimate first-month and recurring charges"],
      ["FAQ", "10 questions about risks, costs and setup"]
    ],
    protection: [
      ["WebRTC, IP and DNS checks", "Check whether the browser reveals your local IP and whether the outgoing IP and DNS route match the selected connection."],
      ["Network kill switch", "When enabled, this pauses internet access if the dedicated line drops, so Claude cannot switch to your local network automatically."],
      ["Dedicated client and line", "Connect through the client. Up to three people share a line. Each person uses their own Claude account."]
    ],
    checks: [
      "The client is connected to the selected line.",
      "I checked the WebRTC, IP and DNS results in the client.",
      "The network kill switch is on."
    ],
    account: [
      ["Registered to", "You"],
      ["Sign-in", "Your Google account"],
      ["Payment", "Your Apple Account"],
      ["Passwords and codes", "Kept private"]
    ],
    subscription: [
      ["Choose a plan", "Open Claude on your iPhone, sign in to your account and review the available plans and monthly prices."],
      ["Confirm payment", "Check the Apple Account, amount and renewal date in the App Store. Follow the prompts to pay Apple directly."],
      ["Manage renewal", "In Settings, tap your name, then Subscriptions and Claude. To stop renewal, cancel at least a day before the renewal date."]
    ],
    groups: ["All", "Service & risks", "Billing", "Setup & support"],
    questions: [
      ["What does the service include?",
        "The service includes a monthly network connection, initial remote setup, diagnostic tools and a guide. A technician can walk you through subscribing and renewing on your own iPhone.",
        "You create and manage your Claude account and pay Apple directly. We do not sell Claude accounts or make subscription payments for you."],
      ["Can my account still be restricted?",
        "Yes. Connection checks and a kill switch can help catch network issues. They cannot prevent identity checks or account restrictions.",
        "Claude makes account decisions. Check the customer group for reports of similar issues and send personal details only to your private support channel."],
      ["What if I lose access? Can I get a refund?",
        "Tell support when the problem started, which device you used and what the error said. Redact personal details from screenshots. Appeal account restrictions through Claude support.",
        "The line is prepaid and the current month is nonrefundable. For subscriptions billed by Apple, you can request a refund. Apple decides eligibility, timing and how funds are returned."],
      ["What do I pay now and each month?",
        "Network access costs ¥900 a month. Two hours of setup at ¥100 per 30 minutes costs ¥400. Adding ¥50 for an existing Google account and ¥100 for an existing US Apple ID brings the first month to ¥1,450. With your own accounts, it is ¥1,300.",
        "Apple bills the subscription separately. For example, with Max at about $125, the total including both extras is ¥1,450 plus $125 initially, then ¥900 plus $125 per month. Check the App Store for the actual charge."],
      ["Can the network price change?",
        "You keep the original rate as long as the cost of the current line stays the same. Contact your original support representative to renew.",
        "New lines may cost more. You can review the price and decide whether to switch or keep your existing line."],
      ["Why iPhone? Is the web price different?",
        "Your Apple Account lets you review payments, manage renewals and request refunds. You approve each payment yourself.",
        "App Store and web prices may differ. Check the plan, currency and renewal amount before paying. Claude sets the usage limits."],
      ["What if iOS asks me to wait 72 hours?",
        "Follow the notice. If it asks you to contact Apple Support, submit a request and save its reference number. Watch for email and account updates.",
        "The stated wait does not guarantee approval. Wait for Apple to confirm purchasing is available before resuming the subscription process."],
      ["What if I already have a Claude account?",
        "Check your sign-in method, billing provider and renewal date. Keep using your own account where possible to avoid duplicate subscriptions and unnecessary account switching.",
        "If you plan to switch billing providers, confirm when the existing subscription ends and arrange the timing with support. Keep your password and verification codes private."],
      ["What should I prepare? How long will it take?",
        "Have your computer and an iPhone ready. You do not need to install Claude Code in advance. Check whether your Google account and US Apple ID are suitable before paying for any extras.",
        "Allow about two hours, or around three for a complex network setup. Confirm the rates, stay present during the session and enter all passwords and codes yourself."],
      ["How do I order and get support?",
        "Contact us on WeChat or QQ to agree on scope and price. After payment, join the Discord server and tell support your username. A technician will arrange a time in your private channel.",
        "Setup takes place via UU Remote or Tencent Meeting. Use the customer group for general questions and the support desk for help. Keep order and device information in your private channel."]
    ]
  }
};
