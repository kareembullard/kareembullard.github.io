/* kit.js - what every app shares: saving, the picture, the coach card, gauges, forms, "Work with me".
   An app is one html file that calls Kit.app({...}). It works inside the hub and on its own.
   Saving: everything stays in this browser, under "tpl:<space>:<app>". Space is "demo" (made-up data) or "mine". */
(function () {
  "use strict";
  var C = window.CONTENT, R = document.documentElement, me = document.currentScript, ID = me && me.getAttribute("data-app"), HUB = !ID, inHub = !HUB && window.parent !== window;
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var $ = function (q, r) { return (r || document).querySelector(q); };

  /* ---------- saving ---------- */
  var mem = {}, keeps = true; try { localStorage.setItem("tpl:t", "1"); localStorage.removeItem("tpl:t"); } catch (e) { keeps = false; }
  var get = function (k) { if (!keeps) return k in mem ? mem[k] : null; return localStorage.getItem("tpl:" + k); };
  var put = function (k, v) { if (!keeps) { mem[k] = v; return; } try { localStorage.setItem("tpl:" + k, v); } catch (e) { toast("This browser is full, so that wasn't saved. Save a backup first."); } };
  var drop = function (k) { if (keeps) localStorage.removeItem("tpl:" + k); else delete mem[k]; };
  var keys = function () { return keeps ? Object.keys(localStorage).filter(function (k) { return k.indexOf("tpl:") === 0; }).map(function (k) { return k.slice(4); }) : Object.keys(mem); };
  var json = function (k) { try { return JSON.parse(get(k)); } catch (e) { return null; } };
  var space = function () { return get("space") === "mine" ? "mine" : "demo"; };
  var cfg = function () { return Object.assign({ name: "", theme: "" }, json("cfg") || {}); };
  var hubName = function () { return cfg().name || C.hub.name; };

  /* ---------- days and money. Dates are local, written YYYY-MM-DD ---------- */
  var iso = function (d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  var parse = function (s) { var p = String(s || "").split("-"); return p.length === 3 ? new Date(+p[0], +p[1] - 1, +p[2]) : null; };
  var today = function () { return iso(new Date()); };
  var until = function (s) { var d = parse(s); return d ? Math.round((d - parse(today())) / 864e5) : null; };
  var addDays = function (s, n) { var d = parse(s); d.setDate(d.getDate() + n); return iso(d); };
  var nice = function (s) { var d = parse(s); return d ? d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }) : ""; };
  var rel = function (s) { var n = until(s); return n == null ? "" : n === 0 ? "today" : n === 1 ? "tomorrow" : n === -1 ? "yesterday" : n > 0 ? "in " + n + " days" : -n + " days ago"; };
  var money = function (n) { return C.hub.currency + Math.round(+n || 0).toLocaleString("en-US"); };
  var many = function (n, w, ws) { return n + " " + (n === 1 ? w : ws || w + "s"); };
  var uid = function () { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); };

  /* ---------- color and theme ---------- */
  var app = ID && C.apps.find(function (a) { return a.id === ID; });
  function paint(name) { var c = C.colors[name]; R.style.setProperty("--a", c[0]); R.style.setProperty("--a2", c[1]); R.style.setProperty("--a3", c[2]); R.setAttribute("data-color", name); }
  function theme(t) { if (t) R.setAttribute("data-theme", t); else R.removeAttribute("data-theme"); }
  paint(app ? app.color : "green"); if (cfg().theme) theme(cfg().theme);

  /* ---------- small boxes: toast and sheet ---------- */
  var tt, undoFn;
  function toast(t, undo) {
    var el = $(".toast"); if (!el) { el = document.createElement("div"); el.className = "toast"; el.setAttribute("role", "status"); document.body.appendChild(el); }
    undoFn = undo; el.innerHTML = "<span>" + esc(t) + "</span>" + (undo ? "<button>Undo</button>" : ""); if (undo) $("button", el).onclick = function () { el.classList.remove("on"); undo(); };
    el.classList.add("on"); clearTimeout(tt); tt = setTimeout(function () { el.classList.remove("on"); }, undo ? 7000 : 3600);
  }
  /* sheet(html, {name: fn}) : any [data-s=name] in it runs fn; [data-s=close] closes */
  function sheet(html, acts) {
    var d = $("dialog"); if (!d) { d = document.createElement("dialog"); document.body.appendChild(d); d.addEventListener("click", function (e) { if (e.target === d) d.close(); }); }
    d.innerHTML = '<div class="sh">' + html + "</div>";
    d.onclick = function (e) { var b = e.target.closest("[data-s]"); if (!b) return; var n = b.dataset.s; if (n === "close") return d.close(); if (acts && acts[n]) acts[n](b, d); };
    if (!d.open) d.showModal(); d.scrollTop = 0; return d;
  }
  /* form(title, fields, values, save, {del, note}) field = [key, label, type, options or placeholder, required] */
  function form(title, fields, v, save, o) {
    o = o || {}; v = v || {};
    var d = sheet('<div class="hd"><h2>' + esc(title) + '</h2><button class="btn bare" data-s="close" aria-label="Close">Close</button></div>' + (o.note ? '<p class="mute">' + esc(o.note) + "</p>" : "") + '<form class="list">' + fields.map(function (f) {
      var val = v[f[0]] == null ? "" : v[f[0]], at = ' id="f-' + f[0] + '" name="' + f[0] + '"' + (f[4] ? " required" : "");
      return "<label>" + esc(f[1]) + (f[2] === "select" ? "<select" + at + ">" + f[3].map(function (x) { var k = Array.isArray(x) ? x[0] : x, n = Array.isArray(x) ? x[1] : x; return '<option value="' + esc(k) + '"' + (String(k) === String(val) ? " selected" : "") + ">" + esc(n) + "</option>"; }).join("") + "</select>"
        : f[2] === "area" ? "<textarea" + at + ' placeholder="' + esc(f[3] || "") + '">' + esc(val) + "</textarea>"
          : "<input" + at + ' type="' + (f[2] || "text") + '"' + (f[2] === "number" ? ' min="0" step="any" inputmode="decimal"' : "") + ' placeholder="' + esc(f[3] || "") + '" value="' + esc(val) + '">') + "</label>";
    }).join("") + '<div class="row"><button class="btn main">Save</button>' + (o.del ? '<button type="button" class="btn bad" data-s="del">Remove</button>' : "") + "</div></form>", { del: function (b, dl) { dl.close(); o.del(); } });
    $("form", d).onsubmit = function (e) { e.preventDefault(); var out = {}; fields.forEach(function (f) { var x = e.target.elements[f[0]].value.trim(); out[f[0]] = f[2] === "number" ? +x || 0 : x; }); d.close(); save(out); };
  }

  /* ---------- Work with me ---------- */
  function work(from) {
    var o = C.owner, a = C.apps.find(function (x) { return x.id === from; }), msg = function () { return "Hi " + o.name.split(" ")[0] + ", I saw your " + (a ? a.name : hubName()) + ". " + "What slows us down: " + ($("#w1").value.trim() || "...") + " It would be a win if: " + ($("#w2").value.trim() || "..."); };
    sheet('<div class="hd"><span class="em">🤝</span><h2>Work with me</h2><button class="btn bare" data-s="close">Close</button></div><p>' + esc(o.line) + '</p><label>What slows you down?<textarea id="w1" placeholder="' + esc(a ? a.solves : "We keep the same list in three places") + '"></textarea></label><label>What would be a win?<input id="w2" placeholder="Everyone sees the same thing"></label><div class="row"><button class="btn main" data-s="copy">Copy my message</button><a class="btn" href="' + esc(o.link) + '" target="_blank" rel="noopener">' + esc(o.linkText) + ' ↗</a></div><p class="mute">Nothing is sent from this page. Copy your message and paste it where you like to talk.</p>',
      { copy: function (b) { copy(msg(), function () { b.textContent = "Copied"; }); } });
  }
  function copy(t, ok) { var no = function () { toast("Copying is blocked here. Select the text and copy it by hand."); }; try { navigator.clipboard.writeText(t).then(ok, no); } catch (e) { no(); } }

  /* ---------- where my data lives ---------- */
  function backup() { var o = { app: "app-hub-template", v: 1, at: new Date().toISOString(), data: {} }; keys().forEach(function (k) { if (k.indexOf("mine:") === 0 || k === "cfg" || k === "layout") o.data[k] = get(k); }); return JSON.stringify(o, null, 1); }
  function saveFile(name, text) {
    var plain = function () { var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], { type: "application/json" })); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000); toast("Backup saved to your downloads."); };
    if (window.claude && window.claude.use) window.claude.use("downloads").then(function (d) { if (!d) return toast("Downloads are off here. Use Copy backup instead."); return d.save({ filename: name, data: text }).then(function () { toast("Backup saved."); }); }).catch(function () { toast("The backup wasn't saved. Try Copy backup instead."); });
    else plain();
  }
  function restore(text) {
    var o; try { o = JSON.parse(text); } catch (e) { return "That file isn't a backup from this hub."; }
    if (!o || o.app !== "app-hub-template" || !o.data || typeof o.data !== "object") return "That file isn't a backup from this hub.";
    var ok = Object.keys(o.data).filter(function (k) { return /^(mine:[a-z-]+(:sum)?|cfg|layout)$/.test(k) && typeof o.data[k] === "string"; });
    if (!ok.length) return "That backup is empty."; 
    try { ok.forEach(function (k) { JSON.parse(o.data[k]); }); } catch (e) { return "That backup is damaged, so nothing was changed."; }
    keys().forEach(function (k) { if (k.indexOf("mine:") === 0) drop(k); }); ok.forEach(function (k) { put(k, o.data[k]); }); put("space", "mine"); return "";
  }
  function setSpace(s) { put("space", s); location.reload(); }
  function dataHTML() {
    var s = space(), opt = function (id, e, t, p) { var on = s === id; return '<div class="card tint" style="--c:' + (on ? "var(--a)" : "transparent") + '"><div class="hd"><span class="em s">' + e + "</span><h3>" + t + "</h3>" + (on ? '<span class="pill">You are here</span>' : "") + '</div><p class="mute">' + p + "</p>" + (on ? "" : '<button class="btn main" data-s="' + id + '" data-a="' + id + '">Switch to this</button>') + "</div>"; };
    return opt("demo", "🎭", "Made-up data", "Play with everything. Nothing here is real, and you can put it back with one tap.") + opt("mine", "🏠", "My own", "Starts empty and stays in this browser, on this device. Nobody else can see it.") + (keeps ? "" : '<p class="pill" style="--c:#d92b3a;white-space:normal">This browser blocks saving, so changes last until you close the page.</p>') +
      '<div class="row"><button class="btn" data-s="save" data-a="save">Save a backup file</button><button class="btn" data-s="copyb" data-a="copyb">Copy backup</button><label class="btn">Load a backup<input type="file" accept=".json,application/json" hidden data-file></label><button class="btn bad" data-s="reset" data-a="reset">' + (s === "demo" ? "Put the examples back" : "Clear my own data") + "</button></div>" +
      '<p class="mute">A backup holds only your own data, never the made-up examples. Clearing the browser removes your data too, so save one now and then.</p>';
  }
  var dataActs = {
    demo: function () { setSpace("demo"); }, mine: function () { setSpace("mine"); },
    save: function () { saveFile("app-hub-backup-" + today() + ".json", backup()); }, copyb: function (b) { copy(backup(), function () { b.textContent = "Copied"; }); },
    reset: function (b) { if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = "Tap again to be sure"; return; } var s = space(); keys().forEach(function (k) { if (k.indexOf(s + ":") === 0) drop(k); }); location.reload(); }
  };
  document.addEventListener("change", function (e) { if (!e.target.matches || !e.target.matches("[data-file]") || !e.target.files[0]) return; e.target.files[0].text().then(function (t) { var no = restore(t); if (no) toast(no); else location.reload(); }); });

  /* ---------- pieces of a page ---------- */
  function gauge(g) { /* [value, max, "number", "Name", "small line", color] */
    var p = Math.max(0, Math.min(1, g[1] ? g[0] / g[1] : 0)), c = g[5] ? C.colors[g[5]][0] : "var(--a)";
    return '<div><svg viewBox="0 0 120 68" aria-hidden="true"><path d="M12 60A48 48 0 0 1 108 60" fill="none" stroke="var(--track)" stroke-width="13" stroke-linecap="round"/>' + (p > 0.01 ? '<path d="M12 60A48 48 0 0 1 108 60" fill="none" stroke="' + c + '" stroke-width="13" stroke-linecap="round" pathLength="100" stroke-dasharray="' + (p * 100).toFixed(1) + ' 200"/>' : "") + '<g class="nd" style="transform:rotate(' + (p * 180 - 90).toFixed(1) + 'deg)"><path d="M57 60L60 22L63 60Z" fill="var(--ink)"/></g><circle cx="60" cy="60" r="6" fill="var(--ink)"/></svg><b>' + esc(g[2]) + "</b><strong>" + esc(g[3]) + "</strong><span>" + esc(g[4]) + "</span></div>";
  }
  var bar = function (name, n, max, right, c) { return '<div class="br"' + (c ? ' style="--c:' + c + '"' : "") + "><div><span>" + esc(name) + "</span><b>" + esc(right) + '</b></div><div class="bar"><i style="width:' + (max ? Math.max(0, Math.min(100, n / max * 100)) : 0).toFixed(1) + '%"></i></div></div>'; };
  /* a card folds: tap its title. The first one on a page starts open (the first two on a wide screen), and the browser remembers what you change */
  var folds = json("fold") || {}, nth = 0, page = "";
  var card = function (e, title, body, side, c, open) {
    var hd = '<span class="em s">' + e + "</span><h2>" + esc(title) + "</h2>" + (side || ""), st = c ? ' style="--c:' + c + '"' : "";
    if (HUB) return '<section class="card"' + st + '><div class="hd">' + hd + "</div>" + body + "</section>";
    var key = ID + ":" + page + ":" + String(title).replace(/[0-9]+/g, "").trim(), on = open || nth++ < (innerWidth >= 860 ? 2 : 1); if (key in folds) on = folds[key];
    return '<details class="card fold" data-fold="' + esc(key) + '"' + st + (on ? " open" : "") + '><summary class="hd">' + hd + '<i class="chev" aria-hidden="true"></i></summary><div class="cb">' + body + "</div></details>";
  };
  var btn = function (t, a, id, cls) { return '<button class="btn ' + (cls || "") + '" data-a="' + a + '"' + (id != null ? ' data-id="' + esc(id) + '"' : "") + ">" + esc(t) + "</button>"; };
  var item = function (e, t, s, right, a, id, c) { var tag = a ? "button" : "div"; return "<" + tag + ' class="it"' + (a ? ' data-a="' + a + '" data-id="' + esc(id) + '"' : "") + (c ? ' style="--c:' + c + '"' : "") + '><span class="em s">' + e + "</span><div><b>" + esc(t) + "</b><span>" + esc(s) + "</span></div>" + (right || "") + "</" + tag + ">"; };
  var empty = function (t, ideas) { return '<div class="empty"><p>' + esc(t) + "</p>" + (ideas ? '<div class="row">' + ideas.map(function (i) { return '<button class="idea" data-a="' + i[1] + '" data-id="' + esc(i[2] || "") + '">' + esc(i[0]) + "</button>"; }).join("") + "</div>" : "") + "</div>"; };
  var footer = function () { return '<section class="night foot"><div><h2>Could your team use something like this?</h2><p>Tell me what slows you down. I like small tools that get used.</p></div><button class="btn gold" data-a="_work">🤝 Work with me</button></section>'; };

  /* ---------- run an app ----------
     o: { h, p, tabs: [[id, label, fn]], coach: () => [[emoji, headline, text, [[label, action, id], ...]]], gauges: () => [...], sum: () => "one line for the map", on: {action: fn(id, el)}, input: {name: fn(value)} } */
  var ICON = { Today: "🏠", Home: "🏠", "This week": "🏠", "All items": "📦", Value: "🪙", Addresses: "🏘️", "What if": "🎚️", Board: "📋", Backlog: "🗂️", Team: "👥", Play: "🎮", Scores: "🏅", "My questions": "✍️", Chores: "🧹", Meals: "🍲", Shopping: "🛒", People: "👥" };
  function run(o) {
    var KEY = space() + ":" + ID, S = json(KEY) || C[space() === "mine" ? "blank" : "demo"][ID](), ui = { tab: o.tabs ? o.tabs[0][0] : "", tip: 0 };
    var root = document.createElement("div"); root.className = "wrap"; document.body.insertBefore(root, document.body.firstChild);
    var K = { S: S, ui: ui, draw: draw, save: function (m, undo) { put(KEY, JSON.stringify(S)); draw(); if (m) toast(m, undo); }, remove: function (list, id, what) { var i = list.findIndex(function (x) { return x.id === id; }), x = list[i]; if (i < 0) return; list.splice(i, 1); K.save(what + " removed.", function () { list.splice(i, 0, x); K.save(); }); }, go: function (t) { ui.tab = t; draw(); scrollTo(0, 0); } };
    o.init && o.init(K);
    function draw() {
      var f = document.activeElement, fid = f && f.id, at = f && f.selectionStart, h = !o.tabs || ui.tab === o.tabs[0][0], tips = h && o.coach ? o.coach(K) : [], t = tips[ui.tip % (tips.length || 1)], was = $(".menu", root), left = was ? was.scrollLeft : 0; nth = 0; page = ui.tab;
      root.innerHTML = (inHub ? "" : '<header class="top"><a class="btn" href="../index.html#' + ID + '">☰ All apps</a><b>' + app.emoji + " " + esc(app.name) + '</b><button class="btn" data-a="_data">' + (space() === "demo" ? "🎭 Demo" : "🏠 My own") + "</button></header>") +
        (h && o.h && !(o.quiet && o.quiet(K)) ? '<section class="night hero">' + Art.svg(ID) + '<div class="say"><h1>' + esc(o.h) + "</h1><p>" + esc(o.p) + "</p></div></section>" : "") +
        (t ? '<section class="coach"><span class="em">' + t[0] + "</span><h2>" + esc(t[1]) + "</h2><p>" + esc(t[2]) + '</p><div class="row">' + (t[3] || []).map(function (b, i) { return btn(b[0], b[1], b[2], i ? "" : "main"); }).join("") + (tips.length > 1 ? btn("Something else (" + (ui.tip % tips.length + 1) + " of " + tips.length + ")", "_tip") : "") + "</div></section>" : "") +
        (h && o.gauges ? card("🧭", "At a glance", '<div class="gg">' + o.gauges(K).map(gauge).join("") + "</div>", "", "", true) : "") +
        (o.tabs ? o.tabs.find(function (x) { return x[0] === ui.tab; })[2](K) : o.page(K)) + footer() +
        (o.tabs ? '<nav class="menu" aria-label="Pages in this app"><div>' + o.tabs.map(function (x) { return '<button data-a="_tab" data-id="' + x[0] + '"' + (x[0] === ui.tab ? ' aria-current="page"' : "") + '><i aria-hidden="true">' + (ICON[x[1]] || "📄") + "</i>" + esc(x[1]) + "</button>"; }).join("") + "</div></nav>" : "");
      var mn = $(".menu", root); if (mn) { mn.scrollLeft = left; var cu = $("[aria-current]", mn); if (cu && (cu.offsetLeft < mn.scrollLeft || cu.offsetLeft + cu.offsetWidth > mn.scrollLeft + mn.clientWidth)) mn.scrollLeft = cu.offsetLeft - 40; }
      if (fid) { var n = document.getElementById(fid); if (n && n !== f) { n.focus({ preventScroll: true }); try { if (at != null) n.setSelectionRange(at, at); } catch (e) {} } }
      if (o.after) o.after(K);
      if (o.sum) { put(KEY + ":sum", JSON.stringify(o.sum(K))); tell("sum"); }
    }
    root.addEventListener("click", function (e) {
      var sm = e.target.closest("summary"), fd = sm && sm.parentNode; if (fd && fd.dataset.fold && !e.target.closest("button")) { folds[fd.dataset.fold] = !fd.open; put("fold", JSON.stringify(folds)); }
      var b = e.target.closest("[data-a]"); if (!b) return; var a = b.dataset.a, id = b.dataset.id;
      if (a === "_tab") return K.go(id); if (a === "_tip") { ui.tip++; return draw(); }
      if (a === "_work") return inHub ? tell("work") : work(ID);
      if (a === "_data") return inHub ? tell("data") : sheet('<div class="hd"><h2>Where the data lives</h2><button class="btn bare" data-s="close">Close</button></div>' + dataHTML(), dataActs);
      if (o.on && o.on[a]) o.on[a](id, b, K);
    });
    root.addEventListener("input", function (e) { var n = e.target.dataset && e.target.dataset.i; if (n && o.input && o.input[n]) o.input[n](e.target.value, e.target, K); });
    draw(); return K;
  }

  /* ---------- talking to the hub, and swipes ---------- */
  function tell(type, x) { if (inHub) try { parent.postMessage(Object.assign({ tpl: 1, type: type, id: ID }, x || {}), "*"); } catch (e) {} }
  if (inHub) { addEventListener("message", function (e) { if (e.source !== parent || !e.data || e.data.tpl !== 1) return; if (e.data.type === "theme") theme(e.data.theme); }); tell("hello"); }
  /* one finger sideways = next app, two fingers up or down = next lane, pinch = the map */
  function swipes(el, go) {
    var g = null, sp = function (t) { return { d: Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY), y: (t[0].clientY + t[1].clientY) / 2 }; };
    el.addEventListener("touchstart", function (e) { if (e.touches.length === 2) { g = Object.assign({ two: 1 }, sp(e.touches)); return; } var t = e.target; g = e.touches.length === 1 && !(t.closest && t.closest("input,textarea,select,dialog,.tabs,.menu,.scroll")) ? { x: e.touches[0].clientX, y: e.touches[0].clientY, t: Date.now() } : null; }, { passive: true });
    el.addEventListener("touchmove", function (e) { if (!g || !g.two || e.touches.length !== 2) return; if (e.cancelable) e.preventDefault(); var n = sp(e.touches); if (n.d < g.d * 0.68) { g = null; go("map"); } else if (Math.abs(n.y - g.y) > 70 && Math.abs(n.d - g.d) < 60) { var d = n.y < g.y ? "down" : "up"; g = null; go(d); } }, { passive: false });
    el.addEventListener("touchend", function (e) { if (!g || g.two || !e.changedTouches[0]) return; var dx = e.changedTouches[0].clientX - g.x, dy = e.changedTouches[0].clientY - g.y, q = Date.now() - g.t < 700; g = null; if (q && Math.abs(dx) > 80 && Math.abs(dx) > 2.2 * Math.abs(dy)) go(dx < 0 ? "next" : "prev"); }, { passive: true });
  }
  /* the same with a mouse (hold and drag sideways) and on a touchpad (two fingers sideways) */
  function drags(el, go, busy) {
    var m = null, sum = 0, at = 0, lock = false;
    el.addEventListener("pointerdown", function (e) { m = e.pointerType === "mouse" && e.button === 0 && !busy(e.target) ? { x: e.clientX, y: e.clientY, t: Date.now() } : null; });
    el.addEventListener("pointerup", function (e) {
      if (!m || e.pointerType !== "mouse") return; var x = e.clientX - m.x, y = e.clientY - m.y, ms = Date.now() - m.t, sel = window.getSelection(); m = null;
      if (Math.abs(x) < 110 || Math.abs(x) < 2.2 * Math.abs(y) || ms > 900 || (ms > 450 && String(sel))) return; /* a slow drag over text is selecting, not swiping */
      if (sel) sel.removeAllRanges(); var stop = function (c) { c.preventDefault(); c.stopPropagation(); }; addEventListener("click", stop, true); setTimeout(function () { removeEventListener("click", stop, true); }, 60); go(x < 0 ? "next" : "prev", "mouse");
    });
    el.addEventListener("wheel", function (e) {
      if (e.ctrlKey || Math.abs(e.deltaX) < 2 * Math.abs(e.deltaY) || busy(e.target)) return; if (e.cancelable) e.preventDefault();
      var n = Date.now(); if (n - at > 200) { sum = 0; lock = false; } at = n; if (lock) return; sum += e.deltaX; if (Math.abs(sum) > 140) { lock = true; go(sum > 0 ? "next" : "prev", "wheel"); }
    }, { passive: false });
  }
  /* something that scrolls sideways keeps its own swipes */
  function busy(el) { if (el.closest && el.closest("input,textarea,select,dialog,[draggable=true],[data-no-swipe]")) return true; for (; el && el.nodeType === 1 && el !== document.body; el = el.parentElement) if (el.scrollWidth > el.clientWidth + 4 && /auto|scroll/.test(getComputedStyle(el).overflowX)) return true; return false; }
  if (inHub) { var send = function (d, by) { tell("nav", { dir: d, by: by || "" }); }; swipes(document, send); drags(document, send, busy); }

  /* ---------- drawings, 800 x 260, made in code. The subject sits right of the middle so a phone keeps it in view ---------- */
  var Art = (function () {
    function rnd(s) { return function () { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }
    function stars(n, seed, h) { var q = rnd(seed), s = ""; for (var i = 0; i < n; i++) s += '<circle cx="' + (q() * 800).toFixed(0) + '" cy="' + (q() * h).toFixed(0) + '" r="' + (0.7 + i % 4 * 0.5).toFixed(1) + '"/>'; return '<g fill="#fff" opacity=".8">' + s + "</g>"; }
    function petals(cx, cy, r, n, col, op) { var s = "", i; for (i = 0; i < n; i++) s += '<ellipse cx="' + cx + '" cy="' + (cy - r * 0.68) + '" rx="' + Math.min(r * 0.3, 1.9 * r / n).toFixed(1) + '" ry="' + (r * 0.32).toFixed(1) + '" transform="rotate(' + 360 * i / n + " " + cx + " " + cy + ')"/>'; return '<g fill="none" stroke="' + col + '" stroke-width="1.7" opacity="' + op + '">' + s + '<circle cx="' + cx + '" cy="' + cy + '" r="' + r * 0.36 + '"/><circle cx="' + cx + '" cy="' + cy + '" r="' + r * 1.1 + '" stroke-dasharray="1 8" stroke-linecap="round"/></g>'; }
    function r(x, y, w, h, c, rx) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + c + '"' + (rx ? ' rx="' + rx + '"' : "") + "/>"; }
    function man(x, y, k, body, head) { return '<g transform="translate(' + x + " " + y + ") scale(" + k + ')"><path d="M-15 0C-16-22-13-34 0-34S16-22 15 0Z" fill="' + body + '"/><circle cy="-46" r="10" fill="' + head + '"/></g>'; }
    function house(x, w, h, c, g, base, lit) { var y = base - h, s = "", yy, d = g === 0 ? "l" + w / 2 + " -24l" + w / 2 + " 24" : g === 1 ? "h" + w * 0.2 + "v-10h" + w * 0.15 + "v-9h" + w * 0.3 + "v9h" + w * 0.15 + "v10h" + w * 0.2 : "q" + w * 0.25 + " -4 " + w * 0.3 + " -22h" + w * 0.4 + "q" + w * 0.05 + " 18 " + w * 0.3 + " 22"; for (yy = y + 8; yy < base - 14; yy += 21) s += r(x + w * 0.2, yy, 8, 11, lit || "#ffd98a", 1) + r(x + w * 0.6, yy, 8, 11, lit || "#ffd98a", 1); return '<path d="M' + x + " " + base + "V" + y + d + "V" + base + 'Z" fill="' + c + '"/>' + s + '<path d="M' + (x + w - 5) + " " + y + "h5V" + base + 'h-5Z" opacity=".18"/>'; }
    var S = {
      hub: function () { /* three swim lanes, three little boats */
        var boat = function (x, y, a, b) { return '<g transform="translate(' + x + " " + y + ')"><path d="M-34 0H34L24 15H-24Z" fill="#fff"/><path d="M-2 -5V-58L-30 -5Z" fill="' + a + '"/><path d="M4 -5V-50L28 -5Z" fill="' + b + '"/><path d="M1 -62V0" stroke="#5a3a1e" stroke-width="3"/><path d="M-60 12q12 8 24 0M36 14q14 8 28 0" stroke="#fff" stroke-width="3" fill="none" opacity=".55" stroke-linecap="round"/></g>'; };
        var rope = function (y) { var s = ""; for (var x = 8; x < 800; x += 26) s += r(x, y, 16, 7, x % 52 < 26 ? "#ff8a5c" : "#fff", 3); return s; };
        return '<rect width="800" height="70" fill="#ffd98a"/><rect width="800" height="70" fill="#ff8a5c" opacity=".35"/><circle cx="560" cy="66" r="40" fill="#fff4cf"/>' + petals(560, 60, 78, 12, "#fff", 0.6) + [40, 90, 142, 640, 690, 738].map(function (x, i) { return house(x, 44, 34 + i * 11 % 30, ["#0f6a4d", "#17805b", "#0b5240"][i % 3], i % 3, 72); }).join("") + '<rect y="70" width="800" height="190" fill="#0f8f86"/><rect y="132" width="800" height="128" fill="#0c7a78"/><rect y="196" width="800" height="64" fill="#0a6569"/>' + rope(130) + rope(194) + boat(430, 112, "#1f8fe0", "#8fd8ff") + boat(590, 174, "#e0a100", "#ffe27a") + boat(340, 236, "#d92b3a", "#ff8a5c");
      },
      agency: function () { /* a control tower at first light: every project is a plane with its own path */
        var plane = function (x, y, k, a, c) { return '<g transform="translate(' + x + " " + y + ") rotate(" + a + ") scale(" + k + ')"><path d="M-10 -4L-26 -30H-16L12 -5Z" fill="' + c + '"/><path d="M-44 0C-44 -8 -30 -9 24 -8C40 -7 50 -3 52 0C48 6 34 8 20 8H-30C-40 8 -44 5 -44 0Z" fill="#fff"/><path d="M-42 -3L-54 -24H-44L-28 -7Z" fill="' + c + '"/><path d="M-8 3L-30 30H-18L16 4Z" fill="' + c + '"/><path d="M34 -4h9l5 3H34Z" fill="#0b3b2a"/></g>'; };
        var path = function (d, c) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="4" stroke-dasharray="2 11" stroke-linecap="round"/>'; };
        return '<rect width="800" height="260" fill="#0f7a55"/><rect y="96" width="800" height="164" fill="#ffd98a" opacity=".26"/><circle cx="300" cy="196" r="58" fill="#ffe9b8"/>' + petals(300, 190, 104, 12, "#fff", 0.45) + '<path d="M0 214Q120 168 250 206T520 196T800 206V260H0Z" fill="#0a5a3e"/><g fill="#fff" opacity=".28">' + r(60, 74, 120, 16, "#fff", 8) + r(96, 62, 58, 18, "#fff", 9) + r(660, 40, 110, 14, "#fff", 7) + r(690, 30, 48, 16, "#fff", 8) + "</g>" +
          path("M20 176C120 170 190 150 262 104", "#ffe27a") + path("M430 26C370 22 330 34 296 44", "#8fd8ff") + path("M790 150C760 128 744 118 726 108", "#ff8a5c") + plane(300, 84, 1.05, -30, "#e0a100") + plane(254, 40, 0.72, 174, "#1f8fe0") + plane(690, 94, 0.8, 208, "#d92b3a") +
          '<path d="M524 236L538 116H590L604 236Z" fill="#eafff2"/><path d="M564 116H590L604 236H564Z" fill="#bfe5cf"/>' + r(555, 206, 20, 30, "#0b3b2a", 3) + r(557, 140, 15, 15, "#1f9d55", 3) + r(557, 170, 15, 15, "#1f9d55", 3) + '<path d="M484 62H644L624 116H504Z" fill="#06301a"/><path d="M494 69H634L618 109H510Z" fill="#ffd98a"/>' + r(526, 90, 10, 17, "#d92b3a") + r(541, 82, 10, 25, "#1f8fe0") + r(556, 76, 10, 31, "#1f9d55") + '<path d="M588 73V108" stroke="#06301a" stroke-width="4"/>' + man(604, 108, 0.52, "#9a3fd1", "#6b3a20") + r(476, 52, 176, 12, "#fff", 6) + '<path d="M564 52V20" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="564" cy="18" r="7" fill="#ff8a5c"/><circle cx="564" cy="18" r="15" fill="#ff8a5c" opacity=".3"/>' +
          r(0, 234, 800, 26, "#06301a") + [20, 110, 200, 290, 380, 470, 640, 730].map(function (x) { return r(x, 245, 48, 5, "#fff", 2); }).join("");
      },
      assets: function () { /* a store room: every thing has a place */
        var shelf = function (y) { return r(300, y, 440, 9, "#7a4a22") + r(300, y + 9, 440, 4, "#56320f"); };
        return '<rect width="800" height="260" fill="#0b4f8a"/><path d="M0 0H800V120Q400 60 0 150Z" fill="#1470bd"/>' + petals(150, 96, 74, 16, "#bfe7ff", 0.5) + '<circle cx="150" cy="96" r="30" fill="#ffe9b8"/><circle cx="150" cy="96" r="52" fill="#ffe9b8" opacity=".2"/>' + r(290, 14, 460, 224, "#083a68", 8) + shelf(84) + shelf(154) + shelf(224) +
          r(322, 46, 70, 38, "#dfe9f5", 4) + r(328, 51, 58, 28, "#1f8fe0") + '<path d="M334 74l12-12 9 7 14-15 12 20Z" fill="#8fd8ff"/>' + r(420, 38, 54, 46, "#f0a020", 3) + r(442, 38, 10, 46, "#c97b06") + r(486, 52, 40, 32, "#ffc15a", 3) + r(502, 52, 8, 32, "#d9901a") + '<g fill="#fff"><path d="M576 84V60M560 84l16-24 16 24" stroke="#fff" stroke-width="5" fill="none"/>' + r(558, 40, 36, 22, "#fff", 4) + '</g><circle cx="576" cy="51" r="8" fill="#0b4f8a"/><g><path d="M640 84c-4-22 4-34 16-38 12 4 20 16 16 38Z" fill="#1f9d55"/>' + r(640, 66, 32, 18, "#d9603a", 3) + "</g>" +
          r(324, 116, 60, 38, "#9a3fd1", 3) + r(350, 116, 8, 38, "#6e279b") + '<circle cx="432" cy="132" r="21" fill="#fff"/><path d="M432 118v14l10 7" stroke="#0b4f8a" stroke-width="4" fill="none" stroke-linecap="round"/>' + r(478, 110, 14, 44, "#d92b3a") + r(494, 116, 12, 38, "#ffe27a") + r(508, 106, 16, 48, "#9be7a0") + r(526, 118, 12, 36, "#ff8a5c") + r(580, 114, 88, 40, "#c98b52", 3) + r(612, 114, 22, 14, "#fff") + '<path d="M690 154v-30a12 12 0 0 1 24 0v30" fill="none" stroke="#ffd35c" stroke-width="7"/>' +
          '<g transform="translate(396 212)" fill="none" stroke="#fff" stroke-width="5"><circle r="15" cx="-34" cy="-4"/><circle r="15" cx="36" cy="-4"/><path d="M-34 -4L-14 -30H20L36 -4M-14 -30L4 -4H36M20 -30v-9h9"/></g>' + r(500, 184, 60, 40, "#f0741a", 3) + r(525, 184, 9, 40, "#b54e08") + r(572, 192, 44, 32, "#ffe27a", 3) + r(650, 178, 64, 46, "#1f8fe0", 3) + r(677, 178, 10, 46, "#0f66ab") + r(0, 236, 800, 24, "#06294a") + man(226, 238, 1.6, "#ffd35c", "#6b3a20") + '<path d="M240 196l28-6" stroke="#ffd35c" stroke-width="11" stroke-linecap="round"/>' + r(262, 170, 24, 32, "#fff", 3) + '<path d="M267 179h14M267 186h14M267 193h9" stroke="#1f8fe0" stroke-width="3"/>';
      },
      property: function () { /* a street with one rain cloud, and one umbrella */
        var rain = ""; for (var i = 0; i < 16; i++) rain += '<path d="M' + (462 + i * 11) + " " + (78 + i % 3 * 12) + 'l-5 16" />';
        return '<rect width="800" height="260" fill="#f58a3c"/><rect width="800" height="110" fill="#ffc15a" opacity=".6"/><circle cx="236" cy="78" r="36" fill="#fff4cf"/>' + petals(236, 78, 74, 6, "#fff", 0.6) + '<path d="M0 190Q200 150 420 184T800 168V260H0Z" fill="#c4500f"/>' + house(70, 54, 96, "#a8390b", 1, 222) + house(130, 48, 118, "#d9601a", 2, 222) + house(184, 56, 84, "#8a2c08", 0, 222) + house(300, 58, 112, "#c04a10", 2, 222) + house(364, 52, 90, "#8a2c08", 1, 222) +
          '<g fill="#5b3a6b"><circle cx="500" cy="48" r="26"/><circle cx="536" cy="34" r="32"/><circle cx="580" cy="42" r="28"/><circle cx="612" cy="54" r="20"/>' + r(498, 48, 116, 26, "#5b3a6b", 13) + '</g><g stroke="#8fd8ff" stroke-width="4" stroke-linecap="round">' + rain + "</g>" + house(510, 84, 78, "#f7e3cc", 0, 222, "#ffb84a") + '<path d="M442 138C452 96 500 82 552 82S652 96 662 138C644 128 626 128 607 138C590 128 570 128 552 138C534 128 514 128 497 138C478 128 460 128 442 138Z" fill="#d92b3a"/><path d="M552 82C536 96 530 118 533 131Q543 128 552 138Q561 128 571 131C574 118 568 96 552 82Z" fill="#ff8a5c"/><path d="M552 70V84" stroke="#3f1a04" stroke-width="5" stroke-linecap="round"/>' + house(690, 54, 104, "#d9601a", 1, 222) + r(0, 220, 800, 40, "#4a1c05") + r(0, 220, 800, 5, "#ffc15a") + man(630, 240, 1.15, "#1f6fd6", "#6b3a20") + man(664, 240, 1.15, "#1f9d55", "#d9a077");
      },
      sprint: function () { /* a relay on a track, the finish in sight */
        var runner = function (x, y, c, h, k) { return '<g transform="translate(' + x + " " + y + ") scale(" + k + ')"><path d="M0 0L-20 26L-40 22M0 0L22 18L18 44" stroke="' + h + '" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M0 2L10 -40" stroke="' + c + '" stroke-width="20" stroke-linecap="round"/><path d="M8 -38L-16 -26L-24 -40M12 -38L30 -22L46 -34" stroke="' + h + '" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="20" cy="-64" r="12" fill="' + h + '"/></g>'; };
        var seats = ""; for (var i = 0; i < 90; i++) seats += '<circle cx="' + (i % 30 * 27 + (Math.floor(i / 30) % 2) * 13 + 6) + '" cy="' + (74 + Math.floor(i / 30) * 19) + '" r="6.500" fill="' + ["#ff8a5c", "#fff", "#8fd8ff", "#ffe27a", "#9be7a0"][i * 7 % 5] + '" opacity=".85"/>';
        return '<rect width="800" height="260" fill="#8a6200"/><rect width="800" height="60" fill="#ffd35c"/><circle cx="430" cy="58" r="34" fill="#fff8dc"/>' + petals(430, 54, 72, 10, "#fff", 0.8) + r(0, 60, 800, 70, "#5e4200") + seats + '<path d="M0 130H800V260H0Z" fill="#d2602a"/><path d="M0 158H800M0 194H800M0 234H800" stroke="#fff" stroke-width="3" opacity=".8"/>' + (function () { var s = ""; for (var a = 0; a < 2; a++) for (var b = 0; b < 13; b++) s += r(690 + a * 11, 130 + b * 10, 11, 10, (a + b) % 2 ? "#fff" : "#16110a"); return s; })() + '<path d="M684 130V30M716 130V30" stroke="#fff" stroke-width="6"/>' + r(640, 18, 122, 36, "#d92b3a", 8) + '<path d="M664 36l9 9 17-18" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' + r(704, 32, 44, 8, "#fff", 4) + runner(250, 178, "#1f8fe0", "#6b3a20", 1) + runner(400, 190, "#9a3fd1", "#e0b08a", 1.1) + runner(566, 200, "#1f9d55", "#4a2a18", 1.25) + r(618, 154, 24, 7, "#ffe27a", 3);
      },
      quiz: function () { /* an arcade machine with an idea in it */
        return '<rect width="800" height="260" fill="#3b1163"/>' + stars(80, 11, 200) + '<circle cx="556" cy="112" r="150" fill="#9a3fd1" opacity=".4"/>' + petals(556, 112, 136, 14, "#f0b3ff", 0.45) + '<path d="M0 220H800V260H0Z" fill="#1c0630"/>' +
          '<path d="M470 236V62Q470 24 508 24H604Q642 24 642 62V236Z" fill="#d92b3a"/><path d="M470 236V62Q470 24 508 24H516Q484 30 484 64V236Z" fill="#8e1e2e"/>' + r(494, 34, 124, 26, "#ffe27a", 6) + '<g fill="#270a3d"><circle cx="522" cy="47" r="6"/><circle cx="556" cy="47" r="6"/><circle cx="590" cy="47" r="6"/></g>' + r(492, 68, 128, 88, "#160526", 8) + '<circle cx="556" cy="104" r="25" fill="#ffd35c"/><path d="M548 128h16v9h-16Z" fill="#fff"/><path d="M547 106l9 9 9-9M556 115v13" stroke="#8a5a00" stroke-width="3" fill="none"/><g stroke="#ffd35c" stroke-width="4" stroke-linecap="round"><path d="M516 104h-9M605 104h-9M528 78l-6-6M584 78l6-6"/></g><path d="M480 164H632L644 196H468Z" fill="#f0741a"/><path d="M506 184V170" stroke="#fff" stroke-width="6" stroke-linecap="round"/><circle cx="506" cy="167" r="8" fill="#1f8fe0"/><circle cx="566" cy="180" r="8" fill="#9be7a0"/><circle cx="590" cy="180" r="8" fill="#ffe27a"/><circle cx="614" cy="180" r="8" fill="#8fd8ff"/>' + r(538, 206, 36, 18, "#5a1420", 4) +
          man(420, 244, 1.7, "#1f8fe0", "#6b3a20") + man(700, 244, 1.5, "#ffc15a", "#d9a077") + '<g font-family="Sora,sans-serif" font-weight="800" fill="#fff"><text x="116" y="120" font-size="64" fill="#ffe27a" transform="rotate(-12 116 120)">?</text><text x="238" y="86" font-size="42" fill="#8fd8ff" transform="rotate(10 238 86)">?</text><text x="196" y="180" font-size="50" fill="#ff8a5c" transform="rotate(6 196 180)">?</text><text x="336" y="126" font-size="34" fill="#9be7a0" transform="rotate(-8 336 126)">?</text></g>';
      },
      home: function () { /* a house you can look into, on a street at sunset */
        return '<rect width="800" height="260" fill="#e23a40"/><rect width="800" height="130" fill="#ff8a5c" opacity=".35"/><circle cx="250" cy="92" r="42" fill="#ffd08a"/><circle cx="250" cy="92" r="66" fill="#ffd08a" opacity=".22"/>' + petals(250, 92, 80, 8, "#ffe9c4", 0.5) + '<path d="M0 190Q200 166 420 178T800 186V260H0Z" fill="#7d1626"/>' + house(80, 44, 84, "#b8323a", 1, 212) + house(130, 42, 104, "#e2604a", 2, 212) + house(310, 46, 92, "#cf4a40", 0, 212) + house(668, 44, 98, "#cf4a40", 2, 212) + house(718, 44, 78, "#8e1e2e", 1, 212) +
          '<path d="M392 104L516 34L640 104Z" fill="#5a1420"/><path d="M516 34L640 104H516Z" fill="#43101a"/>' + r(566, 44, 20, 36, "#8e1e2e") + r(404, 102, 224, 114, "#f7e3cc") + r(412, 110, 100, 46, "#ffd98a") + r(520, 110, 100, 46, "#ffb27a") + r(412, 163, 134, 46, "#ffe9c4") + r(554, 163, 66, 46, "#9be7a0") + r(424, 136, 56, 16, "#d92b3a", 4) + r(424, 128, 18, 12, "#fff", 4) + '<path d="M496 156v-22M488 134h16l-4-12h-8Z" fill="#8a4a1c" stroke="#8a4a1c" stroke-width="2"/>' + r(534, 118, 26, 18, "#1f8fe0", 2) + '<path d="M582 156v-20h26v20M578 136h34" stroke="#7a3f22" stroke-width="4" fill="none"/><path d="M444 192h70M452 192v17M506 192v17" stroke="#7a3f22" stroke-width="5" fill="none"/>' + man(438, 209, 0.78, "#1f6fd6", "#6b3a20") + man(520, 209, 0.78, "#f0a020", "#d9a077") + r(472, 180, 14, 11, "#1f9d55", 3) + r(570, 194, 14, 15, "#b8323a") + '<path d="M577 194c-10-6-12-14-10-22 8 4 11 10 10 22Zc10-6 13-12 12-20-8 3-12 9-12 20Z" fill="#1f9d55"/>' + r(596, 172, 20, 37, "#8e1e2e", 2) + r(0, 212, 800, 48, "#3a0a13");
      },
      night: function () { /* only used on the map: a moon over quiet houses */
        return '<rect width="800" height="260" fill="#17155a"/><rect y="120" width="800" height="140" fill="#4b2a8a" opacity=".45"/>' + stars(110, 29, 190) + petals(560, 88, 104, 12, "#cfc4ff", 0.45) + '<circle cx="560" cy="88" r="52" fill="#f6ecc9"/><circle cx="538" cy="74" r="46" fill="#1d1a66"/><path d="M190 60L280 100L330 60L410 130" stroke="#ffd98a" stroke-width="2" stroke-dasharray="4 6" fill="none"/><g fill="#ffd98a"><circle cx="190" cy="60" r="7"/><circle cx="280" cy="100" r="6"/><circle cx="330" cy="60" r="7"/><circle cx="410" cy="130" r="6"/></g>' + [30, 82, 132, 190, 242, 300, 352, 410, 466, 520, 576, 634, 690, 742].map(function (x, i) { return house(x, 48, 40 + i * 17 % 38, ["#2a2570", "#332c86", "#211c5c"][i % 3], i % 3, 240, i * 5 % 3 ? "#39338a" : "#ffd98a"); }).join("") + r(0, 238, 800, 22, "#0d0c3b");
      }
    };
    return { svg: function (id) { return '<svg class="art" viewBox="0 0 800 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + (S[id] ? S[id]() : S.hub()) + "</svg>"; }, stars: stars, petals: petals, house: house };
  })();

  window.Kit = { app: run, esc: esc, $: $, get: get, put: put, drop: drop, json: json, space: space, cfg: cfg, hubName: hubName, iso: iso, parse: parse, today: today, until: until, addDays: addDays, nice: nice, rel: rel, money: money, many: many, uid: uid, toast: toast, sheet: sheet, form: form, work: work, dataHTML: dataHTML, dataActs: dataActs, theme: theme, paint: paint, bar: bar, card: card, btn: btn, item: item, empty: empty, swipes: function (el, go) { swipes(el, go); drags(el, go, busy); }, tell: tell, inHub: inHub, Art: Art };
})();
