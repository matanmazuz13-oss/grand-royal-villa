/* גראנד רויאל, דלית אל כרמל | אתר לדוגמה
   הטקסטים והתמונות מהמודעה ב-Weekend */

const photo = (k) => `img/photos/${k}.webp`;
const thumb = (k) => `img/thumbs/${k}.webp`;

// ---------- הגדרות ----------
const BIZ = {
  key: "grand-royal-villa",
  phone: "050-332-7536",   // המספר בכפתור הוואטסאפ של המודעה
  wa: "972503327536",
  name: "גראנד רויאל",
  place: "דלית אל כרמל",   // כשיש מיקום מדויק: להוסיף lat ו-lng
};

// שם קובץ: [רוחב, גובה, כיתוב לפי מה שרואים בתמונה]
const PHOTOS = {
  "lounge": [1352, 900, "הסלון, ומאחוריו הבריכה המקורה"],
  "lounge-2": [1352, 900, "הסלון מול הבריכה המקורה"],
  "lounge-3": [1352, 900, "הסלון מתחת לחלון הגג"],
  "sofa": [1352, 900, "הספה, והבריכה מעבר לזכוכית"],
  "dining": [1352, 900, "שולחן האוכל ליד קיר החלונות"],
  "dining-2": [1352, 900, "שולחן האוכל וקיר החלונות"],
  "dining-3": [1352, 900, "שולחן האוכל ליד סוויטה 3"],
  "dining-4": [1352, 900, "פינת האוכל והסלון"],
  "foosball": [1352, 900, "כדורגל שולחן בסלון"],
  "pingpong": [1352, 900, "שולחן פינג פונג בסלון"],
  "pingpong-2": [1352, 900, "שולחן הפינג פונג והסלון"],
  "bar": [1352, 900, "הבר ליד חלון הבריכה"],
  "door3": [1352, 900, "הספה ליד סוויטה 3"],
  "sauna": [1352, 900, "הסאונה"],
  "sauna-2": [1352, 900, "אבני הסאונה"],
  "towels": [1352, 900, "מגבות בסאונה"],
  "jacuzzi": [1352, 900, "הג'קוזי"],
  "jacuzzi-2": [1352, 900, "הג'קוזי והשולחן במרפסת"],
  "suite": [1352, 900, "מיטה זוגית וקיר עץ"],
  "suite-2": [1352, 900, "מיטה זוגית ופינת איפור"],
  "suite-3": [1352, 900, "חדר ההורים עם ספה"],
  "suite-4": [1352, 900, "חדר ההורים וחדר הרחצה"],
  "kids": [1352, 900, "חדר הילדים, ומעבר לדלת חדר ההורים"],
  "kids-2": [1352, 900, "חדר הילדים והדלת המקשרת"],
  "bath": [1352, 900, "חדר רחצה"],
  "bath-2": [1352, 900, "חדר רחצה עם מקלחת"],
  "bath-3": [1352, 900, "חדר רחצה"],
  "grill": [1352, 900, "עמדת המנגל"],
  "grill-2": [1352, 900, "המנגל"],
  "pergola": [1352, 900, "הפרגולה והנדנדה על הדשא"],
  "pergola-2": [1352, 900, "השולחן בפרגולה"],
  "pergola-3": [1352, 900, "הפרגולה ועמדת המנגל"],
  "toys": [1352, 900, "משחקי הילדים על הדשא"],
  "yard": [1352, 900, "החצר והחנייה"],
};

