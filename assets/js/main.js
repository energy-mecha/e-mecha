/* 공통 레이아웃(헤더/사이드바/푸터) + 페이지별 렌더링 + 언어 전환(EN/KO)
   - 번역할 글은 <span lang="ko">…</span><span lang="en">…</span> 쌍으로 렌더링하고,
     CSS 가 현재 언어(html[data-lang])가 아닌 쪽을 숨깁니다. */
// Member and alumni cards: degrees from the same school are shown on one line:
// "B.S., M.S. and Ph.D., Electrical Engineering, Sunchon National University"
function mergeEdu(list) {
  const out = [];
  for (const e of list) {
    const last = out[out.length - 1];
    if (e.deg && last?.degs && last.school.en === e.school.en && last.school.ko === e.school.ko) last.degs.push(e.deg);
    else out.push(e.deg ? { school: e.school, degs: [e.deg] } : e);
  }
  const andJoin = (a) => a.length < 2 ? a[0] : `${a.slice(0, -1).join(", ")} and ${a[a.length - 1]}`;
  return out.map((g) => !g.degs ? g : {
    ko: `${g.degs.map((d) => d.ko).join(" · ")} : ${g.school.ko}`,
    en: `${andJoin(g.degs.map((d) => d.en))}, ${g.school.en}`,
  });
}

