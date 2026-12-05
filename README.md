# 太阳系舰队 · The Solar Fleet

《三体》世界观下的非官方爱好者站点：一个虚构的太阳系舰队档案处，用中文、英文、法文三语呈现。

站点是纯静态 HTML + 一份共享 CSS + 一份原生 JS，**没有构建步骤、没有依赖、没有后端**，双击 `index.html` 即可在本地打开，也可直接丢到任意静态托管上。

**作者主页**：<https://XJLanghai.github.io/>
**本站地址**：`https://XJLanghai.github.io/<仓库名>/`（仓库根目录发布，已放 `.nojekyll` 跳过 Jekyll 处理；仓库名就叫 `XJLanghai.github.io` 时则是 `https://XJLanghai.github.io/`）

> 本项目与刘慈欣、《三体》的出版方及任何影视改编均无关系。小说以外的机构、舰名、编制与数字均为爱好者推演，不代表官方设定。

---

## 目录结构

```
/
├─ index.html                  语言选择页（明亮版式，打字机效果）
├─ 404.html                    错误页
├─ zh/  en/  fr/               三个语种，目录结构完全一致
│  ├─ index.html               首页：纪元钟、快讯、档案卡片、三舰队、要闻、威胁
│  ├─ development/             起源
│  ├─ government-organ/        指挥机构
│  ├─ fleets/                  三支舰队
│  ├─ emblem/                  徽记
│  ├─ timeline/                大事年表
│  ├─ armament/                舰船与武器（含 #droplet / #sophon 两个威胁锚点）
│  ├─ contact/                 联络处
│  ├─ copyright/               版权声明
│  ├─ frequently-asked-questions/  FAQ
│  ├─ terms-of-use/            使用条款
│  └─ sponsorship/             赞助说明
├─ others/
│  ├─ style.css                全站设计系统（唯一样式表）
│  └─ app.js                   纪元钟、抽屉、滚动揭示、目录高亮、回到顶部
├─ imgs/                       背景、主页大图、徽标（深色/白色两版）
├─ fonts/                      Source Code Pro
└─ docs/page-spec.md           页面契约：设定事实表、版式规范、组件片段
```

`others/animation.css`、`others/animation.js`、`test.html` 是早期单页版本留下的文件，现已停用，仅为兼容旧链接而保留，可安全删除。

## 本地预览

直接打开 `index.html` 即可。若想用本地服务器（可选）：

```bash
python -m http.server 8000
# 然后访问 http://localhost:8000/
```

由于不使用 `fetch`、ES module、Cookie，站点在 `file://` 协议下功能完整。

## 发布到 GitHub Pages

仓库根目录即站点根目录，两种放法都能直接用（站内链接全是相对路径，不受子路径影响）：

| 仓库类型 | 仓库名 | 访问地址 |
|---|---|---|
| 用户站点 | `<用户名>.github.io` | `https://<用户名>.github.io/` |
| 项目站点 | 任意，例如 `spaceforce` | `https://<用户名>.github.io/spaceforce/` |

发布步骤：仓库 `Settings → Pages → Source: Deploy from a branch`，选 `main` / 根目录 `/`。
页脚署名链接指向作者主页，与站点放哪儿无关，不需要改动。
根目录的 `.nojekyll` 会让 Pages 跳过 Jekyll，静态文件原样发布。

## 三语约定

- 三个语种的一一对应文件路径完全相同，语言切换器指向同一页面的另一语种。
- 中文为原文，英、法为译文；出现分歧时以中文为准。
- 术语统一：危机纪元 / Crisis Era / Ère de Crise；智子 / sophon / sophon；水滴 / droplet / goutte；
  面壁计划 / Wallfacer Project / projet des Colmateurs；大低谷 / Great Ravine / Grand Ravin；
  末日战役 / Doomsday Battle / bataille du Jugement dernier。

## 设计系统要点

- 色板：深空底 `#06090e`，面板 `#0b1219`，主色 `#7cd4ff`，警示 `#f2a541`，安全 `#67d99b`。
- 字体：正文系统无衬线，编号/时间/小标签使用等宽 Source Code Pro。
- 版式：首页为暗色长页；内页统一使用 `.doc` 两栏（正文 + 粘性目录），断点 1080 / 900 / 640。
- 组件：`.card`、`.fleet`、`.stats`、`.panel`、`.timeline`、`.spec`、`.crest`、`details.faq`、`.pager`。
- 无内联样式（仅 `style="--fleet: …"` 传配色变量）；动画统一由 `html.js .reveal` 控制，并服从 `prefers-reduced-motion`。
- 图片路径中的空格必须转义为 `%20`：`imgs/sf-logo%20-%20white.png`。

## 纪元钟

`others/app.js` 把危机纪元 204 年 1 月 1 日锚定到 2026-01-01 UTC，按真实时间推进；
倒计时指向危机纪元 208 年（末日战役预计年份）。日期与倒计时文案随 `<html lang>` 切换中/英/法三套格式。
无脚本时，页面显示静态占位文本，内容照常可读。

## 内容边界

- 忠于小说的部分：智子锁死基础物理、大低谷（20—55 年）、危机纪元 62 年舰队独立、
  三支舰队名称、恒星级战舰、水滴三十分钟摧毁两千艘、末日战役在 208 年。
- 推演部分：舰队辖区划分、具体编制与兵力数字、各司其职的五个办公室、档案编号、舰名与个人记述。

写作新页面时，请先读 `docs/page-spec.md`，它规定了页头/页脚样板、组件写法和每页必须覆盖的内容。

## 许可

- 站点原创文字与版式：CC BY-NC-SA 4.0（署名—非商业性使用—相同方式共享）。
- 《三体》相关名词与设定：版权归原作者及权利人所有，本站仅在爱好者创作范围内使用。
- 如需删除或更正任何内容，请通过站内联络方式说明。