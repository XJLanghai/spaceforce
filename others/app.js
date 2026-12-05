/* ==========================================================================
   太阳系舰队 · 全站脚本（原生 JS，无依赖）
   --------------------------------------------------------------------------
   1. 纪元钟   2. 语言选择页打字效果   3. 页头与移动端抽屉
   4. 滚动揭示   5. 目录高亮   6. 回到顶部
   全部功能在无脚本时都能优雅退化：内容照常可读，时间显示为静态占位文本。
   ========================================================================== */
(function () {
	"use strict";

	var docEl = document.documentElement;
	docEl.classList.add("js");

	var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

	/* ---------------------------------------------------------------- 1 纪元钟 */
	/* 本站时钟锚定于危机纪元 204 年 1 月 1 日（协调世界时），之后随真实时间推进。
	   末日战役（首次接触三体探测器）预计发生在危机纪元 208 年。 */
	var EPOCH_UTC = Date.UTC(2026, 0, 1);
	var EPOCH_YEAR = 204;
	var EPOCH_CAL_YEAR = 2026;
	var CONTACT_UTC = Date.UTC(2030, 0, 1);

	/* 与页面语言一致的日期/倒计时文案（中 / 英 / 法） */
	var L10N = {
		zh: {
			months: ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12"],
			date: function (m, d) {
				return pad2(m) + " 月 " + pad2(d) + " 日";
			},
			full: function (y, date, time) {
				return "危机纪元 " + y + " 年 " + date + " " + time + " UTC";
			},
			countdown: function (y, d) {
				return y + " 年 " + pad2(d) + " 天";
			},
			ended: "已中止"
		},
		en: {
			months: ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"],
			date: function (m, d) {
				return pad2(d) + " " + L10N.en.months[m - 1];
			},
			full: function (y, date, time) {
				return "Crisis Era " + y + " · " + date + " · " + time + " UTC";
			},
			countdown: function (y, d) {
				return y + " y " + pad2(d) + " d";
			},
			ended: "ABORTED"
		},
		fr: {
			months: ["JANV", "FÉVR", "MARS", "AVR", "MAI", "JUIN", "JUIL", "AOÛT", "SEPT", "OCT", "NOV", "DÉC"],
			date: function (m, d) {
				return pad2(d) + " " + L10N.fr.months[m - 1];
			},
			full: function (y, date, time) {
				return "Ère de Crise " + y + " · " + date + " · " + time + " UTC";
			},
			countdown: function (y, d) {
				return y + " a " + pad2(d) + " j";
			},
			ended: "INTERROMPU"
		}
	};

	var langKey = (document.documentElement.lang || "en").toLowerCase().slice(0, 2);
	var T = L10N[langKey] || L10N.en;

	function pad2(n) {
		return n < 10 ? "0" + n : String(n);
	}

	function fleetYear(date) {
		return EPOCH_YEAR + (date.getUTCFullYear() - EPOCH_CAL_YEAR);
	}

	function formatCountdown(ms) {
		if (ms <= 0) {
			return { value: T.ended, days: 0 };
		}
		var days = Math.floor(ms / 86400000);
		var years = Math.floor(days / 365.2425);
		var rest = Math.round((days / 365.2425 - years) * 365.2425);
		if (rest >= 365) {
			years += 1;
			rest = 0;
		}
		return {
			value: T.countdown(years, rest),
			days: days
		};
	}

	function startClock() {
		var nodes = {
			year: document.querySelectorAll("[data-fleet-year]"),
			date: document.querySelectorAll("[data-fleet-date]"),
			time: document.querySelectorAll("[data-fleet-time]"),
			full: document.querySelectorAll("[data-fleet-full]"),
			utc: document.querySelectorAll("[data-utc-iso]"),
			countdown: document.querySelectorAll("[data-countdown]"),
			days: document.querySelectorAll("[data-countdown-days]"),
			progress: document.querySelectorAll("[data-year-progress]")
		};

		var hasClock = nodes.year.length || nodes.time.length || nodes.countdown.length;
		if (!hasClock) {
			return;
		}

		var lastDayStamp = -1;

		function tick(force) {
			var now = new Date();
			var t = now.getTime();
			var y = fleetYear(now);
			var month = now.getUTCMonth() + 1;
			var day = now.getUTCDate();
			var stamp = y * 1000 + month * 40 + day;

			/* 每秒更新的部分 */
			var timeText = pad2(now.getUTCHours()) + ":" + pad2(now.getUTCMinutes()) + ":" + pad2(now.getUTCSeconds());
			nodes.time.forEach(function (el) {
				el.textContent = timeText;
			});
			nodes.utc.forEach(function (el) {
				el.textContent = now.toISOString().replace(".000", "");
			});

			var cd = formatCountdown(CONTACT_UTC - t);
			nodes.countdown.forEach(function (el) {
				el.textContent = cd.value;
			});
			nodes.days.forEach(function (el) {
				el.textContent = String(cd.days);
			});

			/* 每天才需要重算的部分 */
			if (stamp === lastDayStamp && !force) {
				return;
			}
			lastDayStamp = stamp;

			var dateText = T.date(month, day);
			var fullText = T.full(y, dateText, timeText);

			nodes.year.forEach(function (el) {
				el.textContent = String(y);
			});
			nodes.date.forEach(function (el) {
				el.textContent = dateText;
			});
			nodes.full.forEach(function (el) {
				el.textContent = fullText;
			});

			/* 当年已过去的比例 */
			var yearStart = Date.UTC(now.getUTCFullYear(), 0, 1);
			var yearEnd = Date.UTC(now.getUTCFullYear() + 1, 0, 1);
			var ratio = (t - yearStart) / (yearEnd - yearStart);
			nodes.progress.forEach(function (el) {
				el.style.width = (Math.min(1, Math.max(0, ratio)) * 100).toFixed(2) + "%";
			});
		}

		tick(true);
		window.setInterval(tick, 1000);
		document.addEventListener("visibilitychange", function () {
			if (!document.hidden) {
				tick(true);
			}
		});
	}

	/* ------------------------------------------------------- 2 语言选择页打字 */
	function startTyping() {
		var el = document.querySelector("[data-type]");
		if (!el) {
			return;
		}

		var raw = el.getAttribute("data-type") || "";
		var lines = raw.split("|").map(function (s) {
			return s.trim();
		}).filter(Boolean);
		if (!lines.length) {
			return;
		}

		el.innerHTML = "";

		var lineEls = lines.map(function (text, index) {
			var node = document.createElement(index === lines.length - 1 ? "em" : "span");
			node.setAttribute("data-line", String(index));
			el.appendChild(node);
			if (index < lines.length - 1) {
				el.appendChild(document.createElement("br"));
			}
			return node;
		});

		var caret = document.createElement("span");
		caret.className = "caret";
		caret.setAttribute("aria-hidden", "true");
		el.appendChild(caret);

		if (reducedMotion) {
			lineEls.forEach(function (node, i) {
				node.textContent = lines[i];
			});
			return;
		}

		var lineIndex = 0;
		var charIndex = 0;

		function step() {
			if (lineIndex >= lines.length) {
				caret.style.animationIterationCount = "infinite";
				return;
			}
			var text = lines[lineIndex];
			charIndex += 1;
			lineEls[lineIndex].textContent = text.slice(0, charIndex);

			if (charIndex >= text.length) {
				lineIndex += 1;
				charIndex = 0;
				window.setTimeout(step, 520);
				return;
			}
			window.setTimeout(step, 34 + Math.random() * 34);
		}

		window.setTimeout(step, 420);
	}

	/* ------------------------------------------------------ 3 页头与移动端抽屉 */
	function startHeader() {
		var head = document.querySelector(".site-head");
		var toggle = document.querySelector(".nav-toggle");
		var drawer = document.querySelector(".drawer");
		var scrim = document.querySelector(".scrim");

		if (head) {
			var onScroll = function () {
				head.classList.toggle("is-solid", window.scrollY > 8);
			};
			onScroll();
			window.addEventListener("scroll", onScroll, { passive: true });
		}

		if (!toggle || !drawer || !scrim) {
			return;
		}

		var lastFocus = null;

		function close() {
			drawer.classList.remove("is-open");
			scrim.classList.remove("is-open");
			toggle.setAttribute("aria-expanded", "false");
			document.body.style.overflow = "";
			drawer.setAttribute("aria-hidden", "true");
			if (lastFocus) {
				lastFocus.focus();
			}
		}

		function open() {
			lastFocus = document.activeElement;
			drawer.classList.add("is-open");
			scrim.classList.add("is-open");
			toggle.setAttribute("aria-expanded", "true");
			document.body.style.overflow = "hidden";
			drawer.setAttribute("aria-hidden", "false");
			var first = drawer.querySelector("a, button");
			if (first) {
				first.focus();
			}
		}

		toggle.addEventListener("click", function () {
			if (drawer.classList.contains("is-open")) {
				close();
			} else {
				open();
			}
		});

		scrim.addEventListener("click", close);

		drawer.addEventListener("click", function (event) {
			if (event.target.closest("a[href]")) {
				close();
			}
		});

		document.addEventListener("keydown", function (event) {
			if (event.key === "Escape" && drawer.classList.contains("is-open")) {
				close();
			}
		});
	}

	/* ------------------------------------------------------------- 4 滚动揭示 */
	function startReveal() {
		var items = document.querySelectorAll(".reveal");
		if (!items.length) {
			return;
		}

		if (!("IntersectionObserver" in window) || reducedMotion) {
			items.forEach(function (el) {
				el.classList.add("is-in");
			});
			return;
		}

		var io = new IntersectionObserver(function (entries) {
			entries.forEach(function (entry) {
				if (entry.isIntersecting) {
					entry.target.classList.add("is-in");
					io.unobserve(entry.target);
				}
			});
		}, { rootMargin: "0px 0px -10% 0px", threshold: 0.06 });

		items.forEach(function (el) {
			io.observe(el);
		});
	}

	/* ------------------------------------------------------------- 5 目录高亮 */
	function startToc() {
		var links = Array.prototype.slice.call(document.querySelectorAll(".toc a[href^='#']"));
		if (!links.length || !("IntersectionObserver" in window)) {
			return;
		}

		var idMap = {};
		var headings = [];

		links.forEach(function (link) {
			var id = link.getAttribute("href").slice(1);
			var target = document.getElementById(id);
			if (target) {
				idMap[id] = link;
				headings.push(target);
			}
		});

		if (!headings.length) {
			return;
		}

		var current = null;

		var io = new IntersectionObserver(function (entries) {
			entries.forEach(function (entry) {
				if (!entry.isIntersecting) {
					return;
				}
				var link = idMap[entry.target.id];
				if (!link || link === current) {
					return;
				}
				if (current) {
					current.classList.remove("is-active");
					current.removeAttribute("aria-current");
				}
				link.classList.add("is-active");
				link.setAttribute("aria-current", "true");
				current = link;
			});
		}, { rootMargin: "-15% 0px -70% 0px", threshold: 0 });

		headings.forEach(function (h) {
			io.observe(h);
		});
	}

	/* ------------------------------------------------------------- 6 回到顶部 */
	var TO_TOP_LABEL = {
		zh: "回到顶部",
		en: "Back to top",
		fr: "Retour en haut"
	};

	function startToTop() {
		if (document.body.classList.contains("landing")) {
			return;
		}

		var btn = document.createElement("button");
		btn.type = "button";
		btn.className = "to-top";
		btn.setAttribute("aria-label", TO_TOP_LABEL[langKey] || TO_TOP_LABEL.en);
		btn.innerHTML = "↑";
		document.body.appendChild(btn);

		btn.addEventListener("click", function () {
			window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
		});

		var onScroll = function () {
			btn.classList.toggle("is-in", window.scrollY > 700);
		};

		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
	}

	function boot() {
		startClock();
		startTyping();
		startHeader();
		startReveal();
		startToc();
		startToTop();
	}

	if (document.readyState === "loading") {
		document.addEventListener("DOMContentLoaded", boot);
	} else {
		boot();
	}
})();