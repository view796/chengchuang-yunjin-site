# TRAE 最终提交迭代记录

- **迭代日期**：2026-12-10
- **迭代性质**：最终提交前的真实 TRAE 开发迭代（SEO / 社交分享元数据、首页结构化数据、Contact 表单状态无障碍增强）
- **正式部署地址**：https://view796.github.io/chengchuang-yunjin-site/
- **约束**：未推翻现有视觉与页面结构，未引入框架或外部 CDN，未修改图片与字体。
- **过程截图**：`qa/trae-process/01` 至 `12`，覆盖登录与项目打开、真实任务提示、TRAE 改文件、内置浏览器验收和最终总结。

## 一、实际修改的文件

| 文件 | 修改内容 |
| --- | --- |
| `site/index.html` | 补齐 `canonical`、完整 Open Graph、Twitter Card；加入 Organization + WebSite JSON-LD |
| `site/collections.html` | 补齐 `canonical`、Open Graph、Twitter Card |
| `site/heritage.html` | 补齐 `canonical`、Open Graph、Twitter Card |
| `site/bespoke.html` | 补齐 `canonical`、Open Graph、Twitter Card |
| `site/contact.html` | 补齐 `canonical`、Open Graph、Twitter Card；为 `[data-form-status]` 增加 `aria-atomic="true"` |
| `site/assets/site.js` | `showStatus()` 先显示状态区域再写入文本，提升 live region 播报可靠性 |
| `qa/trae-final-iteration.md` | 本记录文件 |

未修改：`site/assets/styles.css`、`site/assets/images/*`、`site/assets/fonts/*`、`site/robots.txt`、`site/assets/favicon.svg`，以及各页面 `<body>` 内的视觉结构与文案。

## 二、实现内容

### 1. 五页 canonical / Open Graph / Twitter Card

统一使用正式部署地址 `https://view796.github.io/chengchuang-yunjin-site/`：

- Home：`canonical` 与 `og:url` 为 `https://view796.github.io/chengchuang-yunjin-site/`
- 内页：分别为 `collections.html`、`heritage.html`、`bespoke.html`、`contact.html`
- 每页包含：`canonical`、`og:site_name`、`og:locale`、`og:type`、`og:title`、`og:description`、`og:url`、`og:image`、`og:image:type`、`og:image:width`、`og:image:height`、`og:image:alt`、`twitter:card`、`twitter:title`、`twitter:description`、`twitter:image`、`twitter:image:alt`
- 分享图均使用站点内真实 WebP 图片的完整 URL，并与页面首图一致：

| 页面 | 分享图（完整 URL） | 实际尺寸（已读取 WebP 文件头核对） |
| --- | --- | --- |
| index.html | `https://view796.github.io/chengchuang-yunjin-site/assets/images/hero-brocade.webp` | 2200 × 1467 |
| collections.html | `https://view796.github.io/chengchuang-yunjin-site/assets/images/brocade-art-collection.webp` | 1800 × 1200 |
| heritage.html | `https://view796.github.io/chengchuang-yunjin-site/assets/images/weaving-hands.webp` | 1280 × 880 |
| bespoke.html | `https://view796.github.io/chengchuang-yunjin-site/assets/images/custom-moodboard.webp` | 1600 × 901 |
| contact.html | `https://view796.github.io/chengchuang-yunjin-site/assets/images/sanjue-gift-box.webp` | 1400 × 934 |

### 2. 首页 Organization 与 WebSite JSON-LD

在 `site/index.html` 的 `<head>` 中加入单个 `application/ld+json` 脚本，使用 `@graph` 组织两个节点：

- **Organization**：公司英文名 `Nanjing Chengchuang Textile Embroidery Culture Development Co., Ltd.`、品牌别名 `Chengchuang Yunjin` / `承创云锦`、成立年份 `2017`、地址 `No. 1 Zhengxue Road, Nanjing, CN`、邮箱 `cczx2018@sina.com`、电话 `+86-25-8551-0946`、官网 `https://www.njyunjin.com.cn/en` 及中英文官网 `sameAs`。
- **WebSite**：名称 `Chengchuang Yunjin`、URL 为正式部署地址、`inLanguage: en`、`publisher` 通过 `@id` 引用 Organization。

未写入价格、MOQ、交期、认证、奖项、评分或客户案例；地址未写入调研中尚待企业核对的区级拼写（Qinhuai / Taihuai）。

### 3. Contact 表单状态提示无障碍增强

- `[data-form-status]` 原已有 `role="status"` 与 `aria-live="polite"`，本次补充 `aria-atomic="true"`，确保整段状态文本被完整播报。
- `site/assets/site.js` 的 `showStatus()` 调整为先添加 `.is-visible` 显示状态区域、再写入 `textContent`，避免 live region 在 `display: none` 状态下写入文本导致部分读屏软件漏播。
- 未改动 `mailto:cczx2018@sina.com` 提交逻辑、必填校验、`Copy brief` 复制逻辑、`?interest=` 预填逻辑和 `form` 的无 JS `mailto:` 回退属性。

## 三、实际执行的检查与结果