// הגלריה: [שם, קבוצה]
const GALLERY = [
  ["lounge-2", "in"], ["suite", "suites"], ["pergola", "out"], ["sauna", "spa"], ["dining-2", "in"],
  ["kids", "suites"], ["grill", "out"], ["pingpong", "in"], ["jacuzzi-2", "spa"], ["suite-3", "suites"],
  ["dining", "in"], ["towels", "spa"], ["toys", "out"], ["bar", "in"], ["kids-2", "suites"],
  ["foosball", "in"], ["bath", "suites"], ["pergola-3", "out"], ["lounge-3", "in"], ["suite-2", "suites"],
  ["sauna-2", "spa"], ["door3", "in"], ["bath-2", "suites"], ["grill-2", "out"], ["dining-4", "in"],
  ["jacuzzi", "spa"], ["suite-4", "suites"], ["yard", "out"], ["pingpong-2", "in"], ["sofa", "in"],
  ["bath-3", "suites"], ["pergola-2", "out"], ["dining-3", "in"], ["lounge", "in"],
];
const GAL_TABS = [["all", "הכל"], ["in", "הסלון"], ["suites", "סוויטות"], ["spa", "ספא"], ["out", "בחוץ"]];
const REVIEWS = [
  [
    "שרון",
    "אוגוסט 2026",
    "החל מהחדרים הנעימים, מערכת השמע המצוינת, שתי בריכות, ג'קוזי, סאונה, מלא מקום להיות בו יחד, וגם הרבה מקומות להתפזר וכל אחד עושה מה שבא לו."
  ],
  [
    "לירן",
    "מאי 2026",
    "חונים, מורידים את המזוודות, שמים בגד ים וזהו, נהנים מסופ״ש עם בריכה בתוך הווילה."
  ],
  [
    "חנה",
    "ספטמבר 2025",
    "מתחם ענק עם סלון מרווח, חדרים גדולים ונקיים. היינו כל המשפחה המורחבת ילדים, צעירים ומבוגרים, ולא יצאנו כמעט מהמתחם."
  ]
];

// ---------- עזרים ----------
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const waLink = (text) => `https://wa.me/${BIZ.wa}${text ? "?text=" + encodeURIComponent(text) : ""}`;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const pic = (k, size = "") => { const [w, h, c] = PHOTOS[k]; return `<img src="${thumb(k)}" width="${w}" height="${h}" alt="${esc(c)}" loading="lazy" ${size}>`; };

$$("[data-wa]").forEach((a) => { a.href = waLink(a.dataset.wa); a.target = "_blank"; a.rel = "noopener"; });
$$("[data-tel]").forEach((a) => { a.href = "tel:" + BIZ.phone.replace(/-/g, ""); });
const WHERE = BIZ.lat ? `${BIZ.lat},${BIZ.lng}` : encodeURIComponent(BIZ.place);
$("#waze").href = `https://waze.com/ul?${BIZ.lat ? "ll" : "q"}=${WHERE}&navigate=yes`;
$("#gmaps").href = `https://www.google.com/maps/search/?api=1&query=${WHERE}`;

// ---------- the opening: a few photos that fade into each other ----------
(() => {
  const hero = $(".hero"), imgs = $$(".slides img"), nav = $(".dots"), HOLD = 5500, FADE = 1500;
  let cur = 0, want = 0, z = 1, timer = 0, stopped = reduce, seen = true;
  nav.innerHTML = imgs.map((im, i) => `<button type="button" data-i="${i}" aria-label="${esc(im.alt)}"></button>`).join("")
    + (reduce ? "" : `<button type="button" class="hold"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="p1" d="M9 6v12M15 6v12"/><path class="p2" d="M9 6.500v11l8.500-5.500z"/></svg></button>`);
  const hold = $(".hold", nav), dots = $$("[data-i]", nav);
  const mark = (n) => dots.forEach((b, i) => b.setAttribute("aria-pressed", i === n));
  const load = (n) => { const im = imgs[n]; if (im.dataset.src) { im.src = im.dataset.src; delete im.dataset.src; } return im.decode().catch(() => {}); };
  const settle = () => { z = 1; imgs.forEach((im, i) => { im.style.zIndex = i === cur ? 1 : 0; im.classList.toggle("on", i === cur); i === cur ? im.removeAttribute("aria-hidden") : im.setAttribute("aria-hidden", "true"); }); };
  const go = async (n) => {
    want = n; clearTimeout(timer);
    await load(n);
    if (want !== n) return;
    mark(n);
    if (n !== cur) {
      cur = n; const im = imgs[n];
      im.style.zIndex = ++z; im.classList.add("on");       // the new photo fades in over the old one
      if (!reduce) await im.animate([{ opacity: 0 }, { opacity: 1 }], { duration: FADE, easing: "ease-in-out" }).finished;
      if (cur !== n) return;
      settle();
    }
    next();
  };
  const next = () => {
    clearTimeout(timer);
    if (stopped || !seen || document.hidden) return;
    const n = (cur + 1) % imgs.length; load(n);
    timer = setTimeout(() => go(n), HOLD);
  };
  const label = () => { if (hold) { hold.setAttribute("aria-label", stopped ? "המשך החלפת התמונות" : "עצירת החלפת התמונות"); hold.classList.toggle("off", stopped); } };
  nav.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b === hold) { stopped = !stopped; label(); next(); } else go(+b.dataset.i);
  });
  let x0 = null, y0 = 0;
  hero.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  hero.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) go((want + (dx > 0 ? 1 : -1) + imgs.length) % imgs.length);
  });
  document.addEventListener("visibilitychange", next);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; next(); }).observe(hero);
  mark(0); settle(); label();
})();

