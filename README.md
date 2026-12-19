# Claude 使用指南 · AI Studio

[打开指南](https://bowenwei346-dev.github.io/ai-studio-guide/) · [查看服务价目](https://bowenwei346-dev.github.io/ai-studio-guide/#services)

首页只有一本 Claude 指南。点击封面或「翻开指南」开始阅读，也可以从目录直接打开某一章。电脑端支持点击书页和左右方向键翻页，手机端支持左右滑动和上下滚动。按 Esc 或点关闭按钮合书。开启系统的「减少动态效果」后会跳过翻书动画。

| 章节 | 内容 |
| --- | --- |
| 01 防护 | 连接示意图、WebRTC、出口 IP、DNS、断网保护与手动检查清单 |
| 02 账号与订阅 | 账号归属、iPhone 订阅、续订管理与 Apple 支持链接 |
| 03 费用 | 服务收费周期、订阅示例、可调整配置时长与可选费用的试算器 |
| 04 常见问题 | 按服务与风险、费用与订阅、准备与交付分类的 10 个问答 |

首页和服务区保留 Claude 与 ChatGPT 的报价。点击报价可以放大价目表。微信号和 QQ 号可以分别复制。

## 内容与费用

指南根据所提供的 Claudeasy 页面摘录重新编写。网络检测需在客户端完成，本站只提供手动清单。订阅方案、汇率和美元金额是试算示例，扣款以 App Store 确认页为准。账号审核由平台决定，退款以 Apple 审核为准。

- 每月网络环境费 ¥900，首次远程配置每半小时 ¥100。可选费用为 Google 账号 ¥50 和美国 Apple ID ¥100。
- 示例按 2 小时、两项可选费用和 Max 订阅计算，首月约 ¥1,450 加 $125，此后每月约 ¥900 加 $125。已有两个账号时，首月人民币部分为 ¥1,300。
- 试算结果和清单仅在本页内保留，切换章节或语言不会清空。刷新后恢复默认值。页面只在本地存储语言偏好。

## 本地查看

这是静态站点，无需构建。在仓库根目录运行以下命令，访问 http://localhost:4173/ 即可。

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

## 维护

- `index.html` 包含首页、服务价目、联系方式和阅读器。联系窗口自动沿用首页 `.contact-list` 的微信号和 QQ 号。
- `guide.js` 存放中英文文案与试算参数。`chapters.js` 渲染各章，处理清单、试算和问答。`app.js` 负责导航、翻书、语言切换、联系窗口及价目表放大。`styles.css` 控制排版与动效。
- 改价时，同步核对 `guide.js`、`chapters.js`、首页 `.prices`、`.transcript` 和 `assets/` 下对应的价目表 SVG 及其描述。更新静态资源后，在 `index.html` 中将相应版本参数改为文件 Git 对象哈希的前 8 位。
- GitHub Pages 从 `main` 分支根目录发布。静态资源均使用相对路径。

## 字体与图标

[Inter](https://rsms.me/inter/) 的拉丁字符字体随站点提供，参见 [SIL Open Font License](assets/inter-LICENSE.txt)。海报中的文字轮廓采用 Noto Serif SC、Noto Sans CJK SC 和 Liberation 字体。价目区的 OpenAI 图标来自 [Simple Icons](https://github.com/simple-icons/simple-icons/tree/13.21.0)。品牌和商标归各自权利人所有。
