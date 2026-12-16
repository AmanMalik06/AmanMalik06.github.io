// ---------------------------------------------------------------
// Project data. Every number here comes from the project's README.
// ---------------------------------------------------------------
const projects = [
  {
    title: "Olist e-commerce: what drives bad reviews?", short: "Olist SQL",
    tag: "SQL · real data · 100k orders",
    question: "Why do customers on a Brazilian marketplace leave 1-star reviews, and how many ever come back?",
    finding: "Late delivery is the review killer: orders 8+ days late average 1.7 stars against 4.3 on time. Only 3.1% of 96k customers ever order twice.",
    chart: { type: "bars", title: "Average review score by delivery", unit: " ★", max: 5, rows: [
      ["On time", 4.3, true], ["8+ days late", 1.7, false] ] },
    tools: ["SQL", "DuckDB", "Python", "Streamlit"],
    filters: ["SQL", "Python", "Live"],
    live: "https://amanmalik-olist-sql.streamlit.app",
    liveLabel: "Open dashboard",
    code: "https://github.com/AmanMalik06/olist-sql-analysis-dashboard"
  },
  {
    title: "India's UPI boom, in Power BI", short: "UPI Power BI",
    tag: "Power BI · real data · 36 states, 790 districts",
    question: "UPI keeps growing, but how are people actually using it, and where?",
    finding: "Payment value grew 18.3% year on year to ₹45.13 lakh crore in Q3 2026, while the average payment shrank to ₹1,118. UPI is becoming the way people pay for everyday things.",
    chart: { type: "bars", title: "Average UPI payment size", prefix: "₹", max: 2000, rows: [
      ["Peak (Q3 2020)", 1907, false], ["Q3 2026", 1118, true] ] },
    tools: ["Power BI", "DAX", "Power Query", "Data modelling"],
    filters: ["Power BI"],
    code: "https://github.com/AmanMalik06/india-digital-payments-powerbi"
  },
  {
    title: "AgriSense: where India's crop growth really comes from", short: "AgriSense",
    tag: "SQL · government data · 345k rows",
    question: "Is India growing more rice because farms got bigger or because they got more productive? And how much does the monsoon matter?",
    finding: "84% of rice output growth came from better yields, not more land. I sized an 8.6 million tonne a year yield gap, two-thirds of it in Chhattisgarh, Odisha and Jharkhand.",
    chart: { type: "split", title: "Where rice output growth came from (2002-2018)", a: ["Higher yield", 84], b: ["More land", 16] },
    tools: ["SQL", "DuckDB", "Python", "pandas"],
    filters: ["SQL", "Python", "Live"],
    live: "https://amanmalik06.github.io/AgriSense-AI/findings.html",
    liveLabel: "Read findings",
    code: "https://github.com/AmanMalik06/AgriSense-AI"
  },
  {
    title: "OncoScan: cancer screening web app", short: "OncoScan",
    tag: "Final year project · NMIT",
    question: "Can one simple web app give a first-pass screening from a breast tissue image, a lung CT scan or a PDF lab report?",
    finding: "Three models behind one Django app, with sample scans so anyone can try it. Deployed and live.",
    chart: { type: "bars", title: "Test accuracy by model", unit: "%", max: 100, rows: [
      ["Breast tissue CNN", 93.5, true], ["Lung CT CNN", 91.2, true], ["PDF report model", 95.6, true] ] },
    tools: ["Python", "TensorFlow", "scikit-learn", "Django"],
    filters: ["Python", "Machine learning", "Live"],
    live: "https://oncoscan-wg5d.onrender.com",
    liveLabel: "Try the app",
    code: "https://github.com/AmanMalik06/cancer-detection-using-machine-learning",
    note: "Free hosting: the first load can take a minute."
  },
  {
    title: "Telecom churn: who is worth a retention call?", short: "Churn",
    tag: "Python · IBM Telco · 7,043 customers",
    question: "A telecom can't call every customer. Who should get a retention offer, and what is that worth?",
    finding: "A tuned LightGBM model (0.863 ROC AUC) plus an expected-value rule: calling the right 40% of customers raised modelled retention profit more than threefold.",
    chart: { type: "bars", title: "Modelled retention profit", prefix: "$", unit: "k", max: 70, rows: [
      ["Call everyone", 19.2, false], ["Call the right 40%", 64.7, true] ] },
    tools: ["Python", "LightGBM", "SHAP", "scikit-learn"],
    filters: ["Python", "Machine learning"],
    code: "https://github.com/AmanMalik06/telecom-churn-prediction-shap"
  },
  {
    title: "Checkout A/B test: ship it or not?", short: "A/B test",
    tag: "Statistics · 48k-user experiment (simulated)",
    question: "The new checkout lifted conversion. Should we roll it out to everyone?",
    finding: "Conversion rose 0.75pp (p = 0.015) but order value fell 5.5%, cancelling most of the gain. I recommended a mobile-only rollout, where the lift was 1.7pp.",
    chart: { type: "bars", title: "Conversion lift", prefix: "+", unit: "pp", max: 2, rows: [
      ["All users", 0.75, false], ["Mobile only", 1.7, true] ] },
    tools: ["Python", "SciPy", "statsmodels", "Bayesian", "CUPED"],
    filters: ["Python", "Statistics"],
    code: "https://github.com/AmanMalik06/ab-test-checkout-analysis"
  },
  {
    title: "Retail demand forecasting", short: "Forecasting",
    tag: "Python · 72 store-product series (simulated)",
    question: "How much of each product will each store sell over the next 28 days?",
    finding: "A single LightGBM model with leak-free lags, promotions, holidays and weather cut forecast error by about 30% versus Holt-Winters in a rolling backtest.",
    chart: { type: "bars", title: "Forecast error (WAPE, lower is better)", unit: "%", dp: 1, max: 40, rows: [
      ["Holt-Winters", 35.6, false], ["LightGBM", 25.0, true] ] },
    tools: ["Python", "LightGBM", "Time series", "pandas"],
    filters: ["Python", "Machine learning", "Statistics"],
    code: "https://github.com/AmanMalik06/retail-demand-forecasting"
  },
  {
    title: "Customer segmentation with RFM", short: "RFM segments",
    tag: "Python · 5,000 customers (simulated)",
    question: "Which customers matter most, and how should marketing treat each group?",
    finding: "The top 20% of customers bring in 56% of revenue. Email sign-ups reorder at 65% versus 51% for paid social (p < 0.001), so I built a retention plan per segment.",
    chart: { type: "split", title: "Share of revenue", a: ["Top 20% of customers", 56], b: ["Other 80%", 44] },
    tools: ["Python", "pandas", "SciPy", "Cohort analysis"],
    filters: ["Python", "Statistics"],
    code: "https://github.com/AmanMalik06/ecommerce-customer-segmentation-rfm"
  },
  {
    title: "Resume parser & job matcher API", short: "Resume API",
    tag: "Python · REST API",
    question: "Can messy PDF and Word resumes be turned into clean, structured data and scored against a job description?",
    finding: "A rule-based engine and an LLM engine with schema-validated output, automatic fallback and prompt-injection guards. Shipped with 38 automated tests.",
    tools: ["Python", "FastAPI", "LLM APIs", "Docker"],
    filters: ["Python"],
    code: "https://github.com/AmanMalik06/resume-parser-job-matcher-api"
  },
  {
    title: "Netflix content dashboard", short: "Netflix",
    tag: "Power BI",
    question: "What does Netflix's catalogue look like by genre, rating and release year?",
    finding: "An interactive dashboard to slice the catalogue by genre, audience rating and release trend.",
    tools: ["Power BI"],
    filters: ["Power BI"],
    code: "https://github.com/AmanMalik06/netflix-dashboard-powerbi"
  }
];