// ---------- header + drawer ----------
const io = new IntersectionObserver(([e]) => document.body.classList.toggle("past-hero", !e.isIntersecting), { rootMargin: "-120px 0px 0px" });
io.observe($(".hero h1"));
const drawer = $(".drawer");
const openDrawer = (o) => { drawer.classList.toggle("open", o); document.body.classList.toggle("no-scroll", o); $(".burger").setAttribute("aria-expanded", o); if (o) $(".drawer .x").focus(); };
$(".burger").onclick = () => openDrawer(true);
$(".drawer .x").onclick = () => { openDrawer(false); $(".burger").focus(); };
drawer.addEventListener("click", (e) => { if (e.target === drawer || e.target.closest("a")) openDrawer(false); });
addEventListener("keydown", (e) => { if (e.key !== "Escape") return; if (drawer.classList.contains("open")) openDrawer(false); closeLb(); });

// ---------- a frame with photos that change ----------
const frame = (box, onShow, enter = (im) => im.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 450, easing: "ease" })) => {
  let list = [], at = 0, z = 0;
  const show = async (n) => {
    const me = ++z; at = (n + list.length) % list.length;
    const [w, h, c] = PHOTOS[list[at]], im = new Image(w, h);
    onShow(c, at, list.length);
    im.alt = c; im.src = photo(list[at]);
    await im.decode().catch(() => {});
    if (me !== z) return;
    const old = $$("img", box); box.prepend(...old, im);
    if (old.length && !reduce) await enter(im, box).finished;
    old.forEach((o) => o.remove());
  };
  box.addEventListener("click", (e) => {
    const d = e.target.closest("[data-d]"), zoom = e.target.closest(".zoom");
    if (d) show(at + +d.dataset.d); else if (zoom) openLb(list, at, zoom);
  });
  let x0 = null, y0 = 0;
  box.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  box.addEventListener("touchend", (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null; if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5 && list.length > 1) show(at + (dx > 0 ? 1 : -1)); });
  return (l) => { list = l; const s = $(".steps", box); if (s) s.hidden = l.length < 2; show(0); };
};
const near = (el, fn) => new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); fn(); } }, { rootMargin: "700px" }).observe(el);

$$("[data-open]").forEach((b) => (b.onclick = () => openLb(b.dataset.open.split(","), 0, b)));

// ---------- reviews ----------
if ($(".revs")) $(".revs").innerHTML = REVIEWS.map(([n, d, t]) => `<blockquote><p>${esc(t)}</p><footer><b>${esc(n)}</b> <span>${esc(d)}</span></footer></blockquote>`).join("");

