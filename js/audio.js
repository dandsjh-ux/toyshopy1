// Narration and sound effects.
// Narration plays the recorded HeyGen clips listed in audio/manifest.js (window.TS_CLIPS).
// A request is a few clips played back to back. If any clip is missing,
// the device's own voice reads the whole sentence instead, so the game always talks.
window.TS = window.TS || {};

TS.audio = (function () {
  const clips = new Set(window.TS_CLIPS || []);
  const buffers = {}, loading = {};
  const viaFetch = location.protocol.startsWith("http");
  let ctx = null, sfxGain = null, voiceGain = null;
  let token = 0, sources = [], els = [], current = Promise.resolve();
  let soundOn = true;
  const listeners = [];

  function init() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) {
        ctx = new AC();
        sfxGain = ctx.createGain(); sfxGain.gain.value = 0.22; sfxGain.connect(ctx.destination);
        voiceGain = ctx.createGain(); voiceGain.gain.value = 1; voiceGain.connect(ctx.destination);
        if (viaFetch) clips.forEach((id) => load(id));
      }
    }
    if (ctx && ctx.state === "suspended") ctx.resume();
  }

  function load(id) {
    if (buffers[id]) return Promise.resolve(buffers[id]);
    if (!loading[id]) {
      loading[id] = fetch("audio/" + id + ".mp3")
        .then((r) => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
        .then((b) => new Promise((ok, bad) => ctx.decodeAudioData(b, ok, bad)))
        .then((buf) => (buffers[id] = buf))
        .catch(() => { clips.delete(id); return null; });
    }
    return loading[id];
  }

  function busy(on) { listeners.forEach((f) => f(on)); }

  function stop() {
    token++;
    sources.forEach((s) => { try { s.stop(); } catch (e) {} });
    sources = [];
    els.forEach((a) => a.pause());
    els = [];
    if (window.speechSynthesis) speechSynthesis.cancel();
    busy(false);
  }

  function playBuffers(bufs, my) {
    return new Promise((done) => {
      let t = ctx.currentTime + 0.04;
      bufs.forEach((b, i) => {
        const s = ctx.createBufferSource();
        s.buffer = b; s.connect(voiceGain); s.start(t);
        sources.push(s);
        t += b.duration + (i < bufs.length - 1 ? 0.03 : 0);
        if (i === bufs.length - 1) s.onended = () => { if (my === token) busy(false); done(); };
      });
    });
  }

  async function playEls(ids, my) {
    for (const id of ids) {
      if (my !== token) return;
      const a = new Audio("audio/" + id + ".mp3");
      els.push(a);
      await new Promise((done) => { a.onended = a.onerror = done; a.play().catch(done); });
    }
    if (my === token) busy(false);
  }

  let voice = null;
  function pickVoice() {
    if (voice || !window.speechSynthesis) return voice;
    const vs = speechSynthesis.getVoices();
    const want = [/en-GB.*(Libby|Sonia|Hazel|Female|Kate|Serena)/i, /Google UK English Female/i, /en-GB/i, /en[-_]/i];
    for (const re of want) { voice = vs.find((v) => re.test(v.name + " " + v.lang)); if (voice) break; }
    return voice;
  }
  if (window.speechSynthesis) speechSynthesis.onvoiceschanged = () => { voice = null; pickVoice(); };

  function speak(text, my) {
    return new Promise((done) => {
      if (!window.speechSynthesis || !text) { busy(false); return done(); }
      const u = new SpeechSynthesisUtterance(text.replace(/\.\.\./g, ""));
      const v = pickVoice();
      if (v) { u.voice = v; u.lang = v.lang; } else u.lang = "en-GB";
      u.rate = 0.92; u.pitch = 1.1;
      let finished = false;
      const end = () => { if (finished) return; finished = true; if (my === token) busy(false); done(); };
      u.onend = u.onerror = end;
      setTimeout(end, 900 + text.length * 70);
      speechSynthesis.speak(u);
    });
  }

  // Say a list of clip ids. text is shown on screen and used if a clip is missing.
  function say(ids, text) {
    stop();
    const my = token;
    if (!soundOn) return (current = Promise.resolve());
    busy(true);
    current = (async () => {
      if (ids.length && ids.every((id) => clips.has(id))) {
        if (viaFetch && ctx) {
          const bufs = await Promise.all(ids.map(load));
          if (my !== token) return;
          if (bufs.every(Boolean)) return playBuffers(bufs, my);
        } else return playEls(ids, my);
      }
      if (my === token) return speak(text, my);
    })();
    return current;
  }

  // ---------- sound effects ----------
  function tone(f, at, dur, type, vol, f2) {
    if (!ctx || !soundOn) return;
    const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + at;
    o.type = type || "sine";
    o.frequency.setValueAtTime(f, t);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol || 0.6, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(sfxGain);
    o.start(t); o.stop(t + dur + 0.05);
  }
  const sfx = {
    ding: () => { tone(1318, 0, 0.9, "sine", 0.5); tone(1046, 0.18, 1.1, "sine", 0.5); },
    pop: () => tone(420, 0, 0.12, "sine", 0.7, 900),
    unpop: () => tone(800, 0, 0.12, "sine", 0.6, 380),
    coin: () => { tone(1568, 0, 0.08, "square", 0.25); tone(2093, 0.07, 0.25, "square", 0.25); },
    yay: () => [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.09, 0.3, "triangle", 0.6)),
    oops: () => { tone(392, 0, 0.18, "triangle", 0.6); tone(311, 0.16, 0.3, "triangle", 0.6); },
    buy: () => [784, 988, 1175, 1568, 1976].forEach((f, i) => tone(f, i * 0.07, 0.35, "triangle", 0.5)),
    meow: () => { tone(700, 0, 0.35, "sawtooth", 0.15, 950); tone(950, 0.3, 0.25, "sawtooth", 0.12, 600); },
    step: () => tone(160, 0, 0.06, "sine", 0.3, 120),
  };

  return {
    init, say, stop, sfx,
    idle: () => current,
    hasClips: () => clips.size > 0,
    onBusy: (f) => listeners.push(f),
    setSound: (on) => { soundOn = on; if (!on) stop(); },
  };
})();