// Skill groups and the projects that prove them (matched by title start)
const skillGroups = [
  { name: "SQL", detail: "CTEs, window functions, joins across 9 tables, staging and mart models, data quality checks", proof: ["Olist", "AgriSense"] },
  { name: "Power BI", detail: "Star schema modelling, DAX measures, Power Query, multi-page reports with drill-through", proof: ["India", "Netflix"] },
  { name: "Python for analysis", detail: "pandas, NumPy, Matplotlib, Jupyter, cohort and RFM analysis", proof: ["Customer", "AgriSense", "Retail", "Telecom"] },
  { name: "Statistics & experiments", detail: "A/B testing, power analysis, SRM checks, Bayesian testing, CUPED, significance tests", proof: ["Checkout", "Customer"] },
  { name: "Forecasting & ML", detail: "LightGBM, scikit-learn, SHAP explanations, time-series backtesting, CNNs", proof: ["Retail", "Telecom", "OncoScan"] },
  { name: "Dashboards & delivery", detail: "Streamlit, Django, FastAPI, Docker, Git. I like shipping things people can click on", proof: ["Olist", "OncoScan", "Resume"] }
];

// ---------------------------------------------------------------
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const fmt = (v, c) => (c.prefix || "") + (c.dp ? v.toFixed(c.dp) : v.toLocaleString("en-IN")) + (c.unit || "");

