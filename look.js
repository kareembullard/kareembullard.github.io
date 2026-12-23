/* look.js - one look for all the apps on this site. Each app loads look.css and this file in its <head>:
     <link rel="stylesheet" href="https://kareembullard.github.io/look.css">
     <script src="https://kareembullard.github.io/look.js" data-app="repo-name"></script>
   It gives the app its color, its picture and swiping: sideways = next app. It never reads or sends what is in the app.
   The drawing helpers and six of the drawings come from kit.js of the App Hub (apps.kareembullard.com). */
(function () {
  "use strict";
  var me = document.currentScript, ID = me && me.getAttribute("data-app"), R = document.documentElement, HOME = "https://kareembullard.github.io/";
  /* repo: [color, drawing]. The order is the swipe order. The main page uses the same list. */
  var APPS = {
    "systems-catalog-explorer-web": ["green", "systems"], "tool-inventory-browser-web": ["orange", "tools"], "snippet-launcher-web": ["indigo", "snippets"], "product-income-calculator-web": ["gold", "market"], "food-inventory-web": ["red", "pantry"], "quick-capture-web": ["blue", "capture"], "journal-web": ["violet", "journal"],
    "powerbi-quiz": ["violet", "quiz"], "ai-studio-renamer": ["blue", "voice"],
    "pm-dashboard": ["blue", "climb"], "agency-dashboard": ["green", "agency"], "sacrifice-metrics": ["red", "scales"],
    "asset-hub-web": ["blue", "assets"], "sprint-planner-web": ["gold", "sprint"], "landlord-risk-manager-web": ["orange", "property"], "learning-hub-web": ["violet", "books"], "ai-wealth-framework-web": ["indigo", "steps"], "rss-feed-reader-web": ["orange", "radio"], "flourishing-life-web": ["green", "garden"], "phase-system-manager-web": ["red", "train"]
  };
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
      /* ---- from here on: drawings for the other apps, same rules: 800 x 260, subject between x 150 and 670 ---- */
      systems: function () { /* islands with routes between them */
        var isle = function (x, y, k, c) { return '<g transform="translate(' + x + " " + y + ") scale(" + k + ')"><ellipse cx="0" cy="8" rx="62" ry="13" fill="#fff" opacity=".35"/><path d="M-52 6Q-40 -20 -10 -18T52 6Z" fill="#ffe27a"/><path d="M-34 -4Q-20 -30 6 -26T34 0Z" fill="' + c + '"/></g>'; };
        var palm = function (x, y) { return '<path d="M' + x + " " + y + "q6 -20 2 -40" + '" stroke="#7a4a22" stroke-width="5" fill="none"/><g fill="#1f9d55"><ellipse cx="' + (x - 12) + '" cy="' + (y - 40) + '" rx="16" ry="5" transform="rotate(20 ' + (x - 12) + " " + (y - 40) + ')"/><ellipse cx="' + (x + 16) + '" cy="' + (y - 40) + '" rx="16" ry="5" transform="rotate(-20 ' + (x + 16) + " " + (y - 40) + ')"/><ellipse cx="' + (x + 2) + '" cy="' + (y - 48) + '" rx="5" ry="13"/></g>'; };
        return r(0, 0, 800, 260, "#0f8f86") + r(0, 0, 800, 74, "#ffd98a") + r(0, 0, 800, 74, "#ff8a5c").replace("/>", ' opacity=".3"/>') + c(400, 74, 42, "#fff4cf") + petals(400, 70, 78, 12, "#fff", 0.6) + r(0, 74, 800, 186, "#0f8f86") + r(0, 170, 800, 90, "#0a6569") +
          l("M212 138C270 100 330 180 408 206S560 190 612 128", "#fff", 4, "3 12") + l("M212 138C300 70 520 80 612 128", "#ffe27a", 4, "3 12") + isle(212, 142, 1.05, "#17805b") + palm(204, 122) + isle(408, 214, 1.25, "#17805b") + isle(612, 134, 1.05, "#17805b") + palm(624, 114) +
          '<path d="M392 184L397 122H419L424 184Z" fill="#fff"/><path d="M394 162L396 142H420L422 162Z" fill="#d92b3a"/>' + r(396, 108, 24, 15, "#ffd35c", 3) + p("M392 109L408 94L424 109Z", "#d92b3a") + p("M396 115L290 96V136Z", "#fff4cf", 0.35) + p("M420 115L526 96V136Z", "#fff4cf", 0.35) + p("M296 226H348L340 238H304Z", "#fff") + p("M320 222V188L300 222Z", "#d92b3a") + p("M324 222V194L342 222Z", "#ff8a5c");
      },
      tools: function () { /* a workshop wall, every tool on its own hook */
        var peg = ""; for (var x = 180; x < 640; x += 24) for (var y = 34; y < 180; y += 24) peg += '<circle cx="' + x + '" cy="' + y + '" r="2"/>';
        return r(0, 0, 800, 260, "#c4560c") + p("M0 0H800V110Q400 40 0 140Z", "#e0701c") + r(160, 16, 490, 176, "#ffd9a0", 10) + '<g fill="#c98b52" opacity=".6">' + peg + "</g>" +
          r(208, 66, 12, 92, "#7a4a22", 5) + r(188, 44, 52, 26, "#46536b", 5) + p("M240 48l18 9-18 9Z", "#46536b") + '<g transform="translate(296 104)">' + r(-7, -30, 14, 82, "#1f8fe0", 6) + '<path d="M-20 -52a22 22 0 1 0 40 0l-9 16h-22Z" fill="#1f8fe0"/></g>' + p("M348 50L470 66V86L348 96Z", "#dfe9f5") + p("M348 96l10 9 10-10 10 8 10-9 10 8 10-9 10 7 10-8 10 7 10-8 10 6 12-7V86Z", "#dfe9f5") + '<path d="M470 54h34q14 0 14 14v16q0 14-14 14h-34Z" fill="#d92b3a"/>' + r(482, 68, 24, 16, "#ffd9a0", 7) +
          r(376, 122, 44, 18, "#1f9d55", 8) + r(418, 127, 60, 8, "#8fa0b8", 2) + r(540, 48, 16, 60, "#9a3fd1", 6) + r(534, 104, 28, 14, "#46536b") + p("M534 118h28l-4 32h-20Z", "#ffe27a") + '<circle cx="606" cy="84" r="26" fill="none" stroke="#e0a100" stroke-width="10"/>' + r(602, 48, 8, 14, "#46536b") +
          r(0, 206, 800, 14, "#7a4a22") + r(0, 220, 800, 40, "#3f1a04") + r(520, 180, 78, 26, "#1f8fe0", 4) + r(545, 170, 28, 12, "#0f66ab", 4) + r(230, 186, 40, 20, "#d92b3a", 3) + r(278, 178, 28, 28, "#1f9d55", 3) + man(444, 206, 1.15, "#1f8fe0", "#6b3a20");
      },
      snippets: function () { /* one key pressed, one rocket gone */
        var keys = "", cs = ["#4b49d6", "#6c6aec", "#4b49d6", "#8a88ff"]; for (var j = 0; j < 3; j++) for (var i = 0; i < 9; i++) keys += r(196 + i * 47 + j * 12, 156 + j * 28, 40, 21, (i * 7 + j * 5) % 11 === 0 ? "#ffd35c" : (i * 5 + j * 3) % 13 === 0 ? "#ff8a5c" : cs[(i + j) % 4], 5);
        return r(0, 0, 800, 260, "#14125a") + r(0, 90, 800, 170, "#4b2a8a").replace("/>", ' opacity=".4"/>') + stars(90, 17, 150) + petals(250, 70, 60, 12, "#cfc4ff", 0.5) + c(250, 70, 30, "#f6ecc9") + p("M170 146H650L686 250H134Z", "#0d0c3b") + keys + r(330, 238, 170, 8, "#8a88ff", 4) +
          p("M456 158Q470 112 486 158Z", "#ffd35c") + p("M462 158Q470 130 480 158Z", "#fff") + '<g transform="translate(471 78)"><path d="M-17 32C-19 -8 -8 -38 0 -48C8 -38 19 -8 17 32Z" fill="#fff"/><path d="M-9 -30C-6 -40 -3 -45 0 -48C3 -45 6 -40 9 -30Z" fill="#d92b3a"/><path d="M-17 8L-32 34L-16 30Z" fill="#d92b3a"/><path d="M17 8L32 34L16 30Z" fill="#d92b3a"/><circle r="8" cy="-8" fill="#8fd8ff" stroke="#4b49d6" stroke-width="3"/></g>' + '<g font-family="monospace" font-weight="700" font-size="30" fill="#a5a8ff"><text x="560" y="74">{ }</text><text x="604" y="122" fill="#ffc15a">/*</text><text x="336" y="112" fill="#9be7a0">.*?</text></g>';
      },
      market: function () { /* a market stall, with the numbers behind it */
        var aw = "", i; for (i = 0; i < 9; i++) aw += p("M" + (290 + i * 36) + " 62h36v26a18 18 0 0 1-36 0Z", i % 2 ? "#fff" : "#d92b3a");
        var crate = function (x, col, n) { var s = r(x, 176, 84, 30, "#c98b52", 3) + r(x, 188, 84, 4, "#7a4a22"); for (var k = 0; k < n; k++) s = c(x + 14 + k * 14, 172 - k % 2 * 5, 10, col) + s; return s; };
        return r(0, 0, 800, 260, "#ffd35c") + r(0, 120, 800, 140, "#f0a020").replace("/>", ' opacity=".45"/>') + c(180, 74, 38, "#fff4cf") + petals(180, 74, 76, 12, "#fff", 0.8) + [70, 96, 82, 120, 140, 168].map(function (h, n) { return r(60 + n * 38, 224 - h, 28, h, n > 3 ? "#1f9d55" : "#c97b06", 5); }).join("") + l("M66 140L112 118L150 128L188 92L226 74L268 44", "#7a4a00", 5) +
          r(300, 70, 9, 160, "#7a4a22") + r(596, 70, 9, 160, "#7a4a22") + r(284, 44, 336, 20, "#a3182a", 6) + aw + man(440, 178, 1.35, "#1f8fe0", "#6b3a20") + crate(312, "#d92b3a", 5) + crate(404, "#f0741a", 5) + crate(496, "#1f9d55", 5) + r(300, 204, 306, 34, "#7a4a22", 3) + '<g font-family="Sora,sans-serif" font-weight="800" font-size="15" fill="#3a2a00">' + r(326, 210, 52, 22, "#fff", 5) + r(420, 210, 52, 22, "#fff", 5) + r(512, 210, 52, 22, "#fff", 5) + '<text x="339" y="226">€ 3</text><text x="433" y="226">€ 5</text><text x="525" y="226">€ 2</text></g>' + r(0, 238, 800, 22, "#3a2a00") + c(652, 224, 14, "#e0a100") + c(676, 224, 14, "#fff4cf") + c(664, 204, 14, "#e0a100");
      },
      pantry: function () { /* a full pantry, and one tomato about to leave */
        var jar = function (x, y, col, lid) { return r(x, y - 36, 32, 36, "#fff", 6) + r(x + 3, y - 26, 26, 23, col, 4) + r(x + 2, y - 43, 28, 9, lid, 3); };
        var shelf = function (y) { return r(250, y, 420, 9, "#7a4a22", 2); };
        return r(0, 0, 800, 260, "#a3182a") + p("M0 0H800V100Q400 40 0 130Z", "#c4303c") + r(140, 40, 88, 104, "#fff", 6) + r(148, 48, 72, 88, "#8fd8ff") + c(184, 92, 20, "#fff4cf") + petals(184, 92, 38, 12, "#fff", 0.9) + r(181, 48, 6, 88, "#fff") + r(240, 14, 440, 222, "#3d0a14", 8) + shelf(84) + shelf(156) + shelf(226) +
          jar(266, 84, "#f0741a", "#d92b3a") + jar(306, 84, "#1f9d55", "#e0a100") + jar(346, 84, "#e0a100", "#d92b3a") + r(398, 34, 38, 50, "#1f8fe0", 3) + r(404, 48, 26, 18, "#fff", 2) + r(444, 44, 32, 40, "#9be7a0", 3) + p("M506 84V52l12-16h16l12 16v32Z", "#fff") + r(506, 60, 40, 14, "#1f8fe0") + p("M574 84q-6-34 34-34t34 34Z", "#c98b52") + l("M590 62l8 14M606 58l6 14M622 60l4 12", "#7a4a22", 3) +
          c(280, 142, 14, "#d92b3a") + c(308, 142, 14, "#d92b3a") + c(294, 122, 14, "#ff5a5a") + p("M288 110l6-6 6 6Z", "#1f9d55") + p("M352 156l46-8 6 8Z", "#f0741a") + p("M352 150l46-12 4 8-50 8Z", "#ffa04a") + p("M398 140l22-10-8 14Z", "#1f9d55") + jar(440, 156, "#9a3fd1", "#ffd35c") + jar(480, 156, "#d92b3a", "#ffd35c") + '<ellipse cx="560" cy="140" rx="30" ry="17" fill="#ffe27a"/><circle cx="552" cy="137" r="4" fill="#e0a100"/><circle cx="568" cy="144" r="5" fill="#e0a100"/>' + r(606, 118, 44, 38, "#ffc15a", 3) +
          r(270, 182, 70, 44, "#c98b52", 3) + r(270, 196, 70, 4, "#7a4a22") + r(352, 190, 50, 36, "#1f9d55", 3) + r(460, 176, 84, 50, "#ffe27a", 3) + '<text x="474" y="208" font-family="Sora,sans-serif" font-weight="800" font-size="19" fill="#7a4a00">RICE</text>' + r(0, 236, 800, 24, "#25060c") + man(188, 238, 1.5, "#ffd35c", "#6b3a20") + c(224, 176, 11, "#ff5a5a") + p("M219 167l5-5 5 5Z", "#1f9d55") + man(600, 226, 0.8, "#1f8fe0", "#6b3a20");
      },
      capture: function () { /* catching notes before they fly off */
        var note = function (x, y, a, col) { return '<g transform="translate(' + x + " " + y + ") rotate(" + a + ')">' + r(-22, -20, 44, 40, col, 3) + r(-14, -10, 28, 4, "#04243f", 2).replace("/>", ' opacity=".45"/>') + r(-14, -1, 20, 4, "#04243f", 2).replace("/>", ' opacity=".45"/>') + '<path d="M-22 -6Q-40 -22 -44 -4Q-36 4 -22 4ZM22 -6Q40 -22 44 -4Q36 4 22 4Z" fill="#fff" opacity=".85"/></g>'; };
        return r(0, 0, 800, 260, "#57b6f2") + r(0, 130, 800, 130, "#bfe7ff").replace("/>", ' opacity=".55"/>') + c(600, 84, 42, "#fff4cf") + petals(600, 84, 82, 12, "#fff", 0.8) + '<g opacity=".7">' + r(130, 58, 110, 16, "#fff", 8) + r(160, 46, 56, 18, "#fff", 9) + r(660, 146, 110, 14, "#fff", 7) + "</g>" + p("M0 206Q200 150 420 200T800 190V260H0Z", "#1f9d55") + p("M0 226Q260 190 520 226T800 220V260H0Z", "#17805b") +
          note(236, 116, -12, "#ffe27a") + note(330, 62, 10, "#ff8a5c") + note(520, 142, 14, "#f0b3ff") + note(660, 62, -8, "#9be7a0") + '<g transform="rotate(24 420 150)">' + r(417, 104, 7, 112, "#7a4a22", 3) + '<ellipse cx="420" cy="92" rx="34" ry="15" fill="none" stroke="#fff" stroke-width="6"/><path d="M387 94Q400 160 436 150Q458 130 453 94Z" fill="#fff" opacity=".5"/></g>' + man(376, 232, 1.75, "#d92b3a", "#6b3a20") + [70, 150, 520, 590, 700].map(function (x, i) { return l("M" + x + " 236v-14", "#06301a", 3) + c(x, 218, 6, ["#ffe27a", "#fff", "#ff8a5c"][i % 3]); }).join("");
      },
      journal: function () { /* an open book at the end of the day */
        return r(0, 0, 800, 260, "#4a1a6e") + p("M0 0H800V120Q400 60 0 150Z", "#5f2590") + r(196, 20, 170, 140, "#f0b3ff", 10) + r(206, 30, 150, 120, "#1d1a66", 4) + '<g transform="translate(206 30) scale(.19 .6)">' + stars(40, 11, 190) + "</g>" + c(300, 82, 26, "#f6ecc9") + c(289, 75, 23, "#1d1a66") + r(278, 30, 6, 120, "#f0b3ff") + p("M186 14Q210 90 184 166H168V14Z", "#d92b3a") + p("M376 14Q352 90 378 166H394V14Z", "#d92b3a") + r(160, 8, 242, 9, "#ffd35c", 4) +
          r(0, 206, 800, 54, "#7a4a22") + r(0, 206, 800, 7, "#a5693a") + p("M392 198Q450 170 508 194Q566 170 624 198V214Q566 190 508 212Q450 190 392 214Z", "#270a3d") + p("M400 192Q454 160 508 186V206Q454 182 400 206Z", "#fff") + p("M616 192Q562 160 508 186V206Q562 182 616 206Z", "#f6ecc9") + l("M418 188Q456 170 494 184M418 197Q456 180 494 193", "#b99ad0", 3) + l("M524 184Q560 172 596 188", "#b99ad0", 3) + '<path d="M556 186L604 116l10 7-46 70-14 5Z" fill="#ffd35c"/><path d="M556 186l-2 12 14-5Z" fill="#270a3d"/>' +
          r(648, 158, 40, 48, "#1f8fe0", 6) + '<path d="M688 168q18 0 18 14t-18 14" fill="none" stroke="#1f8fe0" stroke-width="7"/>' + l("M658 148q-8-12 0-22t0-22M676 148q-8-12 0-22t0-22", "#fff", 4).replace(/\/>/g, ' opacity=".45"/>') + r(330, 160, 18, 46, "#fff4cf", 3) + p("M339 158q-12-14 0-32q12 18 0 32Z", "#ffc15a") + c(339, 142, 32, "#ffc15a", 0.25) + petals(508, 96, 62, 12, "#f0b3ff", 0.35) + r(110, 184, 90, 22, "#1f9d55", 3) + r(118, 164, 78, 20, "#e0a100", 3);
      },
      voice: function () { /* say it, and the file gets its name */
        var wave = "", hs = [16, 34, 60, 28, 78, 44, 96, 52, 70, 30, 46, 18]; hs.forEach(function (h, i) { wave += r(330 + i * 15, 104 - h / 2, 8, h, ["#ffe27a", "#8fd8ff", "#ff8a5c"][i % 3], 4); });
        var file = function (x, y, col, tag) { return '<path d="M' + x + " " + y + 'h40l16 16v52h-56Z" fill="#fff"/><path d="M' + (x + 40) + " " + y + 'v16h16Z" fill="#bcd4ea"/>' + r(x + 10, y + 26, 34, 5, "#bcd4ea", 2) + r(x + 10, y + 37, 26, 5, "#bcd4ea", 2) + r(x - 6, y + 48, 68, 16, col, 8) + r(x + 6, y + 54, tag, 4, "#fff", 2); };
        return r(0, 0, 800, 260, "#0b4f8a") + p("M0 0H800V110Q400 50 0 150Z", "#1470bd") + stars(30, 5, 90) + petals(246, 88, 92, 16, "#bfe7ff", 0.5) + r(218, 26, 56, 100, "#dfe9f5", 28) + r(218, 74, 56, 10, "#d92b3a") + l("M230 44h32M230 56h32M230 98h32", "#8fa0b8", 4) + l("M202 92a44 44 0 0 0 88 0", "#ffd35c", 8) + r(242, 138, 8, 60, "#ffd35c") + r(206, 196, 80, 12, "#ffd35c", 6) + wave + file(536, 56, "#1f9d55", 44) + file(612, 78, "#f0741a", 34) + r(0, 214, 800, 12, "#46536b") + r(0, 226, 800, 34, "#04243f") + [330, 390, 450, 510, 570, 630].map(function (x) { return c(x, 220, 9, "#8fa0b8") + c(x, 220, 4, "#04243f"); }).join("") + r(316, 204, 330, 10, "#dfe9f5", 5) + file(420, 140, "#9a3fd1", 40) + man(338, 204, 1.1, "#ffd35c", "#6b3a20");
      },
      climb: function () { /* a mountain in phases, a flag for each one */
        var flag = function (x, y, col) { return r(x, y - 34, 4, 34, "#fff") + p("M" + (x + 4) + " " + (y - 34) + "l24 8l-24 9Z", col); };
        return r(0, 0, 800, 260, "#8fd8ff") + r(0, 120, 800, 140, "#ffd98a").replace("/>", ' opacity=".5"/>') + c(232, 84, 40, "#fff4cf") + petals(232, 84, 78, 12, "#fff", 0.8) + p("M-40 260L170 120L330 260Z", "#6aa9dc") + p("M520 260L700 100L880 260Z", "#6aa9dc") + p("M180 260L470 30L760 260Z", "#1f6fb8") + p("M470 30L760 260H560L500 150Z", "#175a99") + p("M470 30L408 80L436 92L458 76L480 98L506 78L534 82Z", "#fff") +
          l("M250 236C330 214 360 226 420 196S360 168 420 146S520 132 472 96S466 60 470 44", "#ffe27a", 5, "3 11") + flag(304, 224, "#1f9d55") + flag(416, 194, "#f0741a") + flag(396, 158, "#9a3fd1") + flag(494, 116, "#d92b3a") + flag(468, 32, "#ffd35c") + man(352, 224, 0.62, "#d92b3a", "#6b3a20") + man(440, 192, 0.62, "#ffd35c", "#6b3a20") + man(456, 146, 0.56, "#1f9d55", "#6b3a20") + p("M0 260V232Q200 214 400 238T800 228V260Z", "#17805b") + [70, 120, 610, 668, 730].map(function (x, i) { return p("M" + (x - 18) + " 240L" + x + " " + (196 - i % 2 * 12) + "L" + (x + 18) + " 240Z", "#0b5240"); }).join("");
      },
      scales: function () { /* what you give, against what you get */
        return r(0, 0, 800, 260, "#8c1626") + p("M0 260V90Q400 -10 800 100V260Z", "#c4303c") + c(410, 120, 78, "#ffc15a") + petals(410, 120, 136, 16, "#ffe27a", 0.55) + r(403, 58, 14, 160, "#3d0a14", 4) + p("M350 232Q356 212 410 212T470 232Z", "#3d0a14") + c(410, 56, 13, "#ffd35c") +
          '<g transform="rotate(-7 410 62)">' + r(226, 57, 368, 11, "#3d0a14", 5) + "</g>" + l("M232 84L190 156M232 84L274 156", "#3d0a14", 3) + l("M588 42L546 118M588 42L630 118", "#3d0a14", 3) + p("M178 156H286Q278 184 232 184T178 156Z", "#ffd35c") + p("M534 118H642Q634 146 588 146T534 118Z", "#ffd35c") +
          c(232, 128, 28, "#fff") + c(232, 128, 28, "none").replace('fill="none"', 'fill="none" stroke="#3d0a14" stroke-width="5"') + l("M232 112v16l11 8", "#3d0a14", 4) + '<ellipse cx="570" cy="110" rx="17" ry="7" fill="#e0a100"/><ellipse cx="570" cy="102" rx="17" ry="7" fill="#ffe27a"/><ellipse cx="606" cy="110" rx="17" ry="7" fill="#e0a100"/>' + p("M588 96c-20-14-10-30 0-20c10-10 20 6 0 20Z", "#d92b3a") + man(310, 234, 1.15, "#1f8fe0", "#6b3a20") + man(520, 234, 1.15, "#1f9d55", "#6b3a20") + r(0, 232, 800, 28, "#25060c");
      },
      books: function () { /* a small city made of books, with music over it */
        var up = function (x, w, h, col, st) { return r(x, 226 - h, w, h, col, 3) + r(x, 226 - h + 12, w, 6, st) + r(x, 226 - 22, w, 6, st); };
        return r(0, 0, 800, 260, "#6e279b") + p("M0 260V120Q400 30 800 130V260Z", "#9a3fd1") + stars(40, 23, 90) + c(410, 100, 58, "#ffe27a") + petals(410, 100, 104, 16, "#f0b3ff", 0.6) + '<path d="M334 116a76 76 0 0 1 152 0" fill="none" stroke="#270a3d" stroke-width="13"/>' + r(320, 104, 28, 50, "#d92b3a", 12) + r(472, 104, 28, 50, "#d92b3a", 12) + '<path d="M396 80l38 21-38 21Z" fill="#d92b3a"/>' +
          up(168, 30, 100, "#1f8fe0", "#8fd8ff") + up(200, 24, 78, "#ffc15a", "#d92b3a") + up(226, 36, 118, "#1f9d55", "#9be7a0") + up(264, 26, 64, "#fff", "#1f8fe0") + up(536, 34, 110, "#f0741a", "#ffe27a") + up(572, 24, 72, "#8fd8ff", "#1f8fe0") + up(598, 34, 94, "#d92b3a", "#ffc15a") + up(634, 26, 124, "#4b49d6", "#a5a8ff") + r(320, 204, 180, 22, "#1f9d55", 3) + r(334, 182, 154, 22, "#ffc15a", 3) + r(326, 210, 168, 5, "#fff").replace("/>", ' opacity=".6"/>') + man(410, 182, 0.95, "#fff", "#6b3a20") + r(0, 226, 800, 34, "#270a3d") + '<g fill="#ffe27a"><circle cx="290" cy="60" r="8"/><path d="M296 60V28l16 6v8l-12-4v22Z"/><circle cx="536" cy="74" r="8"/><path d="M542 74V42l16 6v8l-12-4v22Z"/></g>';
      },
      steps: function () { /* four steps up to an open door */
        var st = ["#4b49d6", "#6c6aec", "#8a88ff", "#a5a8ff"], s = ""; st.forEach(function (col, i) { s += r(230 + i * 86, 206 - i * 36, 400 - i * 86, 54 + i * 36, col) + '<text x="' + (262 + i * 86) + '" y="' + (240 - i * 36) + '" font-family="Sora,sans-serif" font-weight="800" font-size="24" fill="#fff">' + (i + 1) + "</text>"; });
        return r(0, 0, 800, 260, "#1a1870") + r(0, 100, 800, 160, "#9a3fd1").replace("/>", ' opacity=".3"/>') + stars(80, 31, 170) + petals(594, 54, 110, 16, "#ffe27a", 0.45) + s + p("M556 98V40q0-30 32-30t32 30V98Z", "#ffe9b8") + p("M556 98V40q0-30 32-30V98Z", "#ffc15a") + c(580, 60, 3, "#7a4a00") + p("M588 98L450 98L540 206L620 98Z", "#ffe9b8", 0.2) + man(350, 170, 0.95, "#ffd35c", "#6b3a20") + man(268, 206, 0.95, "#1f9d55", "#6b3a20") + man(436, 134, 0.95, "#d92b3a", "#6b3a20") + r(0, 240, 800, 20, "#0d0c3b") + '<g transform="translate(186 92)"><circle r="26" fill="#ffd35c"/><path d="M-9 22h18v11h-18Z" fill="#8fa0b8"/><path d="M-8 4l8-9 8 9" stroke="#7a4a00" stroke-width="4" fill="none"/></g>';
      },
      radio: function () { /* one tower, and the news flying out */
        var paper = function (x, y, a, k) { return '<g transform="translate(' + x + " " + y + ") rotate(" + a + ") scale(" + k + ')">' + p("M0 0Q-26 -26 -50 -8L-46 18Q-24 4 0 22Z", "#fff") + p("M0 0Q26 -26 50 -8L46 18Q24 4 0 22Z", "#ffe9d0") + l("M-38 0Q-24 -8 -10 4M-36 9Q-24 2 -10 12M38 0Q24 -8 10 4", "#c4560c", 3) + "</g>"; };
        return r(0, 0, 800, 260, "#f0741a") + p("M0 260V130Q400 40 800 140V260Z", "#ffc15a", 0.55) + c(410, 74, 34, "#fff4cf") + '<g fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"><path d="M362 108a58 58 0 0 1 0 -68M458 108a58 58 0 0 0 0 -68"/><path d="M334 130a94 94 0 0 1 0 -112M486 130a94 94 0 0 0 0 -112" opacity=".65"/><path d="M306 152a130 130 0 0 1 0 -156M514 152a130 130 0 0 0 0 -156" opacity=".35"/></g>' + l("M410 78L364 232M410 78L456 232M392 138H428M381 176H439M392 138L439 176M428 138L381 176M381 176L452 218M439 176L368 218", "#3f1a04", 6) + c(410, 74, 11, "#d92b3a") +
          paper(222, 92, -10, 0.95) + paper(590, 74, 10, 1) + paper(640, 158, -6, 0.7) + paper(196, 176, 8, 0.66) + p("M0 260V226Q200 204 400 230T800 220V260Z", "#3f1a04") + [500, 546, 592, 250, 292].map(function (x, i) { return house(x, 38, 34 + i * 9 % 20, ["#a3182a", "#c4560c", "#7a4a22"][i % 3], i % 3, 234); }).join("") + man(334, 234, 0.9, "#1f8fe0", "#6b3a20");
      },
      garden: function () { /* the same plant, five weeks in a row */
        var plant = function (x, h, fl) { var s = l("M" + x + " 206V" + (206 - h), "#17703f", 6), y; for (y = 20; y < h; y += 22) s += '<ellipse cx="' + (x - 12) + '" cy="' + (206 - y) + '" rx="13" ry="6" fill="#1f9d55" transform="rotate(24 ' + (x - 12) + " " + (206 - y) + ')"/><ellipse cx="' + (x + 12) + '" cy="' + (200 - y) + '" rx="13" ry="6" fill="#2fbf6a" transform="rotate(-24 ' + (x + 12) + " " + (200 - y) + ')"/>'; if (fl) for (var i = 0; i < 8; i++) s += '<ellipse cx="' + x + '" cy="' + (190 - h) + '" rx="7" ry="14" fill="' + fl + '" transform="rotate(' + i * 45 + " " + x + " " + (206 - h) + ')"/>'; return s + (fl ? c(x, 206 - h, 9, "#ffd35c") : c(x, 206 - h, 6, "#9be7a0")) + p("M" + (x - 22) + " 206h44l-6 30h-32Z", "#d9603a") + r(x - 25, 202, 50, 9, "#f0845c", 3); };
        return r(0, 0, 800, 260, "#bfeccb") + r(0, 110, 800, 150, "#ffe9b8").replace("/>", ' opacity=".6"/>') + c(250, 76, 42, "#fff4cf") + petals(250, 76, 84, 12, "#e0a100", 0.45) + p("M0 260V190Q200 130 420 180T800 160V260Z", "#6cc98a") + p("M0 260V214Q260 176 520 210T800 200V260Z", "#1f9d55") + r(0, 236, 800, 24, "#06301a") + plant(262, 18) + plant(344, 48) + plant(426, 80, "#ff8a5c") + plant(510, 112, "#9a3fd1") + plant(596, 144, "#d92b3a") + man(178, 238, 1.3, "#1f8fe0", "#6b3a20") + p("M200 186h34l-3 24h-28Z", "#8fa0b8") + l("M232 194l18-14", "#8fa0b8", 6) + l("M252 182l4 10M246 186l3 11", "#1f8fe0", 3);
      },
      train: function () { /* every phase is a station */
        var car = function (x, col) { return r(x, 142, 84, 50, col, 7) + r(x + 10, 152, 18, 17, "#ffe9b8", 3) + r(x + 34, 152, 18, 17, "#ffe9b8", 3) + r(x + 58, 152, 18, 17, "#ffe9b8", 3) + c(x + 20, 196, 10, "#25060c") + c(x + 64, 196, 10, "#25060c") + r(x + 82, 178, 12, 5, "#25060c"); };
        return r(0, 0, 800, 260, "#ff8a5c") + r(0, 0, 800, 110, "#d92b3a").replace("/>", ' opacity=".45"/>') + c(530, 92, 44, "#ffe9b8") + petals(530, 92, 88, 12, "#fff", 0.6) + p("M0 260V150L120 90L230 160L330 104L450 170L600 110L800 170V260Z", "#a3182a") + p("M0 260V190Q200 160 420 188T800 176V260Z", "#6b1020") + car(196, "#1f8fe0") + car(290, "#1f9d55") + car(384, "#e0a100") + p("M478 192V142H526V120H574V192Z", "#fff") + p("M574 156h34l14 36h-48Z", "#dfe9f5") + r(536, 130, 28, 22, "#8fd8ff", 3) + r(586, 130, 14, 28, "#3d0a14") + r(478, 172, 142, 8, "#d92b3a") + c(500, 194, 13, "#25060c") + c(544, 194, 13, "#25060c") + c(592, 196, 10, "#25060c") + '<g fill="#fff" opacity=".7"><circle cx="590" cy="112" r="10"/><circle cx="572" cy="92" r="14"/><circle cx="544" cy="74" r="18"/></g>' + r(0, 206, 800, 6, "#ffd35c") +
          r(0, 212, 800, 48, "#25060c") + r(0, 233, 800, 5, "#ff8a5c") + [170, 250, 330, 410, 490, 570, 650].map(function (x, i) { return c(x, 235, 10, "#fff") + c(x, 235, 6, i < 4 ? "#1f9d55" : "#25060c"); }).join("");
      }
    };
    function c(x, y, q, col, op) { return '<circle cx="' + x + '" cy="' + y + '" r="' + q + '" fill="' + col + '"' + (op ? ' opacity="' + op + '"' : "") + "/>"; }
    function p(d, col, op) { return '<path d="' + d + '" fill="' + col + '"' + (op ? ' opacity="' + op + '"' : "") + "/>"; }
    function l(d, col, w, dash) { return '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : "") + "/>"; }
    return function (id) { var a = APPS[id], f = S[a ? a[1] : id] || S.hub; return '<svg class="art" viewBox="0 0 800 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + f() + "</svg>"; };
  })();
  /* off the public side: they keep their look, but no menu, page or swipe leads to them */
  var OUT = ["systems-catalog-explorer-web", "tool-inventory-browser-web", "product-income-calculator-web", "sacrifice-metrics"];
  window.Look = { apps: APPS, art: Art };
  if (!ID || !APPS[ID]) return;

  R.setAttribute("data-look", APPS[ID][0]);
  if (/^(food-inventory-web|quick-capture-web|journal-web|snippet-launcher-web|product-income-calculator-web|ai-studio-renamer|powerbi-quiz)$/.test(ID)) R.setAttribute("data-solid", ""); /* here a plain .btn is the main button */
  var framed = window.parent !== window, ours = false; try { ours = framed && parent.location.origin === location.origin; } catch (e) {}
  if (framed) R.setAttribute("data-framed", "");

  /* the picture, with the app's own title and line under it, and the long note folded away */
  var done = false;
  function hero() { /* as soon as the title is there, so nothing jumps while the rest loads */
    var h = document.querySelector(".wrap h1"), sub = h && h.nextElementSibling; if (done || !sub) return done;
    var box = document.createElement("section"), say = document.createElement("div"); done = true;
    box.className = "look-hero"; say.className = "look-say"; box.innerHTML = Art(ID); h.parentNode.insertBefore(box, h); box.appendChild(say); say.appendChild(h); if (sub.classList.contains("sub")) say.appendChild(sub);
    return done;
  }
  function fold() {
    var note = document.querySelector(".wrap > .privacy-note"), bar = document.querySelector(".wrap > .edit-toolbar"); if (!note) return;
    var d = document.createElement("details"), s = document.createElement("summary"); d.className = "look-note"; s.textContent = bar ? "About the data, backup and reset" : "About the data in this app";
    note.parentNode.insertBefore(d, note); d.appendChild(s); d.appendChild(note); if (bar) d.appendChild(bar);
  }
  if (document.readyState === "loading") {
    var see = new MutationObserver(function () { if (hero()) see.disconnect(); }); see.observe(R, { childList: true, subtree: true });
    document.addEventListener("DOMContentLoaded", function () { see.disconnect(); hero(); fold(); });
  } else { hero(); fold(); }

  /* the app's own menu goes to the bottom, its sections fold, the list of apps opens on the left.
     Only looks: the app's own code keeps doing the work. After every change on the page this runs again */
  var ICONS = [[/dashboard|overview|^home|journey|all articles/i, "🏠"], [/inventory|assets/i, "📦"], [/shopping/i, "🛒"], [/capture/i, "✍️"], [/recent/i, "🕘"], [/weekly/i, "🗓️"], [/monthly/i, "📅"], [/journal/i, "📔"], [/task|assess/i, "✅"], [/status|team|community|profile/i, "👥"], [/calculator/i, "🧮"], [/projects|backlog|library/i, "🗂️"], [/financ|sales/i, "💶"], [/analytic|progress|performance|report/i, "📈"], [/assistant|automation/i, "🤖"], [/wiki|resources|documents/i, "📚"], [/settings/i, "⚙️"], [/steps|phases|practice/i, "🪜"], [/integrations|feeds/i, "🔌"], [/saved/i, "⭐"], [/board/i, "📋"]];
  var KEY = "look:fold:" + ID, folds = {}; try { folds = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  var save = function () { try { localStorage.setItem(KEY, JSON.stringify(folds)); } catch (e) {} };
  var menu = null, seen = null;
  function shut(s, off) { s.classList.toggle("look-shut", off); s.firstElementChild.setAttribute("aria-expanded", String(!off)); }
  function set(s, off) { shut(s, off); folds[s.dataset.lf] = off ? 0 : 1; save(); }
  function tidy() {
    var wrap = document.querySelector(".wrap"); if (!wrap) return;
    if (!menu && ID !== "snippet-launcher-web") { menu = wrap.querySelector("nav.top, .top-nav, .tabs"); if (menu) menu.classList.add("look-menu"); } /* there the tabs are a filter, and filters stay on top */
    var on = null; if (menu) [].forEach.call(menu.children, function (x) { if (!x.dataset.ic) { var t = x.textContent, m = ICONS.find(function (i) { return i[0].test(t); }); x.dataset.ic = m ? m[1] : "📄"; } if (x.classList.contains("active")) on = x; });
    if (on && on.textContent !== seen) { seen = on.textContent; menu.scrollLeft = on.offsetLeft - (menu.clientWidth - on.offsetWidth) / 2; }
    var page = location.hash.replace(/^#\/?/, "").split("/")[0] || seen || "", groups = [];
    [].forEach.call(wrap.querySelectorAll(".section"), function (s) {
      var h = s.firstElementChild, up = s.parentElement; if (!h || !/^H[23]$/.test(h.tagName) || s.children.length < 2 || s.closest(".edit-panel") || up.closest(".section")) return;
      var g = groups.find(function (x) { return x.up === up; }); if (!g) groups.push(g = { up: up, all: [] }); g.all.push(s);
      if (s.dataset.lf) return; s.dataset.lf = page + ":" + h.textContent.replace(/[0-9().,%$€]+/g, "").trim(); s.classList.add("look-fold"); h.classList.add("look-t"); h.tabIndex = 0; h.setAttribute("role", "button");
      var k = s.dataset.lf, i = g.all.length - 1; shut(s, k in folds ? !folds[k] : i >= (innerWidth >= 900 ? 2 : 1) && !s.querySelector("textarea,input:not([type=search]),select"));
    });
    groups.forEach(function (g) {
      if (g.all.length > 1) g.up.classList.add("look-cols"); g.all.forEach(function (s, i) { s.classList.toggle("look-one", g.all.length % 2 === 1 && i === g.all.length - 1); });
      var old = g.up.querySelector(":scope > .look-all"); if (g.all.length > 2 && !old) { var d = document.createElement("div"), b = document.createElement("button"); d.className = "look-all"; b.type = "button"; b.textContent = "Open all"; d.appendChild(b); g.up.insertBefore(d, g.all[0]); old = d; }
      if (old) { var t = g.all.some(function (s) { return s.classList.contains("look-shut"); }) ? "Open all" : "Close all"; if (old.firstChild.textContent !== t) old.firstChild.textContent = t; }
    });
    var a = document.getElementById("kb-apps-btn"); if (a && a.textContent !== "☰ Apps") a.textContent = "☰ Apps";
    [].forEach.call(document.querySelectorAll("#kb-apps-menu a"), function (x) { if (OUT.indexOf(x.href.split("/")[3]) >= 0) x.remove(); });
  }
  document.addEventListener("click", function (e) {
    var t = e.target.closest(".look-t"), all = e.target.closest(".look-all"); if (t && !e.target.closest("button,a,input,select")) { set(t.parentNode, !t.parentNode.classList.contains("look-shut")); tidy(); }
    if (all) { var off = all.textContent !== "Open all"; [].forEach.call(all.parentNode.querySelectorAll(":scope > .look-fold"), function (s) { set(s, off); }); tidy(); }
  });
  document.addEventListener("keydown", function (e) { if ((e.key === "Enter" || e.key === " ") && e.target.classList && e.target.classList.contains("look-t")) { e.preventDefault(); e.target.click(); } if (e.key === "Escape") { var m = document.getElementById("kb-apps-menu"); if (m) m.style.display = "none"; } });
  /* an app can ask for one of its own sections to open: section.dispatchEvent(new Event("look-open", { bubbles: true })) */
  document.addEventListener("look-open", function (e) { var s = e.target.closest(".look-fold"); if (s) { set(s, false); tidy(); s.scrollIntoView({ block: "start", behavior: "smooth" }); } });
  function watch() { tidy(); var w = document.querySelector(".wrap"); if (w) new MutationObserver(tidy).observe(w, { childList: true, subtree: true }); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", watch); else watch();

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

  /* swiping. On the main page the deck moves; on its own the app opens the next one there. Inside another site: hub-link.js does it */
  if (framed && !ours) return;
  var order = Object.keys(APPS).filter(function (r) { return OUT.indexOf(r) < 0; }), tell = function (o) { o.tpl = 1; parent.postMessage(o, location.origin); };
  function go(dir, by) {
    if (ours) return tell({ type: "nav", dir: dir, by: by || "" });
    if (dir === "map") { location.href = HOME; return; }
    var n = order[order.indexOf(ID) + (dir === "next" ? 1 : -1)]; if (n) location.href = HOME + "#" + n;
  }
  var g = null, two = function (t) { return { two: 1, d: Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY), y: (t[0].clientY + t[1].clientY) / 2 }; };
  /* a sideways swipe inside something that scrolls sideways belongs to that thing */
  function busy(el) { if (el.closest && el.closest("input,textarea,select,dialog,canvas,[draggable=true],[data-no-swipe]")) return true; for (; el && el !== document.body && el.nodeType === 1; el = el.parentElement) if (el.scrollWidth > el.clientWidth + 4 && /auto|scroll/.test(getComputedStyle(el).overflowX)) return true; return false; }
  drags(document, go, busy);
  document.addEventListener("touchstart", function (e) { var t = e.touches; g = t.length === 2 ? (ours ? two(t) : null) : t.length === 1 && !busy(e.target) ? { x: t[0].clientX, y: t[0].clientY, t: Date.now() } : null; }, { passive: true });
  if (ours) document.addEventListener("touchmove", function (e) { if (!g || !g.two || e.touches.length !== 2) return; if (e.cancelable) e.preventDefault(); var n = two(e.touches), was = g; if (n.d < g.d * 0.68) { g = null; go("map"); } else if (Math.abs(n.y - g.y) > 70 && Math.abs(n.d - g.d) < 60) { g = null; go(n.y < was.y ? "down" : "up"); } }, { passive: false });
  document.addEventListener("touchend", function (e) { if (!g || g.two || !e.changedTouches[0]) return; var x = e.changedTouches[0].clientX - g.x, y = e.changedTouches[0].clientY - g.y, q = Date.now() - g.t < 700; g = null; if (q && Math.abs(x) > 80 && Math.abs(x) > 2.2 * Math.abs(y)) go(x < 0 ? "next" : "prev"); }, { passive: true });
  if (ours) {
    addEventListener("message", function (e) { var d = e.data; if (e.source !== parent || e.origin !== location.origin || !d || d.tpl !== 1 || d.type !== "theme") return; if (d.theme === "light" || d.theme === "dark") R.setAttribute("data-theme", d.theme); else R.removeAttribute("data-theme"); });
    document.addEventListener("click", function (e) { if (e.target.closest && e.target.closest("[data-hub-work]")) tell({ type: "work" }); });
    tell({ type: "hello" });
  }
})();