// ---------- gallery + lightbox ----------
const gal = $(".gal"), FIRST = 10, tabs = $(".gallery .gal-tabs"), moreBtn = $("#more");
let shown = [], expanded = false;
tabs.innerHTML = GAL_TABS.map(([id, t], i) => `<button type="button" data-tab="${id}" aria-pressed="${i === 0}">${t}</button>`).join("");
const drawGal = (tab) => {
  shown = GALLERY.filter((g) => tab === "all" || g[1] === tab).map(([k]) => k);
  const cut = expanded || tab !== "all" ? shown.length : FIRST;
  gal.innerHTML = shown.map((k, i) => `<button type="button" data-i="${i}" ${i >= cut ? "hidden" : ""} aria-label="הגדלה: ${esc(PHOTOS[k][2])}">${pic(k)}</button>`).join("");
  moreBtn.parentElement.hidden = cut >= shown.length;
};
tabs.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; $$("button", tabs).forEach((x) => x.setAttribute("aria-pressed", x === b)); drawGal(b.dataset.tab); });
moreBtn.onclick = () => { expanded = true; $$(".gal [hidden]").forEach((b) => (b.hidden = false)); moreBtn.parentElement.hidden = true; };
drawGal("all");
gal.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) openLb(shown, +b.dataset.i, b); });

const lb = $(".lb"), lbImg = $(".lb img"), lbCap = $(".lb figcaption");
let lbList = [], li = 0, lbFrom = null;
function showLb(n) { li = (n + lbList.length) % lbList.length; const k = lbList[li]; lbImg.src = photo(k); lbImg.alt = PHOTOS[k][2]; lbCap.textContent = `${PHOTOS[k][2]} (${li + 1} מתוך ${lbList.length})`; }
function openLb(list, i, from) { lbList = list; lbFrom = from; showLb(i); lb.classList.add("open"); document.body.classList.add("no-scroll"); $(".lb .x").focus(); }
function closeLb() { if (!lb.classList.contains("open")) return; lb.classList.remove("open"); document.body.classList.remove("no-scroll"); lbFrom && lbFrom.focus(); }
$(".lb .x").onclick = closeLb;
$(".lb .pv").onclick = () => showLb(li - 1);
$(".lb .nx").onclick = () => showLb(li + 1);
lb.addEventListener("click", (e) => { if (e.target === lb || e.target.tagName === "FIGURE") closeLb(); });
addEventListener("keydown", (e) => { if (!lb.classList.contains("open")) return; if (e.key === "ArrowLeft") showLb(li + 1); if (e.key === "ArrowRight") showLb(li - 1); });
let lx = null;
lb.addEventListener("touchstart", (e) => (lx = e.touches[0].clientX), { passive: true });
lb.addEventListener("touchend", (e) => { if (lx === null) return; const dx = e.changedTouches[0].clientX - lx; if (Math.abs(dx) > 40) showLb(li + (dx > 0 ? 1 : -1)); lx = null; });

