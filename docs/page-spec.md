# 太阳系舰队 · 页面契约（docs/page-spec.md）

本文件是本站所有页面的共同规范。任何新增或修改页面的工作都必须先读完本文件，
并以 `zh/index.html` 作为唯一的版式基准（它已经完整实现了页头、抽屉、页脚与首屏）。

---

## 1. 世界观事实表

以下设定**已经确定**，所有页面必须与之一致，不得自行改动数字、名称或年份。
除本节所列内容以外，页面正文可以自由展开细节（例如某次演习的过程、某个基地的历史），
但**不得与本节冲突，也不得新增会与原著矛盾的重大设定**。

### 1.1 纪年（危机纪元）

| 纪年 | 事件 |
| --- | --- |
| 元年 | 联合国确认三体舰队正在驶来，各国仓促组建太空军；太空战争理论从零开始 |
| 2 年 | 智子抵达太阳系，人类基础物理研究被锁死 |
| 3 年 | 行星防御理事会（PDC）在联合国安理会架构下成立 |
| 8 年 | 面壁计划启动 |
| 20 年 | 大低谷开始：环境恶化、战乱、饥荒，全球人口锐减 |
| 55 年 | 大低谷结束，第二次启蒙运动与文艺复兴开始 |
| 62 年 | 各国太空军宣布独立，合并为亚洲、欧洲、北美三支舰队，统称太阳系舰队；舰队成为联合国成员 |
| 63 年 | 行星防御理事会改组为太阳系舰队联席会议 |
| 80 年 | 首批恒星级战舰服役；赤道太空电梯建成 |
| 120 年 | 在役恒星级战舰突破一千艘 |
| 180 年 | 三层环日防御圈成型；柯伊伯带前哨站投入使用 |
| 204 年 | **本站所处之年**（危机纪元 204 年，公元 2026 年对应本站时钟锚点） |
| 208 年（预计） | 末日战役：人类首次接触三体探测器，两千艘恒星级战舰被摧毁 |

### 1.2 机构

- **太阳系舰队联席会议**：名义上的最高指挥机构，由三支舰队统帅与成员国代表组成；
  只有协调功能，没有实际指挥权。下设：档案与公共关系处、舰队法务处、技术委员会、
  战略推演局、后勤总署。
- **行星防御理事会（PDC）**：联席会议前身，在联合国安理会架构下成立。
- 舰队**不是**军政府：其领土与主权范围都在太空中，很少干涉地球社会内部事务（联合国宪章规定）。

### 1.3 三支舰队

| 舰队 | 英文 | 防区 | 旗舰 | 恒星级战舰 | 舰员 |
| --- | --- | --- | --- | --- | --- |
| 亚洲舰队 | Asia Fleet | 地球轨道 · 拉格朗日点 · 小行星带内侧 | 「长江」号 | 712 艘 | 118 万 |
| 欧洲舰队 | European Fleet | 小行星带外侧 · 木星轨道 · 拉格朗日集群 | 「蓝色空间」号 | 689 艘 | 112 万 |
| 北美舰队 | North American Fleet | 木星外侧 · 土星轨道 · 柯伊伯带前哨 | 「青铜时代」号 | 466 艘 | 82 万 |

全舰队合计：在役恒星级战舰 **1 867 艘**，在役舰员 **312 万**，前沿基地与前哨站 **27 座**，
环日防御圈 **3 层**。舰队旗色：亚洲 `#7cd4ff`（冰蓝）、欧洲 `#f2a541`（琥珀）、北美 `#67d99b`（青绿）。

> 舰队名称只标记主要起源地；舰队本身与起源地已无隶属关系。每支舰队的实力相当于公元时代的一个超级大国。

### 1.4 徽标释义

主徽标以**太阳系轨道**为骨架：中心的恒星代表人类文明的核心，环绕的轨道代表行星际纵深，
轨道上的三个驻泊点代表三支舰队互为犄角，外侧的箭形指向太阳系之外——纪念所有离开地球的人。

