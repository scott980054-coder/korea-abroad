// 외신의 눈 — 메인 클라이언트 스크립트 (외부 스크립트 분리 · innerHTML 미사용 · 무쿠키)
(function initApp() {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";
  const CREDITS = {
    "econ-1.jpg": { artist: "Ox1997cow", license: "CC BY-SA 3.0", title: "File:Yeouido Skyline seen Yongsan Station 2023.jpg", src: "https://commons.wikimedia.org/wiki/File:Yeouido_Skyline_seen_Yongsan_Station_2023.jpg" },
    "econ-2.jpg": { artist: "S h y numis", license: "CC BY 4.0", title: "File:Skyline of Yeouido, a prominent finance district in Seoul.jpg", src: "https://commons.wikimedia.org/wiki/File:Skyline_of_Yeouido,_a_prominent_finance_district_in_Seoul.jpg" },
    "econ-3.jpg": { artist: "pixabay: @heecheol890102", license: "CC0", title: "File:Yeouido Han River Seoul Bamseom Pixabay 1602524.jpg", src: "https://commons.wikimedia.org/wiki/File:Yeouido_Han_River_Seoul_Bamseom_Pixabay_1602524.jpg" },
    "pol-1.jpg": { artist: "Cjb8293", license: "CC BY-SA 4.0", title: "File:Republic of Korea capitol.jpg", src: "https://commons.wikimedia.org/wiki/File:Republic_of_Korea_capitol.jpg" },
    "pol-2.jpg": { artist: "AnbyG", license: "CC BY-SA 4.0", title: "File:Fountain in National Assembly Building of South Korea.jpg", src: "https://commons.wikimedia.org/wiki/File:Fountain_in_National_Assembly_Building_of_South_Korea.jpg" },
    "pol-3.jpg": { artist: "Cjb8293", license: "CC BY-SA 4.0", title: "File:Pond of the National Assembly in South Korea.jpg", src: "https://commons.wikimedia.org/wiki/File:Pond_of_the_National_Assembly_in_South_Korea.jpg" },
    "soc-1.jpg": { artist: "Sgroey", license: "CC BY-SA 4.0", title: "File:Seoul subway peak hour.jpg", src: "https://commons.wikimedia.org/wiki/File:Seoul_subway_peak_hour.jpg" },
    "soc-2.jpg": { artist: "Sgroey", license: "CC BY-SA 4.0", title: "File:Seoul subway.jpg", src: "https://commons.wikimedia.org/wiki/File:Seoul_subway.jpg" },
    "soc-3.jpg": { artist: "LERK", license: "CC BY-SA 4.0", title: "File:Seoul-metro-425-Hoehyeon-station-platform-20181124-080256.jpg", src: "https://commons.wikimedia.org/wiki/File:Seoul-metro-425-Hoehyeon-station-platform-20181124-080256.jpg" },
    "tech-1.jpg": { artist: "YouTube — Purdue Engineering", license: "CC BY 4.0", title: "File:A semiconductor wafer being removed from processing equipment.jpg", src: "https://commons.wikimedia.org/wiki/File:A_semiconductor_wafer_being_removed_from_processing_equipment.jpg" },
    "tech-2.jpg": { artist: "Sangitiana Fararano", license: "CC BY-SA 2.0", title: "File:Wafer 20110212.jpg", src: "https://commons.wikimedia.org/wiki/File:Wafer_20110212.jpg" },
    "tech-3.jpg": { artist: "DrHughManning", license: "CC BY-SA 4.0", title: "File:Semiconductor Wafer of Microelectronics.jpg", src: "https://commons.wikimedia.org/wiki/File:Semiconductor_Wafer_of_Microelectronics.jpg" },
    "cult-1.jpg": { artist: "Frank Schulenburg", license: "CC BY-SA 4.0", title: "File:Gyeonghoeru (Royal Banquet Hall) at Gyeongbokgung Palace, Seoul.jpg", src: "https://commons.wikimedia.org/wiki/File:Gyeonghoeru_(Royal_Banquet_Hall)_at_Gyeongbokgung_Palace,_Seoul.jpg" },
    "cult-2.jpg": { artist: "Basile Morin", license: "CC BY-SA 4.0", title: "File:Front view of Jibokjae Hall under blue sky at Gyeongbokgung Palace in Seoul.jpg", src: "https://commons.wikimedia.org/wiki/File:Front_view_of_Jibokjae_Hall_under_blue_sky_at_Gyeongbokgung_Palace_in_Seoul.jpg" },
    "cult-3.jpg": { artist: "Basile Morin", license: "CC BY-SA 4.0", title: "File:Finely painted wooden ceiling of Jibokjae Hall seen from below at Gyeongbokgung Palace in Seoul.jpg", src: "https://commons.wikimedia.org/wiki/File:Finely_painted_wooden_ceiling_of_Jibokjae_Hall_seen_from_below_at_Gyeongbokgung_Palace_in_Seoul.jpg" },
    "issue-1.jpg": { artist: "Sgroey", license: "CC BY-SA 4.0", title: "File:Myeongdong night market seoul 4.jpg", src: "https://commons.wikimedia.org/wiki/File:Myeongdong_night_market_seoul_4.jpg" },
    "issue-2.jpg": { artist: "Sgroey", license: "CC BY-SA 4.0", title: "File:Myeongdong night market seoul 1.jpg", src: "https://commons.wikimedia.org/wiki/File:Myeongdong_night_market_seoul_1.jpg" },
    "issue-3.jpg": { artist: "Sgroey", license: "CC BY-SA 4.0", title: "File:Myeongdong night market seoul 3.jpg", src: "https://commons.wikimedia.org/wiki/File:Myeongdong_night_market_seoul_3.jpg" },
    "city-1.jpg": { artist: "Takipoint123", license: "CC BY-SA 4.0", title: "File:Seoul night skyline 2018.jpg", src: "https://commons.wikimedia.org/wiki/File:Seoul_night_skyline_2018.jpg" },
    "city-2.jpg": { artist: "Takipoint123", license: "CC BY-SA 4.0", title: "File:Seoul Night Skyline 2022.jpg", src: "https://commons.wikimedia.org/wiki/File:Seoul_Night_Skyline_2022.jpg" },
    "city-3.jpg": { artist: "Bryan Dorrough", license: "CC BY 2.0", title: "File:Yeouido Night View 2010.jpg", src: "https://commons.wikimedia.org/wiki/File:Yeouido_Night_View_2010.jpg" },
    "city-4.jpg": { artist: "Matt Kieffer from London, United Kingdom", license: "CC BY-SA 2.0", title: "File:Seoul city skyline at night from Namsan Mountain (49174548523).jpg", src: "https://commons.wikimedia.org/wiki/File:Seoul_city_skyline_at_night_from_Namsan_Mountain_(49174548523).jpg" },
    "sec-1.jpg": { artist: "U.S. Air Force photo by Airman 1st Class Catherine Daniel", license: "Public domain", title: "File:Republic of Korea Air Force Academy tours Kadena (8777653).jpg", src: "https://commons.wikimedia.org/wiki/File:Republic_of_Korea_Air_Force_Academy_tours_Kadena_(8777653).jpg" },
    "sec-2.jpg": { artist: "대한민국 국군 Republic of Korea Armed Forces", license: "CC BY-SA 2.0", title: "File:2012.10.31 공군 Max Thunder 훈련 Republic of Korea Air Force (8147193429).jpg", src: "https://commons.wikimedia.org/wiki/File:2012.10.31_%EA%B3%B5%EA%B5%B0_Max_Thunder_%ED%9B%88%EB%A0%A8_Republic_of_Korea_Air_Force_(8147193429).jpg" },
    "diplo-1.jpg": { artist: "Sgroey", license: "CC BY-SA 4.0", title: "File:Gwanghwamun seoul.jpg", src: "https://commons.wikimedia.org/wiki/File:Gwanghwamun_seoul.jpg" },
    "diplo-2.jpg": { artist: "Republic of  Korea", license: "CC BY-SA 2.0", title: "File:Gwanghwamun Square 20220806 06.jpg", src: "https://commons.wikimedia.org/wiki/File:Gwanghwamun_Square_20220806_06.jpg" },
    "diplo-3.jpg": { artist: "Richard Mortel from Riyadh, Saudi Arabia", license: "CC BY 2.0", title: "File:Gwanghwamun Square, Seoul (26259210037).jpg", src: "https://commons.wikimedia.org/wiki/File:Gwanghwamun_Square,_Seoul_(26259210037).jpg" },
    "sec-3.jpg": { artist: "대한민국 국군 Republic of Korea Armed Forces", license: "CC BY-SA 2.0", title: "File:2014.10.8 공군 FA-50 Republic of Korea Air Force (14927112694).jpg", src: "https://commons.wikimedia.org/wiki/File:2014.10.8_%EA%B3%B5%EA%B5%B0_FA-50_Republic_of_Korea_Air_Force_(14927112694).jpg" }
  };

  const YT = ["Ufmu1WD2TSk", "UquaN5PQNks", "Ywy641B8Bt4"];
  const TONE = { pos: "긍정적", neu: "중립", neg: "비판적" };
  const CAT_ORDER = ["경제", "외교", "안보", "정치", "사회", "기술", "여행·문화", "논란"];
  const CAT_IMG = { "경제": "econ", "외교": "diplo", "안보": "sec", "정치": "pol", "사회": "soc", "기술": "tech", "여행·문화": "cult", "논란": "issue" };
  const POOL = {};
  for (const f of Object.keys(CREDITS)) {
    const k = f.split("-")[0];
    (POOL[k] = POOL[k] || []).push(f);
  }

  let ITEMS = [];
  let LAST = "";
  let NOTE = "";
  let USED = new Map();
  const state = { view: "전체", tone: "", region: "", outlet: "", query: "" };

  const el = (tag, cls, txt) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (txt != null) node.textContent = txt;
    return node;
  };
  const svgEl = (tag, attrs) => {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
    return node;
  };
  const safe = (u) => {
    const s = String(u || "");
    return s.startsWith("https://") ? s : null;
  };
  const tone = (t) => (TONE[t] ? t : "neu");
  const isNew = (i) => !!LAST && i.added === LAST;
  const press = (i) => i.kind !== "크리에이터";
  const headline = (it) => it.ko || it.title || "";
  const hash = (s) => {
    let h = 0;
    for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    return h;
  };
  const ytId = (u) => {
    const m = String(u || "").match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\/)([\w-]{11})/);
    return m ? m[1] : null;
  };

  // URL state sync (supports deep links & real ?q= SearchAction)
  function readUrlState() {
    const sp = new URLSearchParams(window.location.search);
    const view = sp.get("view") || "전체";
    const t = sp.get("tone") || "";
    state.view = view;
    state.tone = TONE[t] ? t : "";
    state.region = sp.get("region") || "";
    state.outlet = sp.get("outlet") || "";
    state.query = sp.get("q") || "";
    const inp = document.getElementById("searchInput");
    const clr = document.getElementById("searchClear");
    if (inp) inp.value = state.query;
    if (clr) clr.hidden = !state.query;
  }

  function writeUrlState() {
    if (!window.history || !window.history.replaceState) return;
    const sp = new URLSearchParams();
    if (state.view && state.view !== "전체") sp.set("view", state.view);
    if (state.tone) sp.set("tone", state.tone);
    if (state.region) sp.set("region", state.region);
    if (state.outlet) sp.set("outlet", state.outlet);
    if (state.query.trim()) sp.set("q", state.query.trim());
    const qs = sp.toString();
    const next = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
    try {
      window.history.replaceState(null, "", next);
    } catch (_) { /* ignore on non-http origins */ }
  }

  let toastTimer = null;
  function showToast(msg) {
    const t = document.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
  }

  function announce(msg) {
    const live = document.getElementById("liveStatus");
    if (live) live.textContent = msg;
  }

  function copyText(str, okMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(str)
        .then(() => showToast(okMsg))
        .catch(() => showToast("이 환경에서는 클립보드 복사가 제한되어 있습니다."));
    } else {
      showToast("주소를 길게 눌러 직접 복사해 주세요.");
    }
  }

  function copyLink(url) {
    const u = safe(url);
    if (!u) return;
    copyText(u, "원문 링크를 복사했습니다.");
  }

  function copyInsight(it) {
    const u = safe(it.url) || "https://www.oesineye.com/";
    const parts = [
      `[외신의 눈] ${it.outlet || "해외 매체"} (${TONE[tone(it.tone)]})`,
      headline(it),
      it.view ? `외신의 시선: ${it.view}` : "",
      u
    ].filter(Boolean);
    copyText(parts.join("\n"), "기사 요약과 원문 링크를 복사했습니다.");
  }

  function photoFor(it) {
    if (USED.has(it)) return USED.get(it);
    const id = ytId(it.url);
    let r = null;
    if (id && YT.includes(id)) {
      r = { src: `yt/${id}.jpg`, cap: "영상 화면", yt: true };
    } else {
      const pool = POOL[CAT_IMG[it.cat]] || POOL.city || [];
      const backup = [...(POOL.city || []), ...Object.values(POOL).flat()];
      const taken = new Set([...USED.values()].filter(Boolean).map((v) => v.src));
      const tryPool = (p) => {
        if (!p.length) return null;
        const s = hash(it.url || it.title) % p.length;
        for (let k = 0; k < p.length; k++) {
          const f = p[(s + k) % p.length];
          if (!taken.has(`img/${f}`)) return f;
        }
        return null;
      };
      const f = tryPool(pool) || tryPool(backup) || (pool.length ? pool[hash(it.url) % pool.length] : null);
      if (f) {
        const c = CREDITS[f];
        r = { src: `img/${f}`, cap: `자료사진 · ${c.artist || "Wikimedia Commons"}` };
      }
      if (id) r = r ? { ...r, yt: true } : null;
    }
    USED.set(it, r);
    return r;
  }

  function makePlayIcon() {
    const svg = svgEl("svg", { viewBox: "0 0 48 48", "aria-hidden": "true" });
    svg.appendChild(svgEl("circle", { cx: "24", cy: "24", r: "22", fill: "rgba(11,27,38,.74)", stroke: "#F0A53A", "stroke-width": "2" }));
    svg.appendChild(svgEl("path", { d: "M19 15l14 9-14 9z", fill: "#ffffff" }));
    return svg;
  }

  function pic(it, opts = {}) {
    const p = photoFor(it);
    const d = el("div", "pic");
    if (p) {
      const img = el("img");
      img.src = p.src;
      img.alt = it.outlet ? `${it.outlet} 관련 자료사진` : "관련 자료사진";
      img.width = opts.w || 640;
      img.height = opts.h || 360;
      if (opts.priority) {
        img.loading = "eager";
        img.decoding = "async";
        img.setAttribute("fetchpriority", "high");
      } else {
        img.loading = opts.lazy === false ? "eager" : "lazy";
        img.decoding = "async";
      }
      d.append(img);
      if (opts.cap !== false) d.append(el("span", "cap", p.cap));
    }
    if (opts.play) {
      const pl = el("span", "play");
      pl.appendChild(makePlayIcon());
      d.append(pl);
    }
    if (opts.reach && it.reach) d.append(el("span", "reach", it.reach));
    return d;
  }

  function link(it) {
    const u = safe(it.url);
    const a = el(u ? "a" : "div");
    if (u) {
      a.href = u;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
    return a;
  }

  function kicker(it, opts = {}) {
    const k = el("div", opts.compact ? "kick kick-compact" : "kick");
    if (isNew(it)) k.append(el("span", "new", "NEW"));
    if (it.kind === "크리에이터") k.append(el("span", "cr", "크리에이터"));
    const out = el("span", "out", it.outlet || "");
    out.setAttribute("translate", "no");
    k.append(out);
    if (opts.cat !== false && it.cat) {
      k.append(el("span", "sep", "·"), el("span", "meta-cat", it.cat));
    }
    if (it.region && opts.region) {
      k.append(el("span", "sep", "·"), el("span", "meta-reg", it.region));
    }
    if (it.date) {
      k.append(el("span", "sep", "·"), el("span", "meta-date", it.date));
    }
    k.append(el("span", `tone ${tone(it.tone)}`, TONE[tone(it.tone)]));
    return k;
  }

  function hasActiveFilter() {
    return !!(state.tone || state.region || state.outlet || state.query.trim());
  }

  function filteredItems(base) {
    const q = state.query.trim().toLowerCase();
    return base.filter((it) => {
      if (state.tone && tone(it.tone) !== state.tone) return false;
      if (state.region && it.region !== state.region) return false;
      if (state.outlet && it.outlet !== state.outlet) return false;
      if (q) {
        const hay = [it.ko, it.title, it.outlet, it.view, it.cat, it.region].filter(Boolean).join(" ").toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function countBy(f, src = ITEMS) {
    const c = {};
    for (const i of src) {
      const k = f(i);
      if (k) c[k] = (c[k] || 0) + 1;
    }
    return Object.entries(c).sort((a, b) => b[1] - a[1]);
  }

  function renderTabs() {
    const tabs = document.getElementById("tabs");
    if (!tabs) return;
    tabs.textContent = "";
    const cats = [...CAT_ORDER, ...new Set(ITEMS.filter(press).map((i) => i.cat))]
      .filter((c, i, a) => c && a.indexOf(c) === i && ITEMS.some((x) => press(x) && x.cat === c));
    const names = ["전체", ...cats, "크리에이터"];
    if (!names.includes(state.view)) state.view = "전체";
    for (const name of names) {
      const b = el("button", "tab", name);
      b.type = "button";
      b.id = `tab-${name}`;
      if (name !== "전체") {
        const n = name === "크리에이터"
          ? ITEMS.filter((i) => !press(i)).length
          : ITEMS.filter((i) => press(i) && i.cat === name).length;
        b.append(el("span", "n", String(n)));
      }
      b.setAttribute("aria-current", state.view === name ? "page" : "false");
      b.onclick = () => go(name);
      tabs.append(b);
    }
  }

  function syncFilterStates() {
    document.querySelectorAll("#toneFilters button[data-tone]").forEach((b) => {
      b.setAttribute("aria-pressed", String(state.tone === b.dataset.tone));
    });
    document.querySelectorAll("#regionFilters button[data-region]").forEach((b) => {
      b.setAttribute("aria-pressed", String(state.region === b.dataset.region));
    });
    const resetBtn = document.getElementById("filterReset");
    if (resetBtn) resetBtn.hidden = !hasActiveFilter();
  }

  function renderFilterBar() {
    const tf = document.getElementById("toneFilters");
    const rf = document.getElementById("regionFilters");
    if (!tf || !rf) return;
    if (!tf.childElementCount) {
      tf.append(el("span", "flabel", "논조"));
      const tones = [["", "전체"], ["pos", "긍정적"], ["neu", "중립"], ["neg", "비판적"]];
      for (const [val, label] of tones) {
        const b = el("button", "fchip");
        b.type = "button";
        b.dataset.tone = val;
        b.setAttribute("aria-pressed", String(state.tone === val));
        if (val) {
          const d = el("i", `cdot ${val}`);
          d.setAttribute("aria-hidden", "true");
          b.append(d);
        }
        b.append(document.createTextNode(label));
        b.onclick = () => {
          state.tone = (state.tone === val && val) ? "" : val;
          renderInteractive();
        };
        tf.append(b);
      }
    }
    const regs = countBy((i) => i.region).map(([r]) => r);
    if (regs.length && !rf.childElementCount) {
      rf.append(el("span", "flabel", "지역"));
      for (const r of ["", ...regs]) {
        const b = el("button", "fchip", r || "전체 지역");
        b.type = "button";
        b.dataset.region = r;
        b.setAttribute("aria-pressed", String(state.region === r));
        b.onclick = () => {
          state.region = (state.region === r && r) ? "" : r;
          renderInteractive();
        };
        rf.append(b);
      }
    }
    syncFilterStates();
  }

  function resetFilters() {
    state.tone = "";
    state.region = "";
    state.outlet = "";
    state.query = "";
    const inp = document.getElementById("searchInput");
    const clr = document.getElementById("searchClear");
    if (inp) inp.value = "";
    if (clr) clr.hidden = true;
    renderInteractive();
  }

  function go(name) {
    state.view = name;
    writeUrlState();
    renderTabs();
    renderMain();
    renderAside();
    window.scrollTo({
      top: 0,
      behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth"
    });
  }

  // Breaking Ticker with Pause/Play toggle + hover/focus pause
  let rollTimer = null;
  let rollNodes = [];
  let rollCur = 0;
  let rollHoverPaused = false;
  let rollUserPaused = false;

  function stepRoll(dir) {
    if (rollNodes.length < 2) return;
    const prev = rollNodes[rollCur];
    prev.className = `item ${dir > 0 ? "out" : "wait"}`;
    rollCur = (rollCur + dir + rollNodes.length) % rollNodes.length;
    const next = rollNodes[rollCur];
    next.className = `item ${dir > 0 ? "wait" : "out"}`;
    void next.offsetWidth;
    next.className = "item";
    setTimeout(() => {
      if (prev !== rollNodes[rollCur]) prev.className = "item wait";
    }, 480);
  }

  function syncRollPauseBtn() {
    const btn = document.getElementById("rollPause");
    if (!btn) return;
    btn.setAttribute("aria-pressed", String(rollUserPaused));
    btn.setAttribute("aria-label", rollUserPaused ? "속보 자동 넘김 재생" : "속보 자동 넘김 일시정지");
    while (btn.firstChild) btn.removeChild(btn.firstChild);
    const svg = svgEl("svg", { viewBox: "0 0 12 12", fill: "currentColor", "aria-hidden": "true" });
    if (rollUserPaused) {
      svg.appendChild(svgEl("polygon", { points: "3,1.5 10.5,6 3,10.5" }));
    } else {
      svg.appendChild(svgEl("rect", { x: "2", y: "1.5", width: "3", height: "9", rx: "0.6" }));
      svg.appendChild(svgEl("rect", { x: "7", y: "1.5", width: "3", height: "9", rx: "0.6" }));
    }
    btn.appendChild(svg);
  }

  function renderRoll() {
    const roll = document.getElementById("roll");
    if (!roll) return;
    roll.textContent = "";
    clearInterval(rollTimer);
    const fresh = ITEMS.filter(isNew);
    const src = (fresh.length ? fresh : ITEMS).slice(0, 8);
    if (!src.length) {
      const d = el("div", "item");
      d.append(el("span", "", "아직 들어온 기사가 없습니다."));
      roll.append(d);
      rollNodes = [];
      return;
    }
    rollNodes = src.map((it, i) => {
      const a = link(it);
      a.className = `item${i ? " wait" : ""}`;
      const b = el("b", "", it.outlet || "");
      b.setAttribute("translate", "no");
      a.append(b, el("span", "", headline(it)));
      roll.append(a);
      return a;
    });
    rollCur = 0;
    const reduced = matchMedia("(prefers-reduced-motion:reduce)").matches;
    if (reduced) rollUserPaused = true;
    syncRollPauseBtn();
    if (rollNodes.length > 1 && !reduced) {
      rollTimer = setInterval(() => {
        if (!rollHoverPaused && !rollUserPaused) stepRoll(1);
      }, 5200);
    }
  }

  function activeFilterBanner(count) {
    const bar = el("div", "active-bar");
    bar.append(el("strong", "", `조건에 맞는 항목 ${count}건`));
    if (state.view !== "전체") bar.append(el("span", "tag-pill", `섹션: ${state.view}`));
    if (state.tone) bar.append(el("span", "tag-pill", `논조: ${TONE[state.tone]}`));
    if (state.region) bar.append(el("span", "tag-pill", `지역: ${state.region}`));
    if (state.outlet) bar.append(el("span", "tag-pill", `매체: ${state.outlet}`));
    if (state.query.trim()) bar.append(el("span", "tag-pill", `검색: “${state.query.trim()}”`));
    const clr = el("button", "clear-all", "필터 모두 지우기");
    clr.type = "button";
    clr.onclick = resetFilters;
    bar.append(clr);
    return bar;
  }

  function frontPage(main) {
    const pressItems = ITEMS.filter(press);
    if (!pressItems.length) {
      main.append(el("p", "empty", "아직 수록된 외신 기사가 없습니다. 매일 오전 6시 47분 자동 수집이 끝나면 이곳에 표시됩니다."));
      return;
    }
    const sorted = [...pressItems].sort((a, b) => (isNew(b) - isNew(a)) || String(b.sort).localeCompare(String(a.sort)));
    const [top, ...rest] = sorted;
    const subs = rest.slice(0, 4);

    const lead = el("section", "lead");
    lead.setAttribute("aria-label", "주요 외신 기사");
    const topWrap = el("article", "top-card");
    const t = link(top);
    t.classList.add("top-link");
    t.append(pic(top, { priority: true, w: 640, h: 360 }), kicker(top, { region: true }), el("h2", "hl", headline(top)));
    if (top.title) {
      const en = el("span", "en", top.title);
      en.setAttribute("translate", "no");
      t.append(en);
    }
    topWrap.append(t);

    if (top.view) {
      const vq = el("p", "view-quote");
      vq.append(el("span", "vq-badge", "외신의 시선"), el("span", "vq-text", top.view));
      topWrap.append(vq);
    }
    const acts = el("div", "card-actions");
    const ext = link(top);
    ext.classList.add("act-ext");
    ext.textContent = "원문 기사 보기 ↗";
    const cpy = el("button", "copy-btn", "링크 복사");
    cpy.type = "button";
    cpy.onclick = () => copyLink(top.url);
    const share = el("button", "copy-btn", "요약 복사");
    share.type = "button";
    share.onclick = () => copyInsight(top);
    acts.append(ext, cpy, share);
    topWrap.append(acts);

    const s = el("div", "subs");
    for (const it of subs) {
      const a = link(it);
      const en = el("span", "en clamp2", it.title || "");
      en.setAttribute("translate", "no");
      a.append(kicker(it, { compact: true }), el("h3", "hl clamp3", headline(it)), pic(it, { cap: false, lazy: false, w: 216, h: 162 }), en);
      s.append(a);
    }
    lead.append(topWrap, s);
    main.append(lead);

    const used = new Set([top, ...subs]);
    const blocks = el("div", "blocks");
    const cats = [...CAT_ORDER, ...new Set(pressItems.map((i) => i.cat))].filter((c, i, a) => c && a.indexOf(c) === i);
    cats.forEach((c) => {
      const list = pressItems.filter((i) => i.cat === c);
      if (!list.length) return;
      const pick = [...list.filter((i) => !used.has(i)), ...list.filter((i) => used.has(i))].slice(0, 4);
      const b = el("section", "block");
      const h = el("div", "sec-h");
      h.append(el("h2", "", c));
      const m = el("button", "more", `${list.length}건 전체 보기 ›`);
      m.type = "button";
      m.dataset.go = c;
      h.append(m);
      const ul = el("ul");
      pick.forEach((it, idx) => {
        const li = el("li");
        const a = link(it);
        if (idx === 0) a.append(pic(it, { lazy: true, w: 480, h: 270 }));
        a.append(kicker(it, { cat: false }), el("h3", "hl clamp2", headline(it)));
        if (it.view) {
          const sum = el("p", "sum clamp2");
          sum.append(el("b", "", "시선"), document.createTextNode(` ${it.view}`));
          a.append(sum);
        }
        li.append(a);
        ul.append(li);
      });
      b.append(h, ul);
      blocks.append(b);
    });
    main.append(blocks);
  }

  function listPage(main, titleText, list) {
    if (hasActiveFilter()) main.append(activeFilterBanner(list.length));
    const wrap = el("section", "listv");
    const h = el("div", "sec-h");
    h.append(el("h2", "", titleText), el("span", "more", `${list.length}건`));
    wrap.append(h);
    if (!list.length) {
      const box = el("div", "empty-box");
      box.append(el("p", "empty", "조건에 맞는 기사나 영상이 없습니다. 필터를 줄이거나 검색어를 바꿔 보세요."));
      const btn = el("button", "act-ext", "필터 초기화");
      btn.type = "button";
      btn.onclick = resetFilters;
      box.append(btn);
      wrap.append(box);
      main.append(wrap);
      announce("조건에 맞는 항목이 없습니다.");
      return;
    }
    announce(`${titleText} ${list.length}건이 표시되었습니다.`);
    for (const it of list) {
      const row = el("article", "row-item");
      const txt = el("div", "txt");
      const a = link(it);
      a.append(kicker(it, { region: true }), el("h3", "hl", headline(it)));
      if (it.title) {
        const en = el("span", "en", it.title);
        en.setAttribute("translate", "no");
        a.append(en);
      }
      txt.append(a);
      if (it.view) {
        const vw = el("p", "view");
        vw.append(el("span", "vq-badge", "외신의 시선"), el("span", "", it.view));
        txt.append(vw);
      }
      const ract = el("div", "row-actions");
      const cpy = el("button", "copy-btn", "링크 복사");
      cpy.type = "button";
      cpy.onclick = () => copyLink(it.url);
      const share = el("button", "copy-btn", "요약 복사");
      share.type = "button";
      share.onclick = () => copyInsight(it);
      ract.append(cpy, share);
      txt.append(ract);

      const mediaLink = link(it);
      mediaLink.append(pic(it, { cap: false, lazy: true, w: 320, h: 180, play: it.kind === "크리에이터", reach: it.kind === "크리에이터" }));
      row.append(txt, mediaLink);
      wrap.append(row);
    }
    main.append(wrap);
  }

  function renderMain() {
    const main = document.getElementById("main");
    if (!main) return;
    main.textContent = "";
    const filtering = hasActiveFilter();
    const front = state.view === "전체" && !filtering;
    if (front) {
      frontPage(main);
    } else {
      const base = state.view === "전체"
        ? ITEMS
        : ITEMS.filter((i) => (state.view === "크리에이터" ? !press(i) : (press(i) && i.cat === state.view)));
      const list = filteredItems(base);
      const heading = filtering && state.view === "전체" ? "검색·필터 결과" : state.view;
      listPage(main, heading, list);
    }
    const band = document.getElementById("band");
    const wallsec = document.getElementById("wallsec");
    const photosec = document.getElementById("photosec");
    if (band) band.hidden = !front || !ITEMS.some((i) => !press(i));
    if (wallsec) wallsec.hidden = !front || !ITEMS.some((i) => i.view);
    if (photosec) photosec.hidden = !front || !ITEMS.length;
  }

  function rankList(entries, mode) {
    const ol = el("ol", "rank");
    const max = entries[0] ? entries[0][1] : 1;
    for (const [k, v] of entries) {
      const li = el("li");
      const btn = el("button", "k", k);
      btn.type = "button";
      if (mode === "outlet") btn.setAttribute("translate", "no");
      if (mode === "cat") {
        btn.setAttribute("aria-pressed", String(state.view === k));
        btn.onclick = () => go(k);
      } else {
        btn.setAttribute("aria-pressed", String(state.outlet === k));
        btn.onclick = () => {
          state.outlet = state.outlet === k ? "" : k;
          renderInteractive();
        };
      }
      li.append(btn, el("span", "v", `${v}건`));
      const m = el("span", "meter");
      const i = el("i");
      i.style.width = `${(v / max) * 100}%`;
      m.append(i);
      li.append(m);
      ol.append(li);
    }
    return ol;
  }

  function renderAside() {
    const aside = document.getElementById("aside");
    if (!aside) return;
    aside.textContent = "";
    const total = ITEMS.length;
    const fresh = ITEMS.filter(isNew).length;
    const outlets = new Set(ITEMS.map((i) => i.outlet)).size;

    const br = el("section", "card brief");
    const h = el("h3", "", "오늘의 브리핑");
    h.append(el("small", "", LAST ? `${LAST.replace(/-/g, ".")} 기준` : ""));
    br.append(h);
    const row = el("div", "row");
    for (const [n, l] of [[fresh, "새 기사"], [total, "전체 수록"], [outlets, "매체·채널"]]) {
      const s = el("div", "stat");
      s.append(el("b", "", String(n)), el("span", "", l));
      row.append(s);
    }
    br.append(row);

    const bar = el("div", "bar");
    bar.setAttribute("role", "img");
    const leg = el("div", "legend");
    const barColors = { pos: "var(--pos-dot)", neu: "var(--neu-dot)", neg: "var(--neg-dot)" };
    const summaryParts = [];
    for (const t of ["pos", "neu", "neg"]) {
      const n = ITEMS.filter((i) => tone(i.tone) === t).length;
      const pct = total ? Math.round((n / total) * 100) : 0;
      summaryParts.push(`${TONE[t]} ${n}건(${pct}%)`);
      const sp = el("span");
      sp.style.width = `${total ? (n / total) * 100 : 0}%`;
      sp.style.background = barColors[t];
      bar.append(sp);
      const lb = el("button", "legend-btn");
      lb.type = "button";
      lb.setAttribute("aria-pressed", String(state.tone === t));
      const dot = el("i");
      dot.style.background = barColors[t];
      lb.append(dot, document.createTextNode(`${TONE[t]} ${n} (${pct}%)`));
      lb.onclick = () => {
        state.tone = state.tone === t ? "" : t;
        renderInteractive();
      };
      leg.append(lb);
    }
    bar.setAttribute("aria-label", `논조 분포: ${summaryParts.join(", ")}`);
    br.append(bar, leg);
    if (NOTE) br.append(el("p", "", `최근 수집 · ${NOTE}`));
    aside.append(br);

    const topic = el("section", "card");
    const th = el("h3", "", "많이 다룬 주제");
    th.append(el("small", "", "눌러서 이동"));
    topic.append(th, rankList(countBy((i) => (press(i) ? i.cat : null)).slice(0, 6), "cat"));
    aside.append(topic);

    const out = el("section", "card");
    const oh = el("h3", "", "한국을 자주 다룬 매체");
    oh.append(el("small", "", "눌러서 필터"));
    out.append(oh, rankList(countBy((i) => i.outlet).slice(0, 5), "outlet"));
    aside.append(out);

    const rs = countBy((i) => i.region);
    const rmax = rs[0] ? rs[0][1] : 1;
    const reg = el("section", "card");
    const rh = el("h3", "", "어디서 보도했나");
    rh.append(el("small", "", "눌러서 필터"));
    reg.append(rh);
    const box = el("div", "regions");
    for (const [k, v] of rs) {
      const r = el("button", "r-btn");
      r.type = "button";
      r.setAttribute("aria-pressed", String(state.region === k));
      r.onclick = () => {
        state.region = state.region === k ? "" : k;
        renderInteractive();
      };
      r.append(el("span", "", k));
      const m = el("span", "m");
      const i = el("i");
      i.style.width = `${(v / rmax) * 100}%`;
      m.append(i);
      r.append(m, el("span", "c", String(v)));
      box.append(r);
    }
    reg.append(box);
    aside.append(reg);
  }

  function renderBand() {
    const v = document.getElementById("vids");
    if (!v) return;
    v.textContent = "";
    for (const it of ITEMS.filter((i) => !press(i)).slice(0, 4)) {
      const a = link(it);
      a.classList.add("vid");
      const ch = el("span", "ch", (it.outlet || "") + (it.date ? ` · ${it.date}` : ""));
      ch.setAttribute("translate", "no");
      a.append(
        pic(it, { play: true, reach: true, cap: false, lazy: true, w: 320, h: 180 }),
        ch,
        el("h3", "hl clamp2", headline(it)),
        el("span", "view-line", `시선 · ${it.view || ""}`)
      );
      v.append(a);
    }
  }

  function renderPhotos() {
    const w = document.getElementById("photos");
    if (!w) return;
    w.textContent = "";
    const picks = ITEMS.filter(press).slice(0, 6);
    for (const it of picks) {
      const a = link(it);
      a.append(pic(it, { lazy: true, w: 400, h: 300 }));
      const ov = el("div", "ov");
      const sm = el("small", "", `${it.outlet || ""} · ${it.cat || ""}`);
      sm.setAttribute("translate", "no");
      ov.append(sm, el("span", "hl clamp2", headline(it)));
      a.append(ov);
      w.append(a);
    }
  }

  function renderWall() {
    const w = document.getElementById("wall");
    if (!w) return;
    w.textContent = "";
    const seen = new Set();
    const picks = [];
    for (const i of ITEMS) {
      if (i.view && !seen.has(i.outlet)) {
        seen.add(i.outlet);
        picks.push(i);
      }
      if (picks.length === 6) break;
    }
    for (const it of picks) {
      const a = link(it);
      const qm = el("span", "qmark", "“");
      qm.setAttribute("aria-hidden", "true");
      const by = el("div", "by");
      const out = el("span", "", it.outlet || "");
      out.setAttribute("translate", "no");
      by.append(out, el("span", `tone ${tone(it.tone)}`, TONE[tone(it.tone)]));
      a.append(qm, el("q", "", it.view), by);
      w.append(a);
    }
  }

  function renderCredits() {
    const ul = document.getElementById("credits");
    if (!ul) return;
    ul.textContent = "";
    for (const [f, c] of Object.entries(CREDITS)) {
      const li = el("li");
      const u = safe(c.src);
      const a = el(u ? "a" : "span", "");
      if (u) {
        a.href = u;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }
      a.textContent = (c.title || f).replace(/^File:/, "");
      li.append(a, document.createTextNode(` · ${c.artist} · ${c.license}`));
      ul.append(li);
    }
    ul.append(el("li", "", "영상 썸네일 · 각 유튜브 영상"));
  }

  function renderInteractive() {
    writeUrlState();
    syncFilterStates();
    renderMain();
    renderAside();
  }

  function renderAll() {
    USED = new Map();
    renderTabs();
    renderFilterBar();
    renderRoll();
    renderMain();
    renderAside();
    renderBand();
    renderPhotos();
    renderWall();
  }

  // Reading progress hairline (compositor-only scaleX, disabled on reduced motion)
  (function initProgress() {
    const bar = document.getElementById("readProgress");
    if (!bar || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    };
    window.addEventListener("scroll", () => {
      if (!raf) raf = requestAnimationFrame(update);
    }, { passive: true });
    update();
  })();

  // Wire UI controls
  document.addEventListener("click", (e) => {
    const g = e.target.closest("[data-go]");
    if (g) go(g.dataset.go);
  });

  const brandHome = document.getElementById("brandHome");
  if (brandHome) {
    brandHome.addEventListener("click", (e) => {
      e.preventDefault();
      state.view = "전체";
      resetFilters();
      window.scrollTo({ top: 0, behavior: "auto" });
    });
  }

  const filterReset = document.getElementById("filterReset");
  if (filterReset) filterReset.addEventListener("click", resetFilters);

  const searchInput = document.getElementById("searchInput");
  const searchClear = document.getElementById("searchClear");
  if (searchInput && searchClear) {
    searchInput.addEventListener("input", () => {
      state.query = searchInput.value;
      searchClear.hidden = !state.query;
      renderInteractive();
    });
    searchClear.addEventListener("click", () => {
      state.query = "";
      searchInput.value = "";
      searchClear.hidden = true;
      searchInput.focus();
      renderInteractive();
    });
  }

  // Instant keyboard shortcuts (zero animation delay)
  document.addEventListener("keydown", (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const tag = (document.activeElement && document.activeElement.tagName) || "";
    const inField = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
    if (e.key === "/" && !inField && searchInput) {
      e.preventDefault();
      searchInput.focus();
      searchInput.select();
    } else if (e.key === "Escape") {
      if (document.activeElement === searchInput) {
        if (state.query) {
          state.query = "";
          searchInput.value = "";
          if (searchClear) searchClear.hidden = true;
          renderInteractive();
        } else {
          searchInput.blur();
        }
      } else if (hasActiveFilter()) {
        resetFilters();
      }
    }
  });

  const rollWrap = document.querySelector(".breaking");
  if (rollWrap) {
    rollWrap.addEventListener("mouseenter", () => { rollHoverPaused = true; });
    rollWrap.addEventListener("mouseleave", () => { rollHoverPaused = false; });
    rollWrap.addEventListener("focusin", () => { rollHoverPaused = true; });
    rollWrap.addEventListener("focusout", () => { rollHoverPaused = false; });
  }
  const rollPrev = document.getElementById("rollPrev");
  const rollNext = document.getElementById("rollNext");
  const rollPause = document.getElementById("rollPause");
  if (rollPrev) rollPrev.addEventListener("click", () => stepRoll(-1));
  if (rollNext) rollNext.addEventListener("click", () => stepRoll(1));
  if (rollPause) {
    rollPause.addEventListener("click", () => {
      rollUserPaused = !rollUserPaused;
      syncRollPauseBtn();
    });
  }

  window.addEventListener("popstate", () => {
    readUrlState();
    renderAll();
  });

  // Locale-aware Korean date formatting
  (function initToday() {
    const node = document.getElementById("today");
    if (!node) return;
    try {
      node.textContent = new Intl.DateTimeFormat("ko-KR", {
        year: "numeric",
        month: "long",
        day: "numeric",
        weekday: "short"
      }).format(new Date());
    } catch (_) {
      const d = new Date();
      node.textContent = `${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일`;
    }
  })();

  renderCredits();
  readUrlState();

  (async () => {
    const main = document.getElementById("main");
    try {
      const [items, st] = await Promise.all([
        fetch("data/items.json", { cache: "no-cache" }).then((r) => {
          if (!r.ok) throw new Error(`HTTP ${r.status}`);
          return r.json();
        }),
        fetch("data/status.json", { cache: "no-cache" }).then((r) => {
          if (!r.ok) throw new Error(`HTTP ${r.status}`);
          return r.json();
        })
      ]);
      LAST = String(st.lastRun || "");
      NOTE = String(st.note || "");
      const upd = document.getElementById("upd");
      if (upd) upd.textContent = LAST ? `${LAST.replace(/-/g, ".")} 업데이트` : "업데이트 대기";
      ITEMS = (Array.isArray(items) ? items : []).sort((a, b) => String(b.sort).localeCompare(String(a.sort)));
      renderAll();
    } catch (_) {
      if (main) {
        main.textContent = "";
        main.append(el("p", "empty", "기사 데이터를 불러오지 못했습니다. 잠시 뒤 새로고침해 주세요."));
      }
    }
  })();
})();
