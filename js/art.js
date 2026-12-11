// The shop scene, decorations, customers, basket, coin jar and little icons, all as SVG.
window.TS = window.TS || {};

(function () {
  // ---------- shop layout (stage is 1280 x 720) ----------
  const SHELF = { x: 470, y: 112, w: 680, h: 400, cols: 5, rows: 3, board: 12 };
  TS.SHELF = SHELF;
  TS.cubbyRect = function (i) {
    const r = Math.floor(i / SHELF.cols), k = i % SHELF.cols;
    const cw = SHELF.w / SHELF.cols, rh = SHELF.h / SHELF.rows;
    return { x: SHELF.x + k * cw + 5, y: SHELF.y + r * rh + SHELF.board, w: cw - 10, h: rh - SHELF.board };
  };

  TS.WALLPAPERS = [
    { id: "sky",     name: "Sky blue",      base: "#9fd8f0", ink: "#fff", price: 0 },
    { id: "stripes", name: "Candy stripes", base: "#ffc4d6", ink: "#fff", price: 2 },
    { id: "dots",    name: "Sunny dots",    base: "#ffe08a", ink: "#fff", price: 2 },
    { id: "stars",   name: "Lilac stars",   base: "#c3b3f2", ink: "#fff", price: 2 },
  ];

  TS.DECOS = [
    { id: "bunting",  name: "Bunting",          price: 3 },
    { id: "plant",    name: "Plant",            price: 3 },
    { id: "clock",    name: "Clock",            price: 4 },
    { id: "lights",   name: "Fairy lights",     price: 5 },
    { id: "painting", name: "Rainbow painting", price: 5 },
    { id: "fish",     name: "Fish bowl",        price: 6 },
    { id: "bubbles",  name: "Bubble machine",   price: 8 },
    { id: "cat",      name: "Shop cat",         price: 8 },
  ];

  // ---------- decorations (drawn in stage coordinates) ----------
  const flagCols = ["#e8413c", "#ffcd1f", "#2f7fe0", "#3cb04c", "#ff8ab0"];
  function bunting() {
    let s = `<path d="M0 78 Q160 112 320 78 Q480 112 640 78 Q800 112 960 78 Q1120 112 1280 78" stroke="#fff" stroke-width="3" fill="none"/>`;
    for (let i = 0; i < 32; i++) {
      const x = 10 + i * 40, seg = (x % 320) / 320, y = 78 + Math.sin(seg * Math.PI) * 24;
      s += `<path d="M${x - 14} ${y} L${x + 14} ${y} L${x} ${y + 28}Z" fill="${flagCols[i % 5]}" stroke="#0001"/>`;
    }
    return s;
  }
  function lights() {
    let s = `<path d="M462 98 Q530 114 598 98 Q666 114 734 98 Q802 114 870 98 Q938 114 1006 98 Q1074 114 1142 98 Q1150 100 1158 98" stroke="#3b5d3b" stroke-width="2.5" fill="none"/>`;
    const cols = ["#ffe14d", "#ff7a7a", "#7ad0ff", "#9cf27a"];
    for (let i = 0; i < 20; i++) {
      const x = 474 + i * 35, seg = ((x - 462) % 136) / 136, y = 97 + Math.sin(seg * Math.PI) * 9;
      s += `<g class="bulb b${i % 2}"><rect x="${x - 2.5}" y="${y}" width="5" height="4" fill="#3b5d3b"/><ellipse cx="${x}" cy="${y + 9}" rx="5" ry="6.5" fill="${cols[i % 4]}"/></g>`;
    }
    return s;
  }
  function clock() {
    return `<circle cx="87" cy="150" r="38" fill="#ffcd1f"/><circle cx="87" cy="150" r="31" fill="#fff"/>
      ${[...Array(12)].map((_, i) => { const a = i * Math.PI / 6; return `<circle cx="${87 + Math.sin(a) * 25}" cy="${150 - Math.cos(a) * 25}" r="${i % 3 ? 1.6 : 2.6}" fill="#555"/>`; }).join("")}
      <line id="clockH" x1="87" y1="150" x2="87" y2="134" stroke="#333" stroke-width="4" stroke-linecap="round"/>
      <line id="clockM" x1="87" y1="150" x2="87" y2="126" stroke="#e8413c" stroke-width="3" stroke-linecap="round"/>
      <circle cx="87" cy="150" r="3.5" fill="#333"/>`;
  }
  function painting() {
    const arcs = ["#e8413c", "#ff8a1f", "#ffcd1f", "#3cb04c", "#2f7fe0", "#8e4ad0"].map((c, i) =>
      `<path d="M${1180 + i * 6} 212 A${38 - i * 6} ${38 - i * 6} 0 0 1 ${1256 - i * 6} 212" stroke="${c}" stroke-width="6" fill="none"/>`).join("");
    return `<rect x="1166" y="132" width="104" height="96" rx="4" fill="#b87a3a"/><rect x="1174" y="140" width="88" height="80" fill="#eaf7ff"/>
      <clipPath id="paintClip"><rect x="1174" y="140" width="88" height="80"/></clipPath>
      <g clip-path="url(#paintClip)">${arcs}<circle cx="1190" cy="158" r="9" fill="#ffe14d"/>
      <ellipse cx="1186" cy="214" rx="18" ry="8" fill="#fff"/><ellipse cx="1250" cy="214" rx="18" ry="8" fill="#fff"/></g>`;
  }
  function bubbleMachine() {
    return `<rect x="1164" y="356" width="108" height="10" rx="3" fill="#b87a3a"/>
      <rect x="1180" y="318" width="76" height="40" rx="10" fill="#ff8ab0"/>
      <circle cx="1218" cy="338" r="13" fill="#fff" stroke="#e05a8a" stroke-width="3"/>
      <circle cx="1218" cy="338" r="6" fill="#bfe9ff"/>
      <rect x="1194" y="306" width="10" height="14" rx="3" fill="#e05a8a"/><circle cx="1199" cy="304" r="5" fill="#ffcd1f"/>`;
  }
  function plant() {
    return `<g transform="translate(18 404)">
      <path d="M44 62 Q20 40 14 10 Q36 26 46 58Z" fill="#3cb04c"/><path d="M46 60 Q60 22 84 6 Q78 40 50 64Z" fill="#46c057"/>
      <path d="M44 64 Q36 30 46 0 Q58 30 50 64Z" fill="#2f9a41"/><path d="M42 62 Q14 54 0 34 Q26 36 44 58Z" fill="#46c057"/>
      <path d="M18 60 L76 60 L68 116 L26 116Z" fill="#e8743c"/><rect x="14" y="56" width="66" height="14" rx="4" fill="#f08c50"/></g>`;
  }
  function fish() {
    return `<g transform="translate(1166 428)">
      <ellipse cx="52" cy="92" rx="44" ry="6" fill="#000" opacity=".12"/>
      <path d="M22 20 Q0 50 18 80 Q52 104 86 80 Q104 50 82 20Z" fill="#cdeffd" fill-opacity=".75" stroke="#fff" stroke-width="3"/>
      <path d="M8 56 Q52 70 96 56 Q98 70 86 80 Q52 104 18 80 Q6 70 8 56Z" fill="#6cc6f0" fill-opacity=".7"/>
      <rect x="20" y="14" width="64" height="8" rx="4" fill="#fff" fill-opacity=".85"/>
      <path d="M30 88 q4 -14 0 -20 M36 88 q-4 -12 2 -18" stroke="#3cb04c" stroke-width="3" fill="none"/>
      <g class="fishy"><path d="M40 56 Q54 44 66 56 Q54 68 40 56Z" fill="#ff8a1f"/><path d="M40 56 L30 48 L32 64Z" fill="#ff8a1f"/><circle cx="60" cy="54" r="2" fill="#222"/></g>
      <circle class="fbub" cx="70" cy="40" r="3" fill="none" stroke="#fff" stroke-width="1.5"/></g>`;
  }
  function cat() {
    return `<g transform="translate(330 456)" class="catg">
      <path class="cattail" d="M96 58 Q126 54 118 30" stroke="#f0a04b" stroke-width="10" fill="none" stroke-linecap="round"/>
      <ellipse cx="62" cy="54" rx="42" ry="20" fill="#f0a04b"/>
      <path d="M40 42 q6 8 0 18 M56 38 q6 10 0 22 M72 38 q6 10 0 22" stroke="#d07f2c" stroke-width="4" fill="none" stroke-linecap="round"/>
      <circle cx="28" cy="40" r="22" fill="#f0a04b"/>
      <path d="M10 30 L12 8 L28 22Z M46 30 L44 8 L28 22Z" fill="#f0a04b"/><path d="M14 26 L15 14 L24 22Z M42 26 L41 14 L32 22Z" fill="#ffc2a8"/>
      <path class="cateyes" d="M16 40 q5 4 10 0 M31 40 q5 4 10 0" stroke="#5a3a1a" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <path d="M26 47 L30 47 L28 50Z" fill="#ff7a9a"/>
      <path d="M12 48 h-12 M12 52 h-11 M44 48 h12 M44 52 h11" stroke="#7a5a3a" stroke-width="1"/>
      <ellipse cx="34" cy="70" rx="12" ry="6" fill="#f7b86a"/></g>`;
  }

  // ---------- back layer: wall, door, shelves ----------
  TS.backSVG = function () {
    const S = SHELF, cw = S.w / S.cols, rh = S.h / S.rows;
    let boards = "", dividers = "";
    for (let r = 0; r <= S.rows; r++) {
      const y = S.y + r * rh;
      boards += `<rect x="${S.x - 8}" y="${y}" width="${S.w + 16}" height="${S.board}" fill="#c98a45"/><rect x="${S.x - 8}" y="${y}" width="${S.w + 16}" height="3" fill="#e9b273"/>`;
    }
    for (let k = 1; k < S.cols; k++) dividers += `<rect x="${S.x + k * cw - 3}" y="${S.y}" width="6" height="${S.h}" fill="#dba264"/>`;
    return `<svg viewBox="0 0 1280 720" class="layer" aria-hidden="true">
    <defs>
      <pattern id="wp-stripes" width="48" height="48" patternUnits="userSpaceOnUse"><rect width="24" height="48" fill="#fff" opacity=".45"/></pattern>
      <pattern id="wp-dots" width="44" height="44" patternUnits="userSpaceOnUse"><circle cx="11" cy="11" r="6" fill="#fff" opacity=".7"/><circle cx="33" cy="33" r="6" fill="#fff" opacity=".7"/></pattern>
      <pattern id="wp-stars" width="70" height="70" patternUnits="userSpaceOnUse"><path d="M18 6 l4 9 10 1 -8 6 3 10 -9 -6 -9 6 3 -10 -8 -6 10 -1Z" fill="#fff" opacity=".7"/><circle cx="52" cy="50" r="3" fill="#fff" opacity=".8"/></pattern>
      <pattern id="wp-sky" width="160" height="120" patternUnits="userSpaceOnUse"><path d="M20 40 q10 -14 24 -6 q12 -10 22 4 q12 2 8 10 h-50 q-10 -2 -4 -8Z" fill="#fff" opacity=".35"/></pattern>
      <linearGradient id="outside" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfeaff"/><stop offset="1" stop-color="#e9f8ff"/></linearGradient>
    </defs>
    <rect id="wall" width="1280" height="720" fill="#9fd8f0"/>
    <rect id="wallPattern" width="1280" height="720" fill="url(#wp-sky)"/>
    <rect y="0" width="1280" height="72" fill="#000" opacity=".06"/>
    <g id="deco-bunting" class="deco">${bunting()}</g>
    <g id="deco-clock" class="deco">${clock()}</g>
    <g id="deco-painting" class="deco">${painting()}</g>
    <g id="deco-bubbles" class="deco">${bubbleMachine()}</g>
    <!-- door -->
    <rect x="16" y="198" width="142" height="330" rx="10" fill="#b87a3a"/>
    <rect x="28" y="210" width="118" height="318" fill="url(#outside)"/>
    <path d="M28 470 Q70 450 146 466 V528 H28Z" fill="#8bd46a"/>
    <circle cx="120" cy="250" r="14" fill="#ffe14d"/>
    <g id="doorPanel">
      <rect x="28" y="210" width="118" height="318" rx="3" fill="#e8574c"/>
      <path d="M44 304 V262 a43 43 0 0 1 86 0 V304Z" fill="#d6f2ff" stroke="#fff" stroke-width="6"/>
      <path d="M58 270 l14 -14 M64 286 l26 -26" stroke="#fff" stroke-width="4" opacity=".7" stroke-linecap="round"/>
      <rect x="44" y="338" width="86" height="70" rx="7" fill="#d0453b"/><rect x="44" y="420" width="86" height="96" rx="7" fill="#d0453b"/>
      <circle cx="132" cy="404" r="7" fill="#ffcd1f"/>
      <path d="M68 312 L87 300 L106 312" stroke="#7a4a24" stroke-width="2" fill="none"/>
      <rect x="54" y="310" width="66" height="26" rx="6" fill="#fff"/>
      <text x="87" y="329" font-family="Fredoka, sans-serif" font-size="17" font-weight="600" fill="#3cb04c" text-anchor="middle">OPEN</text>
    </g>
    <!-- shelves -->
    <rect x="${S.x - 14}" y="${S.y - 10}" width="${S.w + 28}" height="${S.h + 24}" rx="8" fill="#b87a3a"/>
    <rect x="${S.x}" y="${S.y}" width="${S.w}" height="${S.h}" fill="#f6dcae"/>
    ${dividers}${boards}
    <g id="deco-lights" class="deco">${lights()}</g>
  </svg>`;
  };

  // ---------- front layer: counter ----------
  TS.frontSVG = function () {
    let scallops = "";
    for (let x = 0; x <= 1280; x += 32) scallops += `<circle cx="${x + 16}" cy="550" r="13" fill="#ffcd1f"/>`;
    return `<svg viewBox="0 0 1280 720" class="layer" aria-hidden="true">
      <g id="deco-plant" class="deco">${plant()}</g>
      <g id="deco-fish" class="deco">${fish()}</g>
      <g id="deco-cat" class="deco">${cat()}</g>
      <rect x="0" y="516" width="1280" height="30" fill="#e7ad62"/><rect x="0" y="516" width="1280" height="5" fill="#f7d095"/>
      <rect x="0" y="546" width="1280" height="174" fill="#e0483f"/>
      ${scallops}
      <rect x="0" y="700" width="1280" height="20" fill="#b8382f"/>
      <rect x="28" y="584" width="410" height="108" rx="18" fill="#fff8ec" stroke="#ffcd1f" stroke-width="6"/>
      <text x="233" y="634" font-family="Fredoka, sans-serif" font-size="40" font-weight="600" fill="#e0483f" text-anchor="middle">The Little</text>
      <text x="233" y="675" font-family="Fredoka, sans-serif" font-size="40" font-weight="600" fill="#2f7fe0" text-anchor="middle">Toy Shop</text>
    </svg>`;
  };

  // ---------- basket ----------
  TS.basketBack = `<svg viewBox="0 0 370 160" class="layer" aria-hidden="true">
      <path d="M58 76 Q40 30 76 26 M312 76 Q330 30 294 26" stroke="#9b5f27" stroke-width="9" fill="none" stroke-linecap="round"/>
      <ellipse cx="185" cy="76" rx="168" ry="22" fill="#8c5320"/></svg>`;
  TS.basketFront = (function () {
    let weave = "";
    for (let row = 0; row < 4; row++) {
      for (let i = 0; i < 12; i++) {
        const y = 86 + row * 17, x = 28 + i * 27 + (row % 2) * 13 + row * 3;
        if (x > 330 - row * 6) continue;
        weave += `<rect x="${x}" y="${y}" width="20" height="11" rx="5" fill="#e2a25a"/>`;
      }
    }
    return `<svg viewBox="0 0 370 160" class="layer" aria-hidden="true">
      <path d="M17 76 L353 76 L330 152 Q328 158 320 158 L50 158 Q42 158 40 152Z" fill="#c9843d"/>
      ${weave}
      <path d="M17 76 Q185 106 353 76" stroke="#a5652a" stroke-width="10" fill="none" stroke-linecap="round"/>
      <path d="M17 76 Q185 100 353 76" stroke="#e7b06c" stroke-width="3" fill="none"/></svg>`;
  })();

  // ---------- coin jar ----------
  TS.jarSVG = function (coins) {
    const shown = Math.min(coins, 36);
    let stack = "";
    for (let i = 0; i < shown; i++) {
      const row = Math.floor(i / 6), col = i % 6;
      const x = 64 + col * 20 + (row % 2) * 9, y = 140 - row * 9;
      stack += `<ellipse cx="${x}" cy="${y}" rx="11" ry="5" fill="#f5b800" stroke="#c98d00" stroke-width="1.5"/>`;
    }
    return `<svg viewBox="0 0 250 165" class="layer" aria-hidden="true">
      <ellipse cx="125" cy="156" rx="84" ry="7" fill="#000" opacity=".18"/>
      <rect x="62" y="6" width="126" height="20" rx="6" fill="#3cb04c"/><rect x="62" y="6" width="126" height="6" rx="3" fill="#6fd17d"/>
      <path d="M58 30 Q44 30 44 50 L44 140 Q44 158 64 158 L186 158 Q206 158 206 140 L206 50 Q206 30 192 30Z" fill="#eaf8ff" stroke="#fff" stroke-width="4"/>
      ${stack}
      <path d="M58 40 Q54 80 58 140" stroke="#fff" stroke-width="6" opacity=".7" fill="none" stroke-linecap="round"/>
    </svg>`;
  };

  TS.coinSVG = `<svg viewBox="0 0 40 40" class="coin" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#f5b800" stroke="#c98d00" stroke-width="3"/><circle cx="20" cy="20" r="11" fill="none" stroke="#ffe27a" stroke-width="3"/><path d="M14 12 Q18 9 22 11" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".8"/></svg>`;

  // ---------- icons ----------
  TS.ICON = {
    speaker: `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M6 15 h7 l9 -8 v26 l-9 -8 h-7z" fill="currentColor"/><path d="M27 13 q5 7 0 14 M31 9 q9 11 0 22" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,
    book: `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M4 9 q8 -4 16 1 v24 q-8 -5 -16 -1z" fill="#ffcd1f"/><path d="M36 9 q-8 -4 -16 1 v24 q8 -5 16 -1z" fill="#2f7fe0"/><path d="M20 10 v24" stroke="#fff" stroke-width="2"/></svg>`,
    brush: `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M27 5 l8 8 -13 13 -8 -8z" fill="#e8413c"/><path d="M14 18 l8 8 q-2 9 -14 10 q3 -4 1 -9 q2 -8 5 -9z" fill="#ff8ab0"/><path d="M25 7 l8 8" stroke="#fff" stroke-width="2" opacity=".6"/></svg>`,
    gear: `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 3 l3 5 6 -1 1 6 5 3 -3 5 3 5 -5 3 -1 6 -6 -1 -3 5 -3 -5 -6 1 -1 -6 -5 -3 3 -5 -3 -5 5 -3 1 -6 6 1z" fill="#8a94a6"/><circle cx="20" cy="20" r="6" fill="#fff"/></svg>`,
    tick: `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M9 21 l8 8 15 -17" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    close: `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M11 11 l18 18 M29 11 l-18 18" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg>`,
    lock: `<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="8" y="18" width="24" height="18" rx="4" fill="#8a6a45"/><path d="M13 18 v-5 a7 7 0 0 1 14 0 v5" stroke="#8a6a45" stroke-width="4" fill="none"/><circle cx="20" cy="27" r="3" fill="#f6dcae"/></svg>`,
    star: `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 3 l5 11 12 1 -9 8 3 12 -11 -6 -11 6 3 -12 -9 -8 12 -1z" fill="#ffcd1f" stroke="#d39b00" stroke-width="2" stroke-linejoin="round"/></svg>`,
  };

  // Clue pictures for "a toy that can fly" and friends.
  TS.CLUE_ART = {
    fly: `<svg viewBox="0 0 80 60" aria-hidden="true"><rect x="2" y="2" width="76" height="56" rx="14" fill="#8fd3f7"/><path d="M8 50 q3 -10 14 -7 q5 -10 16 -5 q12 -2 13 9 q6 1 3 7h-42q-6 -1 -4 -4z" fill="#fff"/><path d="M24 22 q9 -11 16 0 q7 -11 16 0" stroke="#2b2d42" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="64" cy="14" r="7" fill="#ffe14d"/></svg>`,
    bath: `<svg viewBox="0 0 80 60" aria-hidden="true"><circle cx="24" cy="12" r="6" fill="none" stroke="#7ad0ff" stroke-width="2.5"/><circle cx="38" cy="8" r="4" fill="none" stroke="#7ad0ff" stroke-width="2.5"/><circle cx="52" cy="14" r="7" fill="none" stroke="#7ad0ff" stroke-width="2.5"/><path d="M6 26 h68 v6 q0 18 -18 18 h-32 q-18 0 -18 -18z" fill="#fff" stroke="#9fb3c8" stroke-width="3"/><path d="M14 50 l-3 8 M66 50 l3 8" stroke="#9fb3c8" stroke-width="4" stroke-linecap="round"/><path d="M10 32 h60" stroke="#7ad0ff" stroke-width="6"/></svg>`,
    wheels: `<svg viewBox="0 0 80 60" aria-hidden="true"><circle cx="40" cy="30" r="25" fill="#2c2c34"/><circle cx="40" cy="30" r="13" fill="#cfd3da"/><circle cx="40" cy="30" r="4" fill="#2c2c34"/><path d="M40 17 v26 M27 30 h26" stroke="#2c2c34" stroke-width="3"/></svg>`,
    soft: `<svg viewBox="0 0 80 60" aria-hidden="true"><path d="M40 54 Q8 34 12 18 Q16 4 30 8 Q37 10 40 18 Q43 10 50 8 Q64 4 68 18 Q72 34 40 54Z" fill="#ff8ab0"/><path d="M24 16 q4 -4 10 -2" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/></svg>`,
    music: `<svg viewBox="0 0 80 60" aria-hidden="true"><path d="M30 44 V12 L60 6 V38" stroke="#8e4ad0" stroke-width="4" fill="none"/><ellipse cx="24" cy="45" rx="8" ry="6" fill="#8e4ad0"/><ellipse cx="54" cy="39" rx="8" ry="6" fill="#8e4ad0"/><path d="M30 18 L60 12" stroke="#8e4ad0" stroke-width="5"/></svg>`,
  };
  TS.splatSVG = (c) => `<svg viewBox="0 0 80 60" aria-hidden="true"><path d="M40 6 Q52 4 54 14 Q66 8 68 22 Q78 28 70 38 Q74 52 58 50 Q50 60 40 52 Q28 60 22 50 Q6 52 10 38 Q2 28 14 22 Q14 8 28 12 Q30 4 40 6Z" fill="${TS.COLOURS[c].main}" stroke="${TS.COLOURS[c].dark}" stroke-width="2"/></svg>`;

  // ---------- decoration previews for the shop menu ----------
  TS.decoPreview = function (id) {
    const box = { bunting: "0 70 330 70", plant: "10 400 100 130", clock: "45 108 84 84", lights: "460 90 210 36",
      painting: "1160 126 116 108", fish: "1160 424 112 104", bubbles: "1160 296 116 76", cat: "320 450 140 82" }[id];
    const body = { bunting: bunting(), plant: plant(), clock: clock().replace(/id="clock[HM]"/g, ""), lights: lights(), painting: painting().replace('id="paintClip"', 'id="pc2"').replace("url(#paintClip)", "url(#pc2)"),
      fish: fish(), bubbles: bubbleMachine(), cat: cat() }[id];
    return `<svg viewBox="${box}" aria-hidden="true">${body}</svg>`;
  };

  // ---------- customers ----------
  const SKIN = ["#fbdcc4", "#f3c49b", "#e0a872", "#c68642", "#9a6235", "#6b4226"];
  const HAIR = ["#2b1b10", "#4a2c18", "#8a4b23", "#d9a441", "#1d1d1d", "#b9b9b9", "#c2462c"];
  const SHIRT = ["#e8413c", "#2f7fe0", "#3cb04c", "#ff8a1f", "#8e4ad0", "#ff6fa5", "#14a6a6", "#ffcd1f"];
  const STYLES = ["short", "long", "bun", "pigtails", "curly", "cap", "tufts"];
  const pick = (a) => a[Math.floor(Math.random() * a.length)];

  TS.makeCustomer = function (prev) {
    let p;
    do {
      p = { skin: pick(SKIN), hair: pick(HAIR), shirt: pick(SHIRT), style: pick(STYLES), kid: Math.random() < 0.55,
            glasses: Math.random() < 0.22, hat: pick(SHIRT) };
    } while (prev && p.shirt === prev.shirt && p.style === prev.style);
    if (p.style === "tufts") { p.hair = pick(["#b9b9b9", "#d8d8d8", "#4a2c18"]); p.kid = false; }
    if (p.hair === "#b9b9b9") p.kid = false;
    return p;
  };

  TS.customerSVG = function (p) {
    const H = p.hair, K = p.skin;
    let back = "", front = "";
    switch (p.style) {
      case "short":
        front = `<path d="M54 76 Q50 28 100 26 Q150 28 146 76 Q140 50 118 46 Q98 58 76 48 Q60 56 54 76Z" fill="${H}"/>`; break;
      case "long":
        back = `<path d="M50 82 Q44 26 100 24 Q156 26 150 82 L158 168 Q100 180 42 168Z" fill="${H}"/>`;
        front = `<path d="M55 70 Q58 30 100 28 Q142 30 145 70 Q128 48 100 50 Q72 48 55 70Z" fill="${H}"/>`; break;
      case "bun":
        back = `<circle cx="100" cy="24" r="20" fill="${H}"/>`;
        front = `<path d="M55 72 Q56 30 100 30 Q144 30 145 72 Q130 50 100 48 Q70 50 55 72Z" fill="${H}"/>`; break;
      case "pigtails":
        back = `<circle cx="46" cy="74" r="18" fill="${H}"/><circle cx="154" cy="74" r="18" fill="${H}"/>
          <circle cx="58" cy="58" r="7" fill="${p.hat}"/><circle cx="142" cy="58" r="7" fill="${p.hat}"/>`;
        front = `<path d="M55 72 Q56 28 100 28 Q144 28 145 72 Q132 46 100 50 Q68 46 55 72Z" fill="${H}"/>`; break;
      case "curly": {
        let c = "";
        for (let a = 190; a <= 350; a += 20) { const r = a * Math.PI / 180; c += `<circle cx="${100 + Math.cos(r) * 44}" cy="${78 + Math.sin(r) * 44}" r="15" fill="${H}"/>`; }
        front = c; break;
      }
      case "cap":
        front = `<path d="M56 70 Q60 48 100 46 Q140 48 144 70Z" fill="${H}"/>
          <path d="M54 62 Q54 24 100 24 Q146 24 146 62Z" fill="${p.hat}"/><path d="M100 56 Q150 50 176 62 Q150 70 100 64Z" fill="${p.hat}" stroke="#0002" stroke-width="2"/>
          <circle cx="100" cy="25" r="5" fill="#fff"/>`; break;
      case "tufts":
        front = `<path d="M54 86 Q48 62 62 52 Q60 70 64 84Z M146 86 Q152 62 138 52 Q140 70 136 84Z" fill="${H}"/>
          <path d="M80 40 q6 -6 12 0 q6 -6 12 0" stroke="${H}" stroke-width="4" fill="none" stroke-linecap="round"/>`; break;
    }
    const glasses = p.glasses ? `<g stroke="#333" stroke-width="3" fill="#fff" fill-opacity=".25"><circle cx="82" cy="80" r="12"/><circle cx="118" cy="80" r="12"/><path d="M94 80 h12" fill="none"/></g>` : "";
    const scale = p.kid ? 0.86 : 1;
    return `<svg viewBox="0 0 200 300" aria-hidden="true"><g transform="translate(${100 - 100 * scale} ${300 - 300 * scale}) scale(${scale})">
      ${back}
      <path d="M48 176 Q30 212 52 248" stroke="${p.shirt}" stroke-width="24" fill="none" stroke-linecap="round"/>
      <path d="M152 176 Q170 212 148 248" stroke="${p.shirt}" stroke-width="24" fill="none" stroke-linecap="round"/>
      <rect x="88" y="116" width="24" height="26" fill="${K}"/>
      <path d="M40 300 L40 176 Q40 138 82 134 L118 134 Q160 138 160 176 L160 300Z" fill="${p.shirt}"/>
      <path d="M84 134 L100 152 L116 134" fill="#fff" opacity=".85"/>
      <path d="M40 176 Q40 138 82 134" stroke="#fff" stroke-width="4" opacity=".25" fill="none"/>
      <circle cx="54" cy="252" r="13" fill="${K}"/><circle cx="146" cy="252" r="13" fill="${K}"/>
      <circle cx="54" cy="82" r="10" fill="${K}"/><circle cx="146" cy="82" r="10" fill="${K}"/>
      <circle cx="100" cy="78" r="46" fill="${K}"/>
      ${front}
      <g class="e-open"><circle cx="82" cy="80" r="5.5" fill="#2a1d14"/><circle cx="118" cy="80" r="5.5" fill="#2a1d14"/><circle cx="84" cy="78" r="1.8" fill="#fff"/><circle cx="120" cy="78" r="1.8" fill="#fff"/></g>
      <g class="e-happy"><path d="M75 82 q7 -9 14 0 M111 82 q7 -9 14 0" stroke="#2a1d14" stroke-width="4" fill="none" stroke-linecap="round"/></g>
      ${glasses}
      <circle cx="72" cy="98" r="8" fill="#ff7a7a" opacity=".3"/><circle cx="128" cy="98" r="8" fill="#ff7a7a" opacity=".3"/>
      <path d="M97 90 q3 4 6 0" stroke="#0004" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <g class="m-ok"><path d="M87 104 q13 11 26 0" stroke="#7a2e22" stroke-width="4" fill="none" stroke-linecap="round"/></g>
      <g class="m-happy"><path d="M83 100 q17 26 34 0Z" fill="#7a2e22"/><path d="M90 110 q10 7 20 0 q-10 -4 -20 0Z" fill="#ff8a8a"/></g>
      <g class="m-hmm"><path d="M87 108 q6 -5 13 0 t13 0" stroke="#7a2e22" stroke-width="4" fill="none" stroke-linecap="round"/></g>
    </g></svg>`;
  };
})();
