# 啥都沾点 · Minecraft 服务器展示页

Minecraft Java 版 26.4 / Fabric 服务器「啥都沾点」的展示页。
纯静态、零依赖，三个文件即可运行。这一版是按提示词新生成的版本（2026-12-26），已替换旧版。

- 服务器地址：`mc.beauty1in.top`（默认端口 25565，不用写端口）
- 版本：Minecraft Java 版 26.4 · Fabric Loader 0.20.1
- 配置：CPU i3-12100 · 内存 16GB

## 页面内容

- Hero：标题 + 地址卡（复制）+ 亮点徽章 + 像素风草方块插画
- 01 这服有啥：原版生存 / 红石生电 / 造景建筑 / 语音唠嗑 / 全服点歌
- 02 模组清单：11 个模组（生电 / 玩法 / 前置三组）
- 03 常用指令：假人指令（Carpet）与传送指令（BlossomTpa）直接全部展示，每条可一键复制
- 04 服务器配置、05 怎么进服（含 QQ 交流群 1106344151）、06 更新
- 11 个模组：Carpet、CarpetGUI、GugleCarpetAddition、Simple Voice Chat、MoeMusic、
  MoeMusic - NCM Lite Source、BlossomTpa、Fabric API、Fabric Language Kotlin、bad packets、BlossomLib

## 本地预览

```powershell
cd "E:\耍起\shadouzhandian-v2"
python -m http.server 8080
```

浏览器打开 <http://localhost:8080>，或直接双击 `index.html`。

## 文件

| 文件 | 作用 |
|---|---|
| `index.html` | 页面结构、内嵌 SVG 图标 |
| `style.css` | 样式与动画 |
| `script.js` | 进度条、导航、复制地址/群号/指令、指令面板切换、入场动画等 |
| `preview-desktop.png` | 桌面首屏预览 |
| `preview-full.png` | 桌面整页预览 |
| `preview-mobile.png` | 手机预览 |

## 部署

传到 GitHub Pages / Cloudflare Pages 等静态托管即可。
自定义域名用 `www.beauty1in.top` 或其他子域名；**不要动 `mc.beauty1in.top` 的 AAAA 记录**（那是指向 Minecraft 服务器的 DDNS）。