### 1.5 舰船与武备

- **恒星级战舰**：全长约 2.4 km，编制舰员 1 800 人，无工质辐射驱动（核聚变），
  武备为高能激光阵列、电磁动能炮与核弹；常规最大加速度 15 g，深海状态下可达 120 g。
- **次声波氢弹**：以次声波共振杀死舰员而不破坏舰体，用于夺取完好战舰。
- **引力波天线**：引力波广播系统，是向宇宙广播坐标的威慑手段。
- **太空电梯**：赤道基座，危机纪元 80 年建成。
- **威胁：水滴**：强互作用力宇宙探测器，表面绝对光滑，人类现有武器对其无效；
  曾在三十分钟内击穿两千艘恒星级战舰。
- **威胁：智子**：被二维展开并蚀刻成电路的质子，锁死人类基础物理，同时全频段监听人类。

### 1.6 语气

舰队官方口吻：克制、精确、不煽情，像一份写给后世的档案。允许出现编号、条例、日期与统计数字。
**不要**写成宣传广告，也不要出现现代网络流行语。中文正文使用全角标点，数字与拉丁字母前后留半角空格。

---

## 2. 目录与 URL

```
index.html                      语言选择页（已存在，勿改）
zh/  en/  fr/                   三种语言，目录结构与 slug 完全一致
  index.html                    首页（已存在，勿改）
  development/index.html        形成
  government-organ/index.html   机关
  fleets/index.html             三大舰队
  emblem/index.html             徽标
  timeline/index.html           大事年表
  armament/index.html           舰船与武备
  contact/index.html            联系我们
  copyright/index.html          版权所有
  frequently-asked-questions/index.html  常见问题解答
  terms-of-use/index.html       使用条款
  sponsorship/index.html        赞助与支持
others/style.css                全站样式（勿改）
others/app.js                   全站脚本（勿改）
imgs/                           图片（勿新增）
```

**禁止**修改 `others/style.css`、`others/app.js`、根目录 `index.html`、以及任何语言的 `index.html`。
**禁止**新增图片、新增 CSS/JS 文件、引入任何外部字体或 CDN。

---

## 3. 路径前缀

| 页面位置 | 到站点根的相对前缀 | 示例 |
| --- | --- | --- |
| `zh/index.html` | `../` | `../imgs/x.png`、`../others/style.css` |
| `zh/development/index.html` | `../../` | `../../imgs/x.png`、`../../others/style.css` |

页面之间互相链接时，一律使用**相对于当前页所在目录**的路径，
例如 `zh/fleets/index.html` 链接到机关页写作 `../government-organ/index.html`，
链接到首页写作 `../index.html`。

图片路径固定写法（注意空格已编码）：

```html
<img src="../../imgs/sf-logo%20-%20white.png" alt="">
```

---

## 4. 页面骨架

### 4.1 `<head>`

```html
<!DOCTYPE html>
<html lang="zh-Hans">
	<head>
		<meta charset="UTF-8">
		<meta name="viewport" content="width=device-width, initial-scale=1.0">
		<meta name="theme-color" content="#06090e">
		<title>页面名 | 太阳系舰队</title>
		<meta name="description" content="一句话描述，40–80 字。">
		<meta property="og:type" content="article">
		<meta property="og:title" content="页面名 | 太阳系舰队">
		<meta property="og:description" content="同上。">
		<meta property="og:image" content="../../imgs/main1080p.png">
		<link rel="shortcut icon" href="../../favicon.ico">
		<link rel="stylesheet" href="../../others/style.css">
	</head>
```

`lang` 属性：中文页 `zh-Hans`，英文页 `en`，法文页 `fr`。
**页面内不写任何 `<style>`**：首屏与语言选择页的背景图、以及超宽屏的 4K 替换，都已写进 `others/style.css`
（`.hero__media` 与 `.landing__bg`），路径以样式表为基准，各层级页面通用。新增图片请一并加进样式表，不要复制到页面里。

### 4.2 页头（第二层页面 `zh/xxx/index.html` 版本）

