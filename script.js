/* ============================================================
   CONFIG — optional: paste a Formspree endpoint to receive
   contact-form messages straight to your inbox, e.g.
   const FORM_ENDPOINT = "https://formspree.io/f/xxxxxxx";
   If left empty, the form opens the visitor's email app with
   the message pre-filled (works with zero setup).
   ============================================================ */
const FORM_ENDPOINT = "";
const CONTACT_EMAIL = "pandiyan04m@gmail.com";

const P = "assets/projects/";
const PROJECTS = [
  {
    id: "churn", cat: "ml", catLabel: "Machine Learning · Classification · Customer Analytics",
    title: "Customer Churn Intelligence & Decision Support Platform",
    short: "Churn prediction on the IBM Telco dataset with threshold optimization and an interactive Streamlit decision-support app.",
    desc: "Developed a customer churn prediction and decision support solution using the IBM Telco Customer Churn dataset. Performed exploratory data analysis, data preprocessing and feature engineering to identify customer characteristics associated with churn. Compared Logistic Regression and Random Forest, selected Logistic Regression through model evaluation, and optimized its classification threshold. Built an interactive Streamlit application to estimate churn probability and visualize customer risk.",
    metrics: [["7,043", "Customer records"], ["0.59", "Optimized threshold"], ["0.6266", "F1-score (test)"], ["0.8421", "ROC-AUC (test)"]],
    points: ["Data cleaning, preprocessing and feature engineering", "Logistic Regression vs Random Forest using five-fold cross-validation", "Interactive Streamlit app for churn prediction with business recommendations"],
    tags: ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Seaborn", "Streamlit"],
    images: [["churn-1-input.jpg", "Customer information input form"], ["churn-2-prediction.jpg", "Churn prediction results and business recommendation"], ["churn-3-metrics.jpg", "Evaluation metrics, confusion matrix and ROC curve"]],
    github: "https://github.com/PANDIYAN04/Customer-Churn-Intelligence-DecisionSupport-Platform",
    live: "https://customer-churn-intelligence-decision-support-platformibm.streamlit.app/"
  },
  {
    id: "credit", cat: "ml", catLabel: "Machine Learning · Financial Analytics · Credit Risk",
    title: "Credit Risk Intelligence — Loan Default Prediction",
    short: "End-to-end credit risk model on the German Credit dataset using SMOTE, GridSearchCV and a Streamlit assessment app.",
    desc: "Developed an end-to-end credit risk modeling project using the German Credit dataset to assess loan applicants' creditworthiness through machine learning classification. Implemented preprocessing, EDA, feature encoding, class imbalance handling using SMOTE, and hyperparameter tuning to evaluate multiple algorithms. Selected a Random Forest classifier and built an interactive Streamlit application for individual credit risk assessments, model insights and downloadable results.",
    metrics: [["73.5%", "Accuracy"], ["0.7714", "ROC-AUC"], ["≈ 0.71", "Macro F1-score"], ["1,000", "Applicant records"]],
    points: ["Compared Decision Tree, Random Forest, Extra Trees and XGBoost", "GridSearchCV with 5-fold cross-validation; SMOTE applied to training data (80/20 split)", "Streamlit app with prediction confidence, feature importance and CSV download"],
    tags: ["Python", "Pandas", "NumPy", "Scikit-learn", "Imbalanced-learn (SMOTE)", "XGBoost", "Matplotlib", "Seaborn", "Streamlit", "Joblib", "Git", "GitHub"],
    images: [["credit-1-form.jpg", "Applicant profile form and prediction"], ["credit-2-overview.jpg", "Dataset overview and risk class balance"], ["credit-3-importance.jpg", "Feature importance chart"]],
    github: "https://github.com/PANDIYAN04/Credit-Risk-Modeling",
    live: "https://credit-risk-modeling-ml-ds.streamlit.app/"
  },
  {
    id: "retail", cat: "ml", catLabel: "Machine Learning · Retail Analytics · Forecasting",
    title: "Retail Demand Forecasting Using Machine Learning",
    short: "Machine learning-based demand forecasting from historical retail sales data, with an interactive demand prediction app.",
    desc: "Developed a retail demand forecasting project focused on analyzing historical sales data and applying machine learning techniques to estimate future demand. Used Python-based data analysis and preprocessing workflows to explore sales patterns and prepare data for predictive modeling, demonstrating machine learning for retail analytics and demand planning.",
    metrics: [["26.18", "MAE (units)"], ["34.22", "RMSE (units)"], ["0.398", "R² (untouched test)"], ["3", "Models compared"]],
    points: ["Historical sales data analysis and preprocessing", "Exploratory analysis of retail sales patterns", "Machine learning-based demand forecasting", "Analysis and visualization of forecasting results"],
    tags: ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Seaborn"],
    images: [["retail-1-analysis.jpg", "Demand distribution and average demand by category"], ["retail-2-model.jpg", "Model performance comparison"], ["retail-3-prediction.jpg", "Demand prediction form"]],
    github: "https://github.com/PANDIYAN04/Retail-Demand-Forecasting-UsingMachine-Learning",
    live: "https://retail-demand-forecasting-04.streamlit.app/"
  },
  {
    id: "sales", cat: "bi", catLabel: "Business Analytics · SQL · Power BI",
    title: "Business Sales & Revenue Intelligence",
    short: "End-to-end sales analytics using SQL, Excel and an interactive Power BI dashboard for revenue and profitability KPIs.",
    desc: "Developed an end-to-end business sales analytics project to examine sales performance, revenue trends and profitability using SQL, Excel and Power BI. Applied data analysis techniques to organize business data, evaluate key performance indicators and communicate business performance through interactive visualizations and dashboards.",
    metrics: [["2.27M", "Total revenue"], ["282.86K", "Total profit"], ["5K", "Orders"], ["793", "Customers"]],
    points: ["Data preparation and analysis using Excel and SQL", "Sales and revenue performance analysis", "Profitability and KPI analysis; business trend exploration", "Interactive Power BI dashboard development"],
    tags: ["SQL", "Power BI", "Excel"],
    images: [["sales-1-dashboard.jpg", "Business Sales & Revenue Intelligence dashboard"], ["sales-2-code.jpg", "Business performance analysis code"]],
    github: "https://github.com/PANDIYAN04/Business-Sales-Revenue-IntelligenceEnd-to-End-Data-Analytics-BI-Solution"
  },
  {
    id: "hr", cat: "bi", catLabel: "Data Analytics · Human Resources · Business Intelligence",
    title: "HR Analytics & Workforce Intelligence",
    short: "Power BI dashboard analyzing employee attrition and workforce metrics with HR-focused KPIs.",
    desc: "Developed an HR Analytics dashboard using Power BI to analyze employee attrition and workforce-related metrics. Transformed HR data into interactive visualizations and KPI reports to explore attrition patterns and workforce trends, supporting data-driven HR analysis and decision-making.",
    metrics: [["1,470", "Employee records"], ["16.08%", "Attrition rate"], ["1,242", "Active employees"], ["238", "Inactive employees"]],
    points: ["Analyzed workforce characteristics and attrition patterns", "Developed HR-focused KPIs to monitor workforce metrics", "Interactive Power BI visualizations and dashboard reports"],
    tags: ["Power BI", "Data Visualization", "HR Analytics", "KPI Analysis"],
    images: [["hr-1-drivers.jpg", "Attrition drivers and insights dashboard"], ["hr-2-overview.jpg", "Attrition overview dashboard"]],
    github: "https://github.com/PANDIYAN04/HR-Analytics-Workforce-Intelligence"
  },
  {
    id: "shopping", cat: "bi", catLabel: "Data Analytics · Customer Insights · EDA",
    title: "Customer Shopping Behavior Analysis",
    short: "Python and SQL analysis of customer purchasing patterns with a customer behaviour dashboard.",
    desc: "Developed a data analytics project to explore customer shopping behavior and understand purchasing patterns through data analysis and visualization. Used Python and SQL to work with customer and transaction data, identify meaningful patterns, and present insights into shopping activities and customer preferences.",
    metrics: [["3.9K", "Customers"], ["$59.76", "Avg. purchase amount"], ["3.75", "Avg. review rating"], ["27%", "Subscribed customers"]],
    points: ["Data cleaning and preparation", "Exploratory data analysis using Python", "SQL-based data querying and analysis", "Visualization of shopping behavior and findings"],
    tags: ["Python", "SQL", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
    images: [["shopping-1-dashboard.jpg", "Customer behaviour dashboard"], ["shopping-2-notebook.jpg", "Jupyter notebook data exploration"]],
    github: "https://github.com/PANDIYAN04/Customer_Shopping_Behaviour_Analysis"
  },
  {
    id: "flood", cat: "eng", catLabel: "Engineering Project · Smart City · Monitoring",
    title: "Machine Assisted Flood Monitoring & Alert System",
    short: "Water-level monitoring and emergency alert system for timely identification of potential flood-risk zones.",
    desc: "Developed a Machine Assisted Flood Monitoring and Alert System focused on monitoring water-level conditions and supporting timely identification of potential flood-risk zones. The system incorporates multi-parameter water-level monitoring, geolocation-based zone identification, centralized monitoring and emergency notification capabilities to support flood-awareness and response activities.",
    metrics: [],
    points: ["Multi-parameter water-level monitoring", "Geolocation-based zone identification", "Centralized monitoring dashboard", "Emergency notification functionality"],
    tags: ["Smart City", "Monitoring", "Engineering Project"],
    images: [["flood-1-dashboard.jpg", "Flood EWS monitoring dashboard"]]
  }
];

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/* ---------- Projects grid ---------- */
const grid = $("#projectsGrid");
grid.innerHTML = PROJECTS.map((p) => `
  <article class="p-card reveal" data-cat="${p.cat}" data-id="${p.id}" tabindex="0" role="button" aria-label="Open ${esc(p.title)}">
    <div class="p-thumb"><img src="${P}${p.images[0][0]}" alt="${esc(p.images[0][1])}" loading="lazy" /></div>
    <div class="p-body">
      <span class="p-cat">${esc(p.catLabel)}</span>
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.short)}</p>
      ${p.metrics[0] ? `<span class="p-metric">${esc(p.metrics[0][0])} · ${esc(p.metrics[0][1])}</span>` : ""}
      <span class="p-more">View details →</span>
    </div>
  </article>`).join("");

$$("#filters .chip").forEach((chip) =>
  chip.addEventListener("click", () => {
    $$("#filters .chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    const f = chip.dataset.filter;
    $$(".p-card").forEach((c) => c.classList.toggle("hide", f !== "all" && c.dataset.cat !== f));
  })
);

/* ---------- Modal ---------- */
const modal = $("#modal");
let cur = null, idx = 0, lastFocus = null;
function showImg(i) {
  idx = (i + cur.images.length) % cur.images.length;
  const [file, alt] = cur.images[idx];
  const img = $("#mImg");
  img.src = P + file; img.alt = alt;
  $$("#mThumbs button").forEach((b, n) => b.classList.toggle("on", n === idx));
  const multi = cur.images.length > 1;
  $("#gPrev").style.display = $("#gNext").style.display = multi ? "" : "none";
  $("#mThumbs").style.display = multi ? "" : "none";
}
function openProject(id) {
  cur = PROJECTS.find((p) => p.id === id);
  lastFocus = document.activeElement;
  $("#mCat").textContent = cur.catLabel;
  $("#mTitle").textContent = cur.title;
  $("#mDesc").textContent = cur.desc;
  $("#mMetrics").innerHTML = cur.metrics.map(([v, l]) => `<div><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join("");
  $("#mMetrics").style.display = cur.metrics.length ? "" : "none";
  $("#mPoints").innerHTML = cur.points.map((t) => `<li>${esc(t)}</li>`).join("");
  $("#mTags").innerHTML = cur.tags.map((t) => `<span>${esc(t)}</span>`).join("");
  $("#mLinks").innerHTML =
    (cur.live ? `<a class="btn btn-primary btn-sm" href="${cur.live}" target="_blank" rel="noopener">Live demo ↗</a>` : "") +
    (cur.github ? `<a class="btn btn-ghost btn-sm" href="${cur.github}" target="_blank" rel="noopener">GitHub repo</a>` : "");
  $("#mThumbs").innerHTML = cur.images.map(([f, a], n) => `<button data-i="${n}" aria-label="${esc(a)}"><img src="${P}${f}" alt="" /></button>`).join("");
  showImg(0);
  modal.classList.add("open"); modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("lock");
  $(".modal-close").focus();
}
function closeModal() {
  modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("lock");
  if (lastFocus) lastFocus.focus();
}
grid.addEventListener("click", (e) => { const c = e.target.closest(".p-card"); if (c) openProject(c.dataset.id); });
grid.addEventListener("keydown", (e) => { if ((e.key === "Enter" || e.key === " ") && e.target.classList.contains("p-card")) { e.preventDefault(); openProject(e.target.dataset.id); } });
modal.addEventListener("click", (e) => { if (e.target.hasAttribute("data-close")) closeModal(); });
$("#gPrev").addEventListener("click", () => showImg(idx - 1));
$("#gNext").addEventListener("click", () => showImg(idx + 1));
$("#mThumbs").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) showImg(+b.dataset.i); });
document.addEventListener("keydown", (e) => {
  if (!modal.classList.contains("open")) return;
  if (e.key === "Escape") closeModal();
  if (e.key === "ArrowLeft") showImg(idx - 1);
  if (e.key === "ArrowRight") showImg(idx + 1);
});

/* ---------- Mobile menu ---------- */
const links = $("#navLinks"), menuBtn = $("#menuBtn");
menuBtn.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
$$("#navLinks a").forEach((a) => a.addEventListener("click", () => { links.classList.remove("open"); menuBtn.setAttribute("aria-expanded", false); }));

/* ---------- Scroll effects ---------- */
const nav = $("#nav"), prog = $("#progress"), toTop = $("#toTop");
function onScroll() {
  const y = window.scrollY, h = document.documentElement.scrollHeight - innerHeight;
  prog.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
  nav.classList.toggle("scrolled", y > 10);
  toTop.classList.toggle("show", y > 600);
}
addEventListener("scroll", onScroll, { passive: true }); onScroll();
toTop.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

/* active nav link */
const secs = $$("main section[id]");
const navObs = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (en.isIntersecting) $$("#navLinks a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
secs.forEach((s) => navObs.observe(s));

/* reveal + counters */
function countUp(el) {
  const target = +el.dataset.count, suf = el.dataset.suffix || "", dur = 1400, t0 = performance.now();
  (function step(t) {
    const k = Math.min((t - t0) / dur, 1), v = Math.floor(target * (1 - Math.pow(1 - k, 3)));
    el.textContent = v.toLocaleString("en-IN") + (k === 1 ? suf : "");
    if (k < 1) requestAnimationFrame(step);
  })(t0);
}
const revObs = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (!en.isIntersecting) return;
    en.target.classList.add("in");
    const c = en.target.querySelector("[data-count]"); if (c) countUp(c);
    revObs.unobserve(en.target);
  });
}, { threshold: 0.12 });
$$(".reveal").forEach((el) => revObs.observe(el));

/* typing effect */
const roles = ["Data Scientist", "Data Analyst", "Machine Learning & Predictive Modeling", "Python · SQL · Power BI"];
const typed = $("#typed");
if (matchMedia("(prefers-reduced-motion: reduce)").matches) { typed.textContent = roles[0]; }
else {
  let r = 0, c = 0, del = false;
  (function tick() {
    const word = roles[r];
    typed.textContent = word.slice(0, c);
    if (!del && c === word.length) { del = true; return setTimeout(tick, 1600); }
    if (del && c === 0) { del = false; r = (r + 1) % roles.length; }
    c += del ? -1 : 1;
    setTimeout(tick, del ? 28 : 65);
  })();
}

/* copy email */
$$(".copy").forEach((b) => b.addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = "Copied ✓"; }
  catch (e) { b.textContent = "Press Ctrl+C"; }
  setTimeout(() => (b.textContent = "Copy"), 1800);
}));

/* ---------- Contact form ---------- */
const form = $("#contactForm"), note = $("#formNote"), sendBtn = $("#sendBtn");
function setNote(msg, type) { note.textContent = msg; note.className = "form-note " + (type || ""); }
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(form));
  if (d._gotcha) return;
  let ok = true;
  ["name", "email", "message"].forEach((n) => {
    const f = form.elements[n];
    const bad = !d[n].trim() || (n === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d[n]));
    f.classList.toggle("invalid", bad); if (bad) ok = false;
  });
  if (!ok) return setNote("Please fill in all fields with a valid email.", "err");

  if (FORM_ENDPOINT) {
    sendBtn.disabled = true; setNote("Sending…");
    try {
      const r = await fetch(FORM_ENDPOINT, { method: "POST", headers: { Accept: "application/json", "Content-Type": "application/json" }, body: JSON.stringify({ name: d.name, email: d.email, message: d.message }) });
      if (!r.ok) throw new Error();
      form.reset(); setNote("Thanks! Your message has been sent.", "ok");
    } catch (err) { setNote("Could not send. Please email me directly at " + CONTACT_EMAIL, "err"); }
    sendBtn.disabled = false;
  } else {
    const subject = encodeURIComponent("Portfolio enquiry from " + d.name);
    const body = encodeURIComponent(d.message + "\n\n— " + d.name + " (" + d.email + ")");
    location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setNote("Opening your email app… if nothing opens, write to " + CONTACT_EMAIL, "ok");
  }
});

$("#year").textContent = new Date().getFullYear();