// theme
const root = document.documentElement;
const saved = localStorage.getItem("theme");
if (saved) root.dataset.theme = saved;
else if (window.matchMedia("(prefers-color-scheme: light)").matches) root.dataset.theme = "light";
$("#themeBtn").addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
  localStorage.setItem("theme", root.dataset.theme);
});

// project cards
function chartHTML(c) {
  if (!c) return "";
  if (c.type === "split") {
    return `<div class="chart"><p class="chart-title">${c.title}</p>
      <div class="split" data-tip="${c.a[0]}: ${c.a[1]}% · ${c.b[0]}: ${c.b[1]}%">
        <span data-grow="${c.a[1]}"></span><span data-grow="${c.b[1]}"></span></div>
      <div class="split-legend"><span>${c.a[0]} <b>${c.a[1]}%</b></span><span>${c.b[0]} <b>${c.b[1]}%</b></span></div></div>`;
  }
  const rows = c.rows.map(([l, v, hi]) => `
    <div class="bar-row" data-tip="${l}: ${fmt(v, c)}">
      <span class="lbl">${l}</span>
      <span class="track"><span class="fill${hi ? " hi" : ""}" data-w="${(v / c.max) * 100}"></span></span>
      <span class="val">${fmt(v, c)}</span>
    </div>`).join("");
  return `<div class="chart"><p class="chart-title">${c.title}</p>${rows}</div>`;
}

$("#projectGrid").innerHTML = projects.map(p => `
  <article class="card reveal" data-filters="${p.filters.join("|")}">
    <div class="card-top"><span class="tag">${p.tag}</span>${p.live ? '<span class="live">LIVE</span>' : ""}</div>
    <h3>${p.title}</h3>
    <p class="q"><b>The question:</b> ${p.question}</p>
    <p class="finding">${p.finding}</p>
    ${chartHTML(p.chart)}
    <div class="tools">${p.tools.map(t => `<span>${t}</span>`).join("")}</div>
    <div class="links">
      ${p.live ? `<a href="${p.live}" target="_blank" rel="noopener">${p.liveLabel} ↗</a>` : ""}
      <a class="${p.live ? "secondary" : ""}" href="${p.code}" target="_blank" rel="noopener">Code &amp; write-up ↗</a>
    </div>
    ${p.note ? `<p class="q" style="margin:10px 0 0;font-size:13px">${p.note}</p>` : ""}
  </article>`).join("");

// filters
$$(".chip").forEach(chip => chip.addEventListener("click", () => {
  $$(".chip").forEach(c => c.classList.toggle("active", c === chip));
  const f = chip.dataset.filter;
  $$(".card").forEach(card => {
    const show = f === "all" || card.dataset.filters.split("|").includes(f);
    card.classList.toggle("hide", !show);
    if (show) { card.classList.add("in"); animateCharts(card); }
  });
}));

// skills board
$("#skillBoard").innerHTML = skillGroups.map(g => {
  const links = g.proof.map(k => projects.find(p => p.title.startsWith(k))).filter(Boolean)
    .map(p => `<a href="${p.live || p.code}" target="_blank" rel="noopener">${p.short}</a>`).join("");
  return `<div class="skill-card reveal"><h3>${g.name}</h3><p>${g.detail}</p><div class="proof"><span>Used in</span>${links}</div></div>`;
}).join("");

// chart + reveal animations
function animateCharts(el) {
  el.querySelectorAll(".fill").forEach(f => f.style.width = f.dataset.w + "%");
  el.querySelectorAll(".split span").forEach(s => s.style.flexGrow = s.dataset.grow);
}
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add("in");
  animateCharts(e.target);
  io.unobserve(e.target);
}), { threshold: 0.15 });
$$(".reveal, .section-head, .steps li, .timeline li, .offclock, .contact, .kpi").forEach(el => {
  el.classList.add("reveal");
  io.observe(el);
});

// KPI counters
const kio = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return;
  const el = e.target, end = +el.dataset.count;
  if (reduceMotion) { el.textContent = end; return; }
  const t0 = performance.now(), dur = 1400;
  const step = t => {
    const k = Math.min((t - t0) / dur, 1);
    el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3)));
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
  kio.unobserve(el);
}), { threshold: 0.6 });
$$("[data-count]").forEach(el => kio.observe(el));

// tooltip
const tip = $("#tip");
document.addEventListener("mousemove", e => {
  const t = e.target.closest("[data-tip]");
  if (!t) { tip.classList.remove("show"); return; }
  tip.textContent = t.dataset.tip;
  tip.style.left = Math.min(e.clientX + 14, innerWidth - tip.offsetWidth - 10) + "px";
  tip.style.top = (e.clientY + 16) + "px";
  tip.classList.add("show");
});

