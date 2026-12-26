const $ = (q) => document.querySelector(q),
  $$ = (q) => [...document.querySelectorAll(q)],
  main = $("main"),
  pics = $$(".photo");
const scenes = [
  [
    "First Light",
    "Dawn",
    "Valley at dawn",
    "Birdsong and a light breeze",
    "M3 18h18M6 21h12M6 15a6 6 0 0 1 12 0M12 3v3M4 7l2 2M20 7l-2 2M2 14h1M21 14h1",
  ],
  [
    "Tidal Flow",
    "Tide",
    "Ocean swells",
    "Surf and sea breeze",
    "M2 6q3-3 6 0t6 0t8 0M2 12q3-3 6 0t6 0t8 0M2 18q3-3 6 0t6 0t8 0",
  ],
  [
    "Blue Hour",
    "Dusk",
    "Mountain dusk",
    "A breeze and crickets",
    "M2 19 9.5 5l7.4 14ZM13.5 12.5 16.5 8 23 19h-6M6.2 11.5 9 13l2.3-2.3 2 1.5",
  ],
  [
    "Rainfall",
    "Forest",
    "Rain in the forest",
    "Drizzle on leaves",
    "M5 15a4.5 4.5 0 0 1 .9-8.9A6 6 0 0 1 17 7a4 4 0 0 1 2 7.7M9 14l-2 5M14 14l-3 8M18 17l-1 3",
  ],
  ["Starfall", "Stars", "Starry sky", "Chimes and a low hum", "M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11ZM17 3v6M14 6h6"],
];
let index = 2,
  running = false,
  timerID,
  endTime = 0,
  duration = 0,
  alertID,
  lastVolume = 40;
const label = (el, t) => {
  el.title = t;
  el.setAttribute("aria-label", t);
};
function notify(t) {
  clearTimeout(alertID);
  $("#toast").textContent = t;
  alertID = setTimeout(() => ($("#toast").textContent = ""), 3100);
}
const cards = scenes.map((s, i) => {
  const b = document.createElement("button");
  b.className = "scene";
  b.innerHTML =
    '<span class="thumb"><span class="wave" aria-hidden="true"><b></b><b></b><b></b><b></b><b></b></span></span><span class="label">' +
    s[1] +
    "</span>";
  const pic = pics[i].cloneNode(false);
  pic.className = "";
  b.firstChild.prepend(pic);
  b.onclick = () => change(i);
  $(".scenes").append(b);
  return b;
});
const hero = $(".hero"),
  bar = $(".controls"),
  peek = $("#peek"),
  meter = $("#meter");
const pen = meter.getContext("2d"),
  samples = new Float32Array(1024);
let drag = null,
  frame = 0,
  analyser,
  lastSample = 0;