// ---------- date picker for the contact form (opens on click) ----------
const DAY = 864e5;
const iso = (t) => new Date(t).toISOString().slice(0, 10);
const parse = (d) => Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10));
const heDate = (d) => d.split("-").reverse().join(".");
(() => {
  const dp = $(".dp"), root = $(".dp-box", dp), months = $(".cal-months", root), sum = $(".cal-sum", root);
  const ok = $(".dp-ok", root), clr = $(".cal-clear", root);
  const MONTHS = ["ינואר", "פברואר", "מרץ", "אפריל", "מאי", "יוני", "יולי", "אוגוסט", "ספטמבר", "אוקטובר", "נובמבר", "דצמבר"];
  const now = new Date(), first = iso(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
  const last = iso(Date.UTC(now.getFullYear() + 1, now.getMonth(), now.getDate()));
  let y = +first.slice(0, 4), m = +first.slice(5, 7) - 1, cin = null, cout = null, lastFocus, closeT;
  const count = () => (innerWidth <= 700 ? 1 : 2);
  const monthHtml = (yy, mm) => {
    const start = Date.UTC(yy, mm, 1), days = new Date(Date.UTC(yy, mm + 1, 0)).getUTCDate(), pad = new Date(start).getUTCDay();
    let h = `<div class="cal-m"><h3>${MONTHS[mm]} ${yy}</h3><div class="cal-g"><b>א</b><b>ב</b><b>ג</b><b>ד</b><b>ה</b><b>ו</b><b>ש</b>${"<span></span>".repeat(pad)}`;
    for (let i = 0; i < days; i++) {
      const d = iso(start + i * DAY), cls = [], out = d < first || d > last;
      const canOut = cin && !cout && d > cin;
      if (out) cls.push("off");
      if (canOut) cls.push("can-out");
      if (d === cin) cls.push("cin"); if (d === cout) cls.push("cout");
      if (cin && cout && d > cin && d < cout) cls.push("mid");
      h += `<button type="button" data-d="${d}" class="${cls.join(" ")}" ${out ? "disabled" : ""} aria-label="${heDate(d)}" aria-pressed="${d === cin || d === cout}">${i + 1}${d === cin ? "<em>הגעה</em>" : d === cout ? "<em>עזיבה</em>" : ""}</button>`;
    }
    return h + "</div></div>";
  };
  const fill = () => {
    $("#cin").value = cin || ""; $("#cout").value = cout || "";
    $$(".date-field").forEach((b) => {
      const v = b.dataset.dp === "cin" ? cin : cout;
      $("span", b).textContent = v ? heDate(v) : "בחרו תאריך";
      b.classList.toggle("has", !!v);
    });
  };
  const draw = () => {
    let h = "", yy = y, mm = m;
    for (let k = 0; k < count(); k++) { h += monthHtml(yy, mm); mm++; if (mm > 11) { mm = 0; yy++; } }
    months.innerHTML = h;
    $(".cal-prev", root).disabled = `${y}-${String(m + 1).padStart(2, "0")}` <= first.slice(0, 7);
    $(".cal-next", root).disabled = `${yy}-${String(mm + 1).padStart(2, "0")}` > last.slice(0, 7);
    const n = cin && cout ? (parse(cout) - parse(cin)) / DAY : 0;
    sum.innerHTML = !cin ? "" : !cout ? `הגעה: <b>${heDate(cin)}</b>, בחרו תאריך עזיבה`
      : `הגעה: <b>${heDate(cin)}</b>, עזיבה: <b>${heDate(cout)}</b>, ${n === 1 ? "לילה אחד" : n + " לילות"}`;
    ok.hidden = !(cin && cout); clr.hidden = !cin;
    const stIn = $(".st-in", root), stOut = $(".st-out", root);
    stIn.className = "st-in " + (cin ? "done" : "now");
    stOut.className = "st-out " + (cout ? "done" : cin ? "now" : "");
    $("small", stIn).textContent = cin ? heDate(cin) : "בחרו יום";
    $("small", stOut).textContent = cout ? heDate(cout) : cin ? "עכשיו בחרו יום" : "בחרו יום";
    root.classList.toggle("picking-out", !!(cin && !cout));
  };
  const open = (which, from) => {
    lastFocus = from; clearTimeout(closeT);
    if (which === "cin" && cin && cout) { cin = null; cout = null; }   // start over from the arrival day
    if (which === "cout" && cin) cout = null;
    const at = (which === "cout" && cin) || cin || first;
    y = +at.slice(0, 4); m = +at.slice(5, 7) - 1;
    draw(); fill();
    dp.hidden = false; document.body.classList.add("no-scroll");
    requestAnimationFrame(() => dp.classList.add("open"));
    $(".dp-x", root).focus();
  };
  const close = () => {
    clearTimeout(closeT);
    if (cin && !cout) { cin = null; fill(); }   // an arrival day alone is not kept
    dp.classList.remove("open"); if ($(".bk").hidden) document.body.classList.remove("no-scroll");
    setTimeout(() => (dp.hidden = true), 250);
    lastFocus && lastFocus.focus();
  };
  $$(".date-field").forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); open(b.dataset.dp, b); }));
  // the label text above each field opens it too
  $$(".form .lbl").forEach((l) => l.addEventListener("click", (e) => { if (!e.target.closest(".date-field")) $(".date-field", l).click(); }));
  months.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-d]"); if (!b || b.disabled) return;
    const d = b.dataset.d;
    if (cin && !cout && d > cin) { cout = d; fill(); draw(); closeT = setTimeout(close, 900); }
    else { cin = d; cout = null; fill(); draw(); const st = $(".st-out", root); st.classList.remove("pulse"); void st.offsetWidth; st.classList.add("pulse"); }
  });
  months.addEventListener("mouseover", (e) => {
    const b = e.target.closest("button[data-d]");
    $$(".pv", months).forEach((x) => x.classList.remove("pv"));
    if (!b || !cin || cout || !b.classList.contains("can-out")) return;
    $$("button[data-d]", months).forEach((x) => { if (x.dataset.d > cin && x.dataset.d <= b.dataset.d) x.classList.add("pv"); });
  });
  months.addEventListener("mouseleave", () => $$(".pv", months).forEach((x) => x.classList.remove("pv")));
  const step = (k) => { m += k * count(); while (m > 11) { m -= 12; y++; } while (m < 0) { m += 12; y--; } draw(); };
  $(".cal-prev", root).onclick = () => step(-1);
  $(".cal-next", root).onclick = () => step(1);
  clr.onclick = () => { clearTimeout(closeT); cin = null; cout = null; fill(); draw(); };
  ok.onclick = close;
  $(".dp-x", root).onclick = close;
  dp.addEventListener("click", (e) => { if (e.target === dp) close(); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !dp.hidden) close(); });
  let w = innerWidth; addEventListener("resize", () => { if ((w <= 700) !== (innerWidth <= 700)) { w = innerWidth; if (!dp.hidden) draw(); } });
})();