(function () {
  const L = window.LAB;
  const D = window.LAB_DATA || {};
  const page = document.body.dataset.page;
  const root = document.documentElement;

  const NAV = [
    ["index.html", "Home", "home"],
    ["members.html", "Members", "members"],
    ["research.html", "Research", "research"],
    ["publications.html", "Publications", "publications"],
    ["teaching.html", "Teaching", "teaching"],
    ["sketchmax.html", "SketchMax", "sketchmax"],
    ["gallery.html", "Gallery", "gallery"],
    ["awards.html", "Awards", "awards"],
  ];

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const $ = (sel, r = document) => r.querySelector(sel);

  /* ---------- i18n helpers ---------- */
  const lang = () => (root.dataset.lang === "ko" ? "ko" : "en");
  // 이미 escape 된 HTML 두 개 → 언어 쌍
  const bi = (ko, en) => (en == null || en === ko ? ko : `<span lang="ko">${ko}</span><span lang="en">${en}</span>`);
  // 값(문자열 또는 {ko,en}) → escape 된 언어 쌍
  const T = (v) => (v && typeof v === "object" ? bi(esc(v.ko), esc(v.en ?? v.ko)) : esc(v));
  // 값 → 현재 언어의 일반 문자열 (속성/검색용)
  const plain = (v) => (v && typeof v === "object" ? (v[lang()] ?? v.ko) : String(v ?? ""));
  const langHooks = [];
  const onLang = (fn) => { langHooks.push(fn); fn(lang()); };
  function setLang(l) {
    root.dataset.lang = l;
    root.lang = l;
    try { localStorage.setItem("lang", l); } catch (e) { /* 저장 불가 환경 */ }
    langHooks.forEach((fn) => fn(l));
    // 옆에 띄운 3D 책(iframe)도 같은 언어로
    document.querySelectorAll("iframe.book-frame").forEach((f) => {
      try { const d = f.contentDocument.documentElement; d.dataset.lang = l; d.lang = l; } catch (e) { /* 다른 출처 */ }
    });
  }

  /* ---------- header ---------- */
  const header = document.createElement("div");
  header.innerHTML = `
    <a class="sr-only" href="#main">${bi("본문 바로가기", "Skip to content")}</a>
    <header class="site-header"><div class="container">
      <a class="brand" href="index.html">
        <img src="assets/img/emblem.png" alt="Sunchon National University emblem">
        <span><span class="brand-title">${esc(L.name)}</span><br><span class="brand-sub">${bi(`${esc(L.nameKo)} · ${esc(L.universityKo)} ${esc(L.deptKo)}`, `${esc(L.dept)}, ${esc(L.university)}`)}</span></span>
      </a>
      <div class="header-tools">
        <nav class="main-nav" id="main-nav" aria-label="Main menu"><ul>
          ${NAV.map(([href, label, key]) => `<li><a href="${href}" class="${key === (document.body.dataset.nav || page) ? "active" : ""}">${label}</a></li>`).join("")}
        </ul></nav>
        <div class="lang-switch" role="group" aria-label="Language">
          <button type="button" data-l="en" lang="en-US">EN</button><button type="button" data-l="ko" lang="ko-KR">한국어</button>
        </div>
        <button class="nav-toggle" aria-expanded="false" aria-controls="main-nav" aria-label="Menu">☰</button>
      </div>
    </div></header>`;
  document.body.prepend(...header.childNodes);

  const toggle = $(".nav-toggle");
  toggle.addEventListener("click", () => {
    const nav = $("#main-nav");
    nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", nav.classList.contains("open"));
  });
  const sw = $(".lang-switch");
  sw.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-l]");
    if (b) setLang(b.dataset.l);
  });
  onLang((l) => sw.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.l === l)));

  /* 문서 제목: <title data-ko="..."> 이 있으면 언어에 따라 전환 */
  const titleEl = document.querySelector("title");
  const titleEn = titleEl.textContent, titleKo = titleEl.dataset.ko || titleEn;
  onLang((l) => { document.title = l === "ko" ? titleKo : titleEn; });

  /* ---------- layout: profile sidebar + content ---------- */
  const c = L.contact;
  const ICON = {
    pin: '<path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/>',
    uni: '<path d="M12 3 1 9l11 6 9-4.9V17h2V9L12 3zM5 13.2v4L12 21l7-3.8v-4L12 17l-7-3.8z"/>',
    mail: '<path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/>',
    phone: '<path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1L6.6 10.8z"/>',
    link: '<path d="M10.6 13.4a1 1 0 0 0 1.4 0l4-4a3 3 0 1 0-4.2-4.2l-1.3 1.3 1.4 1.4 1.3-1.3a1 1 0 1 1 1.4 1.4l-4 4a1 1 0 0 0 0 1.4zm2.8-2.8a1 1 0 0 0-1.4 0l-4 4a3 3 0 1 0 4.2 4.2l1.3-1.3-1.4-1.4-1.3 1.3a1 1 0 1 1-1.4-1.4l4-4a1 1 0 0 0 0-1.4z"/>',
    orcid: '<path d="M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zM7.369 4.378c.525 0 .947.431.947.947s-.422.947-.947.947a.95.95 0 0 1-.947-.947c0-.525.422-.947.947-.947zm-.722 3.038h1.444v10.041H6.647V7.416zm3.562 0h3.9c3.712 0 5.344 2.653 5.344 5.025 0 2.578-2.016 5.025-5.325 5.025h-3.919V7.416zm1.444 1.303v7.444h2.297c3.272 0 4.022-2.484 4.022-3.722 0-2.016-1.284-3.722-4.097-3.722h-2.222z"/>',
    linkedin: '<path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>',
    github: '<path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>',
    people: '<path d="M16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm-8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm0 2c-2.3 0-7 1.2-7 3.5V19h14v-2.5C15 14.2 10.3 13 8 13zm8 0c-.3 0-.6 0-1 .1 1.2.8 2 1.9 2 3.4V19h6v-2.5c0-2.3-4.7-3.5-7-3.5z"/>',
  };
  const ico = (k) => `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${ICON[k]}</svg>`;
  const pi = L.pi;
  const nameEnShort = pi.nameEn.replace(/,.*$/, "");
  const sidebar = document.createElement("aside");
  sidebar.className = "sidebar";
  sidebar.setAttribute("aria-label", "Principal investigator");
  sidebar.innerHTML = `
    <img class="author__avatar" src="${esc(pi.avatar || pi.photo)}" alt="Prof. ${esc(nameEnShort)}">
    <h3 class="author__name">${bi(`${esc(pi.name)} 교수<small>${esc(pi.nameEn)}</small>`, `Prof. ${esc(nameEnShort)}<small>${esc(pi.name)}</small>`)}</h3>
    <p class="author__bio">Professor<br>Senior Member of the IEEE<br>${bi(esc(L.nameKo), esc(L.name))}<br>${bi("스마트에너지연구소", "Smart Energy Research Institute")}</p>
    <ul class="author__urls">
      <li>${ico("pin")} Suncheon, Korea</li>
      <li>${ico("uni")} <a href="https://elec.scnu.ac.kr" target="_blank" rel="noopener">${bi(`${esc(L.universityKo)} ${esc(L.deptKo)}`, `Dept. of Electrical Eng., SCNU`)}</a></li>
      ${c.email ? `<li>${ico("mail")} <span>Email : <a href="mailto:${esc(c.email)}">${esc(c.email)}</a></span></li>` : ""}
      ${c.phone ? `<li>${ico("phone")} <span>Tel : <a href="tel:${esc(c.phone.replace(/[^\d+]/g, ""))}">${esc(c.phone)}</a></span></li>` : ""}
      <li>${ico("people")} <a href="members.html">Members</a></li>
      ${L.links.map((l) => `<li>${l.icon === "scnu" ? '<span class="ico-scnu" aria-hidden="true"></span>' : ico(ICON[l.icon] ? l.icon : "link").replace("<svg", `<svg class="ico-${esc(l.icon || "link")}"`)} <a href="${esc(l.url)}" target="_blank" rel="noopener">${T(l.label)}</a></li>`).join("")}
    </ul>
    <div class="side-ctas">
      <a class="side-cta" href="index.html#join">Join the Lab</a>
      <a class="side-cta${page === "labbook" ? " active" : ""}" href="lab-book.html">Lab Book</a>
      <a class="side-cta${page === "portfolio" ? " active" : ""}" href="tech-portfolio.html">Technology Portfolio</a>
    </div>`;
  const mainEl = $("#main");
  const layout = document.createElement("div");
  layout.className = "layout";
  mainEl.before(layout);
  layout.append(sidebar, mainEl);
  // 3D 책 iframe은 레이아웃으로 옮긴 뒤에 불러옵니다 (옮기면서 두 번 불러오지 않도록)
  document.querySelectorAll("iframe.book-frame[data-src]").forEach((f) => { f.src = f.dataset.src; });

  /* ---------- footer ---------- */
  const footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML = `<div class="container">
    <div class="footer-grid">
      <div>
        <div class="footer-brand"><img src="assets/img/emblem.png" alt=""><b>${esc(L.name)}</b></div>
        <p>${bi(`${esc(L.nameKo)}<br>${esc(L.universityKo)} ${esc(L.deptKo)} · 스마트에너지연구소`, `${esc(L.dept)}<br>${esc(L.university)} · Smart Energy Research Institute`)}</p>
      </div>
      <div>
        <h3>Contact Us</h3>
        <ul>
          <li>${T(c.address)}</li>
          ${c.office ? `<li>${T(c.office)}</li>` : ""}
          ${c.phone ? `<li>Tel. ${esc(c.phone)}</li>` : ""}
          ${c.email ? `<li><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></li>` : ""}
        </ul>
      </div>
      <div>
        <h3>Other Links</h3>
        <ul>${L.links.map((l) => `<li><a href="${esc(l.url)}" target="_blank" rel="noopener">${T(l.label)}</a></li>`).join("")}
          ${NAV.slice(1).map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join("")}</ul>
      </div>
    </div>
    <div class="footer-bottom"><span>© ${new Date().getFullYear()} ${esc(L.name)}, ${esc(L.university)}. All rights reserved.</span><span>Last updated ${esc(D.updated || "")}</span></div>
  </div>`;
  document.body.append(footer);

  // data-rate 가 있는 동영상은 그 배속으로 재생
  document.querySelectorAll("video[data-rate]").forEach((v) => { v.defaultPlaybackRate = v.playbackRate = +v.dataset.rate; });

  /* 확대 창은 왼쪽 사이드바 · 상단 메뉴를 가리지 않고 본문 영역 위에만 띄움 (좁은 화면에서는 전체 화면) */
  const placeOver = (el) => {
    const sb = $(".sidebar");
    el.style.left = sb && getComputedStyle(sb).position === "sticky" ? `${Math.round(sb.getBoundingClientRect().right + 24)}px` : "0";
    el.style.top = `${Math.max(0, Math.round($(".site-header").getBoundingClientRect().bottom))}px`;
  };

  /* ---------- lightbox (figure 확대) ---------- */
  const lb = document.createElement("div");
  lb.className = "lightbox";
  lb.innerHTML = "<img alt=''>";
  lb.addEventListener("click", () => lb.classList.remove("open"));
  document.addEventListener("keydown", (e) => e.key === "Escape" && lb.classList.remove("open"));
  document.body.append(lb);
  document.addEventListener("click", (e) => {
    const f = e.target.closest(".fig, .zoom");
    if (!f) return;
    const img = f.tagName === "IMG" ? f : f.querySelector("img");
    if (!img) return; // 동영상 figure 는 확대하지 않음
    lb.firstChild.src = img.src;
    lb.firstChild.alt = img.alt;
    placeOver(lb);
    lb.classList.add("open");
  });

  /* ---------- scroll progress + back to top ---------- */
  const bar = document.createElement("div");
  bar.id = "scroll-progress";
  const topBtn = document.createElement("button");
  topBtn.id = "back-to-top";
  topBtn.setAttribute("aria-label", "Back to top");
  topBtn.innerHTML = "&#8963;";
  topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  document.body.append(bar, topBtn);
  const onScroll = () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (h > 0 ? (scrollY / h) * 100 : 0) + "%";
    topBtn.classList.toggle("show", scrollY > 600);
  };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll, { passive: true });
  onScroll();

  /* scroll reveal (페이지 렌더링 후 실행) */
  const reveal = () => {
    const els = document.querySelectorAll(".card, .stat, .research-area, .profile, .fig, .year-group");
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver((ents) => ents.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("revealed"); io.unobserve(e.target); }
    }), { threshold: 0.06 });
    els.forEach((el) => { if (el.getBoundingClientRect().top > innerHeight) { el.classList.add("reveal-init"); io.observe(el); } });
  };

  /* ---------- helpers ---------- */
  const TAG = { publication: "Publication", award: "Award", people: "People", grant: "Grant", patent: "Patent", teaching: "Teaching" };
  // 소식 분류 표시: 빨강·검정의 채움(●)/테두리(○)로 구분 (순서 = 필터 뱃지 순서)
  const NEWS_CAT = [
    ["publication", "논문", "Publication"], ["conference", "학술대회", "Conference"], ["patent", "특허", "Patent"],
    ["award", "수상", "Award"], ["grant", "과제", "Grant"], ["teaching", "교육", "Teaching"], ["people", "구성원", "People"],
  ];
  const catLabel = (t) => { const c = NEWS_CAT.find((x) => x[0] === t); return c ? bi(c[1], c[2]) : esc(t); };
  const CHECK = '<svg class="nf-check" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  /* 최신 소식: 분류 뱃지를 여러 개 함께 골라 거를 수 있음 (아무것도 안 고르면 전체) */
  function renderNews(el, limit) {
    if (!el) return;
    const filterEl = $("#news-filter");
    const sel = new Set();
    const draw = () => {
      const items = L.news.filter((n) => !sel.size || sel.has(n.type)).slice(0, limit || 999);
      el.innerHTML = items.map((n) => `<li><span class="news-date">${esc(n.date)}</span><span class="nbadge">${catLabel(n.type)}</span><span>${n.link ? `<a href="${esc(n.link)}">${T(n.text)}</a>` : T(n.text)}</span></li>`).join("");
      if (filterEl) filterEl.querySelectorAll(".nf-chip[data-t]").forEach((b) => {
        const on = sel.has(b.dataset.t);
        b.classList.toggle("on", on);
        b.setAttribute("aria-pressed", on);
      });
      const all = filterEl && filterEl.querySelector(".nf-all");
      if (all) all.classList.toggle("on", !sel.size);
    };
    if (filterEl) {
      const cnt = (t) => L.news.filter((n) => n.type === t).length;
      filterEl.setAttribute("role", "group");
      filterEl.setAttribute("aria-label", "News categories");
      filterEl.innerHTML = NEWS_CAT.map(([t]) => `<button type="button" class="nf-chip" data-t="${t}" aria-pressed="false">${catLabel(t)}<span class="nf-cnt">${cnt(t)}</span>${CHECK}</button>`).join("")
        + `<button type="button" class="nf-chip nf-all">${bi("전체 보기", "Show all")}</button>`;
      filterEl.addEventListener("click", (e) => {
        const b = e.target.closest(".nf-chip");
        if (!b) return;
        if (b.classList.contains("nf-all")) sel.clear();
        else sel.has(b.dataset.t) ? sel.delete(b.dataset.t) : sel.add(b.dataset.t);
        draw();
      });
    }
    draw();
  }

  /* ---------- HOME ---------- */
  if (page === "home") {
    renderNews($("#news"), 10);
    const co = $("#co-research");
    if (co && L.coResearch) {
      const GROUPS = [["industry", "산업체", "Industry"], ["academia", "대학 · 연구실", "Universities & Labs"]];
      const host = (u) => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch (e) { return ""; } };
      co.innerHTML = GROUPS.map(([g, ko, en]) => {
        const items = L.coResearch.filter((p) => p.group === g);
        if (!items.length) return "";
        return `<div class="co-group"><h3>${bi(ko, en)}</h3><ul class="co-grid">${items.map((p) => `
          <li><a class="co-card" href="${esc(p.url)}" target="_blank" rel="noopener">
            <span class="co-logo"><img src="${esc(p.logo)}" alt="" loading="lazy"></span>
            <span class="co-name">${T(p.name)}</span>
            ${p.sub ? `<span class="co-sub">${T(p.sub)}</span>` : ""}
            <span class="co-site">${esc(host(p.url))}</span>
          </a></li>`).join("")}</ul></div>`;
      }).join("");
    }
  }

  /* ---------- MEMBERS ---------- */
  if (page === "members") {
    const p = L.pi;
    const tl = (arr) => arr.map((x) => `<li><span class="when">${T(x.when)}</span><span>${T(x.what)}${x.note ? `<span class="tl-note">${T(x.note)}</span>` : ""}</span></li>`).join("");
    $("#pi").innerHTML = `
      <div>
        <h2>${bi(`${esc(p.name)} <span class="en">${esc(p.nameEn)}</span>`, `${esc(p.nameEn)} <span class="en">${esc(p.name)}</span>`)}</h2>
        <div class="role">${T(p.title).replace(/Senior Member of the IEEE/g, "<em>$&</em>")}</div>
        <h3 class="subhead">Research Interests</h3>
        <ul>${p.interests.map((i) => `<li>${T(i)}</li>`).join("")}</ul>
        ${p.education ? `<h3 class="subhead">Education</h3>
        <ul class="timeline">${tl(p.education)}</ul>` : ""}
        <h3 class="subhead">Career</h3>
        <ul class="timeline">${tl(p.career)}</ul>
        <h3 class="subhead">Professional Service</h3>
        <ul class="timeline">${tl(p.service)}</ul>
        <p><a class="more-link" href="awards.html">Awards &amp; Honors</a></p>
      </div>`;
    // 한국어 화면: 한글 이름 + 영문 이름, 영어 화면: 영문 이름 + 한글 이름 (영문 이름이 없으면 한 줄)
    const nameHTML = (n) => {
      const ko = esc(n.ko ?? n), en = esc(n.en ?? n.ko ?? n);
      return en === ko ? `<h3>${ko}</h3>` : `<h3>${bi(ko, en)}</h3><div class="alt-name">${bi(en, ko)}</div>`;
    };
    // 구성원 뱃지(직위 아래 표시): content.js 의 badge 값
    const BADGE = { startup: bi("연구실 창업", "Lab Startup"), professor: bi("교수채용", "Faculty Appointment") };
    const people = (list) => list.length
      ? `<div class="grid c4 people-grid">${list.map((m) => `<div class="card person">
          ${m.photo
            ? `<div class="avatar"><img src="${esc(m.photo)}" alt="${esc(plain(m.name))}" loading="lazy"></div>`
            : `<div class="avatar no-photo" role="img" aria-label="${esc(L.name)}"><img src="assets/img/emblem.png" alt=""><b>${esc(L.name)}</b></div>`}
          ${nameHTML(m.name)}
          <div class="pos">${T(m.pos)}</div>
          ${BADGE[m.badge] ? `<div class="member-badge-row"><span class="member-badge ${m.badge}">${BADGE[m.badge]}</span></div>` : ""}
          ${m.edu?.length ? `<ul class="edu">${mergeEdu(m.edu).map((e) => `<li>${T(e)}</li>`).join("")}</ul>` : ""}
          ${m.work ? `<div class="work">${T(m.work)}</div>` : ""}
          ${m.topic ? `<div class="topic">${T(m.topic)}</div>` : ""}</div>`).join("")}</div>`
      : `<div class="empty-note">${bi("구성원 정보 업데이트 예정", "Member information coming soon")}</div>`;
    $("#grad").innerHTML = people(L.members.grad || []);
    $("#ug").innerHTML = people(L.members.undergrad || []);
    $("#alumni").innerHTML = people([...L.alumni].sort((a, b) => (b.year || 0) - (a.year || 0)));
    $("#contact-addr").innerHTML = T(c.address);
  }

  /* ---------- TEACHING ---------- */
  if (page === "teaching") {
    $("#courses").innerHTML = (L.teaching || []).map((t, i) => {
      const tag = t.href ? "a" : "div";
      return `<${tag} class="card course${t.href ? " linked" : ""}"${t.href ? ` href="${esc(t.href)}"` : ""}>
        <div class="body"><div class="num">${String(i + 1).padStart(2, "0")}</div>
        <h3>${bi(esc(t.ko), esc(t.en))}</h3>
        <p>${bi(esc(t.en), esc(t.ko))}</p>
        ${t.href ? `<span class="more-link">${bi("과제 보기", "View Projects")}</span>` : ""}
        ${t.term ? `<span class="term">${T(t.term)}</span>` : ""}</div></${tag}>`;
    }).join("");

    /* 비교과과정: 연도별(최신 연도 먼저) → 프로그램 → 차시별 교재 링크 */
    const ex = $("#extracurricular");
    const EX_KIND = { lecture: ["📢", "특강", "Lecture"], camp: ["🏕️", "단기특화", "Boot Camp"], hands: ["⚡", "실습", "Hands-on"], sw: ["🧲", "해석 교육", "Simulation"] };
    if (ex) {
      const progs = (L.extracurricular || []).slice().sort((a, b) => String(b.year).localeCompare(String(a.year)));
      const years = [...new Set(progs.map((p) => p.year))];
      ex.innerHTML = years.map((y) => `<div class="year-group"><h3>${esc(y)}</h3>
        ${progs.filter((p) => p.year === y).map((p) => `<div class="ex-prog">
          <div class="ex-tags">${EX_KIND[p.kind] ? `<span class="ex-kind k-${p.kind}"><i aria-hidden="true">${EX_KIND[p.kind][0]}</i>${bi(EX_KIND[p.kind][1], EX_KIND[p.kind][2])}</span>` : ""}</div>
          <h4>${T(p.title)}</h4>
          ${(p.people || []).length ? `<p class="ex-people">${p.people.map((x) => `<span>${T(x)}</span>`).join("")}</p>` : ""}
          ${p.file ? `<a class="more-link" href="${esc(p.file)}" target="_blank" rel="noopener">${bi("교육계획 보기 (PDF)", "Course plan (PDF)")}</a>` : ""}
          <ol class="ex-list">${(p.items || []).map((it) => `<li>
            <div class="ex-name">${bi(esc(it.ko), esc(it.en))}${it.date ? ` <span class="ex-date">(${T(it.date)})</span>` : ""}</div>
            ${it.note ? `<div class="ex-note">${T(it.note)}</div>` : ""}
            ${it.file ? `<a class="more-link" href="${esc(it.file)}" target="_blank" rel="noopener">${bi("교재 보기", "Open workbook")}</a>` : ""}
          </li>`).join("")}</ol></div>`).join("")}</div>`).join("");
    }
  }

  /* ---------- CAPSTONE ---------- */
  if (page === "capstone") {
    const list = L.capstone || [];
    $("#cap-count").innerHTML = bi(`${list.length}개 과제`, `${list.length} projects`);
    $("#capstone").innerHTML = list.map((p) => `<article class="cap">
        <button class="cap-video" type="button" data-yt="${esc(p.yt)}" aria-label="Play video: ${esc(p.title.en)}">
          <img src="https://i.ytimg.com/vi/${esc(p.yt)}/hqdefault.jpg" alt="" loading="lazy"><span class="cap-play" aria-hidden="true"></span></button>
        <div class="cap-body">
          <span class="cap-year">${esc(p.year)}</span>
          <h3>${T(p.title)}</h3>
          <ul class="cap-awards">${p.awards.map((a) => `<li>${T(a)}</li>`).join("")}</ul>
          <a class="more-link" href="https://youtu.be/${esc(p.yt)}" target="_blank" rel="noopener">${bi("YouTube에서 보기", "Watch on YouTube")}</a>
        </div></article>`).join("");
    $("#capstone").addEventListener("click", (e) => {
      const b = e.target.closest(".cap-video");
      if (!b) return;
      const f = document.createElement("iframe");
      f.src = `https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1&rel=0`;
      f.title = b.getAttribute("aria-label");
      f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      f.allowFullscreen = true;
      const w = document.createElement("div");
      w.className = "cap-video playing";
      w.appendChild(f);
      b.replaceWith(w);
    });
  }

  /* ---------- GALLERY ---------- */
  if (page === "gallery") {
    const CAT = { conf: ["학술대회", "Conferences"], visit: ["방문 · 교류", "Visits"], life: ["연구실 생활", "Lab Life"] };
    const items = [...L.gallery].sort((a, b) => b.d.localeCompare(a.d));
    const src = (f) => `assets/img/gallery/${esc(f)}`;
    const grid = $("#gal-grid");
    let cat = "all", yr = "all", q = "";
    const txt = (g) => [g.title.ko, g.title.en, g.desc.ko, g.desc.en, ...(g.tags || [])].join(" ").toLowerCase();
    const render = () => {
      const list = items.map((g, i) => ({ g, i })).filter(({ g }) => (cat === "all" || g.cat === cat) && (yr === "all" || g.d.startsWith(yr)) && txt(g).includes(q));
      grid.innerHTML = list.map(({ g, i }) => `
        <article class="gal-card" data-i="${i}" tabindex="0">
          <div class="gal-media"><div class="gal-track">${g.img.map((f) => `<div class="gal-slide" style="background-image:url('${src(f)}')${(g.fit || []).includes(f) ? ";background-size:contain;background-repeat:no-repeat" : ""}"></div>`).join("")}</div></div>
          <span class="gal-badge">${g.img.length} Photo${g.img.length > 1 ? "s" : ""}</span>
          ${g.img.length > 1 ? `<button type="button" class="gal-arrow prev" aria-label="Prev">‹</button><button type="button" class="gal-arrow next" aria-label="Next">›</button><div class="gal-dots">${g.img.map((_, k) => `<i class="${k ? "" : "on"}"></i>`).join("")}</div>` : ""}
          <div class="gal-ov"><span class="gal-pill">${bi(CAT[g.cat][0], CAT[g.cat][1])}</span><h3>${T(g.title)}</h3><p>${T(g.desc)}</p>
            <div class="gal-meta"><span>${esc(g.d.replaceAll("-", "."))}</span>${(g.tags || []).map((t) => `<span>#${esc(t)}</span>`).join("")}</div></div>
        </article>`).join("") || `<p class="gal-empty">${bi("검색 결과가 없습니다.", "No results.")}</p>`;
    };
    $("#gal-filter").innerHTML = [["all", ["전체", "All"]], ...Object.entries(CAT)].map(([k, v]) => `<button type="button" data-c="${k}" class="nf-chip${k === "all" ? " on" : ""}">${bi(v[0], v[1])}</button>`).join("");
    $("#gal-filter").addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      cat = b.dataset.c; $("#gal-filter").querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b)); render();
    });
    // 연도 뱃지 (데이터에 있는 연도만, 최신순)
    const years = [...new Set(items.map((g) => g.d.slice(0, 4)))];
    $("#gal-year").innerHTML = [["all", bi("전체 연도", "All years")], ...years.map((y) => [y, y])].map(([k, v]) => `<button type="button" data-y="${k}" class="nf-chip${k === "all" ? " on" : ""}">${v}</button>`).join("");
    $("#gal-year").addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      yr = b.dataset.y; $("#gal-year").querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b)); render();
    });
    $("#gal-q").addEventListener("input", (e) => { q = e.target.value.trim().toLowerCase(); render(); });

    // 카드 안 사진 넘기기
    const go = (card, k) => {
      const n = card.querySelectorAll(".gal-slide").length; k = (k + n) % n; card.dataset.k = k;
      card.querySelector(".gal-track").style.transform = `translateX(-${k * 100}%)`;
      card.querySelectorAll(".gal-dots i").forEach((d, j) => d.classList.toggle("on", j === k));
    };
    // 상세 모달: 큰 사진 + 설명 패널
    const md = document.createElement("div");
    md.className = "gal-modal";
    md.innerHTML = `<div class="gal-modal-in"><div class="gal-m-media"><button type="button" class="gal-arrow prev" aria-label="Prev">‹</button><button type="button" class="gal-arrow next" aria-label="Next">›</button></div>
      <aside class="gal-m-panel"><button type="button" class="gal-x" aria-label="Close">×</button><div class="gal-m-kicker">Gallery item</div><h2></h2><p class="gal-m-desc"></p><div class="gal-m-box"><span>Category</span><b class="gal-m-cat"></b></div><div class="gal-m-box"><span>Date</span><b class="gal-m-date"></b></div><div class="gal-m-box"><span>Photo</span><b class="gal-m-n"></b></div></aside></div>`;
    document.body.append(md);
    let cur = null, ck = 0;
    const showM = () => { md.querySelector(".gal-m-media").style.backgroundImage = `url('${src(cur.img[ck])}')`; md.querySelector(".gal-m-n").textContent = `${ck + 1} / ${cur.img.length}`; };
    const openM = (g, k) => {
      cur = g; ck = k;
      md.querySelector(".gal-m-cat").innerHTML = bi(CAT[g.cat][0], CAT[g.cat][1]);
      md.querySelector("h2").innerHTML = T(g.title); md.querySelector(".gal-m-desc").innerHTML = T(g.desc);
      md.querySelector(".gal-m-date").textContent = g.d.replaceAll("-", ".");
      md.querySelectorAll(".gal-m-media .gal-arrow").forEach((b) => (b.hidden = g.img.length < 2));
      placeOver(md);
      showM(); md.classList.add("open");
    };
    md.addEventListener("click", (e) => {
      if (e.target.closest(".gal-x") || e.target === md || e.target.classList.contains("gal-modal-in")) return md.classList.remove("open");
      const a = e.target.closest(".gal-arrow"); if (a) { ck = (ck + (a.classList.contains("next") ? 1 : -1) + cur.img.length) % cur.img.length; showM(); }
    });
    document.addEventListener("keydown", (e) => { if (!md.classList.contains("open")) return; if (e.key === "Escape") md.classList.remove("open"); if (e.key === "ArrowRight") md.querySelector(".next").click(); if (e.key === "ArrowLeft") md.querySelector(".prev").click(); });
    const act = (e) => {
      const c = e.target.closest(".gal-card"); if (!c) return;
      const a = e.target.closest(".gal-arrow");
      if (a) { e.stopPropagation(); return go(c, (+c.dataset.k || 0) + (a.classList.contains("next") ? 1 : -1)); }
      openM(items[c.dataset.i], +c.dataset.k || 0);
    };
    grid.addEventListener("click", act);
    grid.addEventListener("keydown", (e) => e.key === "Enter" && act(e));
    render();
  }

  /* ---------- AWARDS ---------- */
  if (page === "awards") {
    const list = (arr) => arr.map((a) => `<li><span class="yr">${esc(a.y)}</span><span>${T(a.t)}</span></li>`).join("");
    $("#awards-pi").innerHTML = list(L.awardsPI);
    $("#awards-st").innerHTML = list(L.awardsStudents);
  }

  /* ---------- PUBLICATIONS ---------- */
  if (page === "publications") {
    const CATS = {
      pt: { label: "Patents", items: D.patents },
      ij: { label: "International Journals", items: D.journals.filter((j) => j.scope === "intl") },
      dj: { label: "Domestic Journals", items: D.journals.filter((j) => j.scope === "dom") },
      ic: { label: "International Conferences", items: D.conferences.filter((j) => j.scope === "intl") },
      dc: { label: "Domestic Conferences", items: D.conferences.filter((j) => j.scope === "dom") },
    };
    const year = (it) => (it.date || it.regDate || "").slice(0, 4);
    const tabsEl = $("#pub-tabs"), listEl = $("#pub-list"), q = $("#pub-q"), ySel = $("#pub-year"), countEl = $("#pub-count");
    const viewEl = $("#pt-view"), ptTop = $("#pt-top"), ptBottom = $("#pt-bottom");
    let cat = (location.hash || "#pt").slice(1);   // 기본 탭: Patents
    if (cat === "portfolio") cat = "pt";
    if (!CATS[cat]) cat = "pt";
    let ptView = "field";   // 특허 탭: "field"(기술분야별) | "year"(연도별)
    const reg7 = (it) => (/^10-(\d{7})/.exec(it.regNo || "") || [])[1] || "";

    tabsEl.innerHTML = Object.entries(CATS).map(([k, v]) => `<button class="tab" data-k="${k}">${v.label}<span class="cnt">${v.items.length}</span></button>`).join("");

    const itemHTML = (it, n) => {
      if (cat === "pt") {
        const ko = esc(it.title), en = it.title_en ? esc(it.title_en) : ko;
        // KIPRIS 상세 페이지: 특허청 DOI(10.8080/출원번호 13자리)가 KIPRIS 로 연결됨
        const appDigits = String(it.appNo || "").replace(/\D/g, "");
        const kipris = appDigits.length === 13 ? `https://doi.org/10.8080/${appDigits}` : "";
        const ext = (inner) => kipris ? `<a href="${kipris}" target="_blank" rel="noopener">${inner}</a>` : inner;
        return `<li class="pub" data-n="${n}"><div><div class="pub-title">${ext(bi(ko, en))}</div>
          ${it.title_en ? `<div class="pub-meta"><i>${bi(en, ko)}</i></div>` : ""}
          <div class="pub-meta">${bi("등록번호", "Reg. No.")} ${esc(it.regNo)} (${esc(it.regDate)}) · ${bi("출원", "Appl.")} ${esc(it.appNo)} (${esc(it.appDate)})<span class="badge">KR</span>${kipris ? `<a class="badge link" href="${kipris}" target="_blank" rel="noopener" title="KIPRIS">KIPRIS ↗</a>` : ""}</div>
          ${it.transfer ? `<div class="pub-meta"><span class="badge transfer-badge"><span class="tb-text">${bi(`기술이전(특허양도) - ${esc(it.transfer.ko)}`, `Technology transfer (patent assignment) - ${esc(it.transfer.en)}`)}</span></span></div>` : ""}
          ${it.joint ? `<div class="pub-meta transfer">${bi(`공동특허 - ${esc(it.joint.ko)}`, `Joint patent - ${esc(it.joint.en)}`)}</div>` : ""}</div></li>`;
      }
      return `<li class="pub" data-n="${n}"><div><div class="pub-title">${esc(it.title)}</div>
        <div class="pub-meta"><i>${esc(it.venue)}</i>, ${esc(it.date)}</div></div></li>`;
    };

    const draw = () => {
      const ko = lang() === "ko";
      const items = CATS[cat].items;
      const years = [...new Set(items.map(year))].sort().reverse();
      const keepY = ySel.value;
      ySel.innerHTML = `<option value="">${ko ? "전체 연도" : "All years"}</option>` + years.map((y) => `<option ${y === keepY ? "selected" : ""}>${y}</option>`).join("");
      const kw = q.value.trim().toLowerCase();
      const filtered = items.filter((it) =>
        (!ySel.value || year(it) === ySel.value) &&
        (!kw || [it.title, it.title_en, it.venue].join(" ").toLowerCase().includes(kw)));
      countEl.textContent = ko ? `${filtered.length}건` : `${filtered.length} ${filtered.length === 1 ? "item" : "items"}`;
      let n = filtered.length, html = "";
      const isPt = cat === "pt";
      [ptTop, ptBottom, viewEl].forEach((el) => el && (el.hidden = !isPt));
      if (viewEl) viewEl.querySelectorAll(".chip").forEach((c) => c.classList.toggle("on", c.dataset.v === ptView));
      if (isPt && ptView === "field") {
        // 기술분야별: content.js 의 patentFields 순서대로 대분류 → 세부기술
        const byNo = new Map(filtered.map((it) => [reg7(it), it]));
        const used = new Set();
        let k = 1;
        (L.patentFields || []).forEach((g) => {
          const subs = g.subs.map((sg) => ({ sg, items: sg.nos.map((no) => byNo.get(no)).filter(Boolean) })).filter((x) => x.items.length);
          if (!subs.length) return;
          const cnt = subs.reduce((a, x) => a + x.items.length, 0);
          html += `<div class="field-group"><h3>${T(g.name)} <span class="cnt">${cnt}</span></h3>`;
          subs.forEach(({ sg, items }) => {
            items.forEach((it) => used.add(reg7(it)));
            html += `<h4>${T(sg.name)}</h4><ol class="pub-list">${items.map((it) => itemHTML(it, k++)).join("")}</ol>`;
          });
          html += `</div>`;
        });
        const rest = filtered.filter((it) => !used.has(reg7(it)));
        if (rest.length) html += `<div class="field-group"><h3>${bi("미분류", "Unclassified")} <span class="cnt">${rest.length}</span></h3><ol class="pub-list">${rest.map((it) => itemHTML(it, k++)).join("")}</ol></div>`;
      } else {
        const groups = {};
        filtered.forEach((it) => (groups[year(it)] ||= []).push(it));
        Object.keys(groups).sort().reverse().forEach((y) => {
          html += `<div class="year-group"><h3>${y}</h3><ol class="pub-list">${groups[y].map((it) => itemHTML(it, n--)).join("")}</ol></div>`;
        });
      }
      listEl.innerHTML = html || `<div class="empty-note">${bi("검색 결과가 없습니다.", "No results found.")}</div>`;
      tabsEl.querySelectorAll(".tab").forEach((t) => t.classList.toggle("on", t.dataset.k === cat));
    };
    if (viewEl) viewEl.addEventListener("click", (e) => {
      const c = e.target.closest(".chip");
      if (!c) return;
      ptView = c.dataset.v;
      draw();
    });
    tabsEl.addEventListener("click", (e) => {
      const t = e.target.closest(".tab");
      if (!t) return;
      cat = t.dataset.k;
      ySel.value = "";
      history.replaceState(null, "", "#" + cat);
      draw();
    });
    q.addEventListener("input", draw);
    ySel.addEventListener("change", draw);
    onLang((l) => {
      q.placeholder = l === "ko" ? "제목, 학술지/학회명으로 검색 (예: DAB, PV, transformer)" : "Search by title or venue (e.g., DAB, PV, transformer)";
      $("#pub-updated").textContent = l === "ko" ? `엑셀 실적 기준 · 최종 갱신 ${D.updated}` : `Last updated ${D.updated}`;
      draw();
    });
  }

  /* ---------- PROJECTS ---------- */
  if ($("#proj-on")) {
    const ROLE = { "연구책임자": "Principal Investigator", "공동연구자": "Co-Investigator" };
    const PEN = L.projectsEn || {}, AEN = L.agencyEn || {};
    const row = (p) => `<tr><td class="period">${esc(p.start)} – ${esc(p.end)}</td>
      <td class="t">${bi(esc(p.title), esc(PEN[p.title] || p.title))}${p.ongoing ? ` <span class="badge solid">${bi("진행중", "Ongoing")}</span>` : ""}</td>
      <td class="sp">${bi(esc(p.agency), esc(AEN[p.agency] || p.agency))}</td><td>${bi(esc(p.role), esc(ROLE[p.role] || p.role))}</td></tr>`;
    const on = D.projects.filter((p) => p.ongoing), done = D.projects.filter((p) => !p.ongoing);
    $("#proj-on").innerHTML = on.map(row).join("") || `<tr><td colspan="4">—</td></tr>`;
    $("#proj-done").innerHTML = done.map(row).join("");
    $("#proj-count").innerHTML = bi(`진행 ${on.length}건 · 완료 ${done.length}건`, `${on.length} ongoing · ${done.length} completed`);
    if (location.hash === "#projects") $("#projects").scrollIntoView(); // 표가 나중에 그려져 위치가 밀리므로 다시 이동
  }

  reveal();
})();
