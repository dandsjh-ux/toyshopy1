// Toys: 5 to start with, 10 more to buy. Each one is drawn as SVG in a 100x100 box.
// kind: "colour" toys come in 4 colours, "size" toys come big and small, "plain" toys are one kind.
// unlock: the new kind of customer request that buying this toy switches on.
window.TS = window.TS || {};

TS.COLOURS = {
  red:    { id: "red",    main: "#e8413c", dark: "#b02a26", light: "#ff8f84" },
  blue:   { id: "blue",   main: "#2f7fe0", dark: "#1c56a0", light: "#93c4ff" },
  yellow: { id: "yellow", main: "#ffcd1f", dark: "#d39b00", light: "#fff08a" },
  green:  { id: "green",  main: "#3cb04c", dark: "#25803a", light: "#a4e8ab" },
};
TS.COLOUR_IDS = ["red", "blue", "yellow", "green"];

(function () {
  const sh = (rx = 28) => `<ellipse cx="50" cy="94" rx="${rx}" ry="4.5" fill="#000" opacity=".16"/>`;

  const ART = {
    ball: (c) => `${sh(27)}
      <circle cx="50" cy="60" r="32" fill="${c.main}"/>
      <path d="M50 28 Q31 60 50 92 Q69 60 50 28Z" fill="#fff"/>
      <path d="M19 52 Q50 64 81 52" stroke="${c.dark}" stroke-width="3" fill="none" opacity=".35"/>
      <circle cx="50" cy="60" r="32" fill="none" stroke="${c.dark}" stroke-width="3"/>
      <ellipse cx="36" cy="44" rx="8" ry="5" fill="#fff" opacity=".55" transform="rotate(-35 36 44)"/>`,

    teddy: () => {
      const B = "#b5733f", D = "#7c4a24", L = "#e6b884";
      return `${sh(30)}
      <ellipse cx="33" cy="84" rx="11" ry="9" fill="${B}"/><ellipse cx="67" cy="84" rx="11" ry="9" fill="${B}"/>
      <ellipse cx="33" cy="86" rx="6" ry="5" fill="${L}"/><ellipse cx="67" cy="86" rx="6" ry="5" fill="${L}"/>
      <ellipse cx="27" cy="64" rx="8" ry="13" fill="${B}" transform="rotate(28 27 64)"/>
      <ellipse cx="73" cy="64" rx="8" ry="13" fill="${B}" transform="rotate(-28 73 64)"/>
      <ellipse cx="50" cy="70" rx="22" ry="20" fill="${B}"/>
      <ellipse cx="50" cy="73" rx="13" ry="12" fill="${L}"/>
      <circle cx="32" cy="21" r="9" fill="${B}"/><circle cx="32" cy="21" r="5" fill="${L}"/>
      <circle cx="68" cy="21" r="9" fill="${B}"/><circle cx="68" cy="21" r="5" fill="${L}"/>
      <circle cx="50" cy="36" r="20" fill="${B}"/>
      <ellipse cx="50" cy="43" rx="9" ry="7" fill="${L}"/>
      <ellipse cx="50" cy="40" rx="3.6" ry="2.6" fill="#3a2414"/>
      <path d="M50 42 v3 M46 46 q4 3 8 0" stroke="#3a2414" stroke-width="1.6" fill="none" stroke-linecap="round"/>
      <circle cx="43" cy="32" r="2.6" fill="#221"/><circle cx="57" cy="32" r="2.6" fill="#221"/>
      <path d="M39 53 L50 57 L39 62Z M61 53 L50 57 L61 62Z" fill="#e8413c"/><circle cx="50" cy="57" r="2.8" fill="#b02a26"/>
      <path d="M36 26 Q40 22 44 24" stroke="${D}" stroke-width="1.5" fill="none" opacity=".5"/>`;
    },

    car: (c) => `${sh(36)}
      <path d="M11 72 Q11 60 23 58 L31 58 L40 44 Q43 40 49 40 L66 40 Q71 40 74 45 L81 58 Q91 59 91 70 L91 78 Q91 82 87 82 L15 82 Q11 82 11 78Z" fill="${c.main}"/>
      <path d="M43 46 Q45 44 48 44 L56 44 L56 57 L37 57Z" fill="#d6f2ff"/>
      <path d="M60 44 L66 44 Q69 44 71 48 L75 57 L60 57Z" fill="#d6f2ff"/>
      <rect x="11" y="70" width="80" height="4" fill="${c.dark}" opacity=".45"/>
      <circle cx="87" cy="65" r="3" fill="#fff6a0"/><rect x="11" y="63" width="4" height="5" rx="1" fill="#ff6a5c"/>
      <path d="M17 63 Q21 60 29 60" stroke="#fff" stroke-opacity=".55" stroke-width="3" fill="none" stroke-linecap="round"/>
      <circle cx="30" cy="82" r="10" fill="#2c2c34"/><circle cx="30" cy="82" r="4" fill="#cfd3da"/>
      <circle cx="72" cy="82" r="10" fill="#2c2c34"/><circle cx="72" cy="82" r="4" fill="#cfd3da"/>`,

    duck: () => `${sh(32)}
      <path d="M17 62 L8 47 L28 57Z" fill="#ffd21f"/>
      <ellipse cx="47" cy="71" rx="32" ry="20" fill="#ffd21f"/>
      <ellipse cx="47" cy="80" rx="26" ry="9" fill="#f2b705" opacity=".55"/>
      <circle cx="63" cy="40" r="17" fill="#ffd21f"/>
      <path d="M76 42 Q91 39 93 46 Q87 53 74 50Z" fill="#ff8a1f"/>
      <path d="M77 47 Q85 48 92 46" stroke="#d96a0a" stroke-width="1.4" fill="none"/>
      <circle cx="67" cy="36" r="3.2" fill="#222"/><circle cx="68" cy="35" r="1.1" fill="#fff"/>
      <circle cx="71" cy="46" r="3.2" fill="#ff9f80" opacity=".6"/>
      <path d="M29 64 Q46 53 59 66 Q46 79 29 64Z" fill="#f2b705"/>
      <ellipse cx="56" cy="31" rx="6" ry="3.5" fill="#fff" opacity=".5" transform="rotate(-25 56 31)"/>`,

    drum: () => `${sh(32)}
      <line x1="42" y1="40" x2="20" y2="11" stroke="#a0602d" stroke-width="4" stroke-linecap="round"/><circle cx="20" cy="11" r="5" fill="#f3dcb5"/>
      <line x1="58" y1="40" x2="82" y2="13" stroke="#a0602d" stroke-width="4" stroke-linecap="round"/><circle cx="82" cy="13" r="5" fill="#f3dcb5"/>
      <path d="M19 45 L19 80 Q50 93 81 80 L81 45Z" fill="#e8413c"/>
      <path d="M19 48 L31 82 L43 50 L57 85 L69 50 L81 80" stroke="#fff" stroke-width="2.6" fill="none" stroke-linejoin="round"/>
      <path d="M19 77 Q50 90 81 77 L81 84 Q50 97 19 84Z" fill="#ffcd1f"/>
      <ellipse cx="50" cy="45" rx="31" ry="9" fill="#fdf4e0" stroke="#ffcd1f" stroke-width="4"/>`,

    kite: (c) => `${sh(16)}
      <path d="M50 76 Q40 83 50 88 Q60 93 50 99" stroke="#555" stroke-width="1.6" fill="none"/>
      <path d="M44 81 L50 84 L44 88Z M56 81 L50 84 L56 88Z" fill="${c.dark}"/>
      <path d="M50 6 L79 40 L50 76 L21 40Z" fill="${c.main}"/>
      <path d="M50 6 L79 40 L50 40Z" fill="#fff" opacity=".35"/>
      <path d="M50 40 L21 40 L50 76Z" fill="${c.dark}" opacity=".3"/>
      <path d="M50 6 V76 M21 40 H79" stroke="#8d5524" stroke-width="2"/>
      <path d="M50 6 L79 40 L50 76 L21 40Z" fill="none" stroke="${c.dark}" stroke-width="2.5" stroke-linejoin="round"/>`,

    boat: () => `${sh(36)}
      <rect x="48" y="12" width="4" height="56" fill="#8d5524"/>
      <path d="M52 12 L65 16 L52 20Z" fill="#e8413c"/>
      <path d="M54 20 L54 63 L85 63Z" fill="#fff" stroke="#cfd8dc" stroke-width="1.5"/>
      <path d="M46 26 L46 63 L20 63Z" fill="#ffcd1f" stroke="#d39b00" stroke-width="1.5"/>
      <path d="M9 66 L91 66 L79 87 Q77 90 72 90 L28 90 Q23 90 21 87Z" fill="#2f7fe0"/>
      <path d="M13 73 L87 73" stroke="#fff" stroke-width="3.5"/>
      <circle cx="34" cy="81" r="3" fill="#d6f2ff"/><circle cx="50" cy="81" r="3" fill="#d6f2ff"/><circle cx="66" cy="81" r="3" fill="#d6f2ff"/>`,

    train: () => `${sh(40)}
      <circle cx="74" cy="20" r="6" fill="#e3e7ec"/><circle cx="84" cy="11" r="5" fill="#eef1f4"/>
      <path d="M65 50 L63 30 L77 30 L75 50Z" fill="#33363d"/><rect x="61" y="27" width="18" height="5" rx="2" fill="#4a4f58"/>
      <rect x="40" y="48" width="46" height="26" rx="11" fill="#3cb04c"/>
      <rect x="40" y="56" width="46" height="4" fill="#25803a" opacity=".6"/>
      <rect x="13" y="34" width="31" height="42" rx="3" fill="#e8413c"/>
      <rect x="9" y="28" width="39" height="8" rx="3" fill="#b02a26"/>
      <rect x="19" y="42" width="19" height="14" rx="2" fill="#d6f2ff"/>
      <path d="M86 66 L95 80 L86 80Z" fill="#4a4f58"/>
      <rect x="9" y="74" width="80" height="6" rx="2" fill="#33363d"/>
      <circle cx="27" cy="82" r="10" fill="#ffcd1f" stroke="#33363d" stroke-width="3"/><circle cx="27" cy="82" r="2.5" fill="#33363d"/>
      <circle cx="56" cy="84" r="8" fill="#ffcd1f" stroke="#33363d" stroke-width="3"/><circle cx="56" cy="84" r="2" fill="#33363d"/>
      <circle cx="76" cy="84" r="8" fill="#ffcd1f" stroke="#33363d" stroke-width="3"/><circle cx="76" cy="84" r="2" fill="#33363d"/>`,

    bunny: () => {
      const W = "#fbf7f5", S = "#dccfcf", P = "#ffb3c6";
      return `${sh(28)}
      <ellipse cx="40" cy="20" rx="7" ry="18" fill="${W}" stroke="${S}" stroke-width="1.5" transform="rotate(-8 40 20)"/>
      <ellipse cx="40" cy="21" rx="3.4" ry="12" fill="${P}" transform="rotate(-8 40 21)"/>
      <ellipse cx="60" cy="20" rx="7" ry="18" fill="${W}" stroke="${S}" stroke-width="1.5" transform="rotate(8 60 20)"/>
      <ellipse cx="60" cy="21" rx="3.4" ry="12" fill="${P}" transform="rotate(8 60 21)"/>
      <ellipse cx="50" cy="72" rx="22" ry="19" fill="${W}" stroke="${S}" stroke-width="1.5"/>
      <ellipse cx="50" cy="76" rx="12" ry="11" fill="#fff"/>
      <ellipse cx="36" cy="89" rx="10" ry="5" fill="${W}" stroke="${S}" stroke-width="1.5"/>
      <ellipse cx="64" cy="89" rx="10" ry="5" fill="${W}" stroke="${S}" stroke-width="1.5"/>
      <circle cx="50" cy="46" r="17" fill="${W}" stroke="${S}" stroke-width="1.5"/>
      <circle cx="44" cy="43" r="2.6" fill="#2a2a2a"/><circle cx="56" cy="43" r="2.6" fill="#2a2a2a"/>
      <path d="M47.5 49 L52.5 49 L50 52Z" fill="#ff7a9a"/>
      <path d="M50 52 v2 M47 55 q3 2 6 0" stroke="#a56" stroke-width="1.3" fill="none" stroke-linecap="round"/>
      <path d="M40 50 h-9 M40 53 h-8 M60 50 h9 M60 53 h8" stroke="#c9b8b8" stroke-width="1"/>
      <circle cx="40" cy="52" r="3" fill="${P}" opacity=".5"/><circle cx="60" cy="52" r="3" fill="${P}" opacity=".5"/>`;
    },

    xylophone: () => {
      const cols = ["#e8413c", "#ff8a1f", "#ffcd1f", "#3cb04c", "#2f7fe0", "#8e4ad0"];
      const bars = cols.map((col, i) => {
        const h = 56 - i * 7, x = 15 + i * 12, y = 60 - h / 2;
        return `<rect x="${x}" y="${y}" width="10" height="${h}" rx="3" fill="${col}"/>
                <circle cx="${x + 5}" cy="47" r="1.6" fill="#fff"/><circle cx="${x + 5}" cy="73" r="1.6" fill="#fff"/>`;
      }).join("");
      return `${sh(38)}
      <rect x="11" y="44" width="78" height="6" rx="3" fill="#8d5524"/>
      <rect x="11" y="70" width="78" height="6" rx="3" fill="#8d5524"/>
      ${bars}
      <line x1="58" y1="92" x2="90" y2="80" stroke="#a0602d" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="90" cy="80" r="5.5" fill="#e8413c"/>`;
    },

    robot: () => `${sh(28)}
      <line x1="50" y1="8" x2="50" y2="19" stroke="#78909c" stroke-width="3"/><circle cx="50" cy="8" r="4.5" fill="#e8413c"/>
      <rect x="24" y="26" width="6" height="13" rx="2" fill="#78909c"/><rect x="70" y="26" width="6" height="13" rx="2" fill="#78909c"/>
      <rect x="29" y="18" width="42" height="29" rx="7" fill="#b7c6ce"/>
      <circle cx="41" cy="31" r="5.5" fill="#fff"/><circle cx="41" cy="31" r="2.8" fill="#2f7fe0"/>
      <circle cx="59" cy="31" r="5.5" fill="#fff"/><circle cx="59" cy="31" r="2.8" fill="#2f7fe0"/>
      <rect x="41" y="40" width="18" height="3.5" rx="1.7" fill="#546e7a"/>
      <rect x="45" y="47" width="10" height="4" fill="#78909c"/>
      <rect x="15" y="55" width="10" height="23" rx="5" fill="#78909c"/><rect x="75" y="55" width="10" height="23" rx="5" fill="#78909c"/>
      <rect x="25" y="51" width="50" height="32" rx="7" fill="#90a4ae"/>
      <rect x="33" y="57" width="34" height="18" rx="3" fill="#dfe7eb"/>
      <circle cx="42" cy="66" r="3.4" fill="#e8413c"/><circle cx="50" cy="66" r="3.4" fill="#ffcd1f"/><circle cx="58" cy="66" r="3.4" fill="#3cb04c"/>
      <rect x="33" y="83" width="11" height="9" rx="2" fill="#78909c"/><rect x="56" y="83" width="11" height="9" rx="2" fill="#78909c"/>`,

    blocks: (c) => `${sh(31)}
      <path d="M50 22 L81 36 L50 50 L19 36Z" fill="${c.light}" stroke="${c.dark}" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M19 36 L50 50 L50 89 L19 75Z" fill="${c.main}" stroke="${c.dark}" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M50 50 L81 36 L81 75 L50 89Z" fill="${c.dark}" stroke="${c.dark}" stroke-width="1.5" stroke-linejoin="round"/>
      <text x="34" y="55" transform="matrix(1 .45 0 1 0 0)" font-family="Fredoka, Arial Rounded MT Bold, sans-serif" font-weight="700" font-size="24" fill="#fff" text-anchor="middle">A</text>
      <text x="66" y="100" transform="matrix(1 -.45 0 1 0 0)" font-family="Fredoka, Arial Rounded MT Bold, sans-serif" font-weight="700" font-size="24" fill="#fff" fill-opacity=".9" text-anchor="middle">B</text>`,

    rocket: () => `${sh(22)}
      <path d="M41 77 Q50 101 59 77Z" fill="#ff8a1f"/><path d="M45 77 Q50 92 55 77Z" fill="#ffe14d"/>
      <path d="M36 56 L21 80 L38 76Z" fill="#e8413c"/><path d="M64 56 L79 80 L62 76Z" fill="#e8413c"/>
      <path d="M50 6 Q71 27 66 78 L34 78 Q29 27 50 6Z" fill="#eef1f4" stroke="#c4ccd3" stroke-width="1.5"/>
      <path d="M50 6 Q61 16 63 28 L37 28 Q39 16 50 6Z" fill="#e8413c"/>
      <circle cx="50" cy="46" r="9" fill="#2f7fe0" stroke="#90a4ae" stroke-width="3"/><circle cx="47" cy="43" r="3" fill="#fff" opacity=".7"/>
      <rect x="48" y="62" width="4" height="18" rx="1" fill="#b02a26"/>`,

    dinosaur: () => `${sh(36)}
      <path d="M24 70 Q5 67 3 51 Q14 62 31 59Z" fill="#5cb85c"/>
      <rect x="27" y="73" width="11" height="18" rx="4" fill="#469c46"/><rect x="51" y="73" width="11" height="18" rx="4" fill="#469c46"/>
      <path d="M25 55 L29 44 L35 53Z M35 50 L40 39 L46 49Z M46 49 L51 39 L55 50Z" fill="#ff8a1f"/>
      <ellipse cx="44" cy="65" rx="24" ry="17" fill="#5cb85c"/>
      <ellipse cx="45" cy="74" rx="16" ry="6.5" fill="#a5d6a7"/>
      <path d="M58 60 Q66 40 68 27 L80 29 Q78 48 66 69Z" fill="#5cb85c"/>
      <ellipse cx="78" cy="25" rx="13" ry="9.5" fill="#5cb85c"/>
      <circle cx="81" cy="21" r="2.4" fill="#222"/><circle cx="81.7" cy="20.3" r=".8" fill="#fff"/>
      <path d="M82 28 q4 2 8 -1" stroke="#2e6b2e" fill="none" stroke-width="1.6" stroke-linecap="round"/>
      <circle cx="36" cy="62" r="3.5" fill="#8fd18f"/><circle cx="48" cy="58" r="2.6" fill="#8fd18f"/><circle cx="30" cy="70" r="2.2" fill="#8fd18f"/>`,

    balloon: (c) => `
      <path d="M50 70 Q43 80 52 88 Q58 94 50 100" stroke="#666" stroke-width="1.6" fill="none"/>
      <ellipse cx="50" cy="38" rx="25" ry="31" fill="${c.main}"/>
      <ellipse cx="50" cy="38" rx="25" ry="31" fill="none" stroke="${c.dark}" stroke-width="2.5"/>
      <path d="M45 72 L55 72 L50 66Z" fill="${c.dark}"/>
      <ellipse cx="40" cy="25" rx="6" ry="11" fill="#fff" opacity=".45" transform="rotate(-20 40 25)"/>`,
  };

  // name: what the label says; one/many: words used in bubbles.
  TS.TOYS = [
    { id: "ball",      one: "ball",       many: "balls",       kind: "colour", tags: [],                 starter: true },
    { id: "teddy",     one: "teddy bear", many: "teddy bears", kind: "size",   tags: ["soft"],           starter: true },
    { id: "car",       one: "car",        many: "cars",        kind: "colour", tags: ["wheels"],         starter: true },
    { id: "duck",      one: "duck",       many: "ducks",       kind: "plain",  tags: ["bath"],           starter: true },
    { id: "drum",      one: "drum",       many: "drums",       kind: "plain",  tags: ["music"],          starter: true },
    { id: "kite",      one: "kite",       many: "kites",       kind: "colour", tags: ["fly"],    price: 5,  unlock: "clue_fly" },
    { id: "boat",      one: "boat",       many: "boats",       kind: "plain",  tags: ["bath"],   price: 6,  unlock: "clue_bath" },
    { id: "train",     one: "train",      many: "trains",      kind: "plain",  tags: ["wheels"], price: 8,  unlock: "clue_wheels" },
    { id: "bunny",     one: "bunny",      many: "bunnies",     kind: "size",   tags: ["soft"],   price: 8,  unlock: "clue_soft" },
    { id: "xylophone", one: "xylophone",  many: "xylophones",  kind: "plain",  tags: ["music"],  price: 10, unlock: "clue_music" },
    { id: "robot",     one: "robot",      many: "robots",      kind: "plain",  tags: [],         price: 10, unlock: "two" },
    { id: "blocks",    one: "block",      many: "blocks",      kind: "colour", tags: [],         price: 12, unlock: "colourcount" },
    { id: "rocket",    one: "rocket",     many: "rockets",     kind: "plain",  tags: ["fly"],    price: 12, unlock: "count5" },
    { id: "dinosaur",  one: "dinosaur",   many: "dinosaurs",   kind: "size",   tags: [],         price: 15, unlock: "three" },
    { id: "balloon",   one: "balloon",    many: "balloons",    kind: "colour", tags: ["fly"],    price: 15, unlock: "colourclue" },
  ];
  TS.TOY = {};
  TS.TOYS.forEach((t) => { t.label = t.id === "blocks" ? "blocks" : t.one; TS.TOY[t.id] = t; });

  // What each new kind of request is, shown in the catalogue.
  TS.UNLOCK_TEXT = {
    clue_fly: "a toy that can fly",
    clue_bath: "a toy for the bath",
    clue_wheels: "a toy with wheels",
    clue_soft: "a soft, cuddly toy",
    clue_music: "a toy that makes music",
    two: "two different toys",
    colourcount: "blocks in colours",
    count5: "up to 5 toys",
    three: "three different toys",
    colourclue: "something in a colour",
  };

  // An SVG of a toy. colour is a colour id for colour toys.
  TS.toySVG = function (id, colour, cls) {
    const c = TS.COLOURS[colour || "red"];
    return `<svg viewBox="0 0 100 100" class="${cls || "toy"}" aria-hidden="true">${ART[id](c)}</svg>`;
  };
})();
