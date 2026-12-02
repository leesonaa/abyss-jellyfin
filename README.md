<div align="center">

# [Abyss](https://aumgupta.github.io/abyss-jellyfin/) for Jellyfin

![GitHub License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)
![GitHub Release](https://img.shields.io/github/v/release/AumGupta/abyss-jellyfin?style=for-the-badge)
![jsDelivr Requests](https://img.shields.io/jsdelivr/gh/hm/AumGupta/abyss-jellyfin?style=for-the-badge&label=Usage&logo=none)
[![GitHub Downloads (all assets, all releases)](https://img.shields.io/github/downloads/AumGupta/abyss-jellyfin/total?style=for-the-badge)](https://github.com/AumGupta/abyss-jellyfin/releases/latest)

<img alt="Abyss Logo" src="docs/assets/favicon/apple-touch-icon.png" style="width: 72px;">

A clean and minimal theme for Jellyfin with frosted glass surfaces, refined typography, smooth animations and a minimal design language that re-skins JellyFin almost exhaustively. [Video Demo](https://youtu.be/CAjI7qgvJzo)



<a href="https://aumgupta.github.io/abyss-jellyfin/">
  <img src="https://img.shields.io/badge/View%20%26%20Install-→-f5f5f7?style=for-the-badge&labelColor=2f2f2f" alt="Install" width=273.5 />
</a>

</div>

## Apple TV 风格（leesonaa 分支）

这是 [AumGupta/abyss-jellyfin](https://github.com/AumGupta/abyss-jellyfin) 的个人 fork，在 Abyss 之上叠加了一层 Apple TV 风格的覆盖样式，不修改上游的 `abyss.css` 主体逻辑，方便以后同步上游。沿用上游的 MIT 许可证。

**包含的改动**

| 位置 | 改动 |
|---|---|
| 卡片 | 焦点或悬停时放大并加投影，去掉边框和重遮罩 |
| 详情页 | 清晰的整屏背景图，内容左对齐，隐藏侧边海报，中文“播放 / 继续播放” |
| 播放器 | 去掉方框面板，改为底部渐变和细胶囊进度条 |
| 登录页 | 无卡片，大标题，半透明圆角输入框，白色胶囊按钮 |
| 管理界面 | 悬浮磨砂侧栏、渐变背景、设置表单面板（修复了 10.10 上 `html[data-theme="dark"]` 规则不生效的问题） |
| 首页 | 只保留整屏 Hero；顶部胶囊变成“首页 / 各媒体库 / 我的最爱”的导航 dock |
| 页面切换 | 约 0.4 秒淡入，去掉区块依次上浮的动画 |

**验证范围**：仅在 Jellyfin 10.10.7、桌面 Chrome 上使用过。其他版本、浏览器、移动端和 TV 布局没有测试。

### 安装

**第 1 步：自定义 CSS（必做）**

Jellyfin 后台 → 常规 → 自定义 CSS 代码，填入下面两行，**顺序不能反**，保存后强制刷新浏览器：

```css
@import url('https://cdn.jsdelivr.net/gh/leesonaa/abyss-jellyfin@main/abyss.css');
@import url('https://cdn.jsdelivr.net/gh/leesonaa/abyss-jellyfin@main/styles/abyss-appletv.css');
```

> [!WARNING]
> 不要写 `@latest`。jsDelivr 的 `@latest` 指向最新的发行版标签，不是分支，会取到不含本风格的旧文件。
>
> jsDelivr 会缓存分支内容，更新后可能要等一段时间才生效。需要立刻生效或想固定版本时，把 `@main` 换成某个提交号（如 `@7cbdd9d`）。

**第 2 步：Spotlight 脚本（首页 Hero 和导航 dock 需要）**

只用第 1 步，除首页外的所有页面都已生效。首页的 Hero 样式和导航 dock 在 Spotlight 的三个文件里，需要先用上游的安装器装好 Spotlight（它会在 `index.html` 里加载 `spotlight-loader.js`），再用本 fork 的文件覆盖。Docker 版 Jellyfin 在宿主机执行（容器名不是 `jellyfin` 就改第一行）：

```bash
C=jellyfin
UI=$(docker exec $C sh -c 'find / -name spotlight-loader.js -path "*ui*" 2>/dev/null | head -1')
UI=${UI%/*}; echo "$UI"      # 应输出以 /ui 结尾的路径，为空就不要继续
B=/tmp/spotlight-backup; mkdir -p $B
for f in spotlight.html spotlight.css spotlight-loader.js; do
  docker cp "$C:$UI/$f" "$B/$f" &&
  curl -fsSL "https://raw.githubusercontent.com/leesonaa/abyss-jellyfin/main/scripts/spotlight/$f" -o "/tmp/$f" &&
  docker cp "/tmp/$f" "$C:$UI/$f"
done
```

非 Docker 安装：把 `scripts/spotlight/` 下的这三个文件复制到 `jellyfin-web/ui/` 覆盖即可。

> [!NOTE]
> - 重建或更新容器后，这些文件可能被还原，需要重新执行。
> - 上游的 `setup.sh`、`abyss-spotlight.sh` 默认从 `AumGupta/abyss-jellyfin` 下载文件，且只导入 `abyss.css`，不会安装本风格的样式。请按本节手动操作。

### 回退

- 删掉自定义 CSS 里 `abyss-appletv.css` 那一行，即回到上游 Abyss。
- 把第 2 步备份目录里的三个文件用 `docker cp` 拷回去，即回到上游 Spotlight。

### 行为说明

- **首页只有 Hero**，下面的各行（继续观看等）被隐藏，“我的最爱”标签不受影响。
- **导航 dock 只在首页出现**，进入媒体库后仍是该库自己的标签栏。
- **Hero 的内容**：优先是你正在看的内容（继续观看最多 3 条，接下来看最多 5 条），不足 5 条时用最近入库的电影、再用最近入库的剧集补齐，最多 7 条，没有随机。按账号取数，不同用户看到的不同。
- 与上游同步：`git remote add upstream https://github.com/AumGupta/abyss-jellyfin`，之后 `git fetch upstream && git merge upstream/main`。样式都在独立文件 `styles/abyss-appletv.css`，冲突主要会出现在 `abyss.css`（预告片按钮选择器一处）和 Spotlight 的三个文件。

## Demo Video
[![Abyss Demo](docs/assets/images/demo-thumbnail.png)](https://youtu.be/CAjI7qgvJzo)

## Preview

<a href="https://youtu.be/CAjI7qgvJzo">
  <img src="docs/assets/images/preview.png" style="width:100%;"/>
</a>

<details>

<summary><h2>See full preview</h2></summary>

<a href="https://youtu.be/CAjI7qgvJzo">
  <img src="docs/assets/images/preview-full.png" style="width:100%;"/>
</a>

</details>

---

## Features

- **One-click installer**: `abyss-setup-vX.X.X.exe` (Windows) and `abyss-setup-vX.X.X.sh` (Linux) configure your entire Jellyfin instance, CSS, client and dashboard themes, home section order, and Spotlight, all automatically. The theme selectors are intentionally locked to Dark after installation.
- **Jellyfin 12 support**: styles both the Modern React/MUI interface and the Desktop (Legacy) interface using stable component classes and Jellyfin theme variables.
- **Spotlight home banner**: a cinematic banner on your home screen showing your current Continue Watching item, complete with backdrop image, metadata pills (rating, runtime, score), and a resume play button.
- **Frosted glass UI**: header, drawer, dialogs, toasts, and footer all use `backdrop-filter` blur for a layered, depth-rich interface
- **Refined typography**: *Google Sans* throughout, with consistent weight and spacing
- **Smooth transitions and animations**: every interaction uses carefully tuned `cubic-bezier` easing. Home sections animate in with a staggered fade-up entrance on load. The favourite (heart) button has a spring pop animation.
- **Floating sidebar**: pill-shaped drawer with rounded corners and a snappy slide animation
- **Pill tab bar**: active tab highlighted with a filled pill indicator
- **Every element targeted**: styling covers cards, indicators, sliders, checkboxes, form inputs, the media player OSD, now playing bar, chapter thumbnails, search page, cast thumbnails (9 responsive breakpoints), login page, detail pages, metadata manager, and the admin dashboard
- **Responsive**: mobile layout tweaks, ultrawide support, and cast thumbnail scaling across all breakpoints
- **Customisable**: CSS variables let you retheme without touching the rest of the file



## Installation

### Linux & MacOS

Download the latest **`abyss-setup-vX.X.X.sh`** from the [Releases](https://github.com/AumGupta/abyss-jellyfin/releases/latest) page and run it:

```bash
chmod +x abyss-setup-vX.X.X.sh
sudo ./abyss-setup-vX.X.X.sh
```

> [!NOTE]
> Requires `curl` and `python3`, which are available by default on most Linux distributions.

For detailed steps go to the [Setup Guide](SETUP.md).

### Windows

Download the latest **`abyss-setup-vX.X.X.exe`** from the [Releases](https://github.com/AumGupta/abyss-jellyfin/releases/latest) page and run it. The installer will:

- Apply the Abyss CSS to your Jellyfin server automatically
- Set the client and dashboard themes to Dark
- Configure your home screen sections in the correct order
- Install the Spotlight add-on (cinematic home banner)
- Restart Jellyfin when done

For detailed steps go to the [Setup Guide](SETUP.md).


---

> [!NOTE]
> If you are on Windows.
> **Windows SmartScreen may show a warning!** It is completely normal, the setup is 100% safe. Click **More info** then **Run anyway**. This happens because the installer is new and hasn't yet built a download reputation with Microsoft.
>
> <details>
> <summary><em>Why is this safe to run?</em></summary>
>
> <br>
>
> The installer (`abyss-setup.exe`) is automatically compiled from [`setup.ps1`](setup.ps1) via [GitHub Actions](.github/workflows/build-installer.yml) on every release. You can read every line of `setup.ps1` before running, it is plain PowerShell with no obfuscation.
>
> The installer will ask for your Jellyfin **server URL**, **admin username**, and **admin password**. These are sent directly to your own local Jellyfin server using the standard Jellyfin API, the same API your browser uses when you log in. Nothing is sent to any external server. The credentials are used only to authenticate and apply theme settings, and are never stored anywhere.
>
> The build process is fully transparent and auditable, click through to the [Actions log](https://github.com/AumGupta/abyss-jellyfin/actions) to see exactly which commit produced the exe you downloaded.
>
> </details>

### Docker Install

The steps to install Abyss inside a docker container can be found in the detailed [SETUP](SETUP.md) guide.

### Manual Install

The steps to apply Abyss entirely manually can be found in the detailed [SETUP](SETUP.md) guide.

> Quick Preview: 
> ```css
> @import url('https://cdn.jsdelivr.net/gh/AumGupta/abyss-jellyfin@main/abyss.css');
>```
> Copy and Paste in the branding section in your jellyfin dashboard.

> [!NOTE]
> The quick preview import given above is useful only to have a look at how the theme looks, but to actually get the full feel of Abyss, follow all the steps in the SETUP guide.

### Plugin Support

If you use additional plugins, like *Jellyfin Enhanced*, *Media Bar Enhanced*, etc, then you can follow the [Plugin Support](SETUP.md) steps in the SETUP.md guide.

<details>

<summary><h2>Customisation</h2></summary>

Override any of these variables at the top of your **Custom CSS** field, after the `@import` line:

```css
@import url('https://cdn.jsdelivr.net/gh/AumGupta/abyss-jellyfin@main/abyss.css');

:root {
    /* Accent colour: R, G, B only, no rgb() wrapper */
    --abyss-accent: 245, 245, 247;   /* default: near-white */
    /* Same colour, space-separated for Jellyfin 12 / MUI */
    --abyss-accent-channel: 245 245 247;

    /* Corner rounding applied globally */
    --abyss-radius: 24px;            /* default: 24px */

    /* Episode count / indicator pill background */
    --abyss-indicator: 55, 55, 55;   /* default: dark grey */
}
```

### Example accent colours

| Look | Value |
|---|---|
| Default (near-white) | `245, 245, 247` |
| Warm white | `255, 250, 240` |
| Soft blue | `100, 160, 255` |
| Teal | `50, 200, 180` |
| Rose | `255, 100, 120` |

### Lite mode

For lower-power mobile, TV, and embedded clients, import the optional Lite override after the main theme:

```css
@import url('https://cdn.jsdelivr.net/gh/AumGupta/abyss-jellyfin@main/abyss.css');
@import url('https://cdn.jsdelivr.net/gh/AumGupta/abyss-jellyfin@main/styles/abyss-lite.css');
```

Lite mode keeps the same colours, typography, spacing, and component styling while reducing blur, shadows, and entrance motion.

> NOTE:
> 
> You can also change the font by adding a *Google Fonts* (or any other source) `@import` and overriding the `body` font-family after your theme import. For example, to use [Inter](https://fonts.google.com/specimen/Inter):
> ```css
> @import url('https://cdn.jsdelivr.net/gh/AumGupta/abyss-jellyfin@main/abyss.css');
> @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap');
>
> body {
>     font-family: "Inter", sans-serif;
>     font-optical-sizing: auto;
>     font-style: normal;
>     font-variation-settings: "GRAD" 0;
> }
> ```
> Browse fonts at [fonts.google.com](https://fonts.google.com) and replace `"Inter"` with any family name you pick.

</details>

---

## Compatibility

| Jellyfin version | Status |
|---|---|
| 12.1.x | Tested (Modern and Legacy web UI) |
| 10.11.x | Tested |
| 10.10.x | Should work |
| Earlier | Untested |

> [!NOTE] 
> Jellyfin 12 features a new Material UI (MUI), implemented by *default* via `Settings`>`Display`>`Display Mode`>`Auto`. Since, this is a new interface, changes to Abyss are being constantly made to keep it at par with changes in Jellyfin versions. In case you want to keep the previous look of jellyfin (before versoin 12), they have provide a way to do so by `Settings`>`Display`>`Display Mode`>`Desktop (Legacy)`. Changes will take effect after manually reloading the web client.

> [!IMPORTANT]
> Abyss is built and tested for the **Jellyfin web client** accessed via a desktop browser. The mobile web experience includes layout tweaks but is not the primary focus. The Jellyfin desktop app (Jellyfin Media Player) and TV clients may work but are not specifically targeted and results may vary.

<details>
<summary>Notes</summary>

- The **Jellyfin admin dashboard** (`/dashboard`) is a separate React app and does not load Custom CSS. Abyss styles the main client only (home, libraries, detail pages, player).
- Backdrop blur requires `backdrop-filter` support: Chrome, Edge, Safari, and Firefox 103+.
- The installer selects the Dark base theme for the client and dashboard. Abyss requires Dark to display correctly, so the corresponding theme selectors in both Modern and Legacy web UI are intentionally shown as locked while Dark is active. Selecting another base theme is unsupported.

</details>

## Contributing

Pull requests are welcome. For suggestions, feature requests, or bug reports, open an issue on the [Issues](https://github.com/AumGupta/abyss-jellyfin/issues) page. Please include your Jellyfin version and a screenshot where relevant.

## License

Abyss is licensed under the [MIT License](https://github.com/AumGupta/abyss-jellyfin?tab=MIT-1-ov-file).
