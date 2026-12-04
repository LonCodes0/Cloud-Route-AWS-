/* Cloud Route: behaviour */
(function () {
  "use strict";
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const store = {
    get(k, d) { try { const v = localStorage.getItem("cr." + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("cr." + k, JSON.stringify(v)); } catch (e) { /* storage unavailable */ } }
  };

  let lang = store.get("lang", (navigator.language || "").toLowerCase().indexOf("ar") === 0 ? "ar" : "en");
  let lens = store.get("lens", "biz");
  const byId = {}; LESSONS.forEach(l => { byId[l.id] = l; });
  let done = new Set(store.get("done", []).filter(id => byId[id]));
  const answers = {};

  const t = x => x == null ? "" : Array.isArray(x) ? (lang === "ar" && x[1] != null ? x[1] : x[0]) : String(x);
  const u = k => t(UI[k]);
  const fmt = (s, v) => s.replace(/\{(\w+)\}/g, (m, k) => (v[k] != null ? v[k] : m));
  const num = n => Number(n).toLocaleString("en-US");
  const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  const seeded = (n, seed) => Array.from({ length: n }, (_, i) => i).sort((a, b) => hash(seed + ":" + a) - hash(seed + ":" + b));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  const arCount = (n, one, two, few, many) => n === 1 ? one : n === 2 ? two : (n >= 3 && n <= 10) ? n + " " + few : n + " " + many;
  const minText = n => lang === "ar" ? arCount(n, "دقيقة", "دقيقتان", "دقائق", "دقيقة") : n + " min";
  const modMeta = (n, m) => lang === "ar" ? arCount(n, "درس واحد", "درسان", "دروس", "درساً") + "، حوالي " + minText(m) : n + " lessons, about " + m + " min";
  const modDone = (d, n) => lang === "ar" ? "خلّصت " + d + " من " + n : d + " of " + n + " finished";

  const byMod = {}; MODULES.forEach(m => { byMod[m.n] = LESSONS.filter(l => l.m === m.n); });
  const saveDone = () => store.set("done", Array.from(done));

  /* ---------------- language ---------------- */
  function applyLang() {
    const h = document.documentElement;
    h.lang = lang; h.dir = lang === "ar" ? "rtl" : "ltr";
    $("#brand-name").textContent = u("brand");
    $("#nav-route").textContent = u("navRoute");
    $("#nav-extras").textContent = u("navExtras");
    const b = $("#lang-btn"); b.textContent = u("langSwitch"); b.setAttribute("lang", lang === "ar" ? "en" : "ar"); b.setAttribute("aria-label", u("langLabel"));
    $("#foot-1").textContent = u("footer1"); $("#foot-2").textContent = u("footer2");
  }
  $("#lang-btn").addEventListener("click", () => { lang = lang === "ar" ? "en" : "ar"; store.set("lang", lang); applyLang(); route(true); });

  /* ---------------- home ---------------- */
  function nextLesson() { return LESSONS.find(l => !done.has(l.id)) || null; }
  function home() {
    const nx = nextLesson(), last = byId[store.get("last", "")];
    const target = done.size === 0 ? LESSONS[0] : (nx || null);
    const cta = done.size === 0 ? `<a class="btn primary" href="#l-${LESSONS[0].id}">${u("start")}</a>`
      : target ? `<a class="btn primary" href="#l-${target.id}">${fmt(u("cont"), { t: t(target.t) })}</a>`
      : `<a class="btn primary" href="#extras-mock">${u("allDone")}</a>`;
    const bar = MODULES.map(m => {
      const ls = byMod[m.n], d = ls.filter(l => done.has(l.id)).length;
      return `<span class="seg-m" style="--mc:var(--m${m.n});flex:${ls.length}"><i style="width:${d / ls.length * 100}%"></i></span>`;
    }).join("");
    const map = MODULES.map(m => {
      const ls = byMod[m.n], d = ls.filter(l => done.has(l.id)).length, mins = ls.reduce((s, l) => s + l.min, 0);
      return `<section class="line" style="--mc:var(--m${m.n})" aria-labelledby="mod-${m.n}">
        <header class="line-head"><span class="badge" aria-hidden="true">${m.n}</span>
          <div><h3 id="mod-${m.n}">${t(m.t)}</h3><p>${modMeta(ls.length, mins)}${d ? `<span class="sep"></span>${modDone(d, ls.length)}` : ""}</p></div></header>
        <ol class="stops">${ls.map(l => `<li class="${done.has(l.id) ? "done" : ""}${nx && nx.id === l.id ? " next" : ""}">
          <a href="#l-${l.id}"><span class="dot" aria-hidden="true"></span><span class="nm">${t(l.t)}</span><span class="mn">${minText(l.min)}</span></a></li>`).join("")}</ol>
        <a class="review" href="#review-${m.n}">${u("review")}</a>
      </section>`;
    }).join("");
    return `<section class="intro wrap">
        <h1>${u("homeTitle")}</h1>
        <p class="lede">${fmt(u("homeLede"), { n: LESSONS.length })}</p>
        <div class="intro-act">${cta}</div>
        <div class="progress"><div class="pbar" role="img" aria-label="${fmt(u("progress"), { d: done.size, n: LESSONS.length })}">${bar}</div>
          <p>${fmt(u("progress"), { d: done.size, n: LESSONS.length })}</p></div>
      </section>
      <section class="map-sec wrap" aria-labelledby="route-h">
        <h2 id="route-h">${u("routeH")}</h2><p class="sub">${u("routeP")}</p>
        <div class="map">${map}</div>
      </section>`;
  }

  /* ---------------- lesson ---------------- */
  function lessonView(id) {
    const L = byId[id]; if (!L) return home();
    store.set("last", id);
    const list = byMod[L.m], idx = list.indexOf(L), gi = LESSONS.indexOf(L);
    const prev = LESSONS[gi - 1], next = LESSONS[gi + 1], lastInMod = idx === list.length - 1;
    const strip = `<div class="strip" style="--mc:var(--m${L.m})"><div class="wrap strip-in">
        <a class="strip-mod" href="#route"><span class="badge" aria-hidden="true">${L.m}</span><span>${t(MODULES[L.m - 1].t)}</span></a>
        <ol class="strip-stops" aria-label="${t(MODULES[L.m - 1].t)}">${list.map((x, i) => `<li class="${x === L ? "here" : ""}${done.has(x.id) ? " done" : ""}" data-lid="${x.id}">
          <a href="#l-${x.id}" aria-label="${i + 1}. ${t(x.t)}"${x === L ? ` aria-current="page"` : ""}>${i + 1}</a></li>`).join("")}</ol>
      </div></div>`;
    const words = L.words && L.words.length ? `<section class="words"><h2>${u("words")}</h2><dl>${L.words.map(w => `<div><dt>${t(w[0])}</dt><dd>${t(w[1])}</dd></div>`).join("")}</dl></section>` : "";
    const exam = L.exam ? `<p class="exam"><span class="exam-tag">${u("onExam")}</span> ${t(L.exam)}</p>` : "";
    const pager = `<nav class="pager" aria-label="${u("next")}">
        ${prev ? `<a class="btn" href="#l-${prev.id}">${u("prev")}</a>` : `<a class="btn" href="#route">${u("backRoute")}</a>`}
        <span class="grow"></span>
        ${lastInMod ? `<a class="btn" href="#review-${L.m}">${u("review")}</a>` : ""}
        ${next ? `<a class="btn primary" href="#l-${next.id}">${next.m !== L.m ? fmt(u("nextMod"), { m: next.m }) : u("next")}</a>` : `<a class="btn primary" href="#extras-mock">${u("exMock")}</a>`}
      </nav>`;
    return strip + `<article class="lesson wrap" style="--mc:var(--m${L.m})">
      <header class="l-head"><p class="pos">${fmt(u("lessonOf"), { i: idx + 1, n: list.length })}</p>
        <h1>${t(L.t)}</h1>
        <p class="meta"><span>${minText(L.min)}</span><span>${L.d ? fmt(u("feeds"), { d: L.d, n: t(DOMAINS[L.d].t) }) : u("notOnExam")}</span></p></header>
      <p class="idea">${t(L.idea)}</p>
      <section class="ex"><h2>${fmt(u("exFrom"), { f: t(L.ex.f) })}</h2><p>${t(L.ex.x)}</p></section>
      <section class="try"><h2>${u("tryIt")}</h2><div class="fig" id="fig"></div></section>
      <section class="lensbox"><div class="tabs" role="tablist" aria-label="${u("viewBiz")} / ${u("viewTech")}">
          <button type="button" role="tab" id="tab-biz" aria-selected="${lens === "biz"}" aria-controls="lens-p" data-lens="biz">${u("viewBiz")}</button>
          <button type="button" role="tab" id="tab-tech" aria-selected="${lens === "tech"}" aria-controls="lens-p" data-lens="tech">${u("viewTech")}</button></div>
        <p id="lens-p" role="tabpanel" aria-labelledby="tab-${lens}">${t(lens === "biz" ? L.biz : L.tech)}</p></section>
      ${words}${exam}
      <section class="check"><h2>${u("check")}</h2><div id="check"></div></section>
      ${pager}
    </article>`;
  }
  function wireLesson(id) {
    const L = byId[id];
    const fig = $("#fig"); if (fig && FIG[L.fig.type]) FIG[L.fig.type](fig, L.fig, L);
    $$(".lensbox [data-lens]").forEach(b => b.addEventListener("click", () => {
      lens = b.dataset.lens; store.set("lens", lens);
      $$(".lensbox [data-lens]").forEach(x => x.setAttribute("aria-selected", String(x.dataset.lens === lens)));
      const p = $("#lens-p"); p.textContent = t(lens === "biz" ? L.biz : L.tech); p.setAttribute("aria-labelledby", "tab-" + lens);
    }));
    $(".lensbox .tabs").addEventListener("keydown", e => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      const other = $(`.lensbox [data-lens="${lens === "biz" ? "tech" : "biz"}"]`); other.click(); other.focus();
    });
    drawCheck(L);
  }

  function drawCheck(L, focusSel) {
    const box = $("#check"); if (!box) return;
    const a = answers[L.id] || (answers[L.id] = {});
    box.innerHTML = `<ol class="qs">${L.q.map((q, qi) => {
      const ord = seeded(q.o.length, L.id + "." + qi), pick = a[qi], ans = pick != null;
      return `<li class="q"><p class="q-text" id="q-${qi}">${t(q.q)}</p>
        <div class="opts" role="group" aria-labelledby="q-${qi}">${ord.map(oi => {
          const cls = ans ? (oi === 0 ? " right" : oi === pick ? " wrong" : "") : "";
          return `<button type="button" class="opt${cls}" data-q="${qi}" data-o="${oi}"${ans ? " disabled" : ""}>${t(q.o[oi])}</button>`;
        }).join("")}</div>
        ${ans ? `<p class="fb ${pick === 0 ? "good" : "bad"}" aria-live="polite"><strong>${pick === 0 ? u("correct") : u("wrong")}</strong> ${t(q.w)}</p>` : ""}</li>`;
    }).join("")}</ol>
    ${done.has(L.id) ? `<p class="done-note">${u("checkDone")} <button type="button" class="link" data-undo>${u("markUndo")}</button></p>`
      : `<p class="done-note quiet"><button type="button" class="link" data-mark>${u("markDone")}</button></p>`}`;
    if (focusSel) { const f = $(focusSel, box); if (f) f.focus(); }
  }
  document.addEventListener("click", e => {
    const box = e.target.closest("#check"); if (!box) return;
    const id = (location.hash.match(/^#l-(.+)$/) || [])[1], L = byId[id]; if (!L) return;
    const o = e.target.closest("[data-o]");
    if (o) {
      const qi = +o.dataset.q; answers[L.id][qi] = +o.dataset.o;
      const finished = L.q.every((_, i) => answers[L.id][i] != null);
      if (finished && !done.has(L.id)) { done.add(L.id); saveDone(); markStrip(L.id); }
      drawCheck(L, `.q:nth-child(${qi + 1}) .fb`);
      const fb = $(`.q:nth-child(${qi + 1}) .fb`, box); if (fb) { fb.setAttribute("tabindex", "-1"); fb.focus(); }
      return;
    }
    if (e.target.closest("[data-mark]")) { done.add(L.id); saveDone(); markStrip(L.id); drawCheck(L, "[data-undo]"); }
    if (e.target.closest("[data-undo]")) { done.delete(L.id); saveDone(); const li = $(`.strip-stops li[data-lid="${L.id}"]`); if (li) li.classList.remove("done", "pop"); drawCheck(L, "[data-mark]"); }
  });
  function markStrip(id) { const li = $(`.strip-stops li[data-lid="${id}"]`); if (li) { li.classList.add("done", "pop"); } }

  /* ---------------- figures ---------------- */
  const svgText = (x, y, s, cls, anchor) => `<text x="${x}" y="${y}" class="${cls || "lbl"}"${anchor ? ` text-anchor="${anchor}"` : ""}>${s}</text>`;

  const FIG = {
    pick(el, f) {
      let i = 0;
      const chip = (it, j) => `<button type="button" class="chip${j === i ? " on" : ""}" data-i="${j}" aria-pressed="${j === i}">${f.seq ? `<span class="n">${j + 1}</span>` : ""}${t(it.l)}</button>`;
      const draw = focus => {
        const it = f.items[i];
        const chips = f.split
          ? `<div class="halves"><div><p class="half-lab">${t(f.split[0])}</p><div class="chips">${f.items.slice(0, 3).map((x, j) => chip(x, j)).join("")}</div></div>
             <div><p class="half-lab">${t(f.split[1])}</p><div class="chips">${f.items.slice(3).map((x, j) => chip(x, j + 3)).join("")}</div></div></div>`
          : `<div class="chips${f.seq ? " seq" : ""}">${f.items.map(chip).join("")}</div>`;
        el.innerHTML = `${f.prompt ? `<p class="fig-q">${t(f.prompt)}</p>` : ""}${chips}
          <div class="detail" aria-live="polite"><h3>${t(it.h || it.l)}</h3><p>${t(it.b)}</p></div>${f.foot ? f.foot() : ""}`;
        if (focus) { const b = $(`.chip[data-i="${i}"]`, el); if (b) b.focus(); }
      };
      el.onclick = e => { const b = e.target.closest(".chip"); if (b) { i = +b.dataset.i; draw(true); } };
      draw(false);
    },

    match(el, f) {
      const n = f.items.length; let picks = new Array(n).fill(null), cur = 0;
      const opts = it => it.opts || f.opts;
      const draw = focusSel => {
        const score = picks.filter((p, k) => p === f.items[k].a).length, all = picks.every(p => p != null);
        if (cur >= n) {
          el.innerHTML = `<p class="fig-q">${fmt(u("matchScore"), { s: score, n })}</p>
            <ol class="match-sum">${f.items.map((it, k) => `<li class="${picks[k] === it.a ? "ok" : "no"}"><span>${t(it.q)}</span><b>${t(opts(it)[it.a])}</b></li>`).join("")}</ol>
            <div class="row"><button type="button" class="btn" data-again>${u("again")}</button></div>`;
          if (focusSel) { const x = $(focusSel, el); if (x) x.focus(); }
          return;
        }
        const it = f.items[cur], p = picks[cur], ans = p != null;
        el.innerHTML = `<p class="fig-q">${t(f.prompt)}</p>
          <div class="pips" aria-hidden="true">${f.items.map((x, k) => `<span class="${k === cur ? "cur" : ""}${picks[k] == null ? "" : picks[k] === x.a ? " ok" : " no"}"></span>`).join("")}</div>
          <p class="m-count">${fmt(u("stepOf"), { i: cur + 1, n })}</p>
          <p class="m-q" id="mq">${t(it.q)}</p>
          <div class="chips m-opts" role="group" aria-labelledby="mq">${opts(it).map((o, k) => {
            const cls = ans ? (k === it.a ? " right" : k === p ? " wrong" : "") : "";
            return `<button type="button" class="chip${cls}" data-k="${k}"${ans ? " disabled" : ""}>${t(o)}</button>`;
          }).join("")}</div>
          ${ans ? `<p class="fb ${p === it.a ? "good" : "bad"}" aria-live="polite"><strong>${p === it.a ? u("correct") : u("wrong")}</strong> ${t(it.why)}</p>
            <div class="row"><button type="button" class="btn primary" data-nx>${cur + 1 < n ? u("stepNext") : fmt(u("matchScore"), { s: score, n })}</button></div>` : ""}`;
        if (focusSel) { const x = $(focusSel, el); if (x) x.focus(); }
      };
      el.onclick = e => {
        const k = e.target.closest("[data-k]");
        if (k && picks[cur] == null) { picks[cur] = +k.dataset.k; draw("[data-nx]"); return; }
        if (e.target.closest("[data-nx]")) { cur++; draw(cur >= n ? "[data-again]" : ".m-opts .chip"); return; }
        if (e.target.closest("[data-again]")) { picks = new Array(n).fill(null); cur = 0; draw(".m-opts .chip"); }
      };
      draw();
    },

    toggle(el, f) {
      let s = 0;
      const draw = focus => {
        const st = f.states[s];
        el.innerHTML = `<div class="seg" role="group">${f.states.map((x, k) => `<button type="button" data-s="${k}" aria-pressed="${k === s}">${t(x.l)}</button>`).join("")}</div>
          <div class="tbl"><table><thead><tr>${f.cols.map(c => `<th scope="col">${t(c)}</th>`).join("")}</tr></thead>
          <tbody>${st.rows.map(r => `<tr>${r.map((c, k) => k === 0 ? `<th scope="row">${t(c)}</th>` : `<td>${t(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
          <p class="fig-cap">${t(st.cap)}</p>`;
        if (focus) $(`[data-s="${s}"]`, el).focus();
      };
      el.onclick = e => { const b = e.target.closest("[data-s]"); if (b) { s = +b.dataset.s; draw(true); } };
      draw();
    },

    stack(el, f) {
      let s = 0;
      const draw = focus => {
        const st = f.states[s], mine = st.own.filter(Boolean).length;
        el.innerHTML = `<div class="seg" role="group">${f.states.map((x, k) => `<button type="button" data-s="${k}" aria-pressed="${k === s}">${t(x.l)}</button>`).join("")}</div>
          <p class="fig-q">${t(st.cap)}</p>
          <ol class="stack">${f.rows.map((r, k) => `<li class="${st.own[k] ? "you" : "them"}"><span>${t(r)}</span><b>${st.own[k] ? t(f.you) : t(f.them)}</b></li>`).join("")}</ol>
          <p class="fig-cap">${lang === "ar" ? `عليك ${mine} من ${f.rows.length} طبقات.` : `You own ${mine} of ${f.rows.length} layers.`}</p>`;
        if (focus) $(`[data-s="${s}"]`, el).focus();
      };
      el.onclick = e => { const b = e.target.closest("[data-s]"); if (b) { s = +b.dataset.s; draw(true); } };
      draw();
    },

    route(el, f) {
      let i = 0; const n = f.steps.length;
      const draw = focus => {
        el.innerHTML = `<ol class="vroute">${f.steps.map((st, k) => `<li class="${k < i ? "past" : k === i ? "cur" : ""}">
            <button type="button" class="vstop" data-k="${k}" aria-current="${k === i ? "step" : "false"}"><span class="dot" aria-hidden="true"></span><span class="nm">${t(st.l)}</span></button>
            ${k === i ? `<p class="vtext" aria-live="polite">${t(st.b)}</p>` : ""}</li>`).join("")}</ol>
          <div class="row"><button type="button" class="btn" data-d="-1"${i === 0 ? " disabled" : ""}>${u("stepPrev")}</button>
            <span class="m-count">${fmt(u("stepOf"), { i: i + 1, n })}</span>
            <button type="button" class="btn primary" data-d="1"${i === n - 1 ? " disabled" : ""}>${u("stepNext")}</button></div>`;
        if (focus) { const x = $(focus, el); if (x && !x.disabled) x.focus(); else { const y = $(`[data-k="${i}"]`, el); if (y) y.focus(); } }
      };
      el.onclick = e => {
        const k = e.target.closest("[data-k]"); if (k) { i = +k.dataset.k; draw(`[data-k="${i}"]`); return; }
        const d = e.target.closest("[data-d]"); if (d) { i = Math.max(0, Math.min(n - 1, i + +d.dataset.d)); draw(`[data-d="${d.dataset.d}"]`); }
      };
      draw();
    },

    capacity(el) {
      let mode = "own";
      const d = [30, 34, 40, 38, 46, 52, 48, 58, 66, 60, 72, 80, 74, 86, 96, 90, 78, 70, 64, 56, 60, 52, 46, 42];
      const W = 640, H = 250, x0 = 40, x1 = W - 16, yb = H - 30;
      const px = i => x0 + i * (x1 - x0) / (d.length - 1), py = v => yb - v * 1.9;
      const path = a => a.map((v, i) => (i ? "L" : "M") + px(i).toFixed(1) + " " + py(v).toFixed(1)).join(" ");
      const area = a => path(a) + ` L${x1} ${yb} L${x0} ${yb} Z`;
      const T = {
        own: ["Own data centre", "مركز بياناتك"], cloud: ["Cloud", "السحابة"], servers: ["servers", "الخوادم"], year: ["one year", "سنة"],
        bought: ["capacity you bought", "السعة اللي اشتريتها"], short: ["demand you could not serve", "طلب ما قدرت تخدمه"], idle: ["paid for, idle", "مدفوع وعاطل"],
        used: ["what customers used", "اللي استخدمه العملاء"], follows: ["capacity follows demand", "السعة تتبع الطلب"],
        capOwn: ["You forecast, buy and wait. Capacity moves in big steps, so you pay for idle servers most of the year and still run short at the peak.", "تتوقع وتشتري وتنتظر. السعة تزيد بخطوات كبيرة، فتدفع على خوادم عاطلة أغلب السنة، وبرضو تنقصك وقت الذروة."],
        capCloud: ["Capacity is added and removed in minutes. You pay for roughly what you use, and the peak is served.", "السعة تنضاف وتنشال في دقائق، فتدفع تقريباً على قد استخدامك، والذروة تنخدم."]
      };
      const draw = focus => {
        const own = mode === "own";
        const capLine = own ? `M${x0} ${py(60)} H${px(12)} V${py(80)} H${x1}` : path(d.map(v => v + 4));
        const capArea = `M${x0} ${py(60)} H${px(12)} V${py(80)} H${x1} V${yb} H${x0} Z`;
        el.innerHTML = `<div class="seg" role="group"><button type="button" data-m="own" aria-pressed="${own}">${t(T.own)}</button><button type="button" data-m="cloud" aria-pressed="${!own}">${t(T.cloud)}</button></div>
          <div class="svgbox" dir="ltr"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${t(own ? T.capOwn : T.capCloud)}">
            <defs><clipPath id="capclip"><rect x="${x0}" y="0" width="${px(12) - x0}" height="${py(60)}"/><rect x="${px(12)}" y="0" width="${x1 - px(12)}" height="${py(80)}"/></clipPath></defs>
            <line x1="${x0}" y1="${yb}" x2="${x1}" y2="${yb}" class="axis"/><line x1="${x0}" y1="16" x2="${x0}" y2="${yb}" class="axis"/>
            ${own ? `<path d="${capArea}" class="waste"/>` : ""}
            <path d="${area(d)}" class="used"/>
            ${own ? `<path d="${area(d)}" class="short" clip-path="url(#capclip)"/>` : ""}
            <path d="${path(d)}" class="demand"/><path d="${capLine}" class="cap"/>
            ${svgText(x1, H - 8, t(T.year), "lbl", "end")}${svgText(x0 + 8, 28, t(T.servers))}
            ${own ? svgText(px(2), py(60) - 9, t(T.bought), "lbl strong") + svgText(px(14), py(96) - 10, t(T.short), "lbl bad", "middle") + svgText(px(20), py(73), t(T.idle), "lbl warn", "middle")
              : svgText(px(14), py(100) - 10, t(T.follows), "lbl strong", "middle")}
            ${svgText(px(4), py(24), t(T.used))}
          </svg></div>
          <p class="fig-cap">${t(own ? T.capOwn : T.capCloud)}</p>`;
        if (focus) $(`[data-m="${mode}"]`, el).focus();
      };
      el.onclick = e => { const b = e.target.closest("[data-m]"); if (b) { mode = b.dataset.m; draw(true); } };
      draw();
    },

    region(el) {
      let n = 1; const down = new Set();
      const T = { region: ["One Region", "منطقة وحدة"], eg: ["for example Middle East (Bahrain)", "مثلاً الشرق الأوسط (البحرين)"], az: ["Availability Zone", "منطقة توفر"], dc: ["data centre", "مركز بيانات"],
        run: ["app running", "التطبيق شغال"], off: ["app offline", "التطبيق متوقف"], unused: ["not used", "غير مستخدمة"], up: ["Users are being served", "المستخدمون يُخدمون"], downTxt: ["The application is down", "التطبيق متوقف"],
        runIn: [["Run in 1 zone", "منطقة توفر وحدة"], ["Run in 2 zones", "منطقتا توفر"], ["Run in 3 zones", "ثلاث مناطق توفر"]],
        cap: ["Select a zone to take it offline, then change how many zones the app runs in.", "اضغط على منطقة توفر عشان توقفها، وبعدين غيّر عدد المناطق اللي يشتغل فيها التطبيق."] };
      const draw = focusSel => {
        const up = [0, 1, 2].some(i => i < n && !down.has(i));
        const az = i => {
          const x = 44 + i * 190, off = down.has(i), used = i < n;
          return `<g class="az${off ? " off" : ""}" data-az="${i}" tabindex="0" role="button" aria-pressed="${off}" aria-label="${t(T.az)} ${"ABC"[i]}">
            <rect x="${x}" y="58" width="172" height="150" rx="12" class="azbox"/>
            ${svgText(x + 14, 82, t(T.az) + " " + "ABC"[i], "lbl strong")}
            <rect x="${x + 14}" y="96" width="64" height="40" rx="5" class="dc"/><rect x="${x + 94}" y="96" width="64" height="40" rx="5" class="dc"/>
            ${svgText(x + 46, 121, t(T.dc), "lbl tiny", "middle")}${svgText(x + 126, 121, t(T.dc), "lbl tiny", "middle")}
            ${used ? `<rect x="${x + 14}" y="152" width="144" height="40" rx="20" class="app"/>${svgText(x + 86, 177, t(off ? T.off : T.run), "lbl onapp", "middle")}` : svgText(x + 86, 177, t(T.unused), "lbl tiny", "middle")}
            ${off ? `<path d="M${x + 12} 70 L${x + 160} 196 M${x + 160} 70 L${x + 12} 196" class="cross"/>` : ""}</g>`;
        };
        el.innerHTML = `<div class="fig-row"><div class="seg" role="group">${[1, 2, 3].map(k => `<button type="button" data-n="${k}" aria-pressed="${k === n}">${t(T.runIn[k - 1])}</button>`).join("")}</div>
            <span class="pill ${up ? "good" : "bad"}" aria-live="polite">${t(up ? T.up : T.downTxt)}</span></div>
          <div class="svgbox" dir="ltr"><svg viewBox="0 0 640 230" role="group" aria-label="${t(T.region)}">
            <rect x="20" y="14" width="600" height="206" rx="18" class="regionbox"/>
            ${svgText(38, 40, t(T.region), "lbl strong")}${svgText(602, 40, t(T.eg), "lbl", "end")}
            ${[0, 1, 2].map(az).join("")}</svg></div>
          <p class="fig-cap">${t(T.cap)}</p>`;
        if (focusSel) { const x = $(focusSel, el); if (x) x.focus(); }
      };
      const act = e => {
        const b = e.target.closest("[data-n]"); if (b) { n = +b.dataset.n; draw(`[data-n="${n}"]`); return; }
        const g = e.target.closest("[data-az]"); if (g) { const i = +g.dataset.az; down.has(i) ? down.delete(i) : down.add(i); draw(`[data-az="${i}"]`); }
      };
      el.onclick = act;
      el.onkeydown = e => { if ((e.key === "Enter" || e.key === " ") && e.target.closest("[data-az]")) { e.preventDefault(); act(e); } };
      draw();
    },

    s3(el) {
      const st = { f: 0, instant: true, recreate: false, unknown: false };
      const C = [
        ["S3 Standard", ["Milliseconds", "أجزاء من الثانية"], ["Frequently used data. No retrieval fee and no minimum duration.", "بيانات تُستخدم كثير، بدون رسوم استرجاع ولا حد أدنى للمدة."]],
        ["S3 Intelligent-Tiering", ["Milliseconds", "أجزاء من الثانية"], ["Moves each object between tiers by watching how often it is read.", "ينقل كل كائن بين المستويات حسب عدد مرات قراءته."]],
        ["S3 Standard-IA", ["Milliseconds", "أجزاء من الثانية"], ["Infrequent access. Cheaper storage, a fee per retrieval, 30-day minimum.", "وصول قليل، تخزين أرخص مع رسوم لكل استرجاع، وحد أدنى 30 يوم."]],
        ["S3 One Zone-IA", ["Milliseconds", "أجزاء من الثانية"], ["Like Standard-IA but kept in one Availability Zone. For data you could recreate.", "مثل Standard-IA لكن في منطقة توفر وحدة، لبيانات تقدر تعيد إنشاءها."]],
        ["S3 Glacier Instant Retrieval", ["Milliseconds", "أجزاء من الثانية"], ["Archive read about once a quarter that must open at once. 90-day minimum.", "أرشيف ينقرأ تقريباً كل ربع سنة ولازم يفتح فوراً، وحد أدنى 90 يوم."]],
        ["S3 Glacier Flexible Retrieval", ["Minutes to hours", "دقائق إلى ساعات"], ["Archive read once or twice a year. 90-day minimum.", "أرشيف ينقرأ مرة أو مرتين في السنة، وحد أدنى 90 يوم."]],
        ["S3 Glacier Deep Archive", ["Within 12 hours", "خلال 12 ساعة"], ["The lowest price, for long-term retention. 180-day minimum.", "أقل سعر، للحفظ طويل المدى، وحد أدنى 180 يوم."]]
      ];
      const F = [["Every day", "كل يوم"], ["About once a month", "تقريباً مرة في الشهر"], ["About once a quarter", "تقريباً كل ربع سنة"], ["Once a year or never", "مرة في السنة أو أبداً"]];
      const T = { q: ["How often is the data read?", "كم مرة تنقرأ البيانات؟"], instant: ["It must open within milliseconds", "لازم تفتح خلال أجزاء من الثانية"], recreate: ["We could recreate it if lost", "نقدر نعيد إنشاءها لو ضاعت"], unknown: ["We do not know the pattern", "ما نعرف نمط الاستخدام"],
        cap: ["Storage price falls as you go down the list. Retrieval gets slower or carries a fee.", "سعر التخزين ينزل كل ما نزلت في القائمة، والاسترجاع يصير أبطأ أو برسوم."] };
      const pick = () => st.unknown ? 1 : st.f === 0 ? 0 : st.f === 1 ? (st.recreate ? 3 : 2) : st.f === 2 ? (st.instant ? 4 : 5) : (st.instant ? 4 : 6);
      const draw = focus => {
        const p = pick();
        el.innerHTML = `<p class="fig-q">${t(T.q)}</p>
          <div class="seg wrapseg" role="group">${F.map((f, i) => `<button type="button" data-f="${i}" aria-pressed="${!st.unknown && i === st.f}"${st.unknown ? " disabled" : ""}>${t(f)}</button>`).join("")}</div>
          <div class="checks">
            <label><input type="checkbox" id="s3-instant"${st.instant ? " checked" : ""}> ${t(T.instant)}</label>
            <label><input type="checkbox" id="s3-recreate"${st.recreate ? " checked" : ""}> ${t(T.recreate)}</label>
            <label><input type="checkbox" id="s3-unknown"${st.unknown ? " checked" : ""}> ${t(T.unknown)}</label></div>
          <ol class="ladder">${C.map((c, i) => `<li class="${i === p ? "on" : ""}"${i === p ? ` aria-current="true"` : ""}><b dir="ltr">${c[0]}</b><span class="rt">${t(c[1])}</span><span class="ds">${t(c[2])}</span></li>`).join("")}</ol>
          <p class="fig-cap">${t(T.cap)}</p>`;
        if (focus) { const x = $(focus, el); if (x) x.focus(); }
      };
      el.onclick = e => { const b = e.target.closest("[data-f]"); if (b) { st.f = +b.dataset.f; draw(`[data-f="${st.f}"]`); } };
      el.onchange = e => { const id = e.target.id; if (!id) return; st[id.slice(3)] = e.target.checked; draw("#" + id); };
      draw();
    },

    vpc(el) {
      const T = { net: ["Internet", "الإنترنت"], igw1: ["Internet", "بوابة"], igw2: ["gateway", "الإنترنت"], vpc: ["Your VPC", "الـ VPC حقتك"], pub: ["Public subnet", "شبكة فرعية عامة"], prv: ["Private subnet", "شبكة فرعية خاصة"],
        acl: ["network ACL", "قائمة تحكم"], web: ["Web server", "خادم الويب"], db: ["Database", "قاعدة البيانات"], sg: ["security group", "مجموعة أمان"], nat: ["NAT gateway", "بوابة NAT"], out: ["outbound only", "صادر فقط"] };
      const items = [
        { l: ["Internet gateway", "بوابة الإنترنت"], b: ["The door between the VPC and the public internet. A subnet whose route table points here is a public subnet.", "الباب بين الـ VPC والإنترنت. أي شبكة فرعية جدول توجيهها يشير لها تعتبر عامة."] },
        { l: ["Public subnet", "الشبكة الفرعية العامة"], b: ["Holds what must be reachable from the internet, such as load balancers and web servers.", "فيها اللي لازم يوصله الإنترنت، مثل موازنات الأحمال وخوادم الويب."] },
        { l: ["Private subnet", "الشبكة الفرعية الخاصة"], b: ["Has no route in from the internet. Databases and application servers live here.", "ما فيها طريق داخل من الإنترنت، وتكون فيها قواعد البيانات وخوادم التطبيقات."] },
        { l: ["NAT gateway", "بوابة NAT"], b: ["Lets private resources start connections out, for example to download updates, while blocking connections coming in.", "تخلي الموارد الخاصة تبدأ اتصالات للخارج، مثل تنزيل التحديثات، وتمنع الاتصالات الداخلة."] },
        { l: ["Network ACL", "قائمة التحكم بالشبكة"], b: ["A stateless firewall at the subnet edge, with numbered allow and deny rules. Reply traffic needs its own rule.", "جدار حماية على حدود الشبكة الفرعية لا يتذكر الاتصال، وفيه قواعد سماح ومنع مرقّمة، والرد يحتاج قاعدة خاصة."] },
        { l: ["Security group", "مجموعة الأمان"], b: ["A stateful firewall around an instance, with allow rules only. Replies are let back automatically.", "جدار حماية حول الخادم يتذكر الاتصال، وفيه قواعد سماح بس، والرد يُسمح له تلقائياً."] }
      ];
      el.innerHTML = `<div class="svgbox" dir="ltr"><svg viewBox="0 0 640 270" role="img" aria-label="${t(T.vpc)}">
        <rect x="150" y="14" width="476" height="244" rx="16" class="regionbox"/>${svgText(166, 38, t(T.vpc), "lbl strong")}
        <rect x="14" y="104" width="92" height="50" rx="25" class="net"/>${svgText(60, 134, t(T.net), "lbl strong", "middle")}
        <rect x="124" y="104" width="54" height="50" rx="8" class="gw"/>${svgText(151, 125, t(T.igw1), "lbl tiny", "middle")}${svgText(151, 140, t(T.igw2), "lbl tiny", "middle")}
        <rect x="196" y="52" width="196" height="192" rx="12" class="subnet pub"/>${svgText(210, 74, t(T.pub), "lbl strong")}${svgText(378, 92, t(T.acl), "lbl tiny", "end")}
        <rect x="412" y="52" width="196" height="192" rx="12" class="subnet prv"/>${svgText(426, 74, t(T.prv), "lbl strong")}${svgText(594, 92, t(T.acl), "lbl tiny", "end")}
        <rect x="216" y="100" width="156" height="58" rx="10" class="sg"/><rect x="226" y="110" width="136" height="38" rx="6" class="node"/>${svgText(294, 134, t(T.web), "lbl onapp", "middle")}
        ${svgText(294, 172, t(T.sg), "lbl tiny", "middle")}
        <rect x="246" y="190" width="96" height="36" rx="8" class="gw"/>${svgText(294, 213, t(T.nat), "lbl tiny", "middle")}
        <rect x="432" y="100" width="156" height="58" rx="10" class="sg"/><rect x="442" y="110" width="136" height="38" rx="6" class="node"/>${svgText(510, 134, t(T.db), "lbl onapp", "middle")}
        ${svgText(510, 172, t(T.sg), "lbl tiny", "middle")}
        <path d="M106 129 H124 M178 129 H226 M362 129 H442" class="flow"/>
        <path d="M510 158 V208 H342 M246 208 H200 Q160 208 156 154" class="flow out"/>${svgText(430, 228, t(T.out), "lbl tiny")}
      </svg></div><div class="pk"></div>`;
      FIG.pick($(".pk", el), { items });
    },

    pricing(el) {
      const items = [
        { l: ["Runs all day for years", "شغال طول اليوم لسنين"], h: ["Savings Plans or Reserved Instances", "Savings Plans أو Reserved Instances"], b: ["Commit for one or three years and save up to 72% against On-Demand. Savings Plans commit to an hourly spend and stay flexible across instance types. Reserved Instances commit to a configuration.", "التزم سنة أو ثلاث ووفّر حتى 72% مقارنة بـ On-Demand. و Savings Plans التزام بمبلغ بالساعة ومرن بين أنواع الخوادم، و Reserved Instances التزام بإعداد محدد."] },
        { l: ["New, spiky or short-lived", "جديد أو متذبذب أو قصير"], h: ["On-Demand", "On-Demand"], b: ["Pay by the second or hour with no commitment. The highest unit price and the most freedom.", "تدفع بالثانية أو بالساعة بدون التزام، أعلى سعر للوحدة وأكبر حرية."] },
        { l: ["Batch work that can restart", "شغل دفعي يقدر يبدأ من جديد"], h: ["Spot Instances", "Spot Instances"], b: ["Spare capacity at up to 90% off. AWS can reclaim it with a two-minute warning, so the work must tolerate interruption.", "سعة فائضة بخصم يوصل 90%، و AWS تقدر تسحبها بتنبيه قبل دقيقتين، فلازم الشغل يتحمل الانقطاع."] },
        { l: ["Licences tied to physical cores", "تراخيص مربوطة بالأنوية الفعلية"], h: ["Dedicated Hosts", "Dedicated Hosts"], b: ["A physical server for your use only. Supports per-core and per-socket licences and rules against shared hardware.", "خادم فعلي لك وحدك، يدعم التراخيص حسب الأنوية والمعالجات والقواعد اللي تمنع مشاركة الأجهزة."] },
        { l: ["Capacity guaranteed for an event", "سعة مضمونة لفعالية"], h: ["On-Demand Capacity Reservations", "On-Demand Capacity Reservations"], b: ["Reserve capacity in a chosen Availability Zone for any length of time, with no long-term commitment.", "تحجز سعة في منطقة توفر تختارها لأي مدة، بدون التزام طويل."] },
        { l: ["Code that runs for seconds", "كود يشتغل لثواني"], h: ["Pay per request", "الدفع لكل طلب"], b: ["With Lambda you pay for requests and the compute time each one uses. Idle time costs nothing.", "مع Lambda تدفع على الطلبات ووقت الحوسبة لكل طلب، ووقت الخمول ما يكلف شيء."] }
      ];
      const B = { od: ["On-Demand", "On-Demand"], sp: ["Savings Plans, Reserved", "Savings Plans و Reserved"], spot: ["Spot", "Spot"], list: ["list price", "السعر الأساسي"], u72: ["up to 72% lower", "أقل حتى 72%"], u90: ["up to 90% lower", "أقل حتى 90%"],
        cap: ["Bars show the largest discount AWS advertises. Real discounts depend on instance type, term and payment option.", "الأشرطة توضح أكبر خصم تعلنه AWS، والخصم الفعلي يعتمد على نوع الخادم والمدة وطريقة الدفع."], q: ["What does the workload look like?", "وش شكل الحمل؟"] };
      FIG.pick(el, { prompt: B.q, items, foot: () => `<div class="bars" role="img" aria-label="${t(B.cap)}">
        <div><span>${t(B.od)}</span><i style="width:100%"></i><em>${t(B.list)}</em></div>
        <div><span>${t(B.sp)}</span><i style="width:28%"></i><em>${t(B.u72)}</em></div>
        <div><span>${t(B.spot)}</span><i style="width:10%"></i><em>${t(B.u90)}</em></div></div><p class="fig-cap">${t(B.cap)}</p>` });
    },

    spend(el, f) {
      const W = 640, H = 230, x0 = 46, x1 = W - 12, yb = H - 28, mo = MONTHS[lang === "ar" ? 1 : 0];
      const bw = (x1 - x0) / 12;
      if (f.mode === "procure") {
        const D = [42, 40, 95, 110, 45, 38, 36, 40, 44, 120, 130, 60], peak = Math.max(...D), fixed = peak * 12, payg = D.reduce((a, b) => a + b, 0), ceil = 900, top = 140;
        const py = v => yb - v / top * (yb - 18);
        const T = { fixed: ["Fixed yearly contract", "عقد سنوي ثابت"], payg: ["Pay as you go, with a ceiling", "حسب الاستخدام مع سقف"], note: ["Sample numbers, in thousands of US dollars a month.", "أرقام توضيحية، بآلاف الدولارات شهرياً."],
          capF: ["The contract is sized for the busiest month, so you pay USD {f}k for the year. The shaded part is capacity paid for and not used.", "العقد محسوب على أزحم شهر، فتدفع {f} ألف دولار في السنة. الجزء المظلل سعة مدفوعة وما استُخدمت."],
          capP: ["You pay for the bars only: USD {p}k for the year. The ceiling of USD {c}k leaves room for a busier year without a new tender.", "تدفع على الأشرطة بس: {p} ألف دولار في السنة. وسقف {c} ألف دولار يترك مجال لسنة أزحم بدون منافسة جديدة."],
          spent: ["Spent USD {p}k of a USD {c}k ceiling", "صرفت {p} ألف من سقف {c} ألف دولار"] };
        let mode = "fixed";
        const draw = focus => {
          const fx = mode === "fixed";
          const bars = D.map((v, i) => {
            const x = x0 + i * bw + bw * .18, w = bw * .64;
            return `${fx ? `<rect x="${x}" y="${py(peak)}" width="${w}" height="${py(v) - py(peak)}" class="idle"/>` : ""}<rect x="${x}" y="${py(v)}" width="${w}" height="${yb - py(v)}" class="bar"/>${svgText(x + w / 2, H - 10, mo[i], "lbl tiny", "middle")}`;
          }).join("");
          el.innerHTML = `<div class="seg" role="group"><button type="button" data-v="fixed" aria-pressed="${fx}">${t(T.fixed)}</button><button type="button" data-v="payg" aria-pressed="${!fx}">${t(T.payg)}</button></div>
            <div class="svgbox" dir="ltr"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${fmt(t(fx ? T.capF : T.capP), { f: num(fixed), p: num(payg), c: num(ceil) })}">
              <line x1="${x0}" y1="${yb}" x2="${x1}" y2="${yb}" class="axis"/>
              ${[0, 50, 100].map(v => `<line x1="${x0}" y1="${py(v)}" x2="${x1}" y2="${py(v)}" class="grid"/>${svgText(x0 - 8, py(v) + 4, v, "lbl tiny", "end")}`).join("")}
              ${bars}${fx ? `<line x1="${x0}" y1="${py(peak)}" x2="${x1}" y2="${py(peak)}" class="cap"/>` : ""}
            </svg></div>
            ${fx ? "" : `<div class="meter"><i style="width:${payg / ceil * 100}%"></i></div><p class="meter-lab">${fmt(t(T.spent), { p: num(payg), c: num(ceil) })}</p>`}
            <p class="fig-cap">${fmt(t(fx ? T.capF : T.capP), { f: num(fixed), p: num(payg), c: num(ceil) })}</p><p class="sample">${t(T.note)}</p>`;
          if (focus) $(`[data-v="${mode}"]`, el).focus();
        };
        el.onclick = e => { const b = e.target.closest("[data-v]"); if (b) { mode = b.dataset.v; draw(true); } };
        draw();
        return;
      }
      const D = [520, 760, 980, 610, 540, 500, 480, 470, 520, 560, 600, 700], top = 1250;
      const py = v => yb - v / top * (yb - 18);
      const T = { budget: ["Monthly budget: USD {v}", "الميزانية الشهرية: {v} دولار"], opt: ["Switch off test servers at night and at weekends (saves about USD 90 a month)", "إطفاء خوادم الاختبار بالليل وفي الويكند (يوفر حوالي 90 دولار شهرياً)"],
        warn: ["Alert at 80% in: {m}", "تنبيه عند 80% في: {m}"], over: ["Over budget in: {m}", "تجاوز الميزانية في: {m}"], none: ["no month", "ولا شهر"], note: ["Sample numbers for a donation website, in US dollars.", "أرقام توضيحية لموقع تبرعات، بالدولار."],
        legend: ["Bars turn amber at 80% of the budget and red above it.", "الأشرطة تصير برتقالية عند 80% من الميزانية وحمراء فوقها."] };
      let budget = 700, opt = false;
      const draw = focusSel => {
        const vals = D.map(v => opt ? v - 90 : v), warn = [], over = [];
        const bars = vals.map((v, i) => {
          const x = x0 + i * bw + bw * .18, w = bw * .64, s = v > budget ? "over" : v >= budget * .8 ? "warnb" : "bar";
          if (s === "over") over.push(mo[i]); else if (s === "warnb") warn.push(mo[i]);
          return `<rect x="${x}" y="${py(v)}" width="${w}" height="${yb - py(v)}" class="${s}"/>${svgText(x + w / 2, H - 10, mo[i], "lbl tiny", "middle")}`;
        }).join("");
        const sep = lang === "ar" ? "، " : ", ";
        el.innerHTML = `<label class="range"><span>${fmt(t(T.budget), { v: num(budget) })}</span><input type="range" id="bud" min="400" max="1200" step="20" value="${budget}"></label>
          <label class="check1"><input type="checkbox" id="bud-opt"${opt ? " checked" : ""}> ${t(T.opt)}</label>
          <div class="svgbox" dir="ltr"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${t(T.legend)}">
            <line x1="${x0}" y1="${yb}" x2="${x1}" y2="${yb}" class="axis"/>
            ${[0, 500, 1000].map(v => `<line x1="${x0}" y1="${py(v)}" x2="${x1}" y2="${py(v)}" class="grid"/>${svgText(x0 - 8, py(v) + 4, v, "lbl tiny", "end")}`).join("")}
            ${bars}
            <line x1="${x0}" y1="${py(budget)}" x2="${x1}" y2="${py(budget)}" class="cap"/><line x1="${x0}" y1="${py(budget * .8)}" x2="${x1}" y2="${py(budget * .8)}" class="cap80"/>
          </svg></div>
          <p class="fig-cap" aria-live="polite"><span class="st warn">${fmt(t(T.warn), { m: warn.length ? warn.join(sep) : t(T.none) })}</span> <span class="st over">${fmt(t(T.over), { m: over.length ? over.join(sep) : t(T.none) })}</span></p>
          <p class="sample">${t(T.legend)} ${t(T.note)}</p>`;
        if (focusSel) { const x = $(focusSel, el); if (x) x.focus(); }
      };
      el.oninput = e => { if (e.target.id === "bud") { budget = +e.target.value; draw("#bud"); } };
      el.onchange = e => { if (e.target.id === "bud-opt") { opt = e.target.checked; draw("#bud-opt"); } };
      draw();
    },

    bill(el) {
      const S = [
        ["Amazon EC2", 1840, ["Instance hours, instance size and pricing model.", "ساعات التشغيل وحجم الخادم ونموذج التسعير."], ["Right-size, switch off idle servers, and cover steady use with Savings Plans.", "اختر الحجم المناسب، وأطفئ الخوادم العاطلة، وغطِّ الاستخدام المستمر بـ Savings Plans."]],
        ["Amazon S3", 620, ["Gigabytes stored per month, storage class and number of requests.", "الجيجابايت المخزنة شهرياً، وفئة التخزين، وعدد الطلبات."], ["Add lifecycle rules that move old files to cheaper classes.", "أضف قواعد دورة حياة تنقل الملفات القديمة لفئات أرخص."]],
        [["Data transfer out", "نقل البيانات للخارج"], 540, ["Gigabytes sent from AWS to the internet. Data coming in is free.", "الجيجابايت المرسلة من AWS للإنترنت، والبيانات الداخلة مجانية."], ["Serve files through CloudFront and compress what you send.", "قدّم الملفات عن طريق CloudFront واضغط البيانات المرسلة."]],
        ["Amazon RDS", 480, ["Database instance hours, storage and extra backups.", "ساعات تشغيل قاعدة البيانات، والتخزين، والنسخ الاحتياطية الإضافية."], ["Right-size the database and reserve steady ones.", "اختر حجم القاعدة المناسب واحجز القواعد المستمرة."]],
        [["NAT gateway", "بوابة NAT"], 190, ["Hours running plus every gigabyte it processes.", "ساعات التشغيل وكل جيجابايت تعالجه."], ["Send S3 traffic through a VPC endpoint instead of the NAT gateway.", "مرّر حركة S3 عبر VPC endpoint بدل بوابة NAT."]],
        ["Amazon CloudWatch", 110, ["Log data ingested and stored, and custom metrics.", "بيانات السجلات المستقبلة والمخزنة، والمقاييس المخصصة."], ["Set retention periods so old logs expire.", "حدد مدة احتفاظ عشان تنحذف السجلات القديمة."]],
        ["AWS Lambda", 20, ["Number of requests and compute time.", "عدد الطلبات ووقت الحوسبة."], ["Usually small already. Watch for functions that run longer than needed.", "غالباً صغيرة أصلاً، بس انتبه للدوال اللي تطوّل أكثر من اللازم."]]
      ];
      const G = [[["project = series-a (video rendering)", "project = series-a (معالجة الفيديو)"], 2050], [["project = website", "project = website"], 860], [["project = archive", "project = archive"], 640], [["Untagged", "بدون وسم"], 250]];
      const T = { svc: ["By service", "حسب الخدمة"], tag: ["By project tag", "حسب وسم المشروع"], total: ["Total for the month: USD {v}", "إجمالي الشهر: {v} دولار"], drives: ["What drives it", "وش اللي يرفعها"], cut: ["How to cut it", "كيف تخفّضها"],
        pickRow: ["Select a line to see what drives its cost.", "اختر بند وشوف وش اللي يرفع تكلفته."], tagCap: ["Same bill, grouped by the project tag on each resource. Untagged resources show who still needs to label their work.", "نفس الفاتورة، مجمّعة حسب وسم المشروع على كل مورد. والموارد بدون وسم توضح مين لسا ما وسم شغله."],
        note: ["Sample bill, made-up numbers.", "فاتورة توضيحية بأرقام افتراضية."] };
      let mode = "svc", sel = 0; const total = 3800;
      const draw = focusSel => {
        const rows = mode === "svc" ? S : G;
        el.innerHTML = `<div class="seg" role="group"><button type="button" data-v="svc" aria-pressed="${mode === "svc"}">${t(T.svc)}</button><button type="button" data-v="tag" aria-pressed="${mode === "tag"}">${t(T.tag)}</button></div>
          <p class="fig-q">${fmt(t(T.total), { v: num(total) })}</p>
          <ul class="bill">${rows.map((r, i) => {
            const inner = `<span class="b-name">${t(r[0])}</span><span class="b-bar"><i style="width:${r[1] / S[0][1] * 100}%"></i></span><span class="b-amt">${num(r[1])}</span>`;
            return mode === "svc" ? `<li><button type="button" class="b-row${i === sel ? " on" : ""}" data-r="${i}" aria-pressed="${i === sel}">${inner}</button></li>` : `<li><div class="b-row">${inner}</div></li>`;
          }).join("")}</ul>
          ${mode === "svc" ? `<div class="detail" aria-live="polite"><h3>${t(S[sel][0])}</h3><p><strong>${t(T.drives)}:</strong> ${t(S[sel][2])}</p><p><strong>${t(T.cut)}:</strong> ${t(S[sel][3])}</p></div>` : `<p class="fig-cap">${t(T.tagCap)}</p>`}
          <p class="sample">${t(T.note)}</p>`;
        if (focusSel) { const x = $(focusSel, el); if (x) x.focus(); }
      };
      el.onclick = e => {
        const v = e.target.closest("[data-v]"); if (v) { mode = v.dataset.v; draw(`[data-v="${mode}"]`); return; }
        const r = e.target.closest("[data-r]"); if (r) { sel = +r.dataset.r; draw(`[data-r="${sel}"]`); }
      };
      draw();
    }
  };

  /* ---------------- quizzes ---------------- */
  const POOL = []; LESSONS.forEach(l => l.q.forEach((q, qi) => POOL.push({ lid: l.id, m: l.m, qi, q })));
  let Z = null;
  function startQuiz(list, label, kind) { Z = { qs: list.map(r => ({ r, ord: shuffle(r.q.o.map((_, i) => i)) })), i: 0, picked: null, right: [], label, kind }; }
  function mockList(plan) { let out = []; Object.keys(plan).forEach(d => { out = out.concat(shuffle(POOL.filter(r => r.q.d === +d)).slice(0, plan[d])); }); return shuffle(out); }
  function quizHTML() {
    if (Z.i >= Z.qs.length) {
      const n = Z.qs.length, s = Z.right.filter(Boolean).length, pct = Math.round(s / n * 100);
      if (Z.kind === "mock") { const best = store.get("best", null); if (!best || s / n > best.s / best.n) store.set("best", { s, n }); }
      const per = [1, 2, 3, 4].map(d => { const ix = Z.qs.map((x, i) => x.r.q.d === d ? i : -1).filter(i => i >= 0); return { d, n: ix.length, s: ix.filter(i => Z.right[i]).length }; }).filter(p => p.n);
      const wrong = Z.qs.filter((x, i) => !Z.right[i]);
      return `<div class="result"><p class="count">${Z.label}</p>
        <h2>${fmt(u("resultH"), { s, n })} <span class="pill ${pct >= 80 ? "good" : pct >= 65 ? "warn" : "bad"}">${pct}%</span></h2>
        <p>${pct >= 80 ? u("resultGood") : pct >= 65 ? u("resultMid") : u("resultLow")} ${Z.kind === "mock" ? u("resultScale") : ""}</p>
        ${Z.kind === "mock" ? `<div class="dbars">${per.map(p => `<div><span>${t(DOMAINS[p.d].t)}</span><div class="track"><i style="width:${p.s / p.n * 100}%"></i></div><b>${p.s}/${p.n}</b></div>`).join("")}</div>` : ""}
        ${wrong.length ? `<h3>${u("missedH")}</h3><ul class="review-list">${wrong.map(x => `<li><p>${t(x.r.q.q)}</p><p class="ok">${t(x.r.q.o[0])}</p><p class="why">${t(x.r.q.w)}</p><a href="#l-${x.r.lid}">${u("openLesson")}: ${t(byId[x.r.lid].t)}</a></li>`).join("")}</ul>` : ""}
        <div class="row"><button type="button" class="btn primary" data-z="home">${u("chooseAgain")}</button></div></div>`;
    }
    const cur = Z.qs[Z.i], q = cur.r.q, ans = Z.picked != null;
    return `<div class="qcard"><p class="count">${Z.label}</p><p class="count">${fmt(u("qOf"), { i: Z.i + 1, n: Z.qs.length })}</p>
      <div class="qprog"><i style="width:${Z.i / Z.qs.length * 100}%"></i></div>
      <p class="q-text big" id="zq">${t(q.q)}</p>
      <div class="opts" role="group" aria-labelledby="zq">${cur.ord.map(oi => {
        const cls = ans ? (oi === 0 ? " right" : oi === Z.picked ? " wrong" : "") : "";
        return `<button type="button" class="opt${cls}" data-zo="${oi}"${ans ? " disabled" : ""}>${t(q.o[oi])}</button>`;
      }).join("")}</div>
      ${ans ? `<p class="fb ${Z.right[Z.i] ? "good" : "bad"}" aria-live="polite"><strong>${Z.right[Z.i] ? u("correct") : u("wrong")}</strong> ${t(q.w)}</p>
        <div class="row"><button type="button" class="btn primary" data-z="next">${Z.i + 1 < Z.qs.length ? u("nextQ") : u("seeResult")}</button></div>` : ""}</div>`;
  }
  function drawQuiz(focusSel) { const box = $("#quiz"); if (!box) return; box.innerHTML = Z ? quizHTML() : mockStart(); if (focusSel) { const f = $(focusSel, box); if (f) f.focus(); } }
  document.addEventListener("click", e => {
    const box = e.target.closest("#quiz"); if (!box) return;
    const o = e.target.closest("[data-zo]");
    if (o && Z && Z.picked == null) { Z.picked = +o.dataset.zo; Z.right[Z.i] = Z.picked === 0; drawQuiz("[data-z=next]"); return; }
    const z = e.target.closest("[data-z]"); if (!z) return;
    const k = z.dataset.z;
    if (k === "next") { Z.i++; Z.picked = null; drawQuiz(".opt, [data-z]"); }
    else if (k === "home") { if (Z && Z.kind === "review") { location.hash = "#route"; return; } Z = null; drawQuiz("[data-z]"); }
    else if (k === "mock") { startQuiz(mockList({ 1: 5, 2: 6, 3: 7, 4: 2 }), u("exMock"), "mock"); drawQuiz(".opt"); }
    else if (k === "quick") { startQuiz(mockList({ 1: 2, 2: 3, 3: 4, 4: 1 }), u("mockQuick"), "mock-quick"); drawQuiz(".opt"); }
    else if (/^d\d$/.test(k)) { const d = +k[1]; startQuiz(shuffle(POOL.filter(r => r.q.d === d)), t(DOMAINS[d].t), "domain"); drawQuiz(".opt"); }
  });
  function mockStart() {
    const best = store.get("best", null);
    return `<div class="mock-start"><div><p>${u("mockP")}</p>
        <div class="row"><button type="button" class="btn primary" data-z="mock">${u("mockStart")}</button><button type="button" class="btn" data-z="quick">${u("mockQuick")}</button></div>
        ${best ? `<p class="best">${fmt(u("mockBest"), { s: best.s, n: best.n })}</p>` : ""}<p class="sample">${u("mockNote")}</p></div>
      <div><h3>${u("domainOnly")}</h3><div class="doms">${[1, 2, 3, 4].map(d => `<button type="button" class="dom" data-z="d${d}"><b>${t(DOMAINS[d].t)}</b><span>${DOMAINS[d].w}%</span></button>`).join("")}</div></div></div>`;
  }

  /* ---------------- extras ---------------- */
  let svcGroup = "all", svcQ = "";
  function extras(tab) {
    const tabs = [["extras", u("exTabs")], ["extras-mock", u("exMock")], ["extras-services", u("exSvc")]];
    let body = "";
    if (tab === "extras") {
      body = `<section class="ex-sec"><h2>${u("factsH")}</h2><dl class="facts">${FACTS.map(f => `<div><dt>${t(f[0])}</dt><dd>${t(f[1])}</dd></div>`).join("")}</dl></section>
        <section class="ex-sec"><h2>${u("weightsH")}</h2>
          <div class="weights" role="img" aria-label="${[1, 2, 3, 4].map(d => t(DOMAINS[d].t) + " " + DOMAINS[d].w + "%").join(", ")}">${[1, 2, 3, 4].map(d => `<div class="w${d}" style="flex:${DOMAINS[d].w}"><b>${DOMAINS[d].w}%</b></div>`).join("")}</div>
          <ol class="wlegend">${[1, 2, 3, 4].map(d => `<li class="w${d}"><i></i>${t(DOMAINS[d].t)}</li>`).join("")}</ol></section>
        <section class="ex-sec"><h2>${u("changesH")}</h2><p class="sub">${u("changesP")}</p>
          <div class="changes">${CHANGES.map(c => `<div><h3>${t(c[0])}</h3><p>${t(c[1])}</p></div>`).join("")}</div></section>`;
    } else if (tab === "extras-mock") {
      body = `<section class="ex-sec"><h2>${u("mockH")}</h2><div id="quiz"></div></section>`;
    } else {
      body = `<section class="ex-sec"><h2>${u("svcH")}</h2><p class="sub">${u("svcP")}</p>
        <label class="lab" for="svc-q">${u("svcSearch")}</label><input class="search" id="svc-q" type="search" autocomplete="off" value="">
        <div class="chips" id="svc-g" role="group">${[["all", u("svcAll")]].concat(Object.keys(GROUPS).map(g => [g, t(GROUPS[g])])).map(g => `<button type="button" class="chip${g[0] === svcGroup ? " on" : ""}" data-g="${g[0]}" aria-pressed="${g[0] === svcGroup}">${g[1]}</button>`).join("")}</div>
        <p class="sample" id="svc-n" aria-live="polite"></p><div class="svc" id="svc-list"></div></section>`;
    }
    return `<div class="wrap extras"><header class="x-head"><h1>${u("extrasH")}</h1><p>${u("extrasP")}</p>
      <nav class="xtabs">${tabs.map(x => `<a href="#${x[0]}"${x[0] === tab ? ` aria-current="page"` : ""}>${x[1]}</a>`).join("")}</nav></header>${body}</div>`;
  }
  function drawServices() {
    const q = svcQ.trim().toLowerCase();
    const list = SERVICES.filter(s => (svcGroup === "all" || s[1] === svcGroup) && (!q || (s[0] + " " + s[2][0] + " " + s[2][1] + " " + t(GROUPS[s[1]])).toLowerCase().indexOf(q) >= 0));
    $("#svc-n").textContent = fmt(u("svcCount"), { s: list.length, n: SERVICES.length });
    $("#svc-list").innerHTML = list.length ? list.map(s => `<article><p class="grp">${t(GROUPS[s[1]])}</p><h3 dir="ltr">${s[0]}</h3><p>${t(s[2])}</p>${s[3] ? `<p class="vs">${u("svcVs")}: <span dir="ltr">${s[3]}</span></p>` : ""}</article>`).join("")
      : `<p class="empty">${u("svcNone")}</p>`;
  }
  function wireExtras(tab) {
    if (tab === "extras-mock") { if (Z && Z.kind === "review") Z = null; drawQuiz(); }
    if (tab === "extras-services") {
      const inp = $("#svc-q"); inp.value = svcQ;
      inp.addEventListener("input", () => { svcQ = inp.value; drawServices(); });
      $("#svc-g").addEventListener("click", e => { const b = e.target.closest("[data-g]"); if (!b) return; svcGroup = b.dataset.g; $$("#svc-g .chip").forEach(c => { const on = c.dataset.g === svcGroup; c.classList.toggle("on", on); c.setAttribute("aria-pressed", String(on)); }); drawServices(); });
      drawServices();
    }
  }

  /* ---------------- review ---------------- */
  function reviewView(m) {
    return `<div class="strip" style="--mc:var(--m${m})"><div class="wrap strip-in"><a class="strip-mod" href="#route"><span class="badge" aria-hidden="true">${m}</span><span>${t(MODULES[m - 1].t)}</span></a></div></div>
      <div class="wrap extras" style="--mc:var(--m${m})"><header class="x-head"><h1>${fmt(u("reviewH"), { m: t(MODULES[m - 1].t) })}</h1><p>${u("reviewP")}</p></header><div id="quiz"></div></div>`;
  }

  /* ---------------- routing ---------------- */
  let lastRoute = "";
  function route(langChange) {
    const h = (location.hash || "#route").slice(1), main = $("#app");
    const keepScroll = langChange === true;
    let m;
    if ((m = h.match(/^l-(\d+-\d+)$/)) && byId[m[1]]) { main.innerHTML = lessonView(m[1]); wireLesson(m[1]); }
    else if (h === "extras" || h === "extras-mock" || h === "extras-services") { main.innerHTML = extras(h); wireExtras(h); }
    else if ((m = h.match(/^review-([1-7])$/))) {
      const mod = +m[1];
      if (!(Z && Z.kind === "review" && Z.mod === mod && keepScroll)) { startQuiz(shuffle(POOL.filter(r => r.m === mod)).slice(0, 6), fmt(u("reviewH"), { m: t(MODULES[mod - 1].t) }), "review"); Z.mod = mod; }
      else Z.label = fmt(u("reviewH"), { m: t(MODULES[mod - 1].t) });
      main.innerHTML = reviewView(mod); drawQuiz();
    }
    else { main.innerHTML = home(); }
    $$(".site-nav a").forEach(a => { const on = (a.id === "nav-extras" && h.indexOf("extras") === 0) || (a.id === "nav-route" && h.indexOf("extras") !== 0); on ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"); });
    if (!keepScroll && h !== lastRoute) window.scrollTo(0, 0);
    lastRoute = h;
  }
  window.addEventListener("hashchange", () => route(false));
  applyLang(); route(false);
})();
