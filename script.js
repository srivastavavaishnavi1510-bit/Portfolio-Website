/* ===== CONFIG — edit these to update the site ===== */
const CONFIG = {
  flipMs: 800,            // night <-> morning interval (0.8 s)
  fadeMs: 130,            // crossfade (set in styles.css on #v-landing img)
  contact: {
    email: "srivastavavaishnavi1510@gmail.com",
    phone: "9956520946",
    instagram: "https://www.instagram.com/paaaani.puri/",
    linkedin: "https://www.linkedin.com/in/vaishnavi-srivastava15"
  }
};

/* ===== PROJECT DATA — pages are in assets/projects/ ===== */
const PROJECTS = [
  { id:"men", no:"P01", title:"Flamboyant Codes", cat:"Menswear", cover:"men-1",
    blurb:"Menswear collection: concept note, forecast, brand alignment, client and material boards, flats and tech pack.",
    intro:"A menswear collection built around the “Peacock Revolution” concept, aligned with Moschino’s playful and expressive approach to luxury fashion.",
    pages:[["men-1","The Collection"],["men-2","Concept Note"],["men-3","Forecast, Brand, Client & Material Boards"],["men-4","Styling & Direction"],["men-5","Flat Sketches"],["men-6","Tech Pack"]] },
  { id:"ind", no:"P02", title:"House of Poise", cat:"Indian Womenswear", cover:"ind-1",
    blurb:"Indian womenswear aligned with Raw Mango: understated luxury, Chanderi-inspired fabric and quiet surface detailing.",
    intro:"The collection explores fluid silhouettes, muted metallic tones and quiet surface detailing, with a contemporary interpretation of traditional Indian wear.",
    pages:[["ind-1","House of Poise"],["ind-2","Mood, Forecast & Brand Alignment"],["ind-3","Client Board & Material and Texture"],["ind-4","Final Outcomes"]] },
  { id:"sty", no:"P03", title:"Styling", cat:"Styling & Shoot Direction", cover:"sty-1",
    blurb:"“The Fluid Icon Issue”: theme, story, mood, look, pose and lighting boards, ending in the final covers.",
    intro:"A styled editorial for The Fluid Icon Issue (GQ UK Edition, March 2026): from theme and story boards to model profile, look, pose and lighting direction.",
    pages:[["sty-1","Styling"],["sty-2","Theme, Story & Mood Boards, Model Profile"],["sty-3","Look, Pose & Lighting Boards"],["sty-4","Final Covers"]] },
  { id:"denz", no:"P04", title:"Atelier Playback", cat:"Summer Internship at DENZ", cover:"denz-1",
    blurb:"Denim design and product development: the AW26 collection developed during the DENZ summer internship.",
    intro:"The collection reinterprets past elements through a contemporary lens, with polka dots and denim creating a balance of familiarity and modern design through contrast and subtle detailing.",
    pages:[["denz-1","Moodboard"],["denz-2","Storyboard & Design Narrative"],["denz-3","Forecast Board AW 26/27"],["denz-4","The Collection"],["denz-5","Atelier Playback"],["denz-6","Other Explorations"]] },
  { id:"ebo", no:"P05", title:"Ébauche", cat:"Womenswear Collection", cover:"ind-5",
    blurb:"A womenswear collection on the interplay of fluidity and structure, where softness meets control.",
    intro:"This collection explores the delicate interplay between fluidity and structure, where softness meets control and movement finds form.",
    pages:[["ind-5","Ébauche"],["ind-6","Client Profile & Final Outcomes"]] },
  { id:"kid", no:"P06", title:"Wobbl", cat:"Kidswear", cover:"kid-1",
    blurb:"“Made to Wiggle & Wobble”: a playful kidswear world of Wobbos and the Moo & Move farm theme.",
    intro:"The Wobbos are a playful family of tiny octopus friends that bring the world of WOBBL to life, each with its own colour, personality and mood.",
    pages:[["kid-1","Meet the Wobbos"],["kid-2","Theme Board, Client Board & Palette"],["kid-3","Prints & The Collection"]] }
];

