# Abyss · Apple TV 风格（Jellyfin）

[Abyss](https://github.com/AumGupta/abyss-jellyfin)（Om Gupta，MIT）的个人 fork，叠加了一层 Apple TV 风格，并打包成**一个完全本地的脚本**：样式、首页 Hero、顶部导航 dock 全在里面，不依赖 CDN、镜像或任何外网，也不往服务器上放文件。

| 位置 | 效果 |
|---|---|
| 卡片 | 焦点或悬停时放大加投影，居中文字 |
| 详情页 | 清晰的整屏背景，内容左对齐，中文"播放 / 继续播放" |
| 播放器 | 底部渐变，细胶囊进度条 |
| 登录页 | 无卡片大标题，磨砂输入框，白色胶囊按钮 |
| 管理界面 | 悬浮磨砂侧栏和面板（10.10 上上游的暗色规则不生效，这里已单独处理） |
| 首页 | 只保留整屏 Hero；顶部 dock：首页 / 各媒体库 / 我的最爱（手机上可横向滑动） |
| 切换 | 约 0.4 秒淡入 |

仅在 Jellyfin 10.10.7、Chrome 上验证过。Android TV、Swiftfin、Infuse 等原生客户端不加载网页，不会生效。

## 安装

1. 装一个能注入 JS 的插件，例如 [JavaScript Injector](https://github.com/n00bcodr/Jellyfin-JavaScript-Injector)（目录仓库 `https://raw.githubusercontent.com/n00bcodr/jellyfin-plugins/main/manifest.json`，装完重启服务器；该插件页面写明支持 10.11 和 12，10.10 请自行试）。
2. 新建一个脚本，把 [`dist/abyss-appletv.js`](dist/abyss-appletv.js) 的**全部内容**粘进去（约 340 KB，含内嵌的图标字体），启用并保存。
3. **后台 → 常规 → 自定义 CSS 里不要再放任何 `@import`**。强制刷新浏览器。

脚本存在插件的配置里，镜像升级、容器重建都不受影响。更新样式：重新生成并替换脚本内容。

## 自己构建

```bash
npm install && npm run build   # 生成 dist/abyss-appletv.js（压缩）
npm test
```

源文件：`abyss.css`（上游基础主题）、`styles/abyss-appletv.css`（Apple TV 覆盖）、`scripts/spotlight/`（Hero 页面和 loader + dock）。已去掉上游对 Google Fonts、jsDelivr 图标字体和 GitHub 更新检查的外部引用（图标字体改为内嵌），这些请求在不少网络下会拖慢甚至卡住页面。

## 说明

- 首页只显示 Hero，下面各行被隐藏。Hero 优先显示继续观看（最多 3）和接下来看（最多 5），不足 5 条用最近入库的电影、剧集补齐，最多 7 条，没有随机，按账号取数。
- 片子没有 Logo 图时，控制台会出现 `Images/Logo 404`，Hero 会改用文字标题，不影响显示。
- 与上游同步：`git remote add upstream https://github.com/AumGupta/abyss-jellyfin`。本 fork 已删去上游的安装器、文档站、工作流和 Enhanced/Lite 变体。

MIT，见 [LICENSE](LICENSE)。