// ---------- "בדיקת זמינות" opens the same form in a dialog ----------
(() => {
  const bk = $(".bk"), box = $(".bk-box", bk), form = $(".form-box"), home = $(".form-home");
  let from = null;
  const open = (a) => {
    from = a;
    home.style.minHeight = home.offsetHeight + "px";       // the page keeps its height while the form is away
    box.appendChild(form);
    bk.hidden = false; document.body.classList.add("no-scroll");
    requestAnimationFrame(() => bk.classList.add("open"));
    $(".bk-x", bk).focus();
  };
  const close = () => {
    if (bk.hidden) return;
    bk.classList.remove("open"); document.body.classList.remove("no-scroll");
    setTimeout(() => { bk.hidden = true; home.appendChild(form); home.style.minHeight = ""; }, 250);
    from && from.focus();
  };
  $$("[data-book]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); open(a); }));
  $(".bk-x", bk).onclick = close;
  bk.addEventListener("click", (e) => { if (e.target === bk) close(); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && $(".dp").hidden) close(); });
})();

// ---------- form -> WhatsApp ----------
$(".form").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const lines = [`שלום, אשמח לבדוק זמינות ב${BIZ.name}`];
  if (f.get("villa")) lines.push("וילה: " + f.get("villa"));
  if (f.get("name")) lines.push("שם: " + f.get("name"));
  if (f.get("cin")) lines.push(`תאריכים: ${heDate(f.get("cin"))}${f.get("cout") ? " עד " + heDate(f.get("cout")) : ""}`);
  if (f.get("adults")) lines.push("מבוגרים: " + f.get("adults"));
  if (f.get("kids")) lines.push("ילדים: " + f.get("kids"));
  if (f.get("msg")) lines.push(f.get("msg"));
  open(waLink(lines.join("\n")), "_blank", "noopener");
});

