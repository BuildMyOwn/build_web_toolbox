# Web Toolbox

《打造你的在线工具箱》配套代码仓库。

用 Astro + Tailwind CSS + DaisyUI 从零做出一个在线工具站，并把每个工具的真实可运行代码留在这里；讲解正文在 kuaiyizhi。

## 运行

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # 产物在 dist/
```

## 章节与 tag

每一章结束时的完整代码都打了一个 tag，可以直接 checkout 对照：

```bash
git checkout ch01-setup
```

| tag | 内容 |
| --- | --- |
| `ch01-setup` | 项目骨架、Tailwind CSS + DaisyUI |
| `ch02-layout` | 共用布局、导航、工具目录页、深色模式 |
| `ch03-weather` | 天气查询：Open-Meteo 地理编码 + 预报、加载态与错误兜底 |
| `ch04-local-tools` | 二维码生成（qrcode）+ 图片处理（Canvas 压缩、缩放、格式转换） |
| `ch05-currency` | 汇率转换：Frankfurter 交叉汇率、双向换算、localStorage 离线兜底 |
| `ch06-proxy` | 快递查询：Cloudflare Pages Function 代理（密钥放环境变量）+ 官网降级 |
| `ch07-polish` | SEO 与打磨：canonical、Open Graph、结构化数据、sitemap、robots.txt、无障碍 |

## 目录结构

```text
build_web_toolbox/
├── astro.config.mjs      # Astro 配置（站点地址、sitemap、Tailwind Vite 插件）
├── assets/
│   └── og.svg            # 分享图源文件，生成 public/og.png
├── functions/
│   └── api/track.ts      # Cloudflare Pages Function：物流接口代理
├── package.json
├── public/               # 静态资源
└── src/
    ├── data/             # 工具与快递公司的数据
    ├── layouts/          # 共用外壳与 SEO 标签
    ├── lib/              # 结构化数据
    ├── pages/            # 每个工具一个页面，文件即路由
    └── styles/
        └── global.css    # Tailwind 入口 + DaisyUI
```

## 站点地址

`astro.config.mjs` 里的 `site` 决定 canonical、Open Graph 和 sitemap 里的绝对地址，默认是 `https://web-toolbox.pages.dev`。部署到自己的域名时用环境变量覆盖：

```bash
SITE_URL=https://your-domain.com npm run build
```

## 重新生成分享图

改了 `assets/og.svg` 之后转成 PNG：

```bash
npx sharp-cli -i assets/og.svg -o public/og.png
```

## 本地调试 Pages Function

`npm run dev` 不会运行 `functions/` 里的代码，`/api/track` 会返回 404。要连函数一起调试：

```bash
npm run build
npx wrangler pages dev dist --port 8788
```

物流接口的地址和密钥放在环境变量里，本地写在 `.dev.vars`（已 gitignore，格式见 `.dev.vars.example`）。没配置时函数返回 501，页面会降级成"复制单号 + 打开快递公司官网"。

## 技术栈

- [Astro](https://astro.build/) 7 — 页面与路由
- [Tailwind CSS](https://tailwindcss.com/) 4 + [DaisyUI](https://daisyui.com/) 5 — 样式与组件
- 天气：[Open-Meteo](https://open-meteo.com/)（免 key）
- 汇率：[Frankfurter](https://frankfurter.dev/)（免 key）
- 二维码：[qrcode](https://www.npmjs.com/package/qrcode)（纯浏览器）
- 部署：Cloudflare Pages

## 许可

MIT
