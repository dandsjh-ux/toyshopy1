// Customer requests, made up fresh each time from the toys the shop owns.
// A request has lines; each line says which items match it and how many are needed.
//   { toy: "ball", colour: "red", n: 2 }   two red balls
//   { tag: "fly", n: 1 }                   any one toy that can fly
//   { anyColour: "blue", n: 1 }            anything blue
// clips: narrator pieces to play in order; text: the same sentence written out.
window.TS = window.TS || {};

(function () {
  const NUM = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
  TS.NUM = NUM;
  const CLUE_TEXT = { fly: "a toy that can fly", bath: "a toy for the bath", wheels: "a toy with wheels", soft: "a soft, cuddly toy", music: "a toy that makes music" };
  TS.CLUE_TEXT = CLUE_TEXT;
  const rand = (n) => Math.floor(Math.random() * n);
  const pick = (a) => a[rand(a.length)];
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rand(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // Which kinds of request are switched on, and how often each comes up.
  TS.requestKinds = function (owned) {
    const has = (id) => owned.includes(id);
    const anyKind = (k) => owned.some((id) => TS.TOY[id].kind === k);
    const kinds = { name: 3, count: 3 };
    if (anyKind("colour")) kinds.colour = 3;
    if (anyKind("size")) kinds.size = 2;
    TS.TOYS.forEach((t) => { if (t.unlock && has(t.id) && !["count5"].includes(t.unlock)) kinds[t.unlock] = t.unlock.startsWith("clue") ? 2 : 3; });
    return kinds;
  };

  // A noun phrase for one line, e.g. "three blue blocks", plus its clips.
  function phrase(line) {
    const t = TS.TOY[line.toy];
    const clips = ["n" + line.n], words = [NUM[line.n]];
    if (line.size) { clips.push("s_" + line.size); words.push(line.size); }
    if (line.colour) { clips.push("c_" + line.colour); words.push(line.colour); }
    clips.push((line.n === 1 ? "t_" : "tp_") + t.id);
    words.push(line.n === 1 ? t.one : t.many);
    return { clips, words: words.join(" ") };
  }

  function build(kind, lines) {
    if (kind.startsWith("clue_")) {
      return { kind, lines, clips: [kind], text: "This customer wants " + CLUE_TEXT[lines[0].tag] + "." };
    }
    if (kind === "colourclue") {
      return { kind, lines, clips: ["want_something", "c_" + lines[0].anyColour], text: "This customer wants something " + lines[0].anyColour + "." };
    }
    const parts = lines.map(phrase);
    let clips = ["want"], text = "This customer wants ";
    parts.forEach((p, i) => {
      if (i > 0 && i === parts.length - 1) { clips.push("and"); text += " and "; }
      else if (i > 0) text += ", ";
      clips = clips.concat(p.clips); text += p.words;
    });
    return { kind, lines, clips, text: text + "." };
  }

  // owned: toy ids in the shop. opts.force: a kind to use, opts.toy: a toy to feature.
  TS.makeRequest = function (owned, opts) {
    opts = opts || {};
    const maxN = owned.includes("rocket") ? 5 : 3;
    const kinds = TS.requestKinds(owned);
    let kind = opts.force && (kinds[opts.force] !== undefined || opts.force === "count") ? opts.force : null;
    if (!kind) {
      const bag = [];
      Object.entries(kinds).forEach(([k, w]) => { if (k !== opts.avoid || Object.keys(kinds).length < 3) for (let i = 0; i < w; i++) bag.push(k); });
      kind = pick(bag);
    }
    // toys to choose from, with the featured (newest) toy more likely
    const pool = owned.slice();
    if (opts.toy && owned.includes(opts.toy)) pool.push(opts.toy, opts.toy, opts.toy);
    const pickToy = (filter) => { const p = pool.filter((id) => !filter || filter(TS.TOY[id])); return p.length ? pick(p) : null; };

    let lines;
    switch (kind) {
      case "colour": {
        const id = opts.toy && TS.TOY[opts.toy].kind === "colour" ? opts.toy : pickToy((t) => t.kind === "colour");
        lines = [{ toy: id, colour: pick(TS.COLOUR_IDS), n: 1 }]; break;
      }
      case "size": {
        const id = opts.toy && TS.TOY[opts.toy].kind === "size" ? opts.toy : pickToy((t) => t.kind === "size");
        lines = [{ toy: id, size: pick(["big", "small"]), n: 1 }]; break;
      }
      case "count":
        lines = [{ toy: opts.toy || pickToy(), n: 2 + rand(maxN - 1) }]; break;
      case "colourcount": {
        const id = Math.random() < 0.6 && owned.includes("blocks") ? "blocks" : pickToy((t) => t.kind === "colour");
        lines = [{ toy: id, colour: pick(TS.COLOUR_IDS), n: 2 + rand(maxN - 1) }]; break;
      }
      case "two": case "three": {
        const ids = shuffle([...new Set(owned)]);
        if (opts.toy && !ids.slice(0, kind === "two" ? 2 : 3).includes(opts.toy)) ids.unshift(opts.toy);
        lines = [...new Set(ids)].slice(0, kind === "two" ? 2 : 3).map((id) => ({ toy: id, n: 1 }));
        break;
      }
      case "colourclue":
        lines = [{ anyColour: pick(TS.COLOUR_IDS), n: 1 }]; break;
      default:
        if (kind.startsWith("clue_")) { lines = [{ tag: kind.slice(5), n: 1 }]; break; }
        kind = "name";
        lines = [{ toy: opts.toy || pickToy(), n: 1 }];
    }
    return build(kind, lines);
  };

  // ---------- checking the basket ----------
  function matches(item, line) {
    const t = TS.TOY[item.toy];
    if (line.toy && item.toy !== line.toy) return false;
    if (line.tag && !t.tags.includes(line.tag)) return false;
    if (line.colour && item.colour !== line.colour) return false;
    if (line.size && item.size !== line.size) return false;
    if (line.anyColour && item.colour !== line.anyColour) return false;
    return true;
  }
  TS.itemMatches = matches;

  // Can every slot be filled by a different item? (slots = each line repeated n times)
  function fill(slots, items, used, i) {
    if (i === slots.length) return true;
    for (let j = 0; j < items.length; j++) {
      if (used[j] || !matches(items[j], slots[i])) continue;
      used[j] = true;
      if (fill(slots, items, used, i + 1)) return true;
      used[j] = false;
    }
    return false;
  }
  // Can every item go into some line without going over its number?
  function fits(items, lines, left, i) {
    if (i === items.length) return true;
    for (let k = 0; k < lines.length; k++) {
      if (left[k] > 0 && matches(items[i], lines[k])) {
        left[k]--;
        if (fits(items, lines, left, i + 1)) return true;
        left[k]++;
      }
    }
    return false;
  }

  // "ok", "more" (right toys, not enough), "less" (all there plus extra) or "kind" (something wrong)
  TS.checkBasket = function (req, items) {
    const need = req.lines.reduce((s, l) => s + l.n, 0);
    const slots = [];
    req.lines.forEach((l) => { for (let i = 0; i < l.n; i++) slots.push(l); });
    if (items.length === 0) return "empty";
    const allFit = fits(items, req.lines, req.lines.map((l) => l.n), 0);
    if (allFit && items.length === need) return "ok";
    if (allFit && items.length < need) return "more";
    if (items.length > need && fill(slots, items, items.map(() => false), 0)) return "less";
    return "kind";
  };
})();
