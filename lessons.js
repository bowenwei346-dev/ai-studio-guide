// Each lesson has a complete prompt and a separate follow-up for the next turn.
const lessons = [
  {
    product: "Claude",
    help: "https://support.claude.com/en/articles/8241126-upload-files-to-claude",
    zh: {
      title: "从报告里找出关键结论",
      steps: [
        "下载读书会简报。打开 Claude，新建对话，点输入框旁的「+」添加文件，或直接把文件拖进对话框。",
        "发送示例提示词，让 Claude 给每条结论配上原文。换成自己的文件时，先删去敏感信息。",
        "回到「场次偏好」核对数字。选周六下午的 24 人占答卷者的 60%，不能据此推断全体读者的偏好。"
      ],
      sample: ["assets/reading-club-zh.txt", "下载简报 TXT"],
      prompt: "只根据这份读书会简报，挑出对下次排期最有用的三条信息。用表格列出结论、原文短句和所在小节。涉及比例时，写出分子和分母。简报没提到的内容请标为「未知」。",
      follow: "哪些信息来自问卷，哪些只是团队的初步计划？请分开列出。"
    },
    en: {
      title: "Find evidence in a report",
      steps: [
        "Download the book club report. Start a new Claude chat and use + to attach the file, or drag it into the conversation.",
        "Send the example prompt. Ask for a quote behind each finding. Remove sensitive data before using your own files.",
        "Check the time preferences. Saturday got 24 votes, or 60% of respondents. That figure applies only to those who replied."
      ],
      sample: ["assets/reading-club-en.txt", "Download report · TXT"],
      prompt: "Using only this book club report, find three facts that will help us schedule the next event. Make a table with the finding, a short quote, and the section it came from. Show the numerator and denominator for each percentage. Mark missing information as “unknown.”",
      follow: "Separate survey results from the team’s tentative plans. Which details are still undecided?"
    }
  },
  {
    product: "Claude",
    zh: {
      title: "把草稿改成邀请邮件",
      steps: [
        "在 Claude 新建对话，把收件人、写信目的和草稿放在同一条消息里。",
        "说清楚哪些事实不能改。发送示例后，检查时间、地点和回复方式是否都保留了。",
        "在同一对话里继续改开头。读一遍成稿，确认语气合适再发给读者。"
      ],
      prompt: "请把这段草稿改成一封发给新会员的读书会邀请邮件。语气自然，正文不超过 100 字，另写一个明确的邮件主题。保留所有时间和地点，不补充未定事项。\n\n草稿：周六下午三点，二楼阅览室。聊聊最近读完的一本书。想来的人周四前回复邮件，带上书就行。",
      follow: "只改第一句，给我一个轻松版和一个正式版，其他内容保持原样。"
    },
    en: {
      title: "Turn notes into an invitation",
      steps: [
        "Start a new Claude chat. Include the audience, the purpose of the email, and your rough notes in one message.",
        "Name the details to keep. Check the time, place, and RSVP instructions in the draft it returns.",
        "Refine the opening in the same conversation. Read the email aloud before you send it."
      ],
      prompt: "Write a friendly invitation to new book club members. Give it a clear subject line and keep the body under 65 words. Use only these details.\n\nNotes — Saturday at 3 pm, upstairs reading room. Discuss a book you recently finished. Bring it with you. RSVP by email before Thursday.",
      follow: "Give me two new opening lines, one casual and one formal. Leave the rest untouched."
    }
  },
  {
    product: "Claude",
    help: "https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them",
    zh: {
      title: "用 Artifacts 做互动单词卡",
      steps: [
        "在 Claude 对话里直接说明要创建一个可交互的 Artifact（作品），并给出要练习的单词。",
        "打开生成的预览，点卡片查看释义，再点「下一张」。检查最后一张能否回到第一张。",
        "如果按钮没反应，把操作和实际结果写给 Claude，让它修改当前作品，再试一次。"
      ],
      prompt: "请创建一个可交互的 Artifact，帮我复习 borrow、return、renew 三个图书馆常用词。每次显示一个英文单词，点卡片翻到中文释义和一句英文例句。加一个「下一张」按钮，第三张之后回到第一张。手机上也要能点。",
      follow: "请在当前卡片下方增加进度，例如「第 1 张，共 3 张」。切换时先显示英文面。"
    },
    en: {
      title: "Build flashcards in Artifacts",
      steps: [
        "In a Claude chat, ask for an interactive artifact and name the words you want to practice.",
        "Open the preview. Tap to reveal the meaning, then try Next. Check that the final card loops back to the first.",
        "If a button fails, describe what you tapped and what happened. Ask Claude to edit that artifact, then test it again."
      ],
      prompt: "Make an interactive artifact for practicing three library verbs — borrow, return, and renew. Show one verb at a time. Tap a card to reveal a simple definition and an example sentence. Add a Next button that loops back to the start after card three. Make it easy to use on a phone.",
      follow: "Add progress below the card, such as “1 of 3.” Show the word side first when I move to the next card."
    }
  },
  {
    product: "ChatGPT",
    zh: {
      title: "把会议记录变成待办清单",
      steps: [
        "打开 ChatGPT，新建对话。粘贴示例，或换成你已去掉敏感信息的会议笔记。",
        "把想要的列名写进提示词，特别说明负责人和截止时间缺失时怎么处理。",
        "检查「待确认」一栏。示例里没人认领签到表，投影仪也还没确定是否需要。"
      ],
      prompt: "请把下面的会议记录整理成表格，列出任务、负责人、截止时间和待确认事项。没说的填「待确认」，讨论中的建议单独列出。\n\n小林周三前订阅览室。小陈负责海报，周五发到群里。现场需要一张签到表。有人提议借投影仪，还没决定。",
      follow: "把缺少负责人的任务改写成一句能直接发到群里、邀请大家认领的话。"
    },
    en: {
      title: "Turn meeting notes into tasks",
      steps: [
        "Open a new ChatGPT chat and paste the example, or substitute your own notes after removing sensitive details.",
        "Name the columns you want. Say how to handle tasks without an owner or deadline.",
        "Review the gaps. Nobody owns the sign-in sheet yet, and the group has yet to decide about the projector."
      ],
      prompt: "Make a table of tasks, owners, deadlines, and open questions. Use “TBD” for missing details. List proposals separately.\n\nLin will book the reading room by Wednesday. Chen will post the poster to the group on Friday. We need a sign-in sheet. Someone suggested borrowing a projector, but we haven’t decided.",
      follow: "Draft one sentence asking for a volunteer to take the unassigned task. I’ll post it in the group chat."
    }
  },
  {
    product: "ChatGPT",
    help: "https://help.openai.com/en/articles/8437071-data-analysis-with-chatgpt",
    zh: {
      title: "用表格看懂销量变化",
      steps: [
        "下载示例 CSV。在 ChatGPT 输入框里点「+」上传文件。每行是一类图书在一个月内的销量。",
        "让 ChatGPT 先按月份汇总，再画折线图。说明 units 是销量，避免把行数当成销量。",
        "手算检查一个月。五月售出 100 本，六月售出 120 本，环比增长应为 20%。"
      ],
      sample: ["assets/sales.csv", "下载销量表 CSV"],
      prompt: "请分析上传的图书销量表。把同一 month 的 units 相加，按月份从早到晚列出总销量和环比增长率。首月留空。再画一张折线图，横轴是月份，纵轴是售出的本数。写出六月环比的计算过程。",
      follow: "把六月新增的 20 本按图书类别拆开，哪一类贡献更大？请列出算式。"
    },
    en: {
      title: "Chart sales in a spreadsheet",
      steps: [
        "Download the sample CSV. Use + in ChatGPT to attach it. Each row holds one month of sales for one book category.",
        "Ask for monthly totals before the chart. Specify that units is the number of books sold so the analysis sums it.",
        "Check a calculation yourself. May sold 100 books and June sold 120. June’s increase should be 20%."
      ],
      sample: ["assets/sales.csv", "Download sales · CSV"],
      prompt: "Analyze the attached book sales CSV. Sum units by month. Show monthly totals and month-over-month growth in chronological order. Leave the first growth rate blank. Draw a line chart with months on the x-axis and books sold on the y-axis. Show how you calculated June’s growth.",
      follow: "Which category contributed more to June’s 20 additional sales? Show each calculation."
    }
  },
  {
    product: "ChatGPT",
    help: "https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt",
    zh: {
      title: "联网搜索并核对来源",
      steps: [
        "在 ChatGPT 的输入框点「+」选择「网页搜索」，也可以直接在问题里要求联网查找。",
        "写清地点和时间范围，优先查官网。把常规闭馆安排和临时公告分开问。",
        "点开回答里的引用，检查是否为故宫博物院官网。核对发布日期和适用日期，再安排行程。"
      ],
      prompt: "请联网查询北京故宫博物院目前的常规闭馆日，以及节假日的例外安排。优先查故宫博物院官网。每条结论后附原文链接和适用日期，临时公告单独列出。找不到依据的地方请明确说出来。",
      follow: "如果遇到两份不同的公告，请对照发布日期和适用时段，解释它们各自适用于哪些日期。"
    },
    en: {
      title: "Search the web and verify a claim",
      steps: [
        "In ChatGPT, select + and choose Web search, or explicitly ask it to search the web.",
        "Include a place and a time frame. Ask for official sources and distinguish regular hours from temporary notices.",
        "Open each citation. Check the museum domain, the publication date, and the days covered before planning your trip."
      ],
      prompt: "Search the web for the Palace Museum in Beijing’s regular weekly closing day and any public holiday exceptions. Prioritize the museum’s official site. Give a link and applicable dates for each claim. Separate temporary notices and flag anything you can’t verify.",
      follow: "If two notices differ, compare when they were posted and when they apply. Explain which dates each covers."
    }
  }
];