// ---------------------------------------------------------------
// Console: a "query" over my own projects, typed out
// ---------------------------------------------------------------
const script = [
  ["cm", "-- what does Aman bring to a data team?\n"],
  ["kw", "SELECT"], ["", " project, finding\n"],
  ["kw", "FROM"], ["", " aman.portfolio\n"],
  ["kw", "WHERE"], ["", " data_source = "], ["num", "'real'"], ["", "\n"],
  ["kw", "ORDER BY"], ["", " business_impact "], ["kw", "DESC"], ["", "\n"],
  ["kw", "LIMIT"], ["num", " 3"], ["", ";\n\n"],
  ["hdr", "project        | finding\n"],
  ["hdr", "---------------+------------------------------\n"],
  ["", "olist_reviews  | late by 8+ days: "], ["num", "4.3 → 1.7"], ["", " stars\n"],
  ["", "upi_payments   | value "], ["num", "+18.3%"], ["", " YoY, avg ticket "], ["num", "₹1,118"], ["", "\n"],
  ["", "crop_yields    | "], ["num", "84%"], ["", " of rice growth from yield\n\n"],
  ["cm", "(3 rows, 0.04s)  -- scroll down for the rest"]
];
const code = $("#consoleCode");
function renderConsole(upto) {
  let left = upto, html = "";
  for (const [cls, txt] of script) {
    if (left <= 0) break;
    const part = txt.slice(0, left); left -= part.length;
    const safe = part.replace(/&/g, "&amp;").replace(/</g, "&lt;");
    html += cls ? `<span class="${cls}">${safe}</span>` : safe;
  }
  code.innerHTML = html + '<span class="cursor"></span>';
}
const totalChars = script.reduce((n, [, t]) => n + t.length, 0);
if (reduceMotion) renderConsole(totalChars);
else {
  let i = 0;
  const type = () => {
    i += 2; renderConsole(i);
    if (i < totalChars) setTimeout(type, i < 150 ? 28 : 10);
  };
  setTimeout(type, 500);
}