```html
<body>
	<a class="skip-link" href="#main">跳到主要内容</a>

	<header class="site-head">
		<div class="wrap">
			<a class="brand" href="../index.html" aria-label="太阳系舰队首页">
				<img src="../../imgs/sf-logo%20-%20white.png" alt="" width="34" height="28">
				<span class="brand__text">
					<span class="brand__zh">太阳系舰队</span>
					<span class="brand__en">Solar Fleet</span>
				</span>
			</a>
			<nav class="site-nav" aria-label="主导航">
				<a href="../index.html">首页</a>
				<a href="../development/index.html">形成</a>
				<a href="../government-organ/index.html">机关</a>
				<a href="../fleets/index.html">三大舰队</a>
				<a href="../emblem/index.html">徽标</a>
				<a href="../timeline/index.html">年表</a>
				<a href="../armament/index.html">武备</a>
			</nav>
			<div class="lang" aria-label="语言切换">
				<a href="../index.html" aria-current="true" lang="zh-Hans" hreflang="zh-Hans">中</a>
				<a href="../../en/index.html" lang="en" hreflang="en">EN</a>
				<a href="../../fr/index.html" lang="fr" hreflang="fr">FR</a>
			</div>
			<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="drawer" aria-label="打开菜单">
				<span></span>
			</button>
		</div>
	</header>

	<div class="scrim"></div>
	<aside class="drawer" id="drawer" aria-hidden="true" aria-label="导航菜单">
		<div class="drawer__head">
			<span class="drawer__title">Navigation</span>
			<button class="drawer__close" type="button" aria-label="关闭菜单">×</button>
		</div>
		<nav aria-label="移动端主导航">
			<a href="../index.html">首页 <span>01</span></a>
			<a href="../development/index.html">形成 <span>02</span></a>
			<a href="../government-organ/index.html">机关 <span>03</span></a>
			<a href="../fleets/index.html">三大舰队 <span>04</span></a>
			<a href="../emblem/index.html">徽标 <span>05</span></a>
			<a href="../timeline/index.html">年表 <span>06</span></a>
			<a href="../armament/index.html">武备 <span>07</span></a>
		</nav>
		<p class="drawer__label">联络与法务</p>
		<nav aria-label="页脚导航">
			<a href="../contact/index.html">联系我们</a>
			<a href="../frequently-asked-questions/index.html">常见问题解答</a>
			<a href="../terms-of-use/index.html">使用条款</a>
			<a href="../copyright/index.html">版权所有</a>
			<a href="../sponsorship/index.html">赞助</a>
		</nav>
		<p class="drawer__label">Language</p>
		<div class="lang">
			<a href="../index.html" aria-current="true" lang="zh-Hans">中</a>
			<a href="../../en/index.html" lang="en">EN</a>
			<a href="../../fr/index.html" lang="fr">FR</a>
		</div>
	</aside>
```

**必须**给当前页面对应的导航项（桌面导航与抽屉各一处）加上 `aria-current="page"`，
并且语言切换中当前语言那一项加 `aria-current="true"`。

### 4.3 页脚

