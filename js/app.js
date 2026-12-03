/* =====================================================================
   It's All Politics: quiz engine
   Everything runs in the browser. Progress is saved to localStorage on
   this device only, so a refresh doesn't lose a student's explanations.
   ===================================================================== */
(() => {
  "use strict";

  const MIN_WHY = 40;                 // minimum characters for an explanation
  const STORE = "iap-quiz-v1";
  const CHAPTER_COLOURS = { nature: "#ff7eb0", state: "#1fb5a3", society: "#ffd23f", economy: "#9d84ff" };
  const MUSIC = {
    title: "assets/audio/music/haydn-lark-quartet.mp3",
    quiz: "assets/audio/music/bach-goldberg-aria.mp3"
  };

  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const chapterOf = (q) => CHAPTERS.find((c) => c.id === q.chapter);
  const thinkerById = {};
  const figureById = {};
  for (const [key, ide] of Object.entries(IDEOLOGIES)) {
    ide.key = key;
    ide.thinkers.forEach((t) => (thinkerById[t.id] = { ...t, core: key }));
    ide.figures.forEach((f) => (figureById[f.id] = { ...f, core: key }));
  }

  /* ---------------- state ---------------- */
  let state = load() || fresh();
  function fresh() { return { name: "", index: 0, answers: {}, order: {}, finished: false }; }
  function load() { try { return JSON.parse(localStorage.getItem(STORE)); } catch { return null; } }
  function save() { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch { /* private mode */ } }

  /* ---------------- screens ---------------- */
  function show(id) {
    document.querySelectorAll(".screen").forEach((s) => s.classList.toggle("active", s.id === id));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ---------------- sound ---------------- */
  const music = $("#music");
  let soundOn = localStorage.getItem("iap-sound") !== "off";
  let ctx = null;
  let currentTrack = "";
  const soundBtn = $("#soundBtn");
  soundBtn.setAttribute("aria-pressed", soundOn);
  soundBtn.addEventListener("click", () => {
    soundOn = !soundOn;
    localStorage.setItem("iap-sound", soundOn ? "on" : "off");
    soundBtn.setAttribute("aria-pressed", soundOn);
    if (soundOn) { const t = currentTrack; currentTrack = ""; playMusic(t); blip(660); }
    else music.pause();
  });

  function playMusic(src, { loop = true, volume = 0.35 } = {}) {
    if (!src || src === currentTrack) return;
    currentTrack = src;
    if (!soundOn) return;
    fade(music.volume, 0, 350, () => {
      music.src = src;
      music.loop = loop;
      music.volume = 0;
      music.play().then(() => fade(0, volume, 700)).catch(() => {});
    });
  }
  function fade(from, to, ms, done) {
    if (music.paused || !music.src) { music.volume = to; done && done(); return; }
    const start = performance.now();
    const step = (t) => {
      const k = Math.min(1, (t - start) / ms);
      music.volume = Math.max(0, Math.min(1, from + (to - from) * k));
      k < 1 ? requestAnimationFrame(step) : done && done();
    };
    requestAnimationFrame(step);
  }
  music.addEventListener("error", () => { /* missing file: carry on silently */ });

  // Synthesised sound effects (Web Audio, no files needed)
  function audio() {
    if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; } }
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }
  function tone(freq, start, dur, type = "triangle", vol = 0.15) {
    const a = audio(); if (!a || !soundOn) return;
    const o = a.createOscillator(), g = a.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0, a.currentTime + start);
    g.gain.linearRampToValueAtTime(vol, a.currentTime + start + 0.01);
    g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + start + dur);
    o.connect(g).connect(a.destination);
    o.start(a.currentTime + start); o.stop(a.currentTime + start + dur + 0.05);
  }
  const blip = (f = 520) => tone(f, 0, 0.12, "sine", 0.12);
  const pick = () => { tone(523, 0, 0.1); tone(784, 0.07, 0.16); };
  const chime = () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.09, 0.5, "sine", 0.1));
  const gavel = () => { tone(140, 0, 0.12, "square", 0.12); tone(110, 0.16, 0.14, "square", 0.12); };
  function fanfare() {
    const a = audio(); if (!a || !soundOn) return;
    for (let i = 0; i < 16; i++) tone(90 + Math.random() * 30, i * 0.06, 0.07, "square", 0.05); // drumroll
    [[523, 1.0], [659, 1.12], [784, 1.24], [1047, 1.4]].forEach(([f, t]) => { tone(f, t, 0.7, "sawtooth", 0.06); tone(f / 2, t, 0.7, "triangle", 0.08); });
  }

  /* ---------------- title ---------------- */
  const nameInput = $("#nameInput");
  const resumeBtn = $("#resumeBtn");
  function showTitle() {
    show("screen-title");
    nameInput.value = state.name || "";
    resumeBtn.hidden = !(Object.keys(state.answers).length && !state.finished);
    if (state.finished) resumeBtn.hidden = true;
  }
  $("#startForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = nameInput.value.trim();
    state = fresh();
    state.name = name;
    save();
    audio(); chime();
    playMusic(MUSIC.quiz);
    showChapter(0);
  });
  resumeBtn.addEventListener("click", () => {
    audio(); blip();
    playMusic(MUSIC.quiz);
    showQuestion(Math.min(state.index, QUESTIONS.length - 1));
  });
  $("#homeBtn").addEventListener("click", () => { playMusic(MUSIC.title); showTitle(); });
  // First interaction anywhere starts the title music (browsers block autoplay)
  const kick = () => { if (!currentTrack) playMusic(MUSIC.title); document.removeEventListener("pointerdown", kick); };
  document.addEventListener("pointerdown", kick);

  /* ---------------- chapter card ---------------- */
  function showChapter(qIndex) {
    const ch = chapterOf(QUESTIONS[qIndex]);
    $("#chapterNum").textContent = `Chapter ${ch.number} of ${CHAPTERS.length}`;
    $("#chapterTitle").textContent = ch.title;
    $("#chapterTags").innerHTML = ch.tags.map((t) => `<li>${esc(t)}</li>`).join("");
    $("#chapterBlurb").textContent = ch.blurb;
    $("#chapterImg").src = ch.image;
    $("#chapterImg").alt = ch.caption;
    $("#chapterCaption").textContent = ch.caption;
    $("#chapterGo").onclick = () => { blip(); showQuestion(qIndex); };
    show("screen-chapter");
    chime();
  }

  /* ---------------- question ---------------- */
  const whyBox = $("#whyBox");
  const nextBtn = $("#nextBtn");
  const backBtn = $("#backBtn");

  function shuffled(q) {
    if (!state.order[q.id]) {
      const ids = q.options.map((o) => o.id);
      for (let i = ids.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [ids[i], ids[j]] = [ids[j], ids[i]]; }
      state.order[q.id] = ids;
      save();
    }
    return state.order[q.id].map((id) => q.options.find((o) => o.id === id)).filter(Boolean);
  }

  function showQuestion(i) {
    state.index = i; save();
    const q = QUESTIONS[i];
    const ch = chapterOf(q);
    const ans = state.answers[q.id] || {};

    $("#progress").innerHTML = QUESTIONS.map((qq, k) => {
      const cls = k < i ? "done" : k === i ? "now" : "";
      return `<span class="${cls}" style="--seg:${CHAPTER_COLOURS[qq.chapter]}"></span>`;
    }).join("");
    $("#qCount").textContent = `Question ${i + 1} of ${QUESTIONS.length}`;
    $("#qChapter").textContent = ch.title;
    $("#qText").textContent = q.text;

    const letters = "ABCDEF";
    const opts = shuffled(q);
    $("#options").innerHTML = `<legend class="sr-only">Choose one answer</legend>` + opts.map((o, k) => `
      <label class="opt${ans.opt === o.id ? " selected" : ""}">
        <input type="radio" name="opt" value="${o.id}" ${ans.opt === o.id ? "checked" : ""}>
        <span class="letter" aria-hidden="true">${letters[k]}</span>
        <span class="otext">${esc(o.text)}</span>
      </label>`).join("");

    $("#terms").innerHTML = q.terms.map((t) => `<button type="button" class="term" data-term="${esc(t)}">${esc(t)}</button>`).join("");
    whyBox.value = ans.why || "";
    updateWhy();

    backBtn.style.visibility = i === 0 ? "hidden" : "visible";
    nextBtn.textContent = i === QUESTIONS.length - 1 ? "Reveal my ideology! 🎉" : "Next →";
    show("screen-question");
  }

  $("#options").addEventListener("change", (e) => {
    if (e.target.name !== "opt") return;
    const q = QUESTIONS[state.index];
    state.answers[q.id] = { ...(state.answers[q.id] || {}), opt: e.target.value };
    save();
    document.querySelectorAll(".opt").forEach((l) => l.classList.toggle("selected", l.contains(e.target)));
    pick();
    updateWhy();
  });

  $("#terms").addEventListener("click", (e) => {
    const t = e.target.closest(".term"); if (!t) return;
    const term = t.dataset.term;
    const v = whyBox.value;
    whyBox.value = v + (v && !/\s$/.test(v) ? " " : "") + term + " ";
    whyBox.focus();
    blip(780);
    whyBox.dispatchEvent(new Event("input"));
  });

  whyBox.addEventListener("input", () => {
    const q = QUESTIONS[state.index];
    state.answers[q.id] = { ...(state.answers[q.id] || {}), why: whyBox.value };
    save();
    updateWhy();
  });

  function updateWhy() {
    const q = QUESTIONS[state.index];
    const ans = state.answers[q.id] || {};
    const len = (ans.why || "").trim().length;
    const meter = $("#whyMeter");
    const lower = (ans.why || "").toLowerCase();
    document.querySelectorAll(".term").forEach((b) => b.classList.toggle("used", lower.includes(b.dataset.term.toLowerCase())));
    if (!ans.opt) { meter.textContent = "Pick an answer first, then explain it."; meter.className = "why-meter"; }
    else if (len < MIN_WHY) { meter.textContent = `Keep going: ${MIN_WHY - len} more character${MIN_WHY - len === 1 ? "" : "s"} needed.`; meter.className = "why-meter"; }
    else {
      const used = q.terms.filter((t) => lower.includes(t.toLowerCase())).length;
      meter.textContent = used ? `Great reasoning, and you used ${used} power word${used > 1 ? "s" : ""}! ⭐` : "Nice reasoning! Can you add a power word? ⭐";
      meter.className = "why-meter ok";
    }
    nextBtn.disabled = !(ans.opt && len >= MIN_WHY);
  }

  nextBtn.addEventListener("click", () => {
    const i = state.index;
    if (i === QUESTIONS.length - 1) { gavel(); finish(); return; }
    blip(620);
    const next = i + 1;
    if (QUESTIONS[next].chapter !== QUESTIONS[i].chapter) showChapter(next);
    else showQuestion(next);
  });
  backBtn.addEventListener("click", () => { blip(440); if (state.index > 0) showQuestion(state.index - 1); });

  /* ---------------- scoring ---------------- */
  function score() {
    const strands = Object.fromEntries(STRAND_ORDER.map((s) => [s, 0]));
    for (const q of QUESTIONS) {
      const a = state.answers[q.id]; if (!a) continue;
      const o = q.options.find((x) => x.id === a.opt); if (!o) continue;
      for (const [k, v] of Object.entries(o.scores)) strands[k] += v;
    }
    const cores = { conservatism: 0, liberalism: 0, socialism: 0 };
    for (const s of STRAND_ORDER) cores[STRANDS[s].core] += strands[s];
    const total = Object.values(cores).reduce((a, b) => a + b, 0) || 1;

    // Largest-remainder rounding so the three percentages add up to 100
    const raw = Object.entries(cores).map(([k, v]) => ({ k, exact: (v / total) * 100 }));
    raw.forEach((r) => (r.pct = Math.floor(r.exact)));
    let left = 100 - raw.reduce((a, r) => a + r.pct, 0);
    [...raw].sort((a, b) => (b.exact - b.pct) - (a.exact - a.pct)).forEach((r) => { if (left > 0) { r.pct++; left--; } });
    const pct = Object.fromEntries(raw.map((r) => [r.k, r.pct]));

    const ranked = Object.keys(cores).sort((a, b) => cores[b] - cores[a] || bestStrand(b) - bestStrand(a));
    function bestStrand(core) { return Math.max(...STRAND_ORDER.filter((s) => STRANDS[s].core === core).map((s) => strands[s])); }
    const top = ranked[0];
    const strand = STRAND_ORDER.filter((s) => STRANDS[s].core === top).sort((a, b) => strands[b] - strands[a])[0];
    const runnerUp = ranked[1];
    const runnerStrand = STRAND_ORDER.filter((s) => STRANDS[s].core === runnerUp).sort((a, b) => strands[b] - strands[a])[0];
    return { strands, cores, pct, top, strand, runnerUp, runnerStrand, torn: pct[top] - pct[runnerUp] <= 5 };
  }

  /* ---------------- results ---------------- */
  function finish() {
    state.finished = true; save();
    show("screen-counting");
    fade(music.volume, 0, 600, () => music.pause());
    currentTrack = "";
    setTimeout(() => { fanfare(); renderResults(); }, 2300);
  }

  function personCard(p, matched) {
    const imgs = (Array.isArray(p.img) ? p.img : [p.img]).map((i) => `<img class="face" src="${IMG}${i}.jpg" alt="" loading="lazy">`).join("");
    return `<article class="person" style="--c:${IDEOLOGIES[p.core].colour}">
      ${matched ? `<span class="match">your match!</span>` : ""}
      <div class="faces">${imgs}</div>
      <h3>${esc(p.name)}</h3>
      <p class="dates">${esc(p.dates || p.role)}</p>
      <p>${esc(p.idea || p.note)}</p>
    </article>`;
  }

  function orderedPeople(list, featured, lookup) {
    const first = featured.map((id) => lookup[id]).filter((p) => p && list.some((x) => x.id === p.id));
    const rest = list.map((x) => lookup[x.id]).filter((p) => !featured.includes(p.id));
    return { first, all: [...first, ...rest] };
  }

  function renderResults() {
    const r = score();
    const ide = IDEOLOGIES[r.top];
    const st = STRANDS[r.strand];
    const runner = IDEOLOGIES[r.runnerUp];
    const name = state.name ? esc(state.name) + ", you" : "You";
    const initial = ide.name[0];

    const th = orderedPeople(ide.thinkers, st.featured, thinkerById);
    const fg = orderedPeople(ide.figures, st.figures, figureById);

    const runnerLine = r.torn
      ? `You're torn! ${runner.name} is only ${r.pct[r.top] - r.pct[r.runnerUp]} percentage point${r.pct[r.top] - r.pct[r.runnerUp] === 1 ? "" : "s"} behind, with strong <b>${esc(STRANDS[r.runnerStrand].name)}</b> leanings.`
      : `Runner-up: <b>${runner.name}</b> (${r.pct[r.runnerUp]}%), leaning <b>${esc(STRANDS[r.runnerStrand].name)}</b>.`;

    const maxStrand = Math.max(1, ...Object.values(r.strands));
    const strandMix = STRAND_ORDER.filter((s) => r.strands[s] > 0).sort((a, b) => r.strands[b] - r.strands[a]).map((s) =>
      `<span class="strand-chip" style="--c:${IDEOLOGIES[STRANDS[s].core].colour};--amt:${Math.round(15 + 55 * r.strands[s] / maxStrand)}%">${esc(STRANDS[s].name)}: ${r.strands[s]}</span>`).join("");

    const review = QUESTIONS.map((q) => {
      const a = state.answers[q.id] || {};
      const o = q.options.find((x) => x.id === a.opt);
      if (!o) return "";
      const topStrand = Object.entries(o.scores).sort((x, y) => y[1] - x[1])[0][0];
      const core = IDEOLOGIES[STRANDS[topStrand].core];
      return `<li>
        <p class="rq">${esc(q.text)}</p>
        <p class="ra">“${esc(o.text)}”</p>
        <span class="tag" style="--c:${core.colour}">${esc(STRANDS[topStrand].name)}</span>
        <span class="echo">Sounds like: ${esc(o.echo)}</span>
        <p class="rwhy">${esc(a.why || "")}</p>
      </li>`;
    }).join("");

    const others = Object.values(IDEOLOGIES).filter((x) => x.key !== r.top).map((o) => `
      <details class="other" style="--soft:${o.soft}">
        <summary style="color:${o.colour}">Meet ${o.name} (${r.pct[o.key]}% of you)</summary>
        <div class="inner">
          <p>${esc(o.summary)}</p>
          <div class="people">${o.thinkers.map((t) => personCard(thinkerById[t.id], false)).join("")}</div>
        </div>
      </details>`).join("");

    $("#results").innerHTML = `
      <div class="res-hero" style="--c:${ide.colour};--soft:${ide.soft}">
        <div class="rosette" aria-hidden="true">
          <div class="tail l"></div><div class="tail r"></div>
          <div class="pleats"></div>
          <div class="centre"><div>${r.pct[r.top]}%<small>${esc(ide.name.toUpperCase())}</small></div></div>
        </div>
        <div>
          <p class="you-are">${name} are mostly…</p>
          <h1>${esc(ide.name)}!</h1>
          <span class="strand-name">${esc(st.name)}</span>
          <p>${esc(st.blurb)}</p>
          <p class="runner">${runnerLine}</p>
        </div>
      </div>

      <section class="section">
        <h2>Your ideology mix <span class="hand">the final count</span></h2>
        <div class="card">
          <div class="bars">
            ${Object.values(IDEOLOGIES).map((o) => `
              <div class="bar-row" style="--c:${o.colour}">
                <span class="bar-label">${o.name}</span>
                <div class="bar-track"><div class="bar-fill" data-w="${r.pct[o.key]}"></div></div>
                <span class="bar-pct">${r.pct[o.key]}%</span>
              </div>`).join("")}
          </div>
          <div class="strand-mix">${strandMix}</div>
          <p class="note">Strand points show which tradition inside each ideology your answers matched. Remember that the New Right borrows heavily from classical liberalism, so those two often score together!</p>
        </div>
      </section>

      <section class="section two-col">
        <div>
          <h2 style="color:${ide.colour}">${esc(ide.name)} in a nutshell</h2>
          <p class="sticker" style="background:${ide.soft}">${esc(ide.tagline)}</p>
          <p>${esc(ide.summary)}</p>
        </div>
        <figure class="polaroid tilt-r">
          <img src="${ide.art}" alt="${esc(ide.artCaption)}">
          <figcaption class="hand">${esc(ide.artCaption)}</figcaption>
        </figure>
      </section>

      <section class="section">
        <h2>Your key thinkers <span class="hand">the Edexcel five</span></h2>
        <div class="people">${th.all.map((p) => personCard(p, th.first.includes(p))).join("")}</div>
      </section>

      <section class="section">
        <h2>Key figures <span class="hand">who put it into practice</span></h2>
        <div class="people">${fg.all.map((p) => personCard(p, fg.first.includes(p))).join("")}</div>
      </section>

      <section class="section">
        <h2>Your reasoning <span class="hand">read it back, check your key terms</span></h2>
        <ol class="review">${review}</ol>
      </section>

      <section class="section">
        <div class="card exam">
          <p class="label">Exam practice ✏️</p>
          <p>${esc(ide.exam)}</p>
        </div>
      </section>

      <section class="section">
        <h2>The other ideologies</h2>
        ${others}
      </section>

      <div class="actions">
        <button class="btn btn-go" id="printBtn" type="button">🖨️ Print / save as PDF</button>
        <button class="btn" id="copyBtn" type="button">📋 Copy my results</button>
        <button class="btn btn-ghost" id="againBtn" type="button">↺ Play again</button>
      </div>
      <p class="print-only">${esc(state.name || "Student")} • It's All Politics quiz • ${new Date().toLocaleDateString("en-GB")}</p>
    `;

    show("screen-results");
    requestAnimationFrame(() => setTimeout(() => {
      document.querySelectorAll(".bar-fill").forEach((b) => (b.style.width = b.dataset.w + "%"));
    }, 300));
    confetti([ide.colour, "#ffd23f", "#ff7eb0", "#1fb5a3", "#ffffff"]);
    playMusic(ide.music, { loop: false, volume: 0.45 });

    $("#printBtn").onclick = () => window.print();
    $("#againBtn").onclick = () => { state = fresh(); save(); playMusic(MUSIC.title); showTitle(); };
    $("#copyBtn").onclick = () => copyResults(r);
  }

  function copyResults(r) {
    const lines = [
      `It's All Politics: ideology quiz results${state.name ? " for " + state.name : ""}`,
      `Result: ${IDEOLOGIES[r.top].name} (${STRANDS[r.strand].name})`,
      ...Object.values(IDEOLOGIES).map((o) => `  ${o.name}: ${r.pct[o.key]}%`),
      "",
      ...QUESTIONS.map((q, i) => {
        const a = state.answers[q.id] || {};
        const o = q.options.find((x) => x.id === a.opt);
        return `${i + 1}. ${q.text}\n   Answer: ${o ? o.text : "-"}\n   Why: ${(a.why || "").trim()}`;
      })
    ].join("\n");
    const done = () => toast("Copied! Paste it into Google Classroom or Teams.");
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(lines).then(done, () => fallbackCopy(lines, done));
    else fallbackCopy(lines, done);
  }
  function fallbackCopy(text, done) {
    const t = document.createElement("textarea");
    t.value = text; document.body.appendChild(t); t.select();
    try { document.execCommand("copy"); done(); } catch { toast("Couldn't copy. Try Print / save as PDF instead."); }
    t.remove();
  }
  function toast(msg) {
    let el = $(".toast");
    if (!el) { el = document.createElement("div"); el.className = "toast"; el.setAttribute("role", "status"); document.body.appendChild(el); }
    el.textContent = msg;
    requestAnimationFrame(() => el.classList.add("show"));
    setTimeout(() => el.classList.remove("show"), 2600);
  }

  /* ---------------- confetti ---------------- */
  function confetti(colours) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const c = $("#confetti"), g = c.getContext("2d");
    const W = (c.width = innerWidth), H = (c.height = innerHeight);
    const bits = Array.from({ length: 160 }, () => ({
      x: W / 2 + (Math.random() - 0.5) * W * 0.3, y: H * 0.35,
      vx: (Math.random() - 0.5) * 16, vy: -Math.random() * 16 - 4,
      r: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.3,
      w: 8 + Math.random() * 8, h: 5 + Math.random() * 6,
      col: colours[Math.floor(Math.random() * colours.length)]
    }));
    const end = performance.now() + 3500;
    (function frame(t) {
      g.clearRect(0, 0, W, H);
      for (const b of bits) {
        b.vy += 0.35; b.vx *= 0.99; b.x += b.vx; b.y += b.vy; b.r += b.vr;
        g.save(); g.translate(b.x, b.y); g.rotate(b.r); g.fillStyle = b.col;
        g.fillRect(-b.w / 2, -b.h / 2, b.w, b.h); g.strokeStyle = "#1c2340"; g.lineWidth = 1; g.strokeRect(-b.w / 2, -b.h / 2, b.w, b.h);
        g.restore();
      }
      if (t < end) requestAnimationFrame(frame); else g.clearRect(0, 0, W, H);
    })(performance.now());
  }

  /* ---------------- boot ---------------- */
  if (state.finished && Object.keys(state.answers).length === QUESTIONS.length) renderResults();
  else showTitle();
})();
