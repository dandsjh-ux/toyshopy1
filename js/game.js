// The Little Toy Shop: main game.
(function () {
  const $ = (s) => document.querySelector(s);
  const A = TS.audio;
  const SAVE = "littleToyShop.v1";
  const STARTERS = TS.TOYS.filter((t) => t.starter).map((t) => t.id);
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // ---------- saved progress ----------
  function fresh() {
    return { coins: 0, owned: STARTERS.slice(), decos: {}, walls: ["sky"], wall: "sky", served: 0,
      introDone: false, tipDone: false, help: true, sound: true, queue: [], featured: null, featuredLeft: 0, couldBuy: false };
  }
  let S = fresh();
  try {
    const saved = JSON.parse(localStorage.getItem(SAVE) || "null");
    if (saved && Array.isArray(saved.owned)) S = Object.assign(fresh(), saved);
  } catch (e) {}
  S.owned = S.owned.filter((id) => TS.TOY[id]);
  function save() { try { localStorage.setItem(SAVE, JSON.stringify(S)); } catch (e) {} }

  // ---------- round state ----------
  let phase = "idle";      // idle | arriving | order | paying | leaving
  let req = null, basket = [], tries = 0, cust = null, lastKind = null, lastText = "";
  let lastSay = { ids: [], text: "" };

  // ---------- stage scaling ----------
  const stage = $("#stage");
  let scale = 1;
  function fit() {
    scale = Math.min(innerWidth / 1280, innerHeight / 720);
    stage.style.setProperty("--s", scale);
  }
  addEventListener("resize", fit); fit();
  function rectIn(el) {
    const r = el.getBoundingClientRect(), s = stage.getBoundingClientRect();
    return { x: (r.left - s.left) / scale, y: (r.top - s.top) / scale, w: r.width / scale, h: r.height / scale };
  }

  // ---------- narration ----------
  function say(ids, text) {
    lastSay = { ids, text };
    $("#sayText").textContent = text;
    return A.say(ids, text);
  }
  function line(id) { return say([id], TS.LINES[id]); }
  A.onBusy((on) => $("#replay").classList.toggle("talking", on));

  // ---------- build the shop ----------
  $("#back").innerHTML = TS.backSVG();
  $("#front").innerHTML = TS.frontSVG();
  $("#basketBack").innerHTML = TS.basketBack;
  $("#basketFront").innerHTML = TS.basketFront;
  $("#replay").innerHTML = TS.ICON.speaker;
  $("#btnToys .ic").innerHTML = TS.ICON.book;
  $("#btnDeco .ic").innerHTML = TS.ICON.brush;
  $("#btnMenu .ic").innerHTML = TS.ICON.gear;
  $("#give").innerHTML = TS.ICON.tick + "<span>Give</span>";

  function renderShelves(sparkleId) {
    $("#shelf").innerHTML = TS.TOYS.map((t, i) => {
      const r = TS.cubbyRect(i);
      const pos = `left:${r.x}px;top:${r.y}px;width:${r.w}px;height:${r.h}px`;
      if (!S.owned.includes(t.id)) {
        return `<button class="cubby locked" style="${pos}" data-locked="${t.id}" aria-label="Locked: ${t.label}, ${t.price} coins">
          <span class="ghost">${TS.toySVG(t.id, "red")}</span><span class="lock">${TS.ICON.lock}</span>
          <span class="price">${TS.coinSVG}${t.price}</span></button>`;
      }
      let items;
      if (t.kind === "colour") {
        items = `<div class="grid4">${TS.COLOUR_IDS.map((c) => itemBtn(t, { colour: c }, `${c} ${t.one}`)).join("")}</div>`;
      } else if (t.kind === "size") {
        items = `<div class="sizes">${itemBtn(t, { size: "big" }, `big ${t.one}`)}${itemBtn(t, { size: "small" }, `small ${t.one}`)}</div>`;
      } else items = `<div class="one">${itemBtn(t, {}, t.one)}</div>`;
      return `<div class="cubby${sparkleId === t.id ? " sparkle" : ""}" style="${pos}">${items}<span class="label">${t.label}</span></div>`;
    }).join("");
  }
  function itemBtn(t, v, name) {
    return `<button class="item${v.size ? " " + v.size : ""}" data-toy="${t.id}" data-colour="${v.colour || ""}" data-size="${v.size || ""}" aria-label="${name}">${TS.toySVG(t.id, v.colour)}</button>`;
  }

  function renderJar(bump) {
    $("#jarArt").innerHTML = TS.jarSVG(S.coins);
    $("#jarNum").textContent = S.coins;
    if (bump) { const j = $("#jar"); j.classList.remove("bump"); void j.offsetWidth; j.classList.add("bump"); }
    const cheapest = TS.TOYS.filter((t) => !S.owned.includes(t.id)).reduce((m, t) => Math.min(m, t.price), Infinity);
    $("#btnToys").classList.toggle("glow", S.coins >= cheapest);
  }

  function renderDecor() {
    TS.DECOS.forEach((d) => {
      const on = S.decos[d.id] === "on";
      document.querySelectorAll("#deco-" + d.id).forEach((g) => g.classList.toggle("on", on));
    });
    $("#catBtn").hidden = S.decos.cat !== "on";
    const w = TS.WALLPAPERS.find((x) => x.id === S.wall) || TS.WALLPAPERS[0];
    $("#wall").setAttribute("fill", w.base);
    $("#wallPattern").setAttribute("fill", `url(#wp-${w.id})`);
    clearInterval(renderDecor.bub);
    if (S.decos.bubbles === "on") renderDecor.bub = setInterval(blowBubble, 900);
    tickClock();
  }
  function tickClock() {
    const d = new Date(), h = (d.getHours() % 12) + d.getMinutes() / 60, m = d.getMinutes();
    const H = $("#clockH"), M = $("#clockM");
    if (H) H.setAttribute("transform", `rotate(${h * 30} 87 150)`);
    if (M) M.setAttribute("transform", `rotate(${m * 6} 87 150)`);
  }
  setInterval(tickClock, 30000);
  function blowBubble() {
    if (document.hidden || $("#bubbleFx").children.length > 8) return;
    const b = document.createElement("span");
    b.className = "soap";
    const size = 14 + Math.random() * 22;
    b.style.cssText = `width:${size}px;height:${size}px;left:${1210 + Math.random() * 16}px;top:320px;--dx:${-80 - Math.random() * 260}px;--dy:${-160 - Math.random() * 120}px`;
    $("#bubbleFx").appendChild(b);
    setTimeout(() => b.remove(), 4200);
  }

  // ---------- basket ----------
  function renderBasket() {
    $("#bItems").innerHTML = basket.map((it, i) =>
      `<button class="bitem${it.size === "small" ? " small" : ""}${it.flying ? " flying" : ""}${it.fresh ? " fresh" : ""}" data-i="${i}" aria-label="Take out ${esc(itemName(it))}">${TS.toySVG(it.toy, it.colour)}</button>`).join("");
    $("#bItems").classList.toggle("crowd", basket.length > 6);
    $("#give").classList.toggle("ready", basket.length > 0 && phase === "order");
  }
  function itemName(it) { return [it.size, it.colour, TS.TOY[it.toy].one].filter(Boolean).join(" "); }

  function flyClone(html, from, to, cls, ms) {
    const el = document.createElement("div");
    el.className = "flyer " + (cls || "");
    el.innerHTML = html;
    el.style.cssText = `left:${from.x}px;top:${from.y}px;width:${from.w}px;height:${from.h}px`;
    $("#fx").appendChild(el);
    const dx = to.x + to.w / 2 - (from.x + from.w / 2), dy = to.y + to.h / 2 - (from.y + from.h / 2);
    const sc = to.w / from.w;
    const anim = el.animate([
      { transform: "translate(0,0) scale(1)" },
      { transform: `translate(${dx * 0.5}px,${dy * 0.5 - 120}px) scale(${(1 + sc) / 2 * 1.1})`, offset: 0.5 },
      { transform: `translate(${dx}px,${dy}px) scale(${sc})` },
    ], { duration: ms || 480, easing: "ease-in-out" });
    return anim.finished.then(() => el.remove(), () => el.remove());
  }

  function addToBasket(btn) {
    if (phase !== "order") { wiggle(btn); return; }
    if (basket.length >= 8) { wiggle($("#basket")); A.sfx.oops(); return; }
    const it = { toy: btn.dataset.toy };
    if (btn.dataset.colour) it.colour = btn.dataset.colour;
    if (btn.dataset.size) it.size = btn.dataset.size;
    A.sfx.pop();
    const from = rectIn(btn);
    const slot = { x: 560 + Math.min(basket.length, 5) * 40, y: 570, w: 66, h: 66 };
    // the toy counts as soon as it is tapped; it just shows up in the basket when it lands
    it.flying = true;
    basket.push(it);
    renderBasket();
    flyClone(btn.innerHTML, from, slot).then(() => { it.flying = false; it.fresh = true; renderBasket(); it.fresh = false; maybeTip(); });
  }
  async function maybeTip() {
    if (S.tipDone || phase !== "order") return;
    S.tipDone = true; save();
    await A.idle();
    if (phase === "order") line("give_tip");
  }
  function wiggle(el) { el.classList.remove("wiggle"); void el.offsetWidth; el.classList.add("wiggle"); }

  // ---------- customers ----------
  const custEl = $("#customer");
  async function nextCustomer() {
    phase = "arriving";
    req = null; basket = []; tries = 0; renderBasket();
    clearGlow();
    $("#bubble").classList.remove("show");
    cust = TS.makeCustomer(cust);
    custEl.innerHTML = TS.customerSVG(cust);
    custEl.className = "mood-ok";
    custEl.style.transition = "none";
    custEl.style.transform = "translateX(-215px)";
    custEl.style.opacity = "0";
    void custEl.offsetWidth;
    $("#doorPanel").classList.add("open");
    A.sfx.ding();
    await wait(250);
    custEl.style.transition = "transform 1.5s ease-out, opacity .4s";
    custEl.style.opacity = "1";
    custEl.style.transform = "translateX(0)";
    custEl.classList.add("walking");
    await wait(1550);
    custEl.classList.remove("walking");
    $("#doorPanel").classList.remove("open");
    req = nextRequest();
    showBubble();
    phase = "order";
    renderBasket();
    await say(req.clips, req.text);
  }

  function nextRequest() {
    const opts = { avoid: lastKind };
    if (S.queue.length) { const q = S.queue.shift(); opts.force = q.force; opts.toy = q.toy; }
    else if (S.featured && S.featuredLeft > 0) { S.featuredLeft--; if (Math.random() < 0.5) opts.toy = S.featured; }
    let r, n = 0;
    do { r = TS.makeRequest(S.owned, opts); } while (r.text === lastText && n++ < 8);
    lastKind = r.kind; lastText = r.text;
    save();
    return r;
  }

  function showBubble() {
    const b = $("#bubble");
    let pics = "";
    if (S.help) {
      pics = req.lines.map((l) => {
        if (l.tag) return `<span class="clue">${TS.CLUE_ART[l.tag]}<b>?</b></span>`;
        if (l.anyColour) return `<span class="clue">${TS.splatSVG(l.anyColour)}<b>?</b></span>`;
        const t = TS.TOY[l.toy], mix = TS.COLOUR_IDS.slice().sort(() => Math.random() - 0.5);
        // big or small: show both, and ring the one the customer wants
        if (l.size) return `<span class="grp">${["big", "small"].map((sz) => TS.toySVG(l.toy, null, `bt ${sz} ${sz === l.size ? "pick" : "faded"}`)).join("")}</span>`;
        let icons = "";
        for (let i = 0; i < l.n; i++) icons += TS.toySVG(l.toy, l.colour || (t.kind === "colour" ? mix[i % 4] : null), "bt " + (l.size || ""));
        return `<span class="grp">${l.n > 1 ? `<b class="num">${l.n}</b>` : ""}${icons}</span>`;
      }).join(`<span class="plus">+</span>`);
    }
    const words = req.lines.map((l) => {
      if (l.tag) return TS.CLUE_TEXT[l.tag];
      if (l.anyColour) return "something " + l.anyColour;
      const t = TS.TOY[l.toy];
      return [l.n, l.size, l.colour, l.n === 1 ? t.one : t.many].filter(Boolean).join(" ");
    });
    const txt = words.length > 1 ? words.slice(0, -1).join(", ") + " and " + words[words.length - 1] : words[0];
    b.innerHTML = `<div class="pics">${pics}</div><p>${esc(txt)}</p>`;
    b.classList.toggle("nopics", !S.help);
    b.classList.remove("show"); void b.offsetWidth; b.classList.add("show");
  }

  function clearGlow() { document.querySelectorAll(".item.glow").forEach((e) => e.classList.remove("glow")); }
  function showGlow() {
    document.querySelectorAll("#shelf .item").forEach((btn) => {
      const it = { toy: btn.dataset.toy, colour: btn.dataset.colour || undefined, size: btn.dataset.size || undefined };
      if (req.lines.some((l) => TS.itemMatches(it, l))) btn.classList.add("glow");
    });
  }

  async function give() {
    if (phase !== "order") return;
    const res = TS.checkBasket(req, basket);
    if (res === "empty") { wiggle($("#basket")); return line("empty"); }
    if (res !== "ok") {
      tries++;
      A.sfx.oops();
      custEl.className = "mood-hmm";
      wiggle(custEl.firstElementChild);
      setTimeout(() => { if (phase === "order") custEl.className = "mood-ok"; }, 1600);
      const id = { more: "wrong_more", less: "wrong_less", kind: "wrong_kind" }[res];
      if (tries >= 2) { showGlow(); return say([id, "hint"], TS.LINES[id] + " " + TS.LINES.hint); }
      return line(id);
    }
    // a happy customer
    phase = "paying";
    clearGlow();
    custEl.className = "mood-happy";
    A.sfx.yay();
    const target = { x: 260, y: 420, w: 50, h: 50 };
    const flights = [...document.querySelectorAll("#bItems .bitem")].map((el, i) =>
      wait(i * 90).then(() => { const from = rectIn(el); el.style.visibility = "hidden"; return flyClone(el.innerHTML, from, target, "", 520); }));
    const earned = Math.min(10, 2 + basket.length);
    const good = "good" + (1 + Math.floor(Math.random() * 4));
    const talk = line(good);
    await Promise.all(flights);
    basket = []; renderBasket();
    $("#bubble").classList.remove("show");
    await talk;
    for (let i = 1; i <= earned; i++) {
      A.sfx.coin();
      const c = flyClone(TS.coinSVG, { x: 330, y: 470, w: 40, h: 40 }, { x: 1112, y: 600, w: 40, h: 40 }, "coinfly", 420);
      const n = say(["n" + i], TS.NUM[i] + (i === earned ? " coins!" : ""));
      await c;
      S.coins++; renderJar(true);
      await Promise.race([n, wait(500)]);
    }
    S.served++;
    save();
    phase = "leaving";
    const cheapest = TS.TOYS.filter((t) => !S.owned.includes(t.id)).reduce((m, t) => Math.min(m, t.price), Infinity);
    const canBuy = S.coins >= cheapest;
    if (canBuy && !S.couldBuy) { S.couldBuy = true; save(); await line("can_buy"); }
    if (!canBuy) S.couldBuy = false;
    await leave();
    if (phase === "leaving") nextCustomer();
  }

  async function leave() {
    $("#doorPanel").classList.add("open");
    custEl.style.transition = "transform 1.3s ease-in, opacity .5s .9s";
    custEl.style.transform = "translateX(-215px)";
    custEl.style.opacity = "0";
    custEl.classList.add("walking", "back");
    await wait(1400);
    custEl.classList.remove("walking", "back");
    $("#doorPanel").classList.remove("open");
    await wait(500);
  }

  // ---------- menus ----------
  let modalOpen = null;
  function openModal(kind) {
    modalOpen = kind;
    const m = $("#modal");
    m.hidden = false;
    renderModal();
    m.querySelector(".panel").focus();
  }
  function closeModal() { $("#modal").hidden = true; modalOpen = null; }

  function coinTag(n) { return `<span class="ctag">${TS.coinSVG}<b>${n}</b></span>`; }

  function renderModal() {
    const p = $("#modal .panel");
    const head = (title) => `<div class="mhead"><h2>${title}</h2><span class="have">You have ${coinTag(S.coins)}</span>
      <button class="x" data-act="close" aria-label="Close">${TS.ICON.close}</button></div>`;
    if (modalOpen === "toys") {
      p.innerHTML = head("Toy catalogue") + `<div class="cards">${TS.TOYS.filter((t) => !t.starter).map((t) => {
        const own = S.owned.includes(t.id), rich = S.coins >= t.price;
        return `<div class="card${own ? " owned" : ""}">
          <div class="art">${TS.toySVG(t.id, t.kind === "colour" ? "blue" : null)}</div>
          <h3>${t.label}</h3><p class="new">New: ${TS.UNLOCK_TEXT[t.unlock]}</p>
          ${own ? `<p class="instock">${TS.ICON.star} In the shop</p>`
                : `<button class="buy${rich ? "" : " poor"}" data-buy="${t.id}">Buy ${coinTag(t.price)}</button>`}
        </div>`;
      }).join("")}</div>`;
    } else if (modalOpen === "deco") {
      p.innerHTML = head("Decorate the shop") + `<div class="cards decos">${TS.DECOS.map((d) => {
        const st = S.decos[d.id];
        return `<div class="card${st ? " owned" : ""}"><div class="art wide">${TS.decoPreview(d.id)}</div><h3>${d.name}</h3>
          ${st ? `<button class="toggle${st === "on" ? " is-on" : ""}" data-deco="${d.id}">${st === "on" ? "On" : "Off"}</button>`
               : `<button class="buy${S.coins >= d.price ? "" : " poor"}" data-deco="${d.id}">Buy ${coinTag(d.price)}</button>`}</div>`;
      }).join("")}</div>
      <h3 class="sub">Wallpaper</h3><div class="walls">${TS.WALLPAPERS.map((w) => {
        const has = S.walls.includes(w.id);
        return `<button class="wall${S.wall === w.id ? " sel" : ""}" data-wall="${w.id}" style="--b:${w.base}">
          <svg viewBox="0 0 90 60" aria-hidden="true"><rect width="90" height="60" fill="${w.base}"/><rect width="90" height="60" fill="url(#wp-${w.id})"/></svg>
          <span>${w.name}</span>${has ? "" : coinTag(w.price)}</button>`;
      }).join("")}</div>`;
    } else if (modalOpen === "menu") {
      p.innerHTML = head("Menu") + `<div class="opts">
        <button class="opt" data-act="help"><b>Picture help</b><span class="pill${S.help ? " is-on" : ""}">${S.help ? "On" : "Off"}</span><small>Show pictures of the toys in the speech bubble.</small></button>
        <button class="opt" data-act="sound"><b>Sound</b><span class="pill${S.sound ? " is-on" : ""}">${S.sound ? "On" : "Off"}</span><small>Narrator and sound effects.</small></button>
        <button class="opt" data-act="howto"><b>How to play</b><small>Hear the instructions again.</small></button>
        <button class="opt warn" data-act="reset"><b>Start over</b><small>Clears coins, toys and decorations on this device.</small></button>
        <details class="teacher"><summary>For teachers</summary>
          <p>Served ${S.served} customers. Toys in the shop: ${S.owned.length} of ${TS.TOYS.length}.
          Narration: ${A.hasClips() ? "recorded HeyGen voice" : "device voice (HeyGen clips not recorded yet)"}.</p>
          <button class="opt" data-act="unlock"><b>Unlock every toy</b><small>Adds all 10 extra toys and 30 coins for a demo.</small></button>
        </details></div>`;
    }
  }

  async function buyToy(id) {
    const t = TS.TOY[id];
    if (S.owned.includes(id)) return;
    if (S.coins < t.price) { A.sfx.oops(); wiggle(document.querySelector(`[data-buy="${id}"]`)); return line("not_enough"); }
    S.coins -= t.price;
    S.owned.push(id);
    const feature = t.kind === "colour" ? "colour" : t.kind === "size" ? "size" : "name";
    const second = t.unlock === "count5" ? "count" : t.unlock;
    S.queue = [{ force: feature, toy: id }, { force: second, toy: ["two", "three", "count"].includes(second) ? id : undefined }];
    S.featured = id; S.featuredLeft = 6;
    S.couldBuy = false;
    save();
    closeModal();
    renderShelves(id); renderJar();
    A.sfx.buy();
    await say(["u_" + id], TS.LINES["u_" + id]);
    if (S.owned.length === TS.TOYS.length) await line("all_toys");
    if (phase === "order") say(req.clips, req.text);
  }

  function decoClick(id) {
    const d = TS.DECOS.find((x) => x.id === id);
    const st = S.decos[id];
    if (st) { S.decos[id] = st === "on" ? "off" : "on"; A.sfx.pop(); }
    else if (S.coins >= d.price) { S.coins -= d.price; S.decos[id] = "on"; A.sfx.buy(); line("deco_bought"); }
    else { A.sfx.oops(); wiggle(document.querySelector(`[data-deco="${id}"]`)); line("not_enough"); return; }
    save(); renderDecor(); renderJar(); renderModal();
  }
  function wallClick(id) {
    const w = TS.WALLPAPERS.find((x) => x.id === id);
    if (!S.walls.includes(id)) {
      if (S.coins < w.price) { A.sfx.oops(); wiggle(document.querySelector(`[data-wall="${id}"]`)); line("not_enough"); return; }
      S.coins -= w.price; S.walls.push(id); A.sfx.buy(); line("deco_bought");
    } else A.sfx.pop();
    S.wall = id;
    save(); renderDecor(); renderJar(); renderModal();
  }

  let resetArmed = false;
  async function menuAct(act, btn) {
    if (act === "close") return closeModal();
    if (act === "help") { S.help = !S.help; save(); renderModal(); if (req && phase === "order") showBubble(); return; }
    if (act === "sound") { S.sound = !S.sound; A.setSound(S.sound); save(); return renderModal(); }
    if (act === "howto") { closeModal(); await say(["welcome"], TS.LINES.welcome); return line("give_tip"); }
    if (act === "unlock") {
      S.owned = TS.TOYS.map((t) => t.id); S.coins += 30; S.queue = []; save();
      renderShelves(); renderJar(); renderModal(); A.sfx.buy(); return;
    }
    if (act === "reset") {
      if (!resetArmed) { resetArmed = true; btn.querySelector("b").textContent = "Tap again to start over"; setTimeout(() => (resetArmed = false), 4000); return; }
      S = fresh(); save(); location.reload();
    }
  }

  // ---------- events ----------
  $("#shelf").addEventListener("click", (e) => {
    const item = e.target.closest(".item");
    if (item) return addToBasket(item);
    const locked = e.target.closest("[data-locked]");
    if (locked) { openModal("toys"); line("cat_open"); }
  });
  $("#bItems").addEventListener("click", (e) => {
    const b = e.target.closest(".bitem");
    if (!b || phase !== "order") return;
    basket.splice(+b.dataset.i, 1);
    A.sfx.unpop();
    renderBasket();
  });
  $("#give").addEventListener("click", give);
  $("#replay").addEventListener("click", () => { A.init(); say(lastSay.ids, lastSay.text); });
  $("#btnToys").addEventListener("click", () => { openModal("toys"); line("cat_open"); });
  $("#btnDeco").addEventListener("click", () => { openModal("deco"); line("deco_open"); });
  $("#btnMenu").addEventListener("click", () => openModal("menu"));
  $("#catBtn").addEventListener("click", () => { A.sfx.meow(); const c = document.querySelector("#deco-cat"); c.classList.add("awake"); setTimeout(() => c.classList.remove("awake"), 1500); });
  $("#modal").addEventListener("click", (e) => {
    if (e.target.id === "modal") return closeModal();
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.buy) return buyToy(b.dataset.buy);
    if (b.dataset.deco) return decoClick(b.dataset.deco);
    if (b.dataset.wall) return wallClick(b.dataset.wall);
    if (b.dataset.act) return menuAct(b.dataset.act, b);
  });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && modalOpen) closeModal(); });

  // ---------- start ----------
  $("#titleToys").innerHTML = ["teddy", "ball", "car", "duck", "drum"].map((id, i) => TS.toySVG(id, ["red", "blue", "yellow"][i % 3], "tt")).join("");
  $("#play").addEventListener("click", async () => {
    A.init();
    A.setSound(S.sound);
    $("#title").classList.add("gone");
    setTimeout(() => ($("#title").hidden = true), 600);
    if (!S.introDone) { S.introDone = true; save(); await say(["welcome"], TS.LINES.welcome); }
    nextCustomer();
  });

  TS.peek = () => ({ phase, req, basket: basket.slice() });   // for checking the game in the browser console
  renderShelves(); renderJar(); renderDecor();
  $("#sayText").textContent = "Tap Play to open the shop!";
})();