```html
	<footer class="site-foot">
		<div class="wrap">
			<div class="foot__main">
				<div class="foot__brand">
					<img src="../../imgs/sf-logo%20-%20white.png" alt="" width="40" height="33">
					<p>太阳系舰队 · 非官方设定站。本站以刘慈欣《三体》的世界观为骨架，除原著已述内容外，舰船、编制与纪年资料均为爱好者推演补写，不代表任何官方设定。</p>
				</div>
				<div class="foot__col">
					<h4>舰队档案</h4>
					<ul>
						<li><a href="../development/index.html">形成</a></li>
						<li><a href="../government-organ/index.html">机关</a></li>
						<li><a href="../fleets/index.html">三大舰队</a></li>
						<li><a href="../emblem/index.html">徽标</a></li>
						<li><a href="../timeline/index.html">大事年表</a></li>
						<li><a href="../armament/index.html">舰船武备</a></li>
					</ul>
				</div>
				<div class="foot__col">
					<h4>联络</h4>
					<ul>
						<li><a href="../contact/index.html">联系我们</a></li>
						<li><a href="../frequently-asked-questions/index.html">常见问题解答</a></li>
						<li><a href="../sponsorship/index.html">赞助与支持</a></li>
					</ul>
				</div>
				<div class="foot__col">
					<h4>法务</h4>
					<ul>
						<li><a href="../terms-of-use/index.html">使用条款</a></li>
						<li><a href="../copyright/index.html">版权所有</a></li>
					</ul>
				</div>
			</div>
			<div class="foot__bar">
				<span>© 危机纪元 204 年 · 太阳系舰队联席会议 档案与公共关系处</span>
				<span>非商业同人作品 · 由 <a href="https://XJLanghai.github.io/" target="_blank" rel="noopener noreferrer">螂海</a> 运营</span>
			</div>
		</div>
	</footer>

	<script src="../../others/app.js"></script>
</body>
```

---

## 5. 文章页版式（除首页外的 11 个页面都用这一套）

```html
<main id="main" class="doc">
	<div class="wrap">
		<header class="doc__head">
			<nav class="crumbs" aria-label="面包屑">
				<a href="../index.html">首页</a><span>/</span>
				<a href="../index.html">舰队档案</a><span>/</span>
				<span aria-current="page">形成</span>
			</nav>
			<h1 class="doc__title">形成<small>Origins of the Fleet</small></h1>
			<p class="doc__meta">
				<span>档案编号 <b>SF-ARC-01</b></span>
				<span>归档 <b>危机纪元 204 年 11 月</b></span>
				<span>密级 <b>公开</b></span>
			</p>
		</header>

		<div class="doc__layout">
			<aside class="toc" aria-label="本页目录">
				<p class="toc__title">Contents</p>
				<ol>
					<li><a href="#s1">一、空白</a></li>
					<li><a href="#s2">二、大低谷</a></li>
				</ol>
			</aside>

			<div class="prose">
				<p class="lede">开篇一段话，两到三行，定调。</p>

				<h2 id="s1">一、空白</h2>
				<p>正文……</p>

				<div class="note"><b>注</b>补充说明、档案按语。</div>

				<p class="pager">  ← 翻页用下面这一块，不要用 p
				...
			</div>
		</div>

		<nav class="pager" aria-label="上一篇与下一篇">
			<a href="../development/index.html"><span>上一篇</span><strong>形成</strong></a>
			<a href="../fleets/index.html"><span>下一篇</span><strong>三大舰队</strong></a>
		</nav>
	</div>
</main>
```

要点：

- `.toc` 里的每一条必须指向正文中真实存在的 `id`，标题用 `<h2 id="...">`；目录 3–6 条。
- 正文 `.prose` 中每个 `<h2>` 之前不需要空行处理，样式已自动加分隔线。
- 翻页 `.pager` 放在 `.wrap` 内、`.doc__layout` 之后；只有一页时用一个 `<a>` 即可（CSS 已处理跨列）。
- 正文长度：每个页面 **至少 4 个 `<h2>` 小节，正文合计 700–1400 个汉字**（英文 550–950 词，法文 550–950 词）。
  首页、法务类页面（版权、条款、联络）可略微向下放宽，但不低于 500 字；太短会显得空洞，太长会稀释重点。
- 正文可用元素：`p`、`h2`、`h3`、`ul`、`ol`、`blockquote`、`table`、`figure`、`.note`、`strong`、`em`、`code`。
- 表格只允许出现在需要罗列数据的地方（沿革、编制、参数），表头用 `<th>`，首列文字会自动高亮。
- 引用一律用 `<blockquote><p>……</p></blockquote>`，不写出处署名以外的花哨内容。

### 5.1 大事年表页专用