// ---------------------------------------------------------------
// Background: slow-moving data points linked like a scatter network,
// plus a faint line chart drawing itself along the bottom.
// ---------------------------------------------------------------
(function bg() {
  const cvs = $("#bgCanvas"), ctx = cvs.getContext("2d", { alpha: true });
  const mobile = matchMedia("(pointer: coarse)").matches;
  const LINK = mobile ? 120 : 150, LINK2 = LINK * LINK, PULL = 180, PULL2 = PULL * PULL;
  let w, h, pts = [], a, c, running = true, last = 0;

  // read theme colours once, and again only when the theme changes
  const readColours = () => {
    const cs = getComputedStyle(root);
    a = cs.getPropertyValue("--accent").trim();
    c = cs.getPropertyValue("--teal").trim();
  };
  readColours();
  new MutationObserver(readColours).observe(root, { attributes: true, attributeFilter: ["data-theme"] });

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2);
    const nw = innerWidth, nh = innerHeight;
    // mobile browsers fire resize when the address bar hides; skip small height-only changes
    if (w === nw && Math.abs(h - nh) < 120 && pts.length) return;
    w = nw; h = nh;
    cvs.width = w * dpr; cvs.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(mobile ? 45 : 90, (w * h) / (mobile ? 9000 : 15000)));
    pts = Array.from({ length: n }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.7, vy: (Math.random() - 0.5) * 0.7,
      r: Math.random() * 1.6 + 0.8
    }));
  }
  resize();
  let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(resize, 150); });

  let mx = -999, my = -999, ripples = [], touchTimer;
  addEventListener("mousemove", e => { mx = e.clientX; my = e.clientY; }, { passive: true });
  // touch: same pull effect as the mouse, plus a ripple on each tap.
  // Listeners are passive, so scrolling and link taps work as normal.
  const touchAt = (e, tap) => {
    const t = e.touches[0]; if (!t) return;
    mx = t.clientX; my = t.clientY;
    if (tap) ripples.push({ x: mx, y: my, t0: performance.now() });
    clearTimeout(touchTimer);
  };
  addEventListener("touchstart", e => touchAt(e, true), { passive: true });
  addEventListener("touchmove", e => touchAt(e, false), { passive: true });
  addEventListener("touchend", () => { touchTimer = setTimeout(() => { mx = my = -999; }, 1200); }, { passive: true });

  // stop drawing when the tab is in the background
  document.addEventListener("visibilitychange", () => {
    running = !document.hidden;
    if (running) requestAnimationFrame(frame);
  });

  // link lines are grouped into 4 opacity levels so each level is one stroke() call
  const buckets = [[], [], [], []];

  function frame(t) {
    if (!running) return;
    // phones: cap at ~40fps to save battery
    if (mobile && t - last < 24) { requestAnimationFrame(frame); return; }
    const dt = last ? Math.min((t - last) / 16.7, 3) : 1;
    last = t;
    ctx.clearRect(0, 0, w, h);

    for (const p of pts) {
      p.x += p.vx * dt; p.y += p.vy * dt;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
    }

    // links between nearby points
    for (const b of buckets) b.length = 0;
    const n = pts.length;
    for (let i = 0; i < n; i++) {
      const pi = pts[i];
      for (let j = i + 1; j < n; j++) {
        const pj = pts[j], dx = pi.x - pj.x, dy = pi.y - pj.y, d2 = dx * dx + dy * dy;
        if (d2 < LINK2) buckets[Math.min(3, (d2 / LINK2 * 4) | 0)].push(pi, pj);
      }
    }
    ctx.lineWidth = 1; ctx.strokeStyle = c;
    buckets.forEach((b, k) => {
      if (!b.length) return;
      ctx.globalAlpha = (1 - (k + 0.5) / 4) * 0.45;
      ctx.beginPath();
      for (let i = 0; i < b.length; i += 2) { ctx.moveTo(b[i].x, b[i].y); ctx.lineTo(b[i + 1].x, b[i + 1].y); }
      ctx.stroke();
    });

    // points, plus lines to the cursor or finger
    ctx.globalAlpha = 0.7; ctx.fillStyle = c; ctx.beginPath();
    const near = [];
    for (const p of pts) {
      const dx = p.x - mx, dy = p.y - my, d2 = dx * dx + dy * dy;
      if (d2 < PULL2) { near.push(p, d2); continue; }
      ctx.moveTo(p.x + p.r, p.y); ctx.arc(p.x, p.y, p.r, 0, 6.2832);
    }
    ctx.fill();
    if (near.length) {
      ctx.strokeStyle = a; ctx.fillStyle = a;
      for (let i = 0; i < near.length; i += 2) {
        const p = near[i], d = Math.sqrt(near[i + 1]);
        ctx.globalAlpha = (1 - d / PULL) * 0.6;
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mx, my); ctx.stroke();
        p.x += (mx - p.x) * 0.004 * dt; p.y += (my - p.y) * 0.004 * dt;
        ctx.globalAlpha = 1;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r + 1.4, 0, 6.2832); ctx.fill();
      }
    }

    // tap ripples
    if (ripples.length) {
      ripples = ripples.filter(r => t - r.t0 < 1100);
      ctx.lineWidth = 2;
      for (const r of ripples) {
        const k = (t - r.t0) / 1100;
        ctx.globalAlpha = (1 - k) * 0.7; ctx.strokeStyle = a;
        // Material-style ripple: a soft filled wave plus a crisp ring
        const e = 1 - Math.pow(1 - k, 3);
        ctx.globalAlpha = (1 - k) * 0.08; ctx.fillStyle = a;
        ctx.beginPath(); ctx.arc(r.x, r.y, 10 + e * 140, 0, 6.2832); ctx.fill();
        ctx.globalAlpha = (1 - k) * 0.7;
        ctx.beginPath(); ctx.arc(r.x, r.y, 10 + e * 160, 0, 6.2832); ctx.stroke();
        ctx.globalAlpha = (1 - k) * 0.4; ctx.strokeStyle = c;
        ctx.beginPath(); ctx.arc(r.x, r.y, 10 + e * 90, 0, 6.2832); ctx.stroke();
        if (k < 0.3) for (const p of pts) {
          const dx = p.x - r.x, dy = p.y - r.y, d2 = dx * dx + dy * dy;
          if (d2 < 25600 && d2 > 0) { const d = Math.sqrt(d2); p.x += dx / d * 1.5; p.y += dy / d * 1.5; }
        }
      }
    }

    // two trend lines along the bottom
    const base = h * 0.86, amp = h * 0.05, step = mobile ? 12 : 8;
    ctx.lineWidth = 2;
    for (const [col, al, ph, dir] of [[a, 0.45, 0, 1], [c, 0.3, 2.1, -1]]) {
      ctx.globalAlpha = al; ctx.strokeStyle = col;
      ctx.beginPath();
      for (let x = 0; x <= w + step; x += step) {
        const k = x / w;
        const y = base - k * h * 0.12 + Math.sin(k * 9 + ph + dir * t / 900) * amp * 0.6 + Math.sin(k * 23 + t / 600) * amp * 0.2;
        x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