### 1. 静态校验（Node.js 脚本，本地实际运行，全部通过）

- 5 个页面 `canonical` 各 1 个且与预期正式 URL 一致；`og:url` 与 `canonical` 一致；`og:image` 与 `twitter:image` 一致。
- 每页 Open Graph 11 项、Twitter Card 5 项齐全且唯一；`og:title` 与 `twitter:title` 一致。
- 5 张分享图 URL 均映射到 `site/assets/images/` 中存在的文件，`og:image:width` / `height` 与 WebP 文件头读取到的真实尺寸一致。
- 首页 JSON-LD 通过 `JSON.parse`，包含 Organization 与 WebSite 节点，`publisher` 的 `@id` 引用可解析，未出现 `priceRange`、`aggregateRating`、`review`、`award`、`hasCredential` 等字段。
- 5 个页面所有相对 `src` / `href` 路径均存在且未越出 `site/` 目录；无外部脚本、外部样式、外部字体或 CSS 外链 `url()`。
- 简易标签配对检查通过（5 个页面均无未闭合或错配标签）。
- `contact.html` 中 `#name`、`#email`、`#interest`、`#message` 保留 `required`；`form` 保留 `action="mailto:cczx2018@sina.com"`；`data-inquiry-form`、`data-copy-brief`、`data-form-status` 均存在；状态元素含 `role="status"`、`aria-live="polite"`、`aria-atomic="true"`。
- `node --check site/assets/site.js` 通过，无语法错误。

### 2. 本地静态服务器 + 浏览器自动化检查（实际运行）

在 `site/` 上以 Node 本地静态服务器（`127.0.0.1:4173`）预览，并用浏览器自动化实际访问验证：

- `contact.html?interest=The%20Three%20Treasures`：下拉框预填为 `02 · The Three Treasures`；`[data-form-status]` 实测属性为 `role="status"`、`aria-live="polite"`、`aria-atomic="true"`。
- 必填项为空时点击 `Copy brief`：`form.checkValidity()` 为 `false`，状态元素保持隐藏且为空。
- 填写 Name / Email / Project notes 后点击 `Copy brief`：状态区域显示并出现 "Project brief copied..." 提示文本。
- 必填项为空时点击 `Prepare email`：校验阻止，不显示状态文本。
- 填写必填项后点击 `Prepare email`：状态区域显示 "Your email app is opening with the project brief ready to send. This website does not store form data."；页面 URL 仍为 `contact.html`，未发生服务器 POST 或页面跳转。
- 以上交互过程页面控制台均无报错。
- `index.html`：浏览器中确认 `canonical` 为 `https://view796.github.io/chengchuang-yunjin-site/`，`og:image` / `twitter:image` 为 `hero-brocade.webp` 完整 URL，`og:url` 与 canonical 一致；JSON-LD 可在 DOM 中正常解析出 Organization 与 WebSite；首屏 H1 可见、首屏图 `naturalWidth` 为 2200 且加载完成；控制台无报错。

## 四、未执行或需人工确认的事项

1. **未重新部署或验证线上地址**：本次只修改本地文件，未提交、未推送、未触发 GitHub Pages 重新发布；正式 URL 上的页面是否已更新、分享图是否可匿名访问，需推送后人工打开确认。
2. **未在第三方平台验证分享预览**：未使用 Facebook Sharing Debugger、X/Twitter Card Validator、LinkedIn Post Inspector 或微信/飞书等抓取工具实测。另需注意分享图为站点现有 WebP（非专门的 1200×630 JPG/PNG），部分社交平台或旧爬虫可能不渲染 WebP 或裁剪比例不理想，上线后需人工确认。
3. **未用官方工具在线校验结构化数据**：未运行 Google Rich Results Test / Schema.org Validator，仅完成本地 JSON 解析、字段核对与浏览器 DOM 检查。
4. **未使用真实读屏软件人工听测**：未在 NVDA / JAWS / VoiceOver 中实际听取状态播报，仅验证了 ARIA 属性、DOM 显示顺序和状态文本输出。
5. **未实际确认系统邮件客户端被唤起**：浏览器自动化环境无法确认 `mailto:` 是否成功打开本机邮件程序，仅验证了提交事件被正确拦截、状态提示出现且未向服务器发送数据。
6. **未重新执行全量视觉回归**：本次未重跑 1440 / 1024 / 768 / 390 四视口 × 5 页面截图与全站图片/字体加载统计；本次未改动 CSS、布局、图片与字体，仅改动 `<head>` 元数据、状态元素属性与 JS 赋值顺序。
7. **企业信息与上线前确认**：JSON-LD 中的公司英文名、成立年份、地址、电话、邮箱与官网均来自 `requirements.md` 和 `research/research-report.md` 已核实内容；正式商业发布前仍需企业确认英文名称、区级地址拼写（Qinhuai District）、图片授权及是否同意作为官方展示。
8. **后续人工验收记录**：TRAE 完成改动后，课程交付流程会独立重跑多视口浏览器验收、同步 GitHub Pages 并复核线上 URL；这些后续结果不属于 TRAE 当时已执行的步骤。