/* ===== Icons (Lucide-style, 24px stroke) ===== */
const I = {
  home:'<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  back:'<path d="M19 12H5M12 19l-7-7 7-7"/>', next:'<path d="M5 12h14M12 5l7 7-7 7"/>',
  prev:'<path d="M19 12H5M12 19l-7-7 7-7"/>', x:'<path d="M18 6 6 18M6 6l12 12"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  compass:'<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
  send:'<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',
  phone:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
  insta:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
  linkedin:'<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/>',
  download:'<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>'
};
const svg = n => `<svg viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;" }[c]));
const reduced = matchMedia("(prefers-reduced-motion: reduce)");

/* Fill the chrome buttons */
const fill = (el, icon, label, iconAfter) => { el.innerHTML = iconAfter ? `<span>${label}</span>${svg(icon)}` : `${svg(icon)}<span>${label}</span>`; };
fill($("#b-home"), "home", "Home"); fill($("#b-back"), "back", "Back");
fill($("#b-contact"), "mail", "Contact"); fill($("#b-close"), "x", "Close");

/* ===== Landing: NIGHT -> MORNING -> NIGHT ... every 400ms ===== */
const night = $("#img-night"), morning = $("#img-morning"), landing = $("#v-landing");
let flipTimer = null;
function startFlip() {
  night.classList.add("on"); morning.classList.remove("on");   // night is the initial state
  flipTimer = setInterval(() => {
    const nightOn = night.classList.contains("on");
    night.classList.toggle("on", !nightOn);
    morning.classList.toggle("on", nightOn);
  }, CONFIG.flipMs);
}
Promise.all([night, morning].map(i => i.decode ? i.decode().catch(() => {}) : Promise.resolve()));   // preload both; the loop starts when the door opens

/* ===== Intro door: click the doorknob -> door swings open -> camera moves through the light -> landing page ===== */
const doorEl = $("#v-door"); let doorBusy = false;
function openDoor() {
  if (doorBusy) return; doorBusy = true;
  const rm = reduced.matches;
  const reveal = () => { doorEl.classList.add("fade"); landing.removeAttribute("inert"); startFlip(); setTimeout(() => doorEl.remove(), 800); };
  if (rm) { doorEl.classList.add("turning"); setTimeout(reveal, 250); return; }
  doorEl.classList.add("turning");
  setTimeout(() => doorEl.classList.add("open"), 280);
  setTimeout(() => doorEl.classList.add("enter"), 1150);
  setTimeout(reveal, 2300);
}
$("#door-knob").addEventListener("click", openDoor);

/* ===== Router ===== */
const views = { landing, room: $("#v-room"), about: $("#v-about"), experience: $("#v-experience"), projects: $("#v-projects"), contact: $("#v-contact") };
let stack = [{ name: "landing" }];          // history of visited views
let current = { name: "landing" };
let busy = false, projSlot = "A";

const same = (a, b) => a.name === b.name && a.id === b.id;
function resolveEl(state, forceFresh) {
  if (state.name === "project") {
    if (forceFresh) projSlot = projSlot === "A" ? "B" : "A";
    const el = $("#v-proj" + projSlot);
    if (forceFresh) renderProject(el, state.id);
    return el;
  }
  const el = views[state.name];
  if (!el.dataset.ready) { RENDER[state.name]?.(el); el.dataset.ready = "1"; }
  return el;
}

function slide(outEl, inEl, done, fx) {
  busy = true; const dive = fx === "dive";
  inEl.scrollTop = 0;
  inEl.classList.add("entering", dive ? "enter-dive" : "enter-from");
  void inEl.offsetWidth;                         // commit start position
  inEl.classList.remove("enter-from", "enter-dive");
  outEl.classList.remove("active"); outEl.classList.add(dive ? "diving" : "leaving");
  setTimeout(() => {
    outEl.classList.remove("leaving", "diving");
    inEl.classList.remove("entering"); inEl.classList.add("active");
    busy = false; done && done();
  }, (reduced.matches ? 200 : 550) + 40);
}

function show(state, { mode = "push", fx } = {}) {   // mode: push | replace | back | home
  if (busy || same(state, current)) return;
  const outEl = resolveEl(current, false);
  // project -> project (prev/next) needs a fresh slot so both can animate
  const inEl = resolveEl(state, true);
  if (mode === "push") stack.push(state);
  else if (mode === "replace") stack[stack.length - 1] = state;
  else if (mode === "home") stack = [{ name: "room" }];
  const prevState = current; current = state;
  updateChrome();
  slide(outEl, inEl, () => { if (prevState.name === "project") $("#v-proj" + (projSlot === "A" ? "B" : "A")).innerHTML = ""; focusTitle(inEl); }, fx);
}
const go = (name, id, fx) => show({ name, id }, { fx });
const goHome = () => show({ name: "room" }, { mode: "home" });
function goBack() {
  if (busy) return;
  if (stack.length > 1) { stack.pop(); const t = stack[stack.length - 1]; stack.push(t); stack.pop(); show(t, { mode: "back" }); }
  else show({ name: "room" }, { mode: "home" });
}
function focusTitle(el) { const h = $("h1", el); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } }
function updateChrome() {
  const n = current.name;
  $("#chrome").hidden = n === "landing";
  $("#b-home").hidden = n === "room";
  $("#b-back").hidden = n === "room";
  $("#b-contact").hidden = n === "contact";
}

/* ===== Landing click: Transition A (zoom in) ===== */
let entered = false;
function enterSite() {
  if (entered) return; entered = true;
  clearInterval(flipTimer);                         // stop alternation
  const room = views.room;
  landing.style.pointerEvents = "none";
  landing.classList.add("zooming");
  room.classList.add("active", "room-in");
  stack = [{ name: "room" }]; current = { name: "room" };
  updateChrome();
  setTimeout(() => { landing.classList.remove("active", "zooming"); room.classList.remove("room-in"); }, (reduced.matches ? 300 : 900) + 30);
}
landing.addEventListener("click", enterSite);
landing.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); enterSite(); } });

/* ===== Wiring ===== */
document.addEventListener("click", e => {
  const hs = e.target.closest("[data-go]");
  if (hs && hs.dataset.go === "cv") { openDrawer(); return; }
  if (hs && !busy) {
    const r = hs.getBoundingClientRect(), rm = views.room;
    rm.style.setProperty("--ox", (r.left + r.width / 2) + "px"); rm.style.setProperty("--oy", (r.top + r.height / 2) + "px");
    go(hs.dataset.go, undefined, current.name === "room" ? "dive" : undefined); return; }
  const p = e.target.closest("[data-project]");
  if (p) { go("project", p.dataset.project); return; }
  const nav = e.target.closest("[data-nav]");
  if (nav) {
    const a = nav.dataset.nav;
    if (a === "projects") { stack = stack.filter(s => s.name !== "project"); show({ name: "projects" }, { mode: "replace" }); }
    else if (a === "contact") go("contact");
    else if (a === "step") show({ name: "project", id: nav.dataset.id }, { mode: "replace" });
  }
  const zoom = e.target.closest("[data-zoom]");
  if (zoom) openLightbox(zoom.dataset.zoom, zoom.dataset.alt);
});
$("#b-home").addEventListener("click", goHome);
$("#b-back").addEventListener("click", goBack);
$("#b-contact").addEventListener("click", () => go("contact"));
const lb = $("#lightbox");
function openLightbox(src, alt) { $("img", lb).src = src; $("img", lb).alt = alt || ""; lb.hidden = false; $("#b-close").focus(); }
function closeLightbox() { lb.hidden = true; $("img", lb).src = ""; }
$("#b-close").addEventListener("click", closeLightbox);
lb.addEventListener("click", e => { if (e.target === lb) closeLightbox(); });
document.addEventListener("keydown", e => {
  if (e.key === "Escape") { if (!cvv.hidden) closeViewer(); else if (!cvd.hidden) closeDrawer(); else if (!lb.hidden) closeLightbox(); else if (entered && current.name !== "room") goBack(); }
});
/* ===== 360° room: four walls as a CSS-3D box; drag / swipe / arrows / keys ===== */
const scene = $("#scene"), room3d = $("#room3d"), dots = $$(".room-dots button"), hint = $("#drag-hint");
let yaw = 0, home = 0, P = 640, sens = .1, step = 90, vel = 0, dragging = false, lastX = 0, moved = 0, dragged = false, raf = 0, lastDot = -1;
const ang = (a, b) => ((a - b + 540) % 360) - 180;
function layout() {
  const W = innerWidth, H = innerHeight, Fw = Math.round(H * 16 / 9);
  P = Fw / 2; scene.style.setProperty("--fw", Fw + "px"); scene.style.perspective = P + "px";
  const fov = 2 * Math.atan(W / (2 * P)) * 180 / Math.PI; sens = 1.8 * fov / W;
  const nh = -90; yaw += nh - home; home = nh; step = Math.min(1, W / Fw) < .6 ? 45 : 90; render();   // open on the workspace wall
}
function render() {
  room3d.style.transform = `translateZ(${P}px) rotateY(${yaw}deg)`;
  let best = 0, bd = 999;
  [home, 0, 90, 180].forEach((a, i) => { const d = Math.abs(ang(yaw, a)); if (d < bd) { bd = d; best = i; } });
  if (best !== lastDot) { dots.forEach((d, i) => d.classList.toggle("on", i === best)); lastDot = best; }
}
const cancelAnim = () => cancelAnimationFrame(raf);
function turnTo(target, ms = 700) {
  cancelAnim(); hideHint(); const y0 = yaw, t0 = performance.now(), dur = reduced.matches ? 200 : ms;
  (function f(now) { const k = Math.min(1, (now - t0) / dur), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; yaw = y0 + (target - y0) * e; render(); if (k < 1) raf = requestAnimationFrame(f); })(t0);
}
function hideHint() { hint.classList.add("gone"); }
function inertia() { cancelAnim(); let v = vel; (function f() { yaw += v; v *= .93; render(); if (Math.abs(v) > .02) raf = requestAnimationFrame(f); })(); }
scene.addEventListener("pointerdown", e => { if (e.button > 0) return; dragging = true; moved = 0; lastX = e.clientX; vel = 0; cancelAnim(); });
addEventListener("pointermove", e => {
  if (!dragging) return; const dx = e.clientX - lastX; lastX = e.clientX; moved += Math.abs(dx);
  if (moved > 6) { scene.classList.add("dragging"); hideHint(); }
  yaw -= dx * sens; vel = -dx * sens; render();
});
const endDrag = () => { if (!dragging) return; dragging = false; scene.classList.remove("dragging"); dragged = moved > 6; setTimeout(() => dragged = false, 60); if (dragged && Math.abs(vel) > .3) inertia(); };
addEventListener("pointerup", endDrag); addEventListener("pointercancel", endDrag);
views.room.addEventListener("click", e => { if (dragged) { e.stopPropagation(); e.preventDefault(); } }, true);
$("#r-left").addEventListener("click", () => turnTo(yaw - step)); $("#r-right").addEventListener("click", () => turnTo(yaw + step));
dots.forEach((d, i) => d.addEventListener("click", () => { const a = i === 0 ? home : +d.dataset.yaw; turnTo(a + 360 * Math.round((yaw - a) / 360), 900); }));
fill($("#r-left"), "back", ""); fill($("#r-right"), "next", "");
document.addEventListener("keydown", e => { if (current.name !== "room" || !entered || !lb.hidden) return; if (e.key === "ArrowLeft") turnTo(yaw - step); if (e.key === "ArrowRight") turnTo(yaw + step); });
addEventListener("resize", layout); layout();
window.__yaw = v => { yaw = v; render(); };

/* ===== Page content ===== */
const RENDER = {
  about(el) {
    el.innerHTML = `
    <p class="eyebrow">About Me</p>
    <section class="about-hero">
      <figure class="portrait" style="margin:0"><img src="assets/ui/portrait.jpg" alt="Portrait of Vaishnavi Srivastava smiling, in a blue and white striped top" width="372" height="372"></figure>
      <div>
        <h1 class="tagline">Part designer, part storyteller, part “wait, what if we try this instead?”</h1>
        <p>I’m a Fashion Design student at NIFT Mumbai who turns overthinking into concept boards and ideas into outfits. I live somewhere between research rabbit holes and last-minute design breakthroughs, obsessed with details, storytelling, and making things look effortlessly put together.</p>
      </div>
    </section>
    <div class="rule"></div>
    <section class="card philosophy" aria-labelledby="ph-t">
      <h2 id="ph-t">Design Philosophy</h2>
      <p>I have always been drawn to the possibilities that lie within an idea, a fabric, or a simple detail. For me, designing is about looking beyond the obvious and finding new ways to bring different elements together.</p>
      <p>I enjoy exploring contrasts in my work, whether it is combining traditional influences with contemporary forms, playing with structure and softness, or experimenting with textures and surfaces. I see each material as an opportunity to discover something new, allowing the process of making to shape and sometimes change the original idea.</p>
      <p>I believe design evolves through curiosity, observation, and the willingness to experiment. Rather than following a fixed formula, I like to let research, material exploration, and construction guide my decisions. My aim is to create garments that carry a sense of individuality, where familiar ideas are approached differently and every detail has a reason to exist.</p>
    </section>
    <div class="rule"></div>
    <div class="grid-2">
      <section class="card edu"><h3>Education</h3><p class="big">Fashion Design</p><p>2023–2027</p><p><strong>NIFT Mumbai</strong></p><p>CGPA: 8.8 / 10</p></section>
      <section class="card"><h3>Strengths</h3><ul class="list">
        <li>Concept-driven design approach</li><li>Strong attention to detail and finishing</li><li>Ability to manage multiple priorities under deadlines</li><li>Process-oriented with structured design thinking</li><li>Creative problem-solving with practical execution</li></ul></section>
      <section class="card"><h3>Design Skills</h3><ul class="chips">
        ${["Garment Development","Fabric Manipulation","Fashion Illustration","Technical Flats & Tech Packs","Surface Development","Trend Forecasting (WGSN)","Styling & Shoot Direction","Design Research","Photography"].map(s => `<li>${esc(s)}</li>`).join("")}</ul></section>
      <section class="card"><h3>Software Skills</h3><ul class="chips">
        ${["Adobe Illustrator","Adobe Photoshop","Procreate","CLO 3D","Canva"].map(s => `<li>${s}</li>`).join("")}</ul>
        <h3 style="margin-top:1.6rem">Areas of Interest</h3><ul class="chips">
        ${["Sustainable Fashion","Craft-Based Design","Visual Storytelling","Material Experimentation","Fashion Communication"].map(s => `<li>${s}</li>`).join("")}</ul></section>
    </div>`;
  },

  experience(el) {
    const E = [
      { meta:"Summer 2026", t:"Summer Internship — DENZ", org:"Design & Product Development", feature:true, b:["Designed and developed the AW26 collection","Extensive exposure to denim fabrics, washes, finishes & construction","Hands-on understanding of garment development & sampling","Exposure to export-house production, quality standards & workflows","Understanding of translating design concepts into production-ready garments"] },
      { meta:"Event Coordination", t:"Designer Event Coordination", org:"Aarti Vijay Gupta | The Wedding Collective", b:["Backstage garment coordination for designer showcase","Managed look organization and runway readiness","Assisted in garment handling and quick changes"] },
      { meta:"Retail Styling", t:"Retail Styling & Presentation", org:"Mogassuni | Platform 99", b:["Visual merchandising and display setup","Product styling for exhibition layouts","Brand interaction during pop-ups"] },
      { meta:"Product Styling", t:"Product Styling", org:"BetterAlt", b:["Product styling for brand photoshoots","Shoot preparation and layout coordination","Maintained visual consistency on set"] }
    ];
    el.innerHTML = `<p class="eyebrow">Experience</p><h1 class="page-title">Where I’ve worked & learned</h1>
    <div class="timeline">${E.map(e => `<article class="t-item${e.feature ? " feature" : ""}"><div class="card">
      <p class="t-meta">${esc(e.meta)}</p><h3>${esc(e.t)}</h3><p class="t-org">${esc(e.org)}</p>
      <ul class="list">${e.b.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div></article>`).join("")}</div>`;
  },

  projects(el) {
    el.innerHTML = `<p class="eyebrow">Projects</p><h1 class="page-title">Selected Work</h1>
    <div class="p-grid">${PROJECTS.map(p => `
      <button class="p-card" data-project="${p.id}" aria-label="View project: ${esc(p.title)}, ${esc(p.cat)}">
        <span class="p-img"><img src="assets/projects/${p.cover}.jpg" alt="Cover of ${esc(p.title)}" loading="lazy" width="1600" height="900"></span>
        <span class="p-body"><span class="p-no">${p.no}</span><span class="p-title">${esc(p.title)}</span><span class="p-cat">${esc(p.cat)}</span>
        <span class="p-blurb">${esc(p.blurb)}</span><span class="p-view">View Project ${svg("next")}</span></span>
      </button>`).join("")}</div>`;
  },

  contact(el) {
    const c = CONFIG.contact;
    const soc = (url, icon, label) => url
      ? `<a class="btn" href="${esc(url)}" target="_blank" rel="noopener">${svg(icon)}<span>${label}</span></a>`
      : `<span class="btn placeholder" role="note" aria-label="${label} link not added yet">${svg(icon)}<span>${label}: add link</span></span>`;
    el.innerHTML = `<p class="eyebrow">Contact</p><h1 class="page-title">Let’s make something together</h1>
    <div class="contact-grid">
      <section><p style="max-width:46ch;font-size:1.1rem">Have a collaboration, a project or just a thought about design? I’d love to hear from you.</p>
        <div class="links">
          <a class="btn" href="mailto:${esc(c.email)}">${svg("mail")}<span>${esc(c.email)}</span></a>
          <a class="btn" href="tel:+91${esc(c.phone)}">${svg("phone")}<span>${esc(c.phone)}</span></a>
          ${soc(c.instagram, "insta", "Instagram")}${soc(c.linkedin, "linkedin", "LinkedIn")}
        </div></section>
      <form class="card" id="cform"><h3>Send a note</h3>
        <div><label for="cf-n">Your name</label><input id="cf-n" required autocomplete="name"></div>
        <div><label for="cf-e">Your email</label><input id="cf-e" type="email" required autocomplete="email"></div>
        <div><label for="cf-m">Message</label><textarea id="cf-m" rows="5" required></textarea></div>
        <button class="btn" type="submit">${svg("send")}<span>Send</span></button>
        <p class="note">Opens your email app with the message ready to send.</p></form>
    </div>`;
    $("#cform", el).addEventListener("submit", ev => {
      ev.preventDefault();
      const n = $("#cf-n").value, e2 = $("#cf-e").value, m = $("#cf-m").value;
      location.href = `mailto:${c.email}?subject=${encodeURIComponent("Hello from " + n)}&body=${encodeURIComponent(m + "\n\n— " + n + " (" + e2 + ")")}`;
    });
  }
};

function renderProject(el, id) {
  const i = PROJECTS.findIndex(p => p.id === id), p = PROJECTS[i];
  const prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length], next = PROJECTS[(i + 1) % PROJECTS.length];
  el.innerHTML = `
    <header class="pd-head"><p class="eyebrow">${p.no} — ${esc(p.cat)}</p><h1 class="page-title">${esc(p.title)}</h1><p class="intro">${esc(p.intro)}</p></header>
    <div class="panels">${p.pages.map(([f, cap], k) => `<figure class="panel"><figcaption>${String(k + 1).padStart(2, "0")} — ${esc(cap)}</figcaption>
      <button data-zoom="assets/projects/${f}.jpg" data-alt="${esc(p.title)}: ${esc(cap)}" aria-label="Enlarge: ${esc(cap)}"><img src="assets/projects/${f}.jpg" alt="${esc(p.title)}: ${esc(cap)}" loading="${k < 2 ? "eager" : "lazy"}" width="1600" height="900"></button></figure>`).join("")}</div>
    <nav class="pd-nav" aria-label="Project navigation">
      <button class="btn" data-nav="step" data-id="${prev.id}" aria-label="Previous project: ${esc(prev.title)}">${svg("prev")}<span>Previous</span></button>
      <span class="mid"><button class="btn blue" data-nav="projects">${svg("grid")}<span>Return to Projects</span></button></span>
      <button class="btn" data-nav="step" data-id="${next.id}" aria-label="Next project: ${esc(next.title)}"><span>Next</span>${svg("next")}</button>
    </nav>`;
}


/* ===== CV drawer: slides open, CV sits inside; tap the CV for the full viewer ===== */
const cvd = $("#cvdrawer"), cvv = $("#cvviewer"), CV_SRC = `assets/ui/cv.jpg`;
fill($("#cvd-close"), "x", "Close"); fill($("#cvv-close"), "x", "Close"); fill($("#cvv-dl"), "download", "Download");
$("#cvd-doc img").src = CV_SRC; $("img", cvv).src = CV_SRC; $("#cvv-dl").href = CV_SRC;
function openDrawer() {
  if (!cvd.hidden) return; cvd.hidden = false; void cvd.offsetWidth; cvd.classList.add("show");
  setTimeout(() => { cvd.classList.add("open"); $("#cvd-doc").focus({ preventScroll: true }); }, reduced.matches ? 0 : 250);
}
function closeDrawer() { cvd.classList.remove("open", "show"); setTimeout(() => { cvd.hidden = true; }, reduced.matches ? 0 : 650); }
function openViewer() { cvv.hidden = false; $(".cvv-scroll", cvv).scrollTop = 0; $("#cvv-close").focus(); }
function closeViewer() { cvv.hidden = true; $("#cvd-doc").focus({ preventScroll: true }); }
$("#cvd-close").addEventListener("click", closeDrawer); $("#cvd-doc").addEventListener("click", openViewer);
$("#cvv-close").addEventListener("click", closeViewer);
cvd.addEventListener("click", e => { if (e.target === cvd || e.target.classList.contains("cvd-box")) closeDrawer(); });

/* Expose for testing */
window.__site = { go, goBack, goHome, show, get current() { return current; }, get stack() { return stack; } };
