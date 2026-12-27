# TRAE 开发提示词

以下提示词按 TRAE 的项目迭代顺序编写。开发时应先读取 `research/research-report.md` 和 `requirements.md`，并将每次关键修改保存在版本记录或截图中。

## 1. 需求与架构生成

```text
你是一名资深品牌网站设计师兼前端工程师。请根据本项目的 research/research-report.md 和 requirements.md，为真实企业“南京承创织绣文化发展有限公司（承创云锦）”制作英文出海独立站。

技术约束：
- 使用纯静态 HTML/CSS/JavaScript，不引入运行时框架和外部 CDN，保证可部署到 Vercel、Netlify 或 Cloudflare Pages。
- 页面包括 index.html、collections.html、heritage.html、bespoke.html、contact.html。
- 共享 assets/styles.css、assets/site.js 和 assets/images/。
- 所有事实、图片和联系方式必须来自官网真实资料，不编造价格、MOQ、交期、认证或客户。

先输出文件结构、用户旅程、逐页模块清单和待确认事项，再开始创建文件。
```

## 2. 设计系统与首页

```text
请实现一个具有当代非遗织物品牌气质的英文独立站，而不是普通外贸模板。

视觉要求：
- 首屏为全出血真实云锦微距大图，主标题和两个 CTA 直接放在图片上，不用卡片、装饰性渐变球或虚构插画。
- 主色从织物提取：墨黑 #111416、中性纸白 #f2f3ee、朱砂红 #c52d22、青玉 #1c6e62、织物金 #c9a65a。
- 标题使用系统衬线字体，正文使用清晰无衬线字体；段落和按钮必须专业、克制、可读。
- 页面模块采用全宽色带、编辑式分栏和不规则图片网格，不做大量悬浮卡片。
- 卡片圆角控制在 3-4px；按钮使用清楚文字；菜单图标带 aria-label。
- 桌面和移动端字号通过固定断点设置，不使用 vw 缩放字号；所有文字不得溢出按钮或容器。

首页模块顺序：
1. Full-bleed hero: “An inch of brocade. A modern heirloom.”
2. Brand manifesto + 真实织机细节图
3. Four collections 不规则图片网格
4. Craft & Heritage 全宽图片带
5. Bespoke & Trade 分栏与服务列表
6. Studio Notes 三个编辑入口
7. 朱砂红 Trade Inquiry 色带
8. 深墨色页脚与来源声明
```

## 3. 文案与图片映射

```text
请使用以下真实内容，不得改写事实：
- 公司：Nanjing Chengchuang Textile Embroidery Culture Development Co., Ltd.；2017 年成立于南京。
- 四条产品线：Chengchuang Yunjin、The Three Treasures、Dianjin Jewellery、Yunjin Life。
- 定制服务：fabric development & custom weaving、brand & product collaboration、space/exhibition/installation。
- 联系信息：cczx2018@sina.com、+86 25 8551 0946、WeChat CCZX1865、No. 1 Zhengxue Road, Nanjing。
- UNESCO 表述：中国蚕桑丝织技艺于 2009 年列入名录，不可写成企业单独获奖或认证。

请将官网公开图片压缩为 WebP、保留合理比例和宽高，并为每张图写准确的英文 alt。缺失的信息写“confirmed after brief review”，不要补造。
```

## 4. 内页开发

```text
请创建四个内容完整的内页：
1. collections.html：四条产品线各用独立章节、真实图片、适用场景、标签和带 ?interest= 参数的询盘按钮。
2. heritage.html：人物图、公司事实、品牌理念、工艺解读和 UNESCO 来源链接。
3. bespoke.html：三类服务、四步合作流程、showroom 引导和项目简报 CTA。
4. contact.html：结构化询盘表单、真实联系方式、mailto 回退和 Copy brief 功能。

导航需在所有页面保持一致，并用 aria-current="page" 标示当前页面。每个页面要有独立 title 和 meta description。
```

## 5. 交互实现

```text
请实现以下原生 JavaScript 交互：
- 顶部导航在滚动后切换为纸白背景；移动端折叠菜单支持点击和 Escape 关闭，并同步 aria-expanded。
- 使用 IntersectionObserver 实现轻量滚动淡入；prefers-reduced-motion 下关闭动画。
- Contact 页面读取 URL 的 interest 参数并预填下拉选项。
- 表单提交时拼装结构化邮件正文，使用 mailto:cczx2018@sina.com，并提示“网站不存储数据”。
- Copy brief 按钮使用 Clipboard API 复制简报；失败时显示替代提示。
- 无 JavaScript 时保留基本 mailto 表单回退。
```

## 6. 响应式与验收

```text
请使用浏览器自动化在 1440×1000、1024×768、768×900、390×844 四个视口逐页检查：
- 页面不得出现横向滚动；
- 滚动全页后所有图片完成加载且 naturalWidth > 0；
- 移动端菜单可打开、关闭；
- Contact 的 interest 参数预填正确；
- Copy brief 显示状态；
- 控制台无脚本错误。

修复发现的问题后，保存关键截图到 qa/，并在 README 记录运行结果和新站 URL。
```

## 7. 部署提示词

```text
请确认 site/ 目录是可独立部署的纯静态站点：没有本地绝对路径、没有缺失图片、没有外部 CDN 依赖。给出 Netlify Drop、Vercel 和 Cloudflare Pages 三种部署步骤，并将真实部署 URL 写入 README。
```