const wrap = (i) => (i + scenes.length) % scenes.length;
const still = () => document.body.classList.contains("still");
function change(i, init = false) {
  if (drag) finishSwipe(false);
  i = wrap(i);
  if (i === index && !init) return;
  pics.forEach((img, n) => img.classList.toggle("previous", !init && n === index));
  cards[index].querySelectorAll(".wave b").forEach((b) => (b.style.transform = ""));
  index = i;
  main.dataset.i = i;
  const s = scenes[i];
  pics.forEach((img, n) => {
    img.classList.toggle("on", i === n);
    cards[n].setAttribute("aria-pressed", i === n);
  });
  $("h1").textContent = s[0];
  $("#description").innerHTML =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' +
    s[4] +
    '"/></svg>' +
    s[2] +
    " <span>·</span> " +
    s[3];
  if (!init) {
    const title = $(".title");
    title.style.animation = "none";
    void title.offsetWidth;
    title.style.animation = "rise .58s var(--ease)";
  }
  if (running) mix();
}
change(2, true);
$("#prev").onclick = () => change(index - 1);
$("#next").onclick = () => change(index + 1);
// Preview without changing selection, playback or the live announcement.
hero.onpointerdown = (e) => {
  if (!e.isPrimary || e.button !== 0 || e.target.closest(".controls") || drag) return;
  drag = {
    id: e.pointerId,
    x: e.clientX,
    y: e.clientY,
    delta: 0,
    threshold: Math.min(104, hero.clientWidth * 0.19),
  };
  hero.setPointerCapture(e.pointerId);
};
hero.onpointermove = (e) => {
  if (!drag || e.pointerId !== drag.id) return;
  const dx = e.clientX - drag.x,
    dy = e.clientY - drag.y;
  if (!drag.active) {
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 7) return;
    if (Math.abs(dx) < Math.abs(dy)) {
      finishSwipe(false);
      return;
    }
    hero.classList.add("drag");
    drag.active = true;
  }
  drag.delta = dx;
  const next = wrap(index + (dx < 0 ? 1 : -1)),
    progress = Math.min(1, Math.abs(dx) / drag.threshold);
  hero.style.setProperty("--pull", Math.sign(dx) * Math.min(Math.abs(dx) * 0.48, 65) + "px");
  main.style.setProperty("--reveal", progress * 0.62);
  pics.forEach((p, n) => p.classList.toggle("preview", !still() && n === next));
  peek.hidden = false;
  peek.textContent = (dx < 0 ? "← " : "→ ") + scenes[next][1] + (progress >= 1 ? " · Release to switch" : "");
};
function finishSwipe(commit) {
  if (!drag) return;
  const { id, delta, threshold } = drag;
  drag = null;
  if (hero.hasPointerCapture(id)) hero.releasePointerCapture(id);
  hero.classList.remove("drag");
  hero.style.removeProperty("--pull");
  peek.hidden = true;
  pics.forEach((p) => p.classList.remove("preview"));
  if (commit && Math.abs(delta) >= threshold) change(index - Math.sign(delta));
}
hero.onpointerup = (e) => {
  if (drag?.id !== e.pointerId) return;
  drag.delta = e.clientX - drag.x;
  const bounds = hero.getBoundingClientRect();
  finishSwipe(drag.active && e.clientY >= bounds.top && e.clientY <= bounds.bottom);
};
hero.onpointercancel = hero.onlostpointercapture = (e) => {
  if (drag?.id === e.pointerId) finishSwipe(false);
};
window.addEventListener("blur", () => finishSwipe(false));
bar.onpointermove = (e) => {
  if (still() || e.pointerType !== "mouse" || document.body.classList.contains("opaque")) return;
  const rect = bar.getBoundingClientRect();
  bar.style.setProperty("--shine", e.clientX - rect.left + "px");
};
function segment(q, initial, fn) {
  const group = $$(q + " button"),
    choose = (n) => {
      group.forEach((b, i) => b.setAttribute("aria-pressed", n === i));
      fn(n);
    };
  group.forEach((b, i) => (b.onclick = () => choose(i)));
  choose(initial ? 1 : 0);
}
segment("#theme", matchMedia("(prefers-color-scheme: dark)").matches, (n) =>
  document.body.classList.toggle("dark", !!n),
);
segment("#material", matchMedia("(prefers-reduced-transparency: reduce)").matches, (n) =>
  document.body.classList.toggle("opaque", !!n),
);
segment("#size", false, (n) => document.documentElement.style.setProperty("--scale", n ? "1.16" : "1"));
function reduce(v) {
  document.body.classList.toggle("still", v);
  $("#reduce").setAttribute("aria-checked", v);
  syncMeter();
}
const mq = matchMedia("(prefers-reduced-motion: reduce)");
reduce(mq.matches);
mq.onchange = () => reduce(mq.matches);
$("#reduce").onclick = () => reduce(!document.body.classList.contains("still"));
$("#prefs").onclick = () => $("#settings").showModal();
$("#timer").onclick = () => $("#times").showModal();
for (const d of $$("dialog")) {
  // Only the header can drag the sheet. Keep scrolling, controls and focus independent.
  const head = d.querySelector(".heading");
  let pull = null;
  head.onpointerdown = (e) => {
    if (
      e.button !== 0 ||
      !e.isPrimary ||
      e.target.closest("button") ||
      !matchMedia("(max-width:660px)").matches
    )
      return;
    pull = { id: e.pointerId, y: e.clientY };
    head.setPointerCapture(e.pointerId);
  };
  head.onpointermove = (e) => {
    if (pull?.id !== e.pointerId || still()) return;
    d.style.translate = "0 " + Math.max(0, e.clientY - pull.y) + "px";
  };
  const reset = () => {
    pull = null;
    d.style.translate = "";
  };
  head.onpointerup = (e) => {
    if (pull?.id !== e.pointerId) return;
    const dismiss = e.clientY - pull.y > 76;
    reset();
    if (dismiss) d.close();
  };
  head.onpointercancel = head.onlostpointercapture = d.onclose = reset;
  d.querySelector(".dismiss").onclick = () => d.close();
  d.onclick = (e) => {
    if (e.target === d) {
      const r = d.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close();
    }
  };
}
$("#full").hidden = !document.fullscreenEnabled;
$("#full").onclick = async () => {
  try {
    await (document.fullscreenElement
      ? document.exitFullscreen()
      : document.documentElement.requestFullscreen());
  } catch {
    notify("Full screen is unavailable.");
  }
};
document.onfullscreenchange = () => {
  label($("#full"), document.fullscreenElement ? "Exit full screen" : "Full screen");
  $("#full use").setAttribute("href", document.fullscreenElement ? "#close" : "#expand");
};
const pop = $("#volumePanel"),
  level = $("#level");
