# 啥都沾点 · 服务器展示页

纯静态单页网站，零依赖。主题是「深色红石电路 + 草方块」，主打「不专精，但啥都沾点」。

## 内容说明

- 服务器地址：`mc.beauty1in.top`（端口 25565 为默认）
- 版本：Minecraft Java 版 26.4 / Fabric
- 配置：i3-12100F / 16GB 内存
- 模块：这服有啥（原版生存、红石生电、造景建筑、语音唠嗑）、服务器配置、怎么进服、更新
- 页面不包含假人相关文案、IPv6 要求、FAQ、在线人数

## 本地预览

```powershell
cd "E:\耍起\shadouzhandian"
python -m http.server 8080
```

浏览器打开 <http://localhost:8080>。

也可以直接双击 `index.html` 打开。

## 文件

| 文件 | 作用 |
|---|---|
| `index.html` | 页面结构与文案 |
| `style.css` | 全部样式、动画、响应式 |
| `script.js` | 导航、滚动动画、地址复制 |
| `favicon.svg` | 草方块图标 |
| `README.md` | 说明 |

## 部署到 GitHub Pages

1. 在 GitHub 新建一个公开仓库，例如 `shadouzhandian`。
2. 把本文件夹里的文件推到仓库根目录（`main` 分支）。
3. 打开仓库 **Settings → Pages**，Source 选 **Deploy from a branch**，Branch 选 `main` / `/ (root)`，保存。
4. 等一两分钟，得到 `https://<用户名>.github.io/shadouzhandian/`。
5. 绑定自己的域名：在仓库 **Settings → Pages → Custom domain** 填入要用的域名（例如 `www.beauty1in.top` 或 `beauty1in.top`），保存后 GitHub 会自动给 HTTPS 证书。
6. 到域名 DNS 处加记录：

| 要用的域名 | 记录类型 | 值 |
|---|---|---|
| `www.beauty1in.top` | CNAME | `<用户名>.github.io` |
| `beauty1in.top`（根域名） | A（GitHub Pages 官方 IP） | `185.199.108.153` / `185.199.109.153` / `185.199.110.153` / `185.199.111.153` |

> 注意：`beauty1in.top` 的 NS 仍保持在西部数码，新增 A / CNAME 记录即可，不会影响 `mc.beauty1in.top` 和现有 DDNS。