```html
<div class="timeline">
	<div class="tl">
		<div class="tl__when">危机纪元 元年<span>CRISIS ERA 1</span></div>
		<div class="tl__body">
			<h3>三体危机公开</h3>
			<p>……</p>
		</div>
	</div>
	<!-- 当前年份那一条加 tl--now，未来事件加 tl--future -->
</div>
```

### 5.2 武备页专用

```html
<div class="grid grid--2">
	<article class="card" id="stellar-class">
		<span class="chip chip--ours">舰队制式</span>
		<h3>恒星级战舰</h3>
		<p>一句话定位。</p>
		<dl class="spec">
			<dt>全长</dt><dd>约 2.4 km</dd>
			<dt>编制</dt><dd>1 800 人</dd>
		</dl>
		<span class="card__foot">威胁等级 / 部署情况</span>
	</article>
</div>
```

`chip` 变体：`chip--ours`（己方制式）、`chip--test`（试验/研制中）、`chip--threat`（敌方威胁）。

### 5.3 徽标页专用

```html
<div class="crest">
	<img src="../../imgs/sf-logo%20-%20white.png" alt="太阳系舰队徽标">
	<span class="crest__caption">Solar Fleet · Insignia</span>
</div>
```

### 5.4 常见问题页专用

```html
<details class="faq">
	<summary><span class="faq__q">Q01</span>问题是？</summary>
	<div class="faq__a"><p>回答……</p></div>
</details>
```

### 5.5 可在文章页使用的舰队时钟（可选）

如果页面需要显示实时时间，直接写占位文本，脚本会自动替换：

```html
<span data-fleet-full>危机纪元 204 年 01 月 01 日 00:00:00 UTC</span>
```

---

## 6. 各页内容要求

| slug | 中文标题 | 英文标题 | 法文标题 | 正文要点 |
| --- | --- | --- | --- | --- |
| development | 形成 | Origins | Origines | 危机纪元初年的理论空白；大低谷；舰队独立与三大舰队合并；主权与联合国宪章的关系；档案按语 |
| government-organ | 机关 | Command | Commandement | PDC 到联席会议的演化；联席会议的组成与职权边界；五个下设机构；三舰队统帅的实际权力 |
| fleets | 三大舰队 | The Three Fleets | Les trois flottes | 三支舰队逐个介绍（防区、旗舰、传统、兵力）；对比表；"名称只标记起源地"的说明；联合演习 |
| emblem | 徽标 | Emblem | Emblème | 徽标征选与定稿；构成要素逐条释义；色彩规范；舰徽与臂章；使用禁忌 |
| timeline | 大事年表 | Timeline | Chronologie | 元年第 1.1 节全部条目 + 少量补充；当前年份用 tl--now；208 年用 tl--future |
| armament | 舰船与武备 | Armaments | Armements | 恒星级战舰、次声波氢弹、引力波天线、太空电梯、深空监听阵列；威胁档案：水滴、智子；对比说明 |
| contact | 联系我们 | Contact | Contact | 档案与公共关系处、技术委员会、媒体与研究者联络；三个联络处（地球/木星/柯伊伯带）与联络方式；回应时限；**不设表单提交后端**，用 mailto 链接 |
| copyright | 版权所有 | Copyright | Droits d'auteur | 本站性质（非商业同人）；原著版权归属刘慈欣及版权方；站内原创文字与版式的授权方式（CC BY-NC-SA 4.0）；图片来源说明；侵权处理 |
| frequently-asked-questions | 常见问题解答 | FAQ | FAQ | 8–10 个问答：舰队是不是国家、为什么不招募、时间怎么算、资料可信度、能否转载、为什么有三语、为什么没有英文原名等 |
| terms-of-use | 使用条款 | Terms of Use | Conditions d'utilisation | 站点用途、可接受使用、禁止冒用舰队名义、外部链接、免责声明、条款变更 |
| sponsorship | 赞助与支持 | Sponsorship | Soutien | **明确：舰队不接受个人捐赠**（世界观内）；同时说明本站（同人项目）如何被支持：指出错、翻译、提供资料；不设收款渠道 |