function volumeOpen(open) {
  pop.hidden = !open;
  $("#volume").setAttribute("aria-expanded", open);
  if (open) level.focus();
}
$("#volume").onclick = () => volumeOpen(pop.hidden);
document.addEventListener("click", (e) => {
  if (!e.target.closest("#volume,#volumePanel")) volumeOpen(false);
});
document.onkeydown = (e) => {
  if ($("dialog[open]")) return;
  if (e.key === "Escape" && drag) {
    finishSwipe(false);
    return;
  }
  if (e.key === "Escape" && !pop.hidden) {
    volumeOpen(false);
    $("#volume").focus();
    return;
  }
  if (e.target === level || e.ctrlKey || e.altKey || e.metaKey) return;
  if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
    e.preventDefault();
    change(index + (e.key === "ArrowLeft" ? -1 : 1));
    if (e.target.closest(".scene")) cards[index].focus();
  }
  if (e.code === "Space" && !e.target.closest("button,a")) {
    e.preventDefault();
    if (!e.repeat) $("#play").click();
  }
};
function volume() {
  const val = +level.value;
  if (val) lastVolume = val;
  label($("#mute"), val ? "Mute" : "Unmute");
  $$("#volume use,#mute use").forEach((el) => el.setAttribute("href", val ? "#speaker" : "#quiet"));
  level.setAttribute("aria-valuetext", val + "%");
  $("#percent").textContent = val + "%";
  if (ctx) master.gain.setTargetAtTime(val / 100, ctx.currentTime, 0.05);
}
level.oninput = volume;
$("#mute").onclick = () => {
  level.value = +level.value ? 0 : lastVolume;
  volume();
};
// Generate a stereo noise bed and local, softly enveloped calls. Only active voices run.
let ctx, master, noise, voice, callID, suspendID;
function initAudio() {
  ctx = new AudioContext();
  master = ctx.createGain();
  master.connect(ctx.destination);
  volume();
  analyser = ctx.createAnalyser();
  analyser.fftSize = samples.length;
  master.connect(analyser);
  noise = ctx.createBuffer(2, ctx.sampleRate * 9, ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const data = noise.getChannelData(c);
    for (let k = 0; k < data.length; k++) data[k] = Math.random() * 2 - 1;
  }
}
function fade() {
  clearTimeout(callID);
  if (!voice) return;
  const v = voice;
  voice = null;
  v.out.gain.setTargetAtTime(0, ctx.currentTime, 0.14);
  for (const n of v.nodes) n.stop(ctx.currentTime + 0.88);
  setTimeout(() => v.out.disconnect(), 930);
}
function mix() {
  fade();
  const i = index,
    t = ctx.currentTime,
    out = ctx.createGain();
  out.gain.value = 0;
  out.connect(master);
  out.gain.setTargetAtTime(1, t, 0.31);
  const nodes = [];
  voice = { out, nodes };
  function bed(cut, gain, rate, q) {
    const src = ctx.createBufferSource(),
      filter = ctx.createBiquadFilter(),
      amp = ctx.createGain(),
      lfo = ctx.createOscillator(),
      amount = ctx.createGain();
    src.buffer = noise;
    src.loop = true;
    filter.type = "lowpass";
    filter.frequency.value = cut;
    filter.Q.value = q;
    amp.gain.value = gain;
    lfo.frequency.value = rate;
    amount.gain.value = gain * (i === 1 ? 0.82 : 0.27);
    lfo.connect(amount).connect(amp.gain);
    src.connect(filter).connect(amp).connect(out);
    src.start(t, Math.random() * 8);
    lfo.start();
    nodes.push(src, lfo);
  }
  bed(
    [550, 650, 350, 1400, 235][i],
    [0.62, 0.85, 0.74, 0.42, 0.52][i],
    [0.11, 0.095, 0.085, 0.13, 0.055][i],
    0.35,
  );
  bed(
    [2600, 4500, 2700, 9100, 970][i],
    [0.055, 0.12, 0.05, 0.112, 0.07][i],
    [0.17, 0.1, 0.19, 0.29, 0.12][i],
    0.4,
  );
  function tone(start, hz, finish, dur, vol) {
    const os = ctx.createOscillator(),
      a = ctx.createGain();
    os.frequency.setValueAtTime(hz, start);
    os.frequency.exponentialRampToValueAtTime(finish, start + dur);
    a.gain.setValueAtTime(0, start);
    a.gain.linearRampToValueAtTime(vol, start + dur * 0.16);
    a.gain.exponentialRampToValueAtTime(0.00001, start + dur);
    os.connect(a).connect(out);
    os.start(start);
    os.stop(start + dur + 0.01);
  }
  function calls() {
    const s = ctx.currentTime + 0.1,
      r = Math.random();
    if (i === 0) {
      tone(s, 1550 + r * 500, 2750, 0.35, 0.029);
      tone(s + 0.22, 2550, 1680, 0.33, 0.021);
    }
    if (i === 2) {
      for (let k = 0; k < 4; k++) tone(s + 0.095 * k, 3370 + r * 400, 3620 + r * 400, 0.1, 0.011);
    }
    if (i === 3) tone(s, 620 + r * 410, 980 + r * 900, 0.15, 0.024);
    if (i === 4) {
      const freq = [220, 293.66, 329.63, 440, 493.88][Math.floor(r * 5)];
      tone(s, freq, freq, 6, 0.11);
      tone(s, freq * 2, freq * 2, 4, 0.025);
    }
    callID = setTimeout(calls, [2600, 0, 1300, 260, 2300][i] * (1 + Math.random() * 1.4));
  }
  if (i !== 1) calls();
}
// Group measured output samples into 64 amplitude bars. A silent output draws a baseline.
function syncMeter() {
  cancelAnimationFrame(frame);
  frame = 0;
  cards[index].querySelectorAll(".wave b").forEach((b) => (b.style.transform = ""));
  if (!running || still() || document.hidden) return;
  frame = requestAnimationFrame(drawMeter);
}
function drawMeter(now) {
  frame = requestAnimationFrame(drawMeter);
  if (now - lastSample < 32) return;
  lastSample = now;
  analyser.getFloatTimeDomainData(samples);
  pen.clearRect(0, 0, meter.width, meter.height);
  pen.strokeStyle = "rgba(255,255,255,.94)";
  pen.lineWidth = 4.5;
  pen.lineCap = "round";
  pen.beginPath();
  const bars = meters[index];
  for (let j = 0; j < 64; j++) {
    let energy = 0;
    for (let k = j * 16; k < (j + 1) * 16; k++) energy += samples[k] * samples[k];
    const level = Math.tanh(23 * Math.sqrt(energy / 16));
    if (j >= 30 && j < 35) bars[j - 30].style.transform = "scaleY(" + (0.18 + level * 1.4) + ")";
    const x = j * 9 + 4.5,
      half = 0.3 + level * 40 * Math.sin((Math.PI * (j + 0.5)) / 64);
    pen.moveTo(x, 46 - half);
    pen.lineTo(x, 46 + half);
  }
  pen.stroke();
}
const meters = cards.map((card) => card.querySelectorAll(".wave b"));
document.addEventListener("visibilitychange", syncMeter);
function displayPlay(state) {
  running = state;
  main.classList.toggle("playing", state);
  label($("#play"), state ? "Pause" : "Play");
  syncMeter();
}
let playRequest = 0;
function pause() {
  playRequest++;
  clearTimeout(suspendID);
  displayPlay(false);
  fade();
  if (ctx)
    suspendID = setTimeout(() => {
      if (!running) ctx.suspend();
    }, 940);
}
$("#play").onclick = async () => {
  if (running) {
    pause();
    return;
  }
  clearTimeout(suspendID);
  const request = ++playRequest;
  try {
    if (!ctx) initAudio();
    await ctx.resume();
    if (request !== playRequest) return;
    mix();
    displayPlay(true);
  } catch {
    if (request !== playRequest) return;
    pause();
    notify("Unable to play. Check your browser’s audio permissions.");
  }
};
function setTimer(n) {
  clearInterval(timerID);
  duration = n;
  endTime = Date.now() + n * 60000;
  $("#remaining").hidden = !n;
  main.classList.toggle("timed", !!n);
  $("#remaining").textContent = "";
  $$(".choice").forEach((x) => x.setAttribute("aria-pressed", +x.dataset.n === n));
  if (!n) return;
  function tick() {
    const secs = Math.ceil((endTime - Date.now()) / 1000);
    if (secs <= 0) {
      pause();
      setTimer(0);
      notify("Timer ended. Playback stopped.");
      return;
    }
    $("#arc").style.strokeDashoffset = 100 * (1 - secs / (n * 60));
    $("#remaining").textContent = Math.floor(secs / 60) + ":" + String(secs % 60).padStart(2, "0");
  }
  timerID = setInterval(tick, 500);
  tick();
}
for (const n of [0, 1, 5, 15, 30, 60]) {
  const b = document.createElement("button");
  b.className = "choice";
  b.dataset.n = n;
  b.innerHTML =
    (n ? n + " min" : "Off") +
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13l5 5L20 6"/></svg>';
  b.onclick = () => {
    setTimer(n);
    $("#times").close();
  };
  $("#durations").append(b);
}
setTimer(0);
