# Claude 与 ChatGPT 使用指南 · AI Studio

[打开使用指南](https://bowenwei346-dev.github.io/ai-studio-guide/) · [查看一对一服务价目](https://bowenwei346-dev.github.io/ai-studio-guide/#services)

中英双语翻页手册。点击任一本书或打开课程目录，跟着每节课的步骤练习。提示词和追问可以分别复制到对应产品中。本站不接收上传的练习文件，也不需要 API 密钥。

| Claude | ChatGPT |
| --- | --- |
| 01 从报告里找出关键结论 | 04 把会议记录变成待办清单 |
| 02 把草稿改成邀请邮件 | 05 用表格看懂销量变化 |
| 03 用 Artifacts 做互动单词卡 | 06 联网搜索并核对来源 |

点击 Claude 或 ChatGPT 封面，书会从首页原位展开，分别进入第 01 课或第 04 课。电脑端可以点击书页或使用左右方向键翻页。手机端可以左右滑动翻课，上下滚动阅读。按 Esc 或关闭按钮合上指南。开启系统的「减少动态效果」后，打开、合上和翻页都会直接完成。

首页按产品列出五项 AI Studio 服务报价和收费周期。点击任一组报价可以直接放大对应的价目表。

## 本地查看

这是静态站点，无需安装依赖或构建。在仓库根目录运行以下命令，访问 http://localhost:4173/ 即可。

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

## 维护

- `index.html` 包含首页、服务价目、联系窗口和阅读器结构。更新联系方式时，只需修改首页 `.contact-list` 中的微信号和 QQ 号。联系窗口会自动沿用这两个账号，点击账号即可复制。
- `lessons.js` 包含中英文课程、示例提示词、追问和帮助链接。`app.js` 负责交互，`styles.css` 负责排版和翻页效果。
- `assets/reading-club-*.txt` 和 `assets/sales.csv` 是虚构的练习数据。
- `assets/claude-service.svg` 和 `assets/chatgpt-service.svg` 按提供的两张海报重排为矢量图。修改报价时，请同步更新图中的内容、SVG 描述、首页 `.prices` 和价目表下的中英文 `.transcript` 说明。海报展示 AI Studio 服务报价，官方订阅价格以各平台官网为准。

GitHub Pages 从 `main` 分支的根目录发布。静态资源均使用相对路径。

## 字体与图标

- [Inter](https://rsms.me/inter/) 的拉丁字符字体随站点提供，参见 [SIL Open Font License](assets/inter-LICENSE.txt)。
- 海报中的文字轮廓采用 Noto Serif SC、Noto Sans CJK SC 和 Liberation 字体。OpenAI 图标来自 [Simple Icons](https://github.com/simple-icons/simple-icons/tree/13.21.0)，品牌和商标归各自权利人所有。