> 「版权所有」「使用条款」两页同时要写清真实世界的事实：本站是非商业同人项目，
> 《三体》相关权利归刘慈欣及版权方所有，本站不主张任何官方地位。

---

## 7. 三语对照规则

- 三个语言的同一 slug 页面必须**结构完全一致**：相同的小节顺序、相同的表格列、相同的图片、
  相同的导航与页脚结构，只有文字和 `<html lang>` 不同。
- 语言切换链接：当前语言指向本页，其它语言指向**同 slug** 的对应页面。
- 英文页导航文案：Home / Origins / Command / Fleets / Emblem / Timeline / Armaments；
  页脚分栏：Archives / Contact / Legal；页脚条目：Contact us / FAQ / Terms of Use / Copyright / Sponsorship。
- 法文页导航文案：Accueil / Origines / Commandement / Flottes / Emblème / Chronologie / Armements；
  页脚分栏：Archives / Contact / Mentions légales；页脚条目：
  Nous contacter / FAQ / Conditions d'utilisation / Droits d'auteur / Soutien。
- 品牌区：英文页 `brand__zh` 写 `Solar Fleet`、`brand__en` 写 `Crisis Era 204`；
  法文页 `brand__zh` 写 `Flotte Solaire`、`brand__en` 写 `Ère de Crise 204`；
  中文页保持 `太阳系舰队` / `Solar Fleet`。
- 专有名词译法（必须统一）：
  - 太阳系舰队 = the Solar Fleet / la Flotte Solaire
  - 联席会议 = the Fleet Conference / la Conférence des Flottes
  - 行星防御理事会 = Planetary Defence Council (PDC) / le Conseil de défense planétaire (CDP)
  - 恒星级战舰 = stellar-class warship / le vaisseau de classe stellaire
  - 大低谷 = the Great Ravine / le Grand Ravin
  - 危机纪元 = Crisis Era / l'Ère de la Crise
  - 智子 = sophon / le sophon；水滴 = droplet / la goutte
  - 亚洲舰队 = Asia Fleet / la Flotte d'Asie；欧洲舰队 = European Fleet / la Flotte d'Europe；
    北美舰队 = North American Fleet / la Flotte d'Amérique du Nord
  - 深海状态 = deep-sea state / l'état grand fond
- 英法文本不要逐字硬译，用各自语言里档案文书的语气；数字、编号、单位与原版一致。

---

## 8. 硬性约束

1. 不修改 `others/style.css`、`others/app.js`、根 `index.html`、任何 `*/index.html`（首页）。
2. 不新增图片、字体、第三方脚本、CSS 文件；不引用 `http://` 资源。
3. 不使用内联 `style` 属性，除非是 `style="--fleet: #7cd4ff"` 这类变量覆盖或 `zh/index.html` 已有先例。
4. 所有 `<img>` 必须有 `alt`（装饰性图片用 `alt=""`）。
5. 页面必须通过 `file://` 直接双击打开也能正常工作：只用相对路径，不依赖服务器。
6. 不使用 `<table>` 做布局，不用 `<br>` 堆高度。
7. 中文正文用全角标点；数字与英文前后留空格（`恒星级战舰 712 艘`）。
8. 每页只引入一次 `others/app.js`，放在 `</body>` 前。
9. 缩进用 Tab，与 `zh/index.html` 保持一致。
10. 页面里不写注释式占位（如 `<!-- TODO -->`），交付即定稿。

---

## 9. 自检清单

- [ ] 所有 `href` 指向的文件真实存在（相对路径层级正确）
- [ ] 当前页面在桌面导航、抽屉导航两处都带 `aria-current="page"`
- [ ] 语言切换三个链接指向同一 slug 的三种语言版本
- [ ] `<title>`、`description`、`og:*` 已填写
- [ ] `.toc` 的每个锚点都能在正文找到对应 `id`
- [ ] 正文至少 4 个 `<h2>` 小节，篇幅达标
- [ ] 页脚链接与页头一致
- [ ] 没有引用 style.css / app.js 之外的文件