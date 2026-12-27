# 第三次作业：承创云锦英文出海独立站

作业题目：依据一家真实企业的真实内容（图片或文字）通过 TRAE，做一个出海的“独立站”。

## 提交信息

- **原网站 URL**：https://www.njyunjin.com.cn/zh
- **现有英文站 URL**：https://www.njyunjin.com.cn/en
- **新网站 URL**：https://view796.github.io/chengchuang-yunjin-site/
- **课程项目仓库（支撑材料，课程未要求提交）**：https://github.com/view796/chengchuang-yunjin-site
- **本地入口**：`site/index.html`
- **调研报告**：`research/research-report.md`
- **需求 MD 文件**：`requirements.md`
- **提示词记录**：`prompts/trae-prompts.md`、`prompts/tabbit-research-prompt.md`
- **图片与事实来源**：`research/asset-sources.md`

## 选择的真实企业

**南京承创织绣文化发展有限公司（品牌：承创云锦 / Chengchuang Yunjin）**

- 2017 年成立于南京。
- 真实业务包括云锦织造、设计、展览和空间合作。
- 官网公开四条产品线：承创云锦、承创三绝、承创点金、承创生活。
- 官网公开定制服务：面料开发与定织、品牌合作、空间/展览/装置项目。
- 官网公开联系方式：`cczx2018@sina.com`、`+86 25 8551 0946`、微信 `CCZX1865`。

## 新站改版重点

1. 将原有中文式英文表达改为面向国际专业买家的品牌英文。
2. 用真实云锦微距首屏、四条产品线、工艺证据、定制能力和询盘表单形成完整转化路径。
3. 为酒店、室内设计、文化零售、品牌联名和展厅项目提供独立 B2B 入口。
4. 未公开的价格、MOQ、交期和认证不编造，统一说明在项目评审后确认。
5. 页面底部保留课程概念换版与图片版权来源声明，避免冒充企业官方商城。

## 目录结构

```text
assignment-3-chengchuang-yunjin/
├── README.md
├── requirements.md
├── research/
│   ├── research-report.md
│   └── asset-sources.md
├── prompts/
│   ├── tabbit-research-prompt.md
│   └── trae-prompts.md
├── qa/
│   ├── 桌面与手机验收截图
│   ├── trae-final-iteration.md
│   └── trae-process/（TRAE 真实过程截图）
└── site/
    ├── index.html
    ├── collections.html
    ├── heritage.html
    ├── bespoke.html
    ├── contact.html
    ├── robots.txt
    └── assets/
        ├── styles.css
        ├── site.js
        ├── favicon.svg
        ├── fonts/
        │   ├── Cormorant Garamond WOFF2
        │   ├── Manrope WOFF2
        │   └── SIL OFL 许可证
        └── images/
```

## 本地预览

在 `site/` 目录启动任意静态服务器：

```text
python -m http.server 4173 --bind 127.0.0.1
```

然后打开：

```text
http://127.0.0.1:4173/index.html
```

页面也使用相对路径，直接双击 `site/index.html` 可以浏览主体内容；本地服务器更接近真实部署环境。

## 已完成验收

- 1440×1000、1024×768、768×900、390×844 四种视口逐页检查。
- 所有页面没有横向溢出（`scrollWidth === clientWidth`）。
- 全站 18 张图片滚动后全部加载成功，`naturalWidth > 0`。
- 桌面导航与移动端折叠菜单可用，Escape 可关闭菜单。
- Contact 页 `?interest=` 参数可正确预填产品或服务。
- `Copy brief` 可生成并复制结构化项目简报。
- 表单提交生成指向官网公开邮箱的 `mailto:` 链接，页面明确提示不存储数据。
- 标题与斜体采用自托管 `Cormorant Garamond`，正文和表单采用自托管 `Manrope`；三份 WOFF2 字体均已加载，不依赖访问者电脑预装字体。
- 无第三方运行时依赖，所有页面可从 `site/` 独立部署。

验收截图保存在 `qa/`。

## TRAE 真实开发过程

- 本机使用官方签名安装包安装 **TRAE CN 3.4.44**，登录后打开本项目并创建、信任本地工作目录。
- 在 TRAE Agent 中实际运行最终迭代任务：补齐 5 页 `canonical`、Open Graph、Twitter Card；在首页加入 Organization 与 WebSite JSON-LD；增强 Contact 状态区的 `aria-atomic` 与显示顺序。
- TRAE 实际读取 12 个文件、编辑 6 个源码文件、生成最终迭代记录，并使用内置 Browser Use Agent 在本地站点验证首页资源、Contact 预填、必填校验、Copy brief 与 Prepare email。
- 真实任务输入见 `qa/trae-process/02-trae-final-iteration-prompt.png`；TRAE 输出的逐项记录见 `qa/trae-final-iteration.md`；过程截图见 `qa/trae-process/01` 至 `12`。
- 独立复核结果：5 页元数据与首页 JSON-LD 全部通过；5 页 × 4 视口共 20/20 无横向溢出、无坏图、无控制台错误；25 个页面图片引用均加载成功，自托管字体均生效；Contact 的预填、必填校验、Copy brief、剪贴板和 Prepare email 状态均通过。
- 上述改动随后由课程交付流程推送到 GitHub 并重新部署到线上地址。

## 在线部署

- 站点已发布至 GitHub Pages：https://view796.github.io/chengchuang-yunjin-site/
- `main` 分支保存完整课程项目与源文件；`gh-pages` 分支保存只用于托管的 `site/` 静态站点。
- 站点全部页面、图片、字体与脚本均使用相对路径，可部署在仓库子路径下。
- 按作业要求，第三次作业表单只填写“原网站 URL”和“新网站 URL”；公开项目仓库不替代新网站 URL，也不是额外必填项。

## 课程提交前还需做的事

1. **TABBIT 过程证据**：在 TABBIT 中实际运行 `prompts/tabbit-research-prompt.md`，保存对话、来源和输出截图；只保存提示词不等于已完成工具调研。
2. **核对企业与地址拼写**：官网中文显示“泰淮区”，英文显示 “Taihuai District”，正式商业使用前需企业确认“秦淮区 / Qinhuai District”。

## 版权与使用边界

本项目为课程概念改版。品牌事实、商标和照片来自承创云锦官网公开页面，版权属于原权利人；不得在未经授权时作为企业官方商业网站或用于销售。字体为 SIL Open Font License 1.1 开源字体，许可证保存在 `site/assets/fonts/`。详细信息见 `research/asset-sources.md`。