// ---------- cookie notice ----------
(() => {
  const c = $(".cookie"), KEY = BIZ.key + "-cookies";
  let saved = null; try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved) return;
  document.body.classList.add("cookie-open");
  setTimeout(() => { c.hidden = false; requestAnimationFrame(() => c.classList.add("in")); }, 1200);
  const close = (v) => { try { localStorage.setItem(KEY, v); } catch (e) {} c.classList.remove("in"); document.body.classList.remove("cookie-open"); setTimeout(() => (c.hidden = true), 400); };
  $(".ok", c).onclick = () => close("yes");
  $(".no", c).onclick = () => close("no");
})();

// ---------- accessibility ----------
const a11y = $(".a11y");
$(".a11y-btn").onclick = () => { const o = a11y.classList.toggle("open"); $(".a11y-btn").setAttribute("aria-expanded", o); };
$$(".a11y [data-cls]").forEach((b) => (b.onclick = () => { const on = document.body.classList.toggle(b.dataset.cls); b.setAttribute("aria-pressed", on); }));


// ---------- the bar gets a line under it after the opening ----------
new IntersectionObserver(([e]) => $(".head").classList.toggle("solid", !e.isIntersecting), { rootMargin: "-110px 0px 0px" }).observe($(".hero"));

// runs once the part is near, and then again with every scroll
const follow = (el, fn) => near(el, () => { let due = 0; const go = () => { due = due || requestAnimationFrame(() => { due = 0; fn(); }); }; addEventListener("scroll", go, { passive: true }); addEventListener("resize", go); fn(); });

// ---------- six doors: how many suites, how many nights, and the price from the listing ----------
const PRICE = { suite: 1500, all: 1250, min: 4 };   // ללילה לסוויטה, מתוך המודעה
(() => {
  const sec = $(".suites"), doors = $$(".door", sec), sum = $(".sum", sec), wa = $(".calc-wa", sec), nv = $(".n-v", sec);
  let nights = 2;
  const money = (n) => n.toLocaleString("he-IL") + " ₪", nightsT = () => (nights === 1 ? "לילה אחד" : `${nights} לילות`);
  const draw = () => {
    const n = doors.filter((d) => d.getAttribute("aria-pressed") === "true").length, miss = PRICE.min - n;
    nv.textContent = nights;
    $(".n-less", sec).disabled = nights <= 1; $(".n-more", sec).disabled = nights >= 14;
    if (miss > 0) {
      sum.innerHTML = `<b>${n === 0 ? "בוחרים סוויטות" : n === 1 ? "סוויטה אחת" : n + " סוויטות"}</b>מזמינים לפחות ${PRICE.min}. ${miss === 1 ? "חסרה עוד אחת" : `חסרות עוד ${miss}`}`;
      wa.hidden = true; return;
    }
    const each = n === doors.length ? PRICE.all : PRICE.suite, total = n * each * nights;
    sum.innerHTML = `<b>${money(total)}</b>${n === doors.length ? "כל 6 הסוויטות" : n + " סוויטות"}, ${nightsT()}, ${money(each)} לסוויטה ללילה`;
    wa.hidden = false;
    wa.href = waLink(`שלום, אשמח לבדוק זמינות בוילה גראנד רויאל\n${n} סוויטות, ${nightsT()}\nלפי המחיר במודעה: ${money(total)}`);
  };
  const set = (d, on) => d.setAttribute("aria-pressed", on);
  doors.forEach((d) => (d.onclick = () => { set(d, d.getAttribute("aria-pressed") !== "true"); draw(); }));
  $(".n-less", sec).onclick = () => { nights = Math.max(1, nights - 1); draw(); };
  $(".n-more", sec).onclick = () => { nights = Math.min(14, nights + 1); draw(); };
  draw();
  // the first four doors open when the part comes into view: four is the smallest booking
  new IntersectionObserver(([e], o) => { if (!e.isIntersecting) return; o.disconnect(); doors.slice(0, PRICE.min).forEach((d, i) => setTimeout(() => { set(d, true); draw(); }, reduce ? 0 : 250 + i * 160)); }, { threshold: 0.45 }).observe($(".doors", sec));
})();
