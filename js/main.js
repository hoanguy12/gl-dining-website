/* The Library Bar & Grill — site behavior (no dependencies). */
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ICON = {
    pause: '<path d="M9 6v12M15 6v12"/>', play: '<path d="M8 5.5l10 6.5-10 6.5z"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', alert: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5v5.5M12 16.5v.01"/>',
    info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5M12 7.5v.01"/>'
  };
  const ic = (n) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${ICON[n]}</svg>`;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---------- Footer year ---------- */
  $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

  /* ---------- Header shadow on scroll ---------- */
  const hdr = $(".hdr");
  const onScroll = () => hdr && hdr.classList.toggle("is-scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* ---------- Toast ---------- */
  let toastTimer;
  function toast(msg, icon) {
    $$(".toast").forEach((t) => t.remove());
    document.body.insertAdjacentHTML("beforeend", `<div class="toast" role="status">${ic(icon || "info")}<span>${esc(msg)}</span></div>`);
    clearTimeout(toastTimer); toastTimer = setTimeout(() => $$(".toast").forEach((t) => t.remove()), 3500);
  }

  /* ---------- Dialogs (drawer, hours sheet, lightbox) ---------- */
  document.addEventListener("click", (e) => {
    const opener = e.target.closest("[data-open]");
    if (opener) { const d = document.getElementById(opener.dataset.open); if (d && d.showModal) d.showModal(); return; }
    const closer = e.target.closest("[data-close]");
    if (closer) { const d = closer.closest("dialog"); if (d) d.close(); return; }
    if (e.target.tagName === "DIALOG") e.target.close(); // backdrop click
  });
  $$(".drawer a").forEach((a) => a.addEventListener("click", () => a.closest("dialog").close()));

  /* ---------- Open-now status (America/Chicago) ---------- */
  const HOURS = window.LIBRARY_HOURS || [];
  const DAY = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  function fmt(m) {
    m %= 1440; if (m === 0) return "midnight";
    const h = Math.floor(m / 60), mi = m % 60, ap = h < 12 ? "AM" : "PM", hh = h % 12 || 12;
    return mi ? `${hh}:${String(mi).padStart(2, "0")} ${ap}` : `${hh} ${ap}`;
  }
  function nowInNorman() {
    try {
      const parts = new Intl.DateTimeFormat("en-US", { timeZone: "America/Chicago", weekday: "short", hour: "numeric", minute: "numeric", hourCycle: "h23" }).formatToParts(new Date());
      const get = (t) => parts.find((p) => p.type === t).value;
      return { day: DAY[get("weekday")], min: (+get("hour") % 24) * 60 + +get("minute") };
    } catch (_) { const d = new Date(); return { day: d.getDay(), min: d.getHours() * 60 + d.getMinutes() }; }
  }
  function status() {
    if (HOURS.length !== 7) return null;
    const { day, min } = nowInNorman();
    const [o, c] = HOURS[day], [, pc] = HOURS[(day + 6) % 7];
    if (pc > 1440 && min < pc - 1440) return { open: true, text: `Open now · until ${fmt(pc)}`, day };
    if (min >= o && min < c) return { open: true, text: `Open now · until ${fmt(c)}`, day };
    if (min < o) return { open: false, text: `Closed · opens today at ${fmt(o)}`, day };
    return { open: false, text: `Closed · opens tomorrow at ${fmt(HOURS[(day + 1) % 7][0])}`, day };
  }
  function paintStatus() {
    const s = status(); if (!s) return;
    $$("[data-status]").forEach((el) => { el.textContent = s.text; el.classList.toggle("is-open", s.open); el.classList.toggle("is-closed", !s.open); });
    const [o, c] = HOURS[s.day];
    $$("[data-today-hours]").forEach((el) => (el.textContent = `${fmt(o)} – ${fmt(c)}`.replace(/^m/, "M").replace("– m", "– M")));
    $$(".hours tr").forEach((tr) => tr.classList.toggle("is-today", +tr.dataset.day === s.day));
  }
  paintStatus(); setInterval(paintStatus, 60000);

  /* ---------- Hero slideshow (continuous, with pause) ---------- */
  const ss = $("[data-slideshow]");
  if (ss) {
    const slides = $$(".slide", ss), dots = $$("[data-ss-go]"), toggle = $("[data-ss-toggle]");
    let i = 0, timer = null, paused = reduceMotion, hold = false;
    const go = (n) => {
      i = (n + slides.length) % slides.length;
      slides.forEach((s, k) => { s.classList.toggle("is-active", k === i); s.setAttribute("aria-hidden", k !== i); });
      dots.forEach((d, k) => d.setAttribute("aria-current", k === i));
    };
    const tick = () => { if (!hold && !document.hidden) go(i + 1); };
    const run = () => { clearInterval(timer); if (!paused) timer = setInterval(tick, 6000); };
    const paintToggle = () => { toggle.innerHTML = ic(paused ? "play" : "pause"); toggle.setAttribute("aria-label", paused ? "Play slideshow" : "Pause slideshow"); };
    toggle.addEventListener("click", () => { paused = !paused; paintToggle(); run(); });
    dots.forEach((d) => d.addEventListener("click", () => { go(+d.dataset.ssGo); run(); }));
    const hero = ss.closest(".hero");
    hero.addEventListener("mouseenter", () => (hold = true)); hero.addEventListener("mouseleave", () => (hold = false));
    hero.addEventListener("focusin", () => (hold = true)); hero.addEventListener("focusout", () => (hold = false));
    paintToggle(); run();
  }

  /* ---------- Menu tabs (ARIA tabs + deep links) ---------- */
  const tabs = $$('[role="tab"]');
  if (tabs.length) {
    const select = (tab, focus) => {
      tabs.forEach((t) => { const on = t === tab; t.setAttribute("aria-selected", on); t.tabIndex = on ? 0 : -1; $("#" + t.getAttribute("aria-controls")).hidden = !on; });
      if (focus) tab.focus();
    };
    tabs.forEach((t, k) => {
      t.addEventListener("click", () => { select(t); history.replaceState(null, "", "#" + t.dataset.tab); });
      t.addEventListener("keydown", (e) => {
        const n = { ArrowRight: k + 1, ArrowLeft: k - 1, Home: 0, End: tabs.length - 1 }[e.key];
        if (n === undefined) return;
        e.preventDefault(); const nt = tabs[(n + tabs.length) % tabs.length]; select(nt, true); history.replaceState(null, "", "#" + nt.dataset.tab);
      });
    });
    const fromHash = () => {
      const id = decodeURIComponent(location.hash.slice(1)); if (!id) return;
      const tab = tabs.find((t) => t.dataset.tab === id);
      if (tab) { select(tab); window.scrollTo({ top: 0 }); return; }
      const el = document.getElementById(id), panel = el && el.closest('[role="tabpanel"]');
      if (panel) { select(tabs.find((t) => t.getAttribute("aria-controls") === panel.id)); requestAnimationFrame(() => el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" })); }
    };
    fromHash(); window.addEventListener("hashchange", fromHash);

    // Highlight the category in view
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const panel = en.target.closest('[role="tabpanel"]');
        $$(".jump a", panel).forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + en.target.id));
      }), { rootMargin: "-30% 0px -60% 0px" });
      $$(".menu-cat[id]").forEach((c) => io.observe(c));
    }
  }

  /* ---------- Gallery lightbox ---------- */
  const lb = $("#lightbox");
  if (lb) {
    const items = $$("[data-lightbox]"); let cur = 0;
    const img = $("[data-lb-img]", lb), phBox = $("[data-lb-ph]", lb);
    const show = (n) => {
      cur = (n + items.length) % items.length; const b = items[cur];
      phBox.className = "ph " + b.dataset.v;
      img.hidden = false; img.alt = b.dataset.alt; img.src = b.dataset.src; img.onerror = () => (img.hidden = true);
      $("[data-lb-cap]", lb).setAttribute("data-cap", "Photo · " + b.dataset.alt);
      $("[data-lb-text]", lb).textContent = b.dataset.alt;
      $("[data-lb-count]", lb).textContent = `${cur + 1} / ${items.length}`;
    };
    items.forEach((b, k) => b.addEventListener("click", () => { show(k); lb.showModal(); }));
    $$("[data-lb]", lb).forEach((b) => b.addEventListener("click", () => show(cur + +b.dataset.lb)));
    lb.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") show(cur + 1); if (e.key === "ArrowLeft") show(cur - 1); });
  }

  /* ---------- Forms ---------- */
  const PLACEHOLDER = /YOUR_FORM_ID/;
  function fieldOf(el) { return el.closest(".field, .fieldset"); }
  function setErr(el, msg) {
    const f = fieldOf(el); if (!f) return;
    f.classList.add("is-invalid"); el.setAttribute("aria-invalid", "true");
    const e = $(".err span", f); if (e) e.textContent = msg;
    const err = $(".err", f); if (err) err.style.display = "flex";
  }
  function clearErr(el) {
    const f = fieldOf(el); if (!f) return;
    f.classList.remove("is-invalid"); el.removeAttribute("aria-invalid");
    const err = $(".err", f); if (err) err.style.display = "";
  }
  function validate(el) {
    if (el.closest("[hidden]")) { clearErr(el); return true; }
    const digits = (el.value.match(/\d/g) || []).length;
    const okDigits = !(el.dataset.digits && el.value && digits < +el.dataset.digits);
    if (el.checkValidity() && okDigits) { clearErr(el); return true; }
    setErr(el, el.dataset.err || "Check this field"); return false;
  }
  function validateGroup(fs) {
    const boxes = $$("input[type=checkbox]", fs), ok = boxes.some((b) => b.checked);
    const err = $(".err", fs);
    fs.classList.toggle("is-invalid", !ok);
    if (err) { err.style.display = ok ? "" : "flex"; $("span", err).textContent = ok ? "" : "Choose at least one day"; }
    return ok;
  }
  function labelFor(el, form) {
    const fs = el.closest(".fieldset"); if (fs) return $("legend", fs).firstChild.textContent.trim();
    const l = $(`label[for="${el.id}"]`, form); return l ? l.firstChild.textContent.trim() : el.name;
  }

  async function submitForm(form) {
    const kind = form.dataset.form;
    const els = $$("input:not([type=checkbox]):not([type=hidden]), select, textarea", form);
    const bad = els.filter((el) => !validate(el));
    const groups = $$(".fieldset[data-group]", form).filter((fs) => !validateGroup(fs));
    const summary = form.parentElement.querySelector(".form-summary");
    if (bad.length || groups.length) {
      const all = [...bad, ...groups.map((g) => { const i = $("input", g); if (!i.id) i.id = g.dataset.group; return i; })];
      if (summary) {
        summary.innerHTML = `<div class="notice notice-error" role="alert" tabindex="-1">${ic("alert")}<div><b>${all.length === 1 ? "1 field needs" : all.length + " fields need"} attention</b><ul>${all.map((el) => `<li><a href="#${el.id || ""}" data-focus>${esc(labelFor(el, form))}</a></li>`).join("")}</ul></div></div>`;
        summary.firstElementChild.focus();
      } else all[0].focus();
      return;
    }
    if (summary) summary.innerHTML = "";
    const btn = $("[type=submit]", form);
    btn.classList.add("is-loading"); btn.setAttribute("aria-busy", "true"); btn.disabled = true;

    let ok = true, demo = false;
    if (PLACEHOLDER.test(form.action)) {
      demo = true;
      // Not yet connected to a form service (see README → "Connect the forms").
      console.info("[The Library] Form endpoint not configured — submission was not sent.");
      await new Promise((r) => setTimeout(r, 600));
    } else {
      try {
        const res = await fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
        ok = res.ok;
      } catch (_) { ok = false; }
    }
    btn.classList.remove("is-loading"); btn.removeAttribute("aria-busy"); btn.disabled = false;

    if (!ok) {
      const msg = `<div class="notice notice-error" role="alert" tabindex="-1">${ic("alert")}<div><b>That didn’t go through.</b>Please try again, or call us at <a href="tel:+14053604258">(405) 360-4258</a>.</div></div>`;
      if (summary) { summary.innerHTML = msg; summary.firstElementChild.focus(); } else toast("That didn’t go through. Please try again.", "alert");
      return;
    }
    const name = (($("[autocomplete=name]", form) || {}).value || "").trim().split(/\s+/)[0];
    const thanks = name ? `Thanks, ${esc(name)}.` : "Thanks!";
    const MSG = {
      newsletter: ["You’re on the list.", "Watch your inbox for specials and news from the pub."],
      contact: [`${thanks} Your message is in.`, "We usually reply within one business day. Need us sooner? Call (405) 360-4258."],
      apply: [`${thanks} Your application is in.`, "A manager will reach out if your availability is a match."]
    }[kind];
    const DEMO = {
      newsletter: ["Thanks! Email sign-up isn’t live yet.", "This is a demo version of the site, so your email wasn’t saved. Follow us on Instagram or Facebook for news in the meantime."],
      contact: ["Thanks! Online messages aren’t live yet.", "This is a demo version of the site, so your message wasn’t sent. Please call us at (405) 360-4258."],
      apply: ["Thanks! Online applications aren’t live yet.", "This is a demo version of the site, so your application wasn’t sent. Stop by 607 W Boyd St and ask for a manager, or call (405) 360-4258."]
    }[kind];
    const html = demo
      ? `<div class="notice notice-demo" role="status" tabindex="-1">${ic("info")}<div><b>${DEMO[0]}</b>${DEMO[1]}</div></div>`
      : `<div class="notice notice-success" role="status" tabindex="-1">${ic("check")}<div><b>${MSG[0]}</b>${MSG[1]}</div></div>`;
    if (kind === "newsletter") {
      form.insertAdjacentHTML("afterend", html); form.hidden = true; form.nextElementSibling.focus();
    } else {
      const card = form.closest(".form-card");
      card.innerHTML = html + `<button class="btn btn-secondary" style="margin-top:18px" type="button" data-reload>Send another</button>`;
      card.firstElementChild.focus();
    }
  }

  document.addEventListener("submit", (e) => { const f = e.target.closest("[data-form]"); if (f) { e.preventDefault(); submitForm(f); } });
  document.addEventListener("input", (e) => {
    const el = e.target;
    if (el.closest(".fieldset.is-invalid")) validateGroup(el.closest(".fieldset"));
    else if (el.closest && el.closest(".field.is-invalid")) validate(el);
  });
  document.addEventListener("focusout", (e) => { const el = e.target; if (el.closest && el.closest(".field.is-invalid") && el.value) validate(el); });
  document.addEventListener("click", (e) => {
    const f = e.target.closest("[data-focus]");
    if (f) { e.preventDefault(); const id = f.getAttribute("href").slice(1); const el = id && document.getElementById(id); if (el) { el.scrollIntoView({ block: "center" }); el.focus({ preventScroll: true }); } }
    if (e.target.closest("[data-reload]")) location.reload();
  });

  // Show extra fields for a large-party message
  const topic = $("#ct-topic");
  if (topic) topic.addEventListener("change", () => $$("[data-show-when]").forEach((g) => (g.hidden = g.dataset.showWhen !== topic.value)));

  // Careers: "Apply for X" preselects the position
  $$("[data-apply]").forEach((b) => b.addEventListener("click", () => {
    const sel = $("#ap-role"); sel.value = b.dataset.apply; clearErr(sel);
    $("#apply").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    setTimeout(() => $("#ap-name").focus({ preventScroll: true }), 450);
    toast(`${b.dataset.apply} selected — finish the form below.`, "check");
  }));
})();

/* Printed / web menu toggle */
(function () {
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-view]"); if (!b) return;
    const wrap = b.closest("[data-views]"); if (!wrap) return;
    const v = b.dataset.view;
    wrap.querySelectorAll(".seg [data-view]").forEach((x) => x.setAttribute("aria-pressed", x.dataset.view === v));
    wrap.querySelectorAll("[data-pane]").forEach((p) => (p.hidden = p.dataset.pane !== v));
    if (b.closest(".seg") === null) wrap.querySelector(`.seg [data-view="${v}"]`).focus();
  });
  // Deep links to a category (menu.html#cat-pizza) open the web menu
  const id = decodeURIComponent(location.hash.slice(1));
  const el = id && document.getElementById(id);
  const pane = el && el.closest('[data-pane="web"]');
  if (pane) pane.closest("[data-views]").querySelector('.seg [data-view="web"]').click();
})();
