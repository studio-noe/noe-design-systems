// Hackathon HQ : 원본 스크립트. 원본 index.html 의 <script> 를 고치지 않고 옮겼다.
// window.claude 가 없는 곳(GitHub Pages)에서는 저장소에 붙지 않고 예시 프로젝트와 예시 일정을 그린다.
(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const DAY = 86400000;
  const RM = matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- Helpers ---------- */
  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    if (attrs) for (const k in attrs) {
      const v = attrs[k];
      if (v == null || v === false) continue;
      if (k === "class") el.className = v;
      else if (k === "text") el.textContent = v;
      else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? "" : v);
    }
    for (const kid of kids.flat()) if (kid != null && kid !== false) el.append(kid.nodeType ? kid : String(kid));
    return el;
  }
  // Builds SVG from trusted, page-made markup only (numbers and token names, never stored text).
  function svg(viewBox, inner, cls) {
    const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    s.setAttribute("viewBox", viewBox); s.setAttribute("aria-hidden", "true");
    if (cls) s.setAttribute("class", cls);
    s.innerHTML = inner;
    return s;
  }
  const pad = (n) => String(n).padStart(2, "0");
  const fmtTime = (ms) => new Date(ms).toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });
  const fmtDay = (ms) => new Date(ms).toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });
  const dayKey = (ms) => { const d = new Date(ms); return d.getFullYear() + "-" + d.getMonth() + "-" + d.getDate(); };
  const safeUrl = (u) => (typeof u === "string" && /^https:\/\/[^\s"'<>]+$/i.test(u.trim())) ? u.trim() : "";
  const hostOf = (u) => { try { return new URL(u).host.replace(/^www\./, ""); } catch (e) { return ""; } };
  const str = (v, n) => (typeof v === "string" ? v : "").slice(0, n);
  const clampInt = (v, lo, hi, d) => { const n = parseInt(v, 10); return Number.isFinite(n) ? Math.min(hi, Math.max(lo, n)) : d; };
  const toLocalInput = (ms) => { const d = new Date(ms); return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()) + "T" + pad(d.getHours()) + ":" + pad(d.getMinutes()); };
  const assetId = (v) => (typeof v === "string" && /^[0-9a-f]{32}$/i.test(v)) ? v : "";
  let toastT;
  function toast(msg) { const t = $("toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 3200); }

  /* ---------- Shapes ---------- */
  const COLORS = ["var(--yellow)", "var(--pink)", "var(--blue)", "var(--green)", "var(--orange)", "var(--violet)"];
  const E = 'stroke="var(--edge)" stroke-width="2.5" stroke-linejoin="round"';
  const SHAPE = {
    circle: (c) => `<circle cx="12" cy="12" r="9" fill="${c}" ${E}/>`,
    square: (c) => `<rect x="4" y="4" width="16" height="16" rx="3" fill="${c}" ${E}/>`,
    triangle: (c) => `<path d="M12 3.5 21 20H3z" fill="${c}" ${E}/>`,
    star: (c) => `<path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z" fill="${c}" ${E}/>`,
  };
  const shapeSvg = (kind, color, cls) => svg("0 0 24 24", SHAPE[kind](color), cls);

  function hash(s) { let x = 2166136261; for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); } return x >>> 0; }
  function rng(seed) { let a = seed || 1; return () => { a ^= a << 13; a ^= a >>> 17; a ^= a << 5; return ((a >>> 0) % 10000) / 10000; }; }

  // A flat, seeded composition used as a project's preview until the team adds a screenshot.
  function coverSvg(id, colorIdx) {
    const r = rng(hash(id) + 7);
    const pick = (arr) => arr[Math.floor(r() * arr.length)];
    const others = COLORS.filter((_, i) => i !== colorIdx);
    let out = "";
    // dot grid patch
    const gx = 20 + r() * 140, gy = 20 + r() * 80;
    for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) out += `<circle cx="${gx + i * 14}" cy="${gy + j * 14}" r="2.4" fill="var(--edge)" opacity=".35"/>`;
    const kinds = ["circle", "half", "tri", "sq", "ring", "squig", "pill"];
    const n = 3 + Math.floor(r() * 2);
    for (let k = 0; k < n; k++) {
      const kind = pick(kinds), col = pick(others), x = 30 + r() * 260, y = 20 + r() * 150, s = 40 + r() * 70, rot = Math.round(r() * 360);
      const tr = `transform="rotate(${rot} ${x} ${y})"`;
      if (kind === "circle") out += `<circle cx="${x}" cy="${y}" r="${s / 2}" fill="${col}" ${E}/>`;
      else if (kind === "half") out += `<path d="M${x - s / 2} ${y}a${s / 2} ${s / 2} 0 0 1 ${s} 0z" fill="${col}" ${E} ${tr}/>`;
      else if (kind === "tri") out += `<path d="M${x} ${y - s / 2}L${x + s / 2} ${y + s / 2}H${x - s / 2}z" fill="${col}" ${E} ${tr}/>`;
      else if (kind === "sq") out += `<rect x="${x - s / 2.6}" y="${y - s / 2.6}" width="${s / 1.3}" height="${s / 1.3}" rx="6" fill="${col}" ${E} ${tr}/>`;
      else if (kind === "ring") out += `<circle cx="${x}" cy="${y}" r="${s / 2.4}" fill="none" stroke="var(--edge)" stroke-width="${s / 6}"/><circle cx="${x}" cy="${y}" r="${s / 2.4}" fill="none" stroke="${col}" stroke-width="${s / 6 - 5}"/>`;
      else if (kind === "pill") out += `<rect x="${x - s / 2}" y="${y - s / 5}" width="${s}" height="${s / 2.5}" rx="${s / 5}" fill="${col}" ${E} ${tr}/>`;
      else { let d = `M${x - s} ${y}`; for (let i = 0; i < 4; i++) d += ` q${s / 4} ${i % 2 ? s / 3 : -s / 3} ${s / 2} 0`; out += `<path d="${d}" fill="none" stroke="var(--edge)" stroke-width="9" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="4.5" stroke-linecap="round"/>`; }
    }
    return svg("0 0 320 200", out);
  }

  function drawPosterShapes() {
    $("shapes").innerHTML = [
      `<circle cx="470" cy="120" r="92" fill="var(--blue)" ${E} stroke-width="3" style="animation-delay:.05s"/>`,
      `<path d="M300 300a80 80 0 0 1 160 0z" fill="var(--pink)" ${E} stroke-width="3" style="animation-delay:.15s"/>`,
      `<rect x="560" y="170" width="70" height="70" rx="10" fill="var(--blue)" ${E} stroke-width="3" transform="rotate(18 595 205)" style="animation-delay:.25s"/>`,
      `<path d="M372 40l44 76h-88z" fill="var(--green)" ${E} stroke-width="3" style="animation-delay:.32s"/>`,
      `<g style="animation-delay:.4s"><path d="M520 290 q22 -26 44 0 t44 0 t44 0" fill="none" stroke="var(--edge)" stroke-width="12" stroke-linecap="round"/><path d="M520 290 q22 -26 44 0 t44 0 t44 0" fill="none" stroke="var(--orange)" stroke-width="6" stroke-linecap="round"/></g>`,
      `<path d="M600 40l8 17 18 2-13 12 4 18-17-9-17 9 4-18-13-12 18-2z" fill="var(--violet)" ${E} stroke-width="3" style="animation-delay:.48s"/>`,
      `<g style="animation-delay:.55s">${Array.from({ length: 24 }, (_, i) => `<circle cx="${250 + (i % 6) * 16}" cy="${150 + Math.floor(i / 6) * 16}" r="3" fill="var(--edge)" opacity=".5"/>`).join("")}</g>`,
    ].join("");
  }

  /* ---------- Confetti ---------- */
  function confetti(x, y, count) {
    if (RM.matches) return;
    const layer = h("div", { class: "confetti" });
    document.body.append(layer);
    const kinds = Object.keys(SHAPE);
    for (let i = 0; i < count; i++) {
      const s = shapeSvg(kinds[i % kinds.length], COLORS[i % COLORS.length]);
      s.style.left = x - 7 + "px"; s.style.top = y - 7 + "px";
      layer.append(s);
      const ang = Math.random() * Math.PI * 2, dist = 60 + Math.random() * 120;
      const dx = Math.cos(ang) * dist, dy = Math.sin(ang) * dist - 60;
      s.animate([
        { transform: "translate(0,0) rotate(0) scale(.4)", opacity: 1 },
        { transform: `translate(${dx}px, ${dy}px) rotate(${Math.random() * 360}deg) scale(1)`, opacity: 1, offset: .55 },
        { transform: `translate(${dx * 1.1}px, ${dy + 140}px) rotate(${Math.random() * 540}deg) scale(.8)`, opacity: 0 },
      ], { duration: 1100 + Math.random() * 500, easing: "cubic-bezier(.2,.7,.4,1)", fill: "forwards" });
    }
    setTimeout(() => layer.remove(), 1800);
  }
  const burstFrom = (el, n) => { if (!el || !el.getBoundingClientRect) return; const r = el.getBoundingClientRect(); confetti(r.left + r.width / 2, r.top + r.height / 2, n || 18); };

  const PHASES = [
    { id: "signup", name: "Sign up", shape: "circle", color: "var(--yellow)" },
    { id: "build", name: "Build", shape: "square", color: "var(--blue)" },
    { id: "vote", name: "Demo & vote", shape: "triangle", color: "var(--pink)" },
    { id: "winners", name: "Winners", shape: "star", color: "var(--green)" },
  ];

  /* ---------- Example content (never written to storage) ---------- */
  const t0 = new Date(); t0.setHours(0, 0, 0, 0);
  const at = (d, hh, mm) => t0.getTime() + d * DAY + (hh * 60 + mm) * 60000;
  const EXAMPLE_CFG = {
    name: "Hack Week", teamMax: 5, votes: 3, phase: "build",
    schedule: [
      { at: at(0, 9, 0), title: "Kickoff", where: "Main hall" },
      { at: at(0, 10, 0), title: "Teams lock", where: "" },
      { at: at(0, 12, 30), title: "Lunch", where: "Kitchen" },
      { at: at(0, 17, 0), title: "Check-in", where: "Online" },
      { at: at(1, 9, 0), title: "Breakfast", where: "Kitchen" },
      { at: at(1, 13, 0), title: "Code freeze", where: "" },
      { at: at(1, 14, 0), title: "Demos", where: "Main hall" },
      { at: at(1, 16, 0), title: "Voting closes", where: "" },
      { at: at(1, 16, 30), title: "Winners", where: "Main hall" },
    ],
    awards: [{ name: "Best overall", project: "ex1" }, { name: "Most useful", project: "ex3" }, { name: "Best demo", project: "ex6" }],
  };
  const exTeam = (n, seed) => Array.from({ length: n }, (_, i) => ({ ex: true, initials: String.fromCharCode(65 + ((seed * 3 + i * 5) % 26)), color: COLORS[(seed + i) % COLORS.length] }));
  const EXAMPLES = [
    { id: "ex1", n: 1, title: "Flaky test hunter", pitch: "Finds flaky tests overnight.", needs: ["backend"], demo: "https://example.com/flaky", summary: "Found 41 on night one.", team: exTeam(3, 1), tally: 14 },
    { id: "ex2", n: 2, title: "Meeting cost ticker", pitch: "Shows what a meeting costs, live.", needs: ["design", "frontend"], demo: "", summary: "", team: exTeam(2, 2), tally: 9 },
    { id: "ex3", n: 3, title: "Lunch roulette", pitch: "Pairs strangers for Thursday lunch.", needs: [], demo: "https://example.com/lunch", summary: "62 sign-ups mid-demo.", team: exTeam(4, 3), tally: 17 },
    { id: "ex4", n: 4, title: "Docs that answer back", pitch: "Ask the wiki, get the answer.", needs: ["ML", "frontend"], demo: "", summary: "", team: exTeam(1, 4), tally: 6 },
    { id: "ex5", n: 5, title: "Plant moisture alerts", pitch: "Office plants ask for water.", needs: ["hardware"], demo: "", summary: "", team: exTeam(3, 5), tally: 4 },
    { id: "ex6", n: 6, title: "One-command dev setup", pitch: "New laptop to running app, one command.", needs: [], demo: "https://example.com/setup", summary: "Setup: half a day to 11 minutes.", team: exTeam(5, 6), tally: 11 },
  ];

  /* ---------- State ---------- */
  const S = {
    live: false, booted: false, signedIn: false, canWrite: null, admin: false, me: null, db: null, user: null, assets: null,
    config: null, projects: {}, members: {}, votes: {}, projLoaded: false,
    profiles: {}, filter: "all", seenAv: new Set(), seenCards: new Set(), revealed: false, busy: false,
  };
  try { const f = localStorage.getItem("hq-filter"); if (["all", "open", "ready"].includes(f)) S.filter = f; } catch (e) {}

  function cfg() {
    const c = S.config;
    if (!c) return EXAMPLE_CFG;
    return {
      name: str(c.name, 48) || "Hackathon",
      teamMax: clampInt(c.teamMax, 1, 20, 5),
      votes: clampInt(c.votes, 1, 10, 3),
      phase: PHASES.some((p) => p.id === c.phase) ? c.phase : "signup",
      schedule: (Array.isArray(c.schedule) ? c.schedule : []).filter((s) => s && Number.isFinite(s.at)).map((s) => ({ at: s.at, title: str(s.title, 60), where: str(s.where, 40) })).sort((a, b) => a.at - b.at),
      awards: (Array.isArray(c.awards) ? c.awards : []).filter((a) => a && a.name).map((a) => ({ name: str(a.name, 40), project: str(a.project, 64) })),
    };
  }
  const usingExamples = () => Object.keys(S.projects).length === 0 && (!S.live || S.projLoaded);

  function projectList() {
    if (usingExamples()) return EXAMPLES.map((p) => ({ ...p, ex: true, shot: "" }));
    const list = Object.keys(S.projects).map((id) => {
      const p = S.projects[id];
      return {
        id, ex: false, created: Number(p.at) || 0, by: p.by,
        title: str(p.title, 60) || "Untitled", pitch: str(p.pitch, 160),
        needs: (Array.isArray(p.needs) ? p.needs : []).map((n) => str(n, 24)).filter(Boolean).slice(0, 6),
        demo: safeUrl(p.demo), summary: str(p.summary, 280), shot: assetId(p.shot),
        team: Object.keys(S.members).filter((uid) => S.members[uid] && S.members[uid].project === id),
      };
    }).sort((a, b) => a.created - b.created);
    list.forEach((p, i) => { p.n = i + 1; });
    return list;
  }
  const isReady = (p) => !!(p.demo || p.summary || p.shot);
  function tallies(list) {
    const t = {};
    if (list.length && list[0].ex) { list.forEach((p) => { t[p.id] = p.tally; }); return t; }
    const valid = new Set(list.map((p) => p.id));
    Object.values(S.votes).forEach((v) => {
      (Array.isArray(v && v.picks) ? v.picks : []).forEach((pid) => { if (valid.has(pid)) t[pid] = (t[pid] || 0) + 1; });
    });
    return t;
  }
  function myProjectId() { const m = S.me && S.members[S.me]; return m && S.projects[m.project] ? m.project : null; }
  const myPicks = () => { const v = S.me && S.votes[S.me]; return (Array.isArray(v && v.picks) ? v.picks : []).filter((pid) => S.projects[pid]); };

  /* ---------- Access ---------- */
  function gate() {
    if (!S.live) { openAccess("Not live here", "Open this on claude.ai to take part."); return false; }
    if (!S.signedIn) { openAccess("Sign in", "Sign in to claude.ai to join."); return false; }
    if (S.canWrite === false) { openAccess("View only", "Ask the owner for Contributor access."); return false; }
    return true;
  }
  function openAccess(title, body) { $("accT").textContent = title; $("accP").textContent = body; openDlg($("accDlg")); }
  function openDlg(d) { try { d.showModal(); } catch (e) { d.setAttribute("open", ""); } }
  function closeDlg(d) { try { d.close(); } catch (e) { d.removeAttribute("open"); } }
  $("accOk").addEventListener("click", () => closeDlg($("accDlg")));
  function refused(err) {
    if (err && err.code === "invalid_argument") { S.canWrite = false; return "No permission. Ask the owner for access."; }
    if (err && err.code === "quota_exceeded") return "Storage is full.";
    return "Couldn't save. Try again.";
  }

  /* ---------- People ---------- */
  function avatar(m, pop) {
    if (m && m.ex) return h("span", { class: "av", style: "background:" + m.color, title: "Example teammate", "aria-hidden": "true" }, m.initials);
    const p = S.profiles[m] || {};
    const name = p.name || (m === S.me ? "You" : "Teammate");
    const el = h("span", { class: "av" + (pop ? " pop" : ""), title: m === S.me ? name + " (you)" : name });
    if (p.avatarUrl && /^(https:|data:image\/|\/)/.test(p.avatarUrl)) el.append(h("img", { src: p.avatarUrl, alt: "" }));
    else { el.style.background = COLORS[hash(String(m)) % COLORS.length]; el.textContent = (name.trim()[0] || "?").toUpperCase(); }
    return el;
  }
  let profT;
  async function resolveProfiles() {
    if (!S.user || !S.user.profiles) return;
    const ids = new Set(Object.keys(S.members)); if (S.me) ids.add(S.me);
    const missing = [...ids].filter((id) => !S.profiles[id]);
    if (!missing.length) return;
    try { const ps = await S.user.profiles(missing); Object.assign(S.profiles, ps || {}); render(); } catch (e) {}
  }
  const queueProfiles = () => { clearTimeout(profT); profT = setTimeout(resolveProfiles, 120); };

  /* ---------- Render: header ---------- */
  function renderHeader(c) {
    const name = c.name, words = name.split(" ");
    const h1 = $("evName");
    if (words.length > 1) h1.replaceChildren(words.slice(0, -1).join(" ") + " ", h("span", { class: "u" }, words[words.length - 1]));
    else h1.replaceChildren(h("span", { class: "u" }, name));
    $("exChip").hidden = !!S.config;
    const s = c.schedule;
    if (s.length) { const a = s[0].at, b = s[s.length - 1].at; $("dates").textContent = dayKey(a) === dayKey(b) ? fmtDay(a) : fmtDay(a) + " – " + fmtDay(b); }
    else $("dates").textContent = "Hackathon";

    const ol = $("phases");
    ol.classList.toggle("admin", S.admin);
    const idx = PHASES.findIndex((p) => p.id === c.phase);
    ol.replaceChildren(...PHASES.map((p, i) => {
      const cls = "phase" + (i < idx ? " done" : i === idx ? " now" : "");
      const inner = [shapeSvg(p.shape, i < idx ? "var(--soft)" : p.color), h("span", { class: "phase-name" }, p.name), h("span", { class: "phase-n" }, String(i + 1))];
      const body = S.admin
        ? h("button", { type: "button", class: "phase-btn", title: i === idx ? "Current phase" : "Switch to " + p.name, "aria-current": i === idx ? "step" : null, onclick: () => setPhase(p.id) }, inner)
        : h("div", { class: "phase-btn", "aria-current": i === idx ? "step" : null }, inner);
      return h("li", { class: cls, style: "--pc:" + p.color }, body);
    }));
    $("settingsBtn").hidden = !S.admin;
  }
  function tickNext() {
    const c = cfg(), now = Date.now();
    const next = c.schedule.find((s) => s.at > now);
    if (!c.schedule.length) { $("nextLabel").textContent = "No schedule yet"; $("nextTime").textContent = "--:--:--"; return; }
    if (!next) { $("nextLabel").textContent = "Done"; $("nextTime").textContent = "That's a wrap"; return; }
    $("nextLabel").replaceChildren("Next: ", h("b", null, next.title), " at " + fmtTime(next.at));
    let d = Math.max(0, Math.floor((next.at - now) / 1000));
    const days = Math.floor(d / 86400); d -= days * 86400;
    const hh = Math.floor(d / 3600), mm = Math.floor((d % 3600) / 60), ss = d % 60;
    const el = $("nextTime");
    if (days > 0) el.replaceChildren(String(days), h("span", { class: "unit" }, "d"), pad(hh), h("span", { class: "unit" }, "h"), pad(mm), h("span", { class: "unit" }, "m"));
    else el.textContent = pad(hh) + ":" + pad(mm) + ":" + pad(ss);
  }

  /* ---------- Render: schedule ---------- */
  // The current item has started today and the next one hasn't; a day's last item stays current for two hours.
  function nowIndex(s, now) {
    let cur = -1;
    s.forEach((it, i) => { if (it.at <= now && dayKey(it.at) === dayKey(now)) cur = i; });
    if (cur < 0) return -1;
    const nx = s[cur + 1];
    if (!nx || dayKey(nx.at) !== dayKey(now)) return now - s[cur].at < 2 * 3600000 ? cur : -1;
    return cur;
  }
  let lastNowIdx = -2;
  function renderSchedule(c) {
    const box = $("schedule"), now = Date.now(), s = c.schedule;
    if (!s.length) { box.replaceChildren(h("p", { class: "empty-note" }, "No schedule yet.")); return; }
    const cur = nowIndex(s, now);
    lastNowIdx = cur;
    const days = [];
    s.forEach((it, i) => {
      const k = dayKey(it.at);
      if (!days.length || days[days.length - 1].k !== k) days.push({ k, at: it.at, items: [] });
      days[days.length - 1].items.push({ ...it, i });
    });
    box.replaceChildren(...days.map((d, di) => h("div", { class: "day" },
      h("span", { class: "day-name", style: "--dc:" + [COLORS[2], COLORS[1], COLORS[3], COLORS[4]][di % 4] }, fmtDay(d.at)),
      d.items.map((it) => {
        const isNow = it.i === cur, past = !isNow && (s[it.i + 1] ? s[it.i + 1].at <= now : it.at < now - 3600000);
        return h("div", { class: "slot" + (isNow ? " now" : past ? " past" : "") },
          h("span", { class: "t" }, fmtTime(it.at).replace(/\s?(AM|PM)$/i, (m) => m.trim().toLowerCase())),
          h("span", { class: "what" }, h("b", null, it.title || "Untitled"), isNow ? h("span", { class: "now-tag" }, "NOW") : null, it.where ? h("span", { class: "where" }, it.where) : null));
      }))));
  }

  /* ---------- Render: winners ---------- */
  function renderWinners(c, list, t) {
    const box = $("winners");
    if (c.phase !== "winners") { box.replaceChildren(); S.revealed = false; return; }
    const byId = Object.fromEntries(list.map((p) => [p.id, p]));
    const top = Math.max(0, ...list.map((p) => t[p.id] || 0));
    const peoples = top > 0 ? list.filter((p) => (t[p.id] || 0) === top) : [];
    const awards = [{ name: "People's choice", projects: peoples, votes: top }].concat(c.awards.map((a) => ({ name: a.name, projects: byId[a.project] ? [byId[a.project]] : [] })));
    const reveal = !S.revealed && S.booted; S.revealed = true;
    const AC = ["var(--yellow)", "var(--pink)", "var(--blue)", "var(--green)", "var(--orange)", "var(--violet)"];
    box.replaceChildren(h("div", { class: "winners" },
      h("div", { class: "sec-head" }, h("h2", null, "Winners")),
      h("div", { class: "awards" }, awards.map((a, i) => h("div", { class: "award" + (reveal ? " reveal" : ""), style: "--ac:" + AC[i % AC.length] + (reveal ? ";animation-delay:" + i * 160 + "ms" : "") },
        shapeSvg("star", "rgba(255,255,255,.6)", "burst"),
        h("span", { class: "cat" }, a.name),
        a.projects.length ? h("span", { class: "proj" }, a.projects.map((p) => p.title).join(" & ")) : h("span", { class: "proj tbd" }, "TBD"),
        a.projects.length ? h("span", { class: "by" }, a.votes ? a.votes + " vote" + (a.votes === 1 ? "" : "s") : "Project #" + pad(a.projects[0].n)) : null)))));
    if (reveal) setTimeout(() => { const r = box.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) confetti(r.left + r.width / 2, r.top + 60, 40); }, 300);
  }

  /* ---------- Render: your-team bar ---------- */
  function renderYou(c, list) {
    $("you").hidden = c.phase === "winners";
    const bar = $("you"), mine = myProjectId(), myP = mine ? list.find((p) => p.id === mine) : null;
    const phase = PHASES.find((p) => p.id === c.phase);
    bar.style.setProperty("--pc", phase.color);
    const parts = [shapeSvg(phase.shape, "var(--surface)", "you-shape")];
    let k, v, s, cta = null;
    if (c.phase === "vote") {
      const used = myPicks().length, max = c.votes;
      k = "Voting is open";
      v = h("span", null, h("span", { class: "stars" }, Array.from({ length: max }, (_, i) => shapeSvg("star", i < used ? "var(--surface)" : "transparent", i < used ? "on" : ""))), (max - used) + " votes left");
      s = "Any team but yours.";
      if (myP && !isReady(myP)) cta = h("button", { type: "button", class: "btn ink", onclick: (e) => openSubmit(myP) }, "Submit demo");
    } else if (c.phase === "winners") {
      k = "That's a wrap"; v = "Voting is closed"; s = "";
    } else if (myP) {
      k = "Your team"; v = "#" + pad(myP.n) + " " + myP.title;
      if (c.phase === "build") {
        s = isReady(myP) ? "Demo submitted." : "No demo yet.";
        cta = h("button", { type: "button", class: "btn " + (isReady(myP) ? "" : "ink"), onclick: () => openSubmit(myP) }, isReady(myP) ? "Edit demo" : "Submit demo");
      } else s = myP.team.length + "/" + c.teamMax + " spots filled";
    } else {
      k = c.phase === "signup" ? "Sign-ups are open" : "Teams are building";
      v = c.phase === "signup" ? "Pitch or join" : "No team yet";
      s = "Up to " + c.teamMax + " per team.";
      cta = h("button", { type: "button", class: "btn ink", onclick: () => openProject(null) }, "New project");
    }
    parts.push(h("div", { class: "you-text" }, h("span", { class: "k" }, k), h("span", { class: "v" }, v), s ? h("span", { class: "s" }, s) : null));
    if (cta) parts.push(cta);
    bar.replaceChildren(...parts);
  }

  /* ---------- Render: projects ---------- */
  function card(p, c, t, ctx) {
    const isMine = ctx.mine === p.id;
    const size = p.team.length, full = size >= c.teamMax, ready = isReady(p);
    const colorIdx = (p.n - 1) % COLORS.length;
    const enter = !S.seenCards.has(p.id) && S.booted; S.seenCards.add(p.id);
    const forming = c.phase === "signup" || c.phase === "build";

    const badges = [];
    if (isMine) badges.push(h("span", { class: "badge mine" }, "Your team"));
    (ctx.awardMap[p.id] || []).forEach((a) => badges.push(h("span", { class: "badge prize" }, "★ " + a)));
    if (c.phase !== "winners" && !isMine) {
      if (ready && c.phase !== "signup") badges.push(h("span", { class: "badge ready" }, "Ready"));
      else if (forming) badges.push(full ? h("span", { class: "badge full" }, "Full") : h("span", { class: "badge open" }, (c.teamMax - size) + " open"));
    }

    const art = p.shot ? h("img", { src: "/_blob/" + p.shot, alt: "Screenshot of " + p.title, loading: "lazy" }) : coverSvg(p.id, colorIdx);
    const previewAttrs = { class: "preview", style: "--cc:" + COLORS[colorIdx] };
    const preview = p.demo && c.phase !== "signup"
      ? h("a", { ...previewAttrs, href: p.demo, target: "_blank", rel: "noopener noreferrer", "aria-label": "Open demo of " + p.title }, art, h("span", { class: "num" }, "#" + pad(p.n)), h("span", { class: "badges" }, badges))
      : h("div", previewAttrs, art, h("span", { class: "num" }, "#" + pad(p.n)), h("span", { class: "badges" }, badges));

    const teamEl = h("div", { class: "team" },
      h("span", { class: "avatars" }, p.team.slice(0, 6).map((m) => {
        const key = p.id + ":" + (m.ex ? m.initials : m);
        const pop = S.booted && !S.seenAv.has(key) && !enter; S.seenAv.add(key);
        return avatar(m, pop);
      }), forming && !full && size < 6 ? h("span", { class: "av slot-open", "aria-hidden": "true" }, "+") : null),
      h("span", { class: "team-size" }, size + "/" + c.teamMax));

    const acts = [];
    const canEditCard = !p.ex && (isMine || (S.me && p.by === S.me) || S.admin);
    if (canEditCard) acts.push(h("button", { type: "button", class: "btn ghost small", onclick: () => openProject(p) }, "Edit"));
    if (forming) {
      if (isMine && c.phase === "build" && !ready) acts.push(h("button", { type: "button", class: "btn small g", onclick: () => openSubmit(p) }, "Submit demo"));
      else if (isMine) acts.push(h("button", { type: "button", class: "btn small", onclick: () => leave(p) }, "Leave"));
      else acts.push(h("button", { type: "button", class: "btn small" + (full ? "" : " y"), disabled: full ? true : null, onclick: (e) => join(p, e.currentTarget) }, full ? "Full" : ctx.mine ? "Switch" : "Join"));
    } else if (c.phase === "vote") {
      if (isMine) { if (!ready) acts.push(h("button", { type: "button", class: "btn small g", onclick: () => openSubmit(p) }, "Submit demo")); }
      else {
        const on = ctx.picks.includes(p.id);
        acts.push(h("button", { type: "button", class: "btn small vote-btn", "aria-pressed": on ? "true" : "false", onclick: (e) => vote(p, e.currentTarget) }, shapeSvg("star", on ? "var(--surface)" : "var(--yellow)"), on ? "Voted" : "Vote"));
      }
    } else {
      const n = t[p.id] || 0;
      acts.push(h("span", { class: "tally" }, "★ " + n + " vote" + (n === 1 ? "" : "s")));
    }

    return h("article", { class: "card" + (enter ? " enter" : ""), "data-id": p.id, style: "--cc:" + COLORS[colorIdx] + (enter ? ";animation-delay:" + Math.min(ctx.i, 8) * 50 + "ms" : "") },
      preview,
      h("div", { class: "card-body" },
        h("h3", null, p.title),
        p.pitch ? h("p", { class: "pitch" }, p.pitch) : null,
        p.summary && c.phase !== "signup" ? h("p", { class: "summary" }, p.summary) : null,
        p.needs.length && forming && !full ? h("div", { class: "needs" }, h("span", { class: "lbl" }, "Needs"), p.needs.map((n) => h("span", { class: "need" }, n))) : null,
        h("div", { class: "card-foot" }, teamEl, h("div", { class: "actions" }, acts))));
  }

  function renderProjects(c, list, t) {
    const grid = $("grid");
    const loading = S.live && !S.projLoaded && !Object.keys(S.projects).length;
    $("exNote").hidden = !(list.length && list[0].ex) || loading;
    if (loading) { grid.replaceChildren(h("div", { class: "loading" }, "Loading…")); $("projCount").hidden = true; return; }

    const awardMap = {};
    if (c.phase === "winners") {
      const top = Math.max(0, ...list.map((p) => t[p.id] || 0));
      if (top > 0) list.filter((p) => (t[p.id] || 0) === top).forEach((p) => (awardMap[p.id] = ["People's choice"]));
      c.awards.forEach((a) => { if (a.project) (awardMap[a.project] = awardMap[a.project] || []).push(a.name); });
    }
    const ctx = { mine: myProjectId(), picks: myPicks(), awardMap, i: 0 };
    let shown = list;
    if (S.filter === "open") shown = list.filter((p) => p.team.length < c.teamMax);
    if (S.filter === "ready") shown = list.filter(isReady);
    if (c.phase === "vote" || c.phase === "winners") {
      shown = shown.slice().sort((a, b) => c.phase === "winners" ? (t[b.id] || 0) - (t[a.id] || 0) || a.n - b.n : (isReady(b) - isReady(a)) || a.n - b.n);
    }
    $("projCount").hidden = !list.length; $("projCount").textContent = String(list.length);
    const cards = shown.map((p) => { const el = card(p, c, t, ctx); ctx.i++; return el; });
    if ((c.phase === "signup" || c.phase === "build") && S.filter !== "ready") cards.push(h("button", { type: "button", class: "add-card", onclick: () => openProject(null) },
      svg("0 0 52 52", `<circle cx="26" cy="26" r="23" fill="var(--yellow)" ${E}/><path d="M26 15v22M15 26h22" stroke="var(--edge)" stroke-width="3.5" stroke-linecap="round"/>`, "plus"), "New project"));
    if (!shown.length && S.filter !== "all") cards.unshift(h("p", { class: "empty-note", style: "grid-column:1/-1" }, S.filter === "open" ? "All full." : "No demos yet."));
    if (!cards.length) cards.push(h("p", { class: "empty-note" }, "No projects yet."));
    grid.replaceChildren(...cards);
  }

  function render() {
    const c = cfg(), list = projectList(), t = tallies(list);
    renderHeader(c); tickNext(); renderSchedule(c); renderWinners(c, list, t); renderYou(c, list); renderProjects(c, list, t);
    document.querySelectorAll("#filters button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.f === S.filter)));
  }

  $("filters").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-f]"); if (!b) return;
    S.filter = b.dataset.f; try { localStorage.setItem("hq-filter", S.filter); } catch (er) {}
    render();
  });

  /* ---------- Actions ---------- */
  const exampleBlocked = (p) => { if (p && p.ex) { toast("That's an example."); return true; } return false; };

  async function join(p, btn) {
    if (!gate() || exampleBlocked(p) || S.busy) return;
    const was = myProjectId();
    S.busy = true;
    const where = btn && btn.getBoundingClientRect();
    try {
      await S.db.doc("members/" + S.me).set({ project: p.id, at: Date.now() });
      if (where) confetti(where.left + where.width / 2, where.top + where.height / 2, 14);
      toast("Joined " + p.title);
    } catch (e) { toast(refused(e)); render(); }
    S.busy = false;
  }
  async function leave(p) {
    if (!gate() || S.busy) return;
    S.busy = true;
    try { await S.db.doc("members/" + S.me).delete(); toast("Left " + p.title); }
    catch (e) { toast(refused(e)); }
    S.busy = false;
  }
  let voteQ = Promise.resolve();
  function vote(p, btn) {
    if (!gate() || exampleBlocked(p)) return;
    const c = cfg(), picks = myPicks();
    let next;
    if (picks.includes(p.id)) next = picks.filter((x) => x !== p.id);
    else if (picks.length >= c.votes) { toast("No votes left."); return; }
    else { next = picks.concat(p.id); burstFrom(btn, 12); }
    S.votes[S.me] = { picks: next, at: Date.now() };
    render();
    voteQ = voteQ.then(() => S.db.doc("votes/" + S.me).set({ picks: next, at: Date.now() })).catch((e) => toast(refused(e)));
  }
  async function setPhase(id) {
    if (!S.admin || cfg().phase === id) return;
    if (!gate()) return;
    const base = S.config ? null : configFromExample();
    try {
      if (base) await S.db.doc("config/event").set({ ...base, phase: id });
      else await S.db.doc("config/event").update({ phase: id });
      toast("Phase: " + PHASES.find((p) => p.id === id).name);
    } catch (e) { toast(refused(e)); }
  }
  function configFromExample() {
    return { name: EXAMPLE_CFG.name, teamMax: EXAMPLE_CFG.teamMax, votes: EXAMPLE_CFG.votes, phase: "signup", schedule: EXAMPLE_CFG.schedule.map((s) => ({ ...s })), awards: EXAMPLE_CFG.awards.map((a) => ({ name: a.name, project: "" })) };
  }

  /* ---------- Project dialog (name, pitch, needs) ---------- */
  let editing = null;
  function openProject(p) {
    if (!gate()) return;
    if (p && exampleBlocked(p)) return;
    editing = p;
    $("projDlgT").textContent = p ? "Edit project" : "New project";
    $("pSave").textContent = p ? "Save" : "Create";
    $("pTitle").value = p ? p.title : "";
    $("pPitch").value = p ? p.pitch : "";
    $("pNeeds").value = p ? p.needs.join(", ") : "";
    $("pDelete").hidden = !(p && (p.by === S.me || S.admin));
    $("pDelete").textContent = "Delete";
    delete $("pDelete").dataset.armed;
    $("pErr").textContent = "";
    openDlg($("projDlg"));
    setTimeout(() => $("pTitle").focus(), 30);
  }
  $("pCancel").addEventListener("click", () => closeDlg($("projDlg")));
  $("projForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const title = $("pTitle").value.trim(), pitch = $("pPitch").value.trim();
    const needs = $("pNeeds").value.split(",").map((s) => s.trim()).filter(Boolean).slice(0, 6).map((s) => s.slice(0, 24));
    if (!title) { $("pErr").textContent = "Add a name."; $("pTitle").focus(); return; }
    $("pSave").disabled = true;
    try {
      if (editing) { await S.db.doc("projects/" + editing.id).update({ title, pitch, needs }); toast("Saved"); }
      else {
        const ref = await S.db.collection("projects").add({ title, pitch, needs, demo: "", summary: "", shot: "", by: S.me, at: Date.now() });
        await S.db.doc("members/" + S.me).set({ project: ref.id, at: Date.now() });
        const r = $("pSave").getBoundingClientRect(); confetti(r.left + r.width / 2, r.top, 24);
        toast("Created " + title);
      }
      closeDlg($("projDlg"));
    } catch (err) { $("pErr").textContent = refused(err); }
    $("pSave").disabled = false;
  });
  $("pDelete").addEventListener("click", async () => {
    const b = $("pDelete");
    if (!b.dataset.armed) { b.dataset.armed = "1"; b.textContent = "Confirm delete"; return; }
    try { await S.db.doc("projects/" + editing.id).delete(); closeDlg($("projDlg")); toast("Deleted " + editing.title); }
    catch (err) { $("pErr").textContent = refused(err); }
  });

  /* ---------- Submit dialog (screenshot, link, summary) ---------- */
  let subProj = null, shotBlob = null, shotUrl = "";
  function setDropImage(src) {
    const d = $("drop");
    d.querySelectorAll("img").forEach((i) => i.remove());
    if (src) d.prepend(h("img", { src, alt: "" }));
    d.classList.toggle("has", !!src);
    $("dropSwap").hidden = !src || !S.assets;
  }
  function openSubmit(p) {
    if (!gate() || exampleBlocked(p)) return;
    subProj = p; shotBlob = null;
    if (shotUrl) { URL.revokeObjectURL(shotUrl); shotUrl = ""; }
    $("sDemo").value = p.demo || ""; $("sSummary").value = p.summary || ""; $("subErr").textContent = "";
    $("subT").textContent = isReady(p) ? "Update demo" : "Submit demo";
    $("subSave").textContent = isReady(p) ? "Update" : "Submit";
    $("drop").hidden = !S.assets && !p.shot;
    setDropImage(p.shot ? "/_blob/" + p.shot : "");
    openDlg($("subDlg"));
    setTimeout(() => $("sDemo").focus(), 30);
  }
  async function takeImage(file) {
    if (!file || !/^image\/(png|jpe?g|webp|gif)$/.test(file.type)) { $("subErr").textContent = "Use PNG, JPEG, WebP or GIF."; return; }
    if (!S.assets) { $("subErr").textContent = "Uploads unavailable. Add a link."; return; }
    $("subErr").textContent = "";
    shotBlob = await shrink(file);
    if (shotUrl) URL.revokeObjectURL(shotUrl);
    shotUrl = URL.createObjectURL(shotBlob);
    setDropImage(shotUrl);
  }
  // Scale big screenshots down to 1600px wide before upload.
  async function shrink(file) {
    if (file.type === "image/gif") return file;
    try {
      const bmp = await createImageBitmap(file);
      const scale = Math.min(1, 1600 / bmp.width);
      if (scale === 1 && file.size < 1.5e6) return file;
      const cv = h("canvas", { width: Math.round(bmp.width * scale), height: Math.round(bmp.height * scale) });
      cv.getContext("2d").drawImage(bmp, 0, 0, cv.width, cv.height);
      const out = await new Promise((res) => cv.toBlob(res, "image/webp", 0.86));
      return out || file;
    } catch (e) { return file; }
  }
  const drop = $("drop");
  drop.addEventListener("click", (e) => { if (e.target.closest("#dropSwap") || !drop.classList.contains("has")) $("shotFile").click(); });
  drop.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); $("shotFile").click(); } });
  $("shotFile").addEventListener("change", (e) => { const f = e.target.files && e.target.files[0]; if (f) takeImage(f); e.target.value = ""; });
  ["dragenter", "dragover"].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.add("over"); }));
  ["dragleave", "drop"].forEach((ev) => drop.addEventListener(ev, () => drop.classList.remove("over")));
  drop.addEventListener("drop", (e) => { e.preventDefault(); const f = e.dataTransfer && e.dataTransfer.files[0]; if (f) takeImage(f); });
  $("subDlg").addEventListener("paste", (e) => {
    const item = [...(e.clipboardData ? e.clipboardData.items : [])].find((i) => i.kind === "file" && i.type.startsWith("image/"));
    if (item) { e.preventDefault(); takeImage(item.getAsFile()); }
  });
  $("subCancel").addEventListener("click", () => closeDlg($("subDlg")));
  $("subForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const p = subProj; if (!p) return;
    const demo = $("sDemo").value.trim(), summary = $("sSummary").value.trim();
    if (demo && !safeUrl(demo)) { $("subErr").textContent = "Link must start with https://"; $("sDemo").focus(); return; }
    if (!demo && !shotBlob && !p.shot) { $("subErr").textContent = "Add a link or screenshot."; $("sDemo").focus(); return; }
    $("subSave").disabled = true;
    const patch = { demo, summary };
    try {
      if (shotBlob && S.assets) {
        drop.classList.add("busy");
        const up = await S.assets.upload(shotBlob);
        patch.shot = up.id;
        if (p.shot) S.assets.delete(p.shot).catch(() => {});
      }
      await S.db.doc("projects/" + p.id).update(patch);
      const r = $("subSave").getBoundingClientRect();
      closeDlg($("subDlg"));
      confetti(r.left + r.width / 2, r.top, 36);
      toast(isReady(p) ? "Updated" : "Submitted!");
    } catch (err) {
      $("subErr").textContent = err && err.code && /type|size|large|quota/.test(err.code) ? "Upload failed. Try a smaller image." : refused(err);
    }
    drop.classList.remove("busy");
    $("subSave").disabled = false;
  });

  /* ---------- Settings dialog ---------- */
  function schedRow(s) {
    const row = h("div", { class: "srow" },
      h("input", { class: "inp mono", type: "datetime-local", value: s && s.at ? toLocalInput(s.at) : "", "aria-label": "Date and time" }),
      h("input", { class: "inp", maxlength: "60", placeholder: "What", value: s ? s.title : "", "aria-label": "What" }),
      h("input", { class: "inp", maxlength: "40", placeholder: "Where", value: s ? s.where : "", "aria-label": "Where" }),
      h("button", { type: "button", class: "x", "aria-label": "Remove item", onclick: () => row.remove() }, "×"));
    return row;
  }
  function awardRow(a, list) {
    const sel = h("select", { class: "inp", "aria-label": "Winner" }, h("option", { value: "" }, "No winner yet"), list.filter((p) => !p.ex).map((p) => h("option", { value: p.id, selected: a && a.project === p.id ? true : null }, "#" + pad(p.n) + " " + p.title)));
    const row = h("div", { class: "arow" },
      h("input", { class: "inp", maxlength: "40", placeholder: "Award name", value: a ? a.name : "", "aria-label": "Award name" }),
      sel,
      h("button", { type: "button", class: "x", "aria-label": "Remove award", onclick: () => row.remove() }, "×"));
    return row;
  }
  $("settingsBtn").addEventListener("click", () => {
    if (!gate()) return;
    const c = S.config ? cfg() : configFromExample(), list = projectList();
    $("sName").value = c.name; $("sTeam").value = c.teamMax; $("sVotes").value = c.votes;
    $("sRows").replaceChildren(...c.schedule.map((s) => schedRow(s)));
    $("aRows").replaceChildren(...c.awards.map((a) => awardRow(a, list)));
    $("sErr").textContent = "";
    openDlg($("setDlg"));
  });
  $("sAddRow").addEventListener("click", () => { const last = [...$("sRows").querySelectorAll("input[type=datetime-local]")].pop(); const base = last && last.value ? new Date(last.value).getTime() + 3600000 : null; const r = schedRow(base ? { at: base, title: "", where: "" } : null); $("sRows").append(r); r.querySelectorAll("input")[1].focus(); });
  $("aAddRow").addEventListener("click", () => { const r = awardRow(null, projectList()); $("aRows").append(r); r.querySelector("input").focus(); });
  $("sCancel").addEventListener("click", () => closeDlg($("setDlg")));
  $("setForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = $("sName").value.trim();
    if (!name) { $("sErr").textContent = "Add a name."; $("sName").focus(); return; }
    const schedule = [];
    for (const r of $("sRows").children) {
      const [d, w, wh] = r.querySelectorAll("input");
      if (!d.value && !w.value.trim()) continue;
      const ms = new Date(d.value).getTime();
      if (!Number.isFinite(ms)) { $("sErr").textContent = "Every item needs a time."; d.focus(); return; }
      schedule.push({ at: ms, title: w.value.trim().slice(0, 60), where: wh.value.trim().slice(0, 40) });
    }
    schedule.sort((a, b) => a.at - b.at);
    const awards = [...$("aRows").children].map((r) => ({ name: r.querySelector("input").value.trim().slice(0, 40), project: r.querySelector("select").value })).filter((a) => a.name);
    const doc = { name, teamMax: clampInt($("sTeam").value, 1, 20, 5), votes: clampInt($("sVotes").value, 1, 10, 3), schedule, awards, phase: S.config ? cfg().phase : "signup" };
    $("sSave").disabled = true;
    try { await S.db.doc("config/event").set(doc); closeDlg($("setDlg")); toast("Saved"); }
    catch (err) { $("sErr").textContent = refused(err); }
    $("sSave").disabled = false;
  });

  /* ---------- Clock ---------- */
  setInterval(() => {
    tickNext();
    const c = cfg();
    if (nowIndex(c.schedule, Date.now()) !== lastNowIdx) renderSchedule(c);
  }, 1000);

  /* ---------- Boot ---------- */
  drawPosterShapes();
  render();
  async function boot() {
    if (!window.claude || !window.claude.use) { S.booted = true; render(); return; }
    const [db, user, assets] = await Promise.all([window.claude.use("db"), window.claude.use("user"), window.claude.use("assets").catch(() => null)]);
    S.user = user; S.assets = assets || null; S.live = true;
    if (user) {
      try { S.me = await user.id(); } catch (e) { S.me = null; }
      try { S.canWrite = await user.can("data.write"); } catch (e) { S.canWrite = null; }
      try { S.admin = !!(await user.canEdit()); } catch (e) { S.admin = false; }
    }
    S.db = db; S.signedIn = !!(db && S.me);
    if (!db) { S.projLoaded = true; S.booted = true; render(); return; }

    let pending = 4;
    const timer = setTimeout(() => { if (pending > 0) { S.projLoaded = true; render(); toast("Can't reach live data yet."); } }, 10000);
    const settle = (flag) => { if (!flag.done) { flag.done = true; if (--pending <= 0) clearTimeout(timer); } };
    const onErr = (flag) => (e) => { settle(flag); S.projLoaded = true; render(); if (e && e.code !== "revoked") toast("Connection lost. Reload."); };
    const coll = (name, key, flag, after) => db.collection(name).onSnapshot((snap) => {
      const next = {};
      snap.docs.forEach((d) => { if (d.exists) next[d.id] = d.data(); });
      S[key] = next;
      if (!snap.metadata.fromCache) { settle(flag); if (after) after(); }
      if (key === "members") queueProfiles();
      render();
    }, onErr(flag));
    const fP = {}, fM = {}, fV = {}, fC = {};
    db.doc("config/event").onSnapshot((d) => { S.config = d.exists ? d.data() : null; if (!d.metadata.fromCache) settle(fC); render(); }, onErr(fC));
    coll("projects", "projects", fP, () => { S.projLoaded = true; });
    coll("members", "members", fM);
    coll("votes", "votes", fV);
    queueProfiles();
  }
  boot();
  setTimeout(() => { S.booted = true; }, 60);
})();
