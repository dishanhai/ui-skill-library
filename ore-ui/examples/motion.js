"use strict";
const motions = [
  ["达成 · 初级工程师", "Y", -2, 160, 4],
  ["页面进入", "X", 8, 160, 4],
  ["展开面板", "Y", -4, 120, 4],
  ["弹窗出现", "Y", 8, 160, 4],
];
let animation,
  activations = 0,
  audio;
function stopMotion(message) {
  if (animation) {
    animation.onfinish = null;
    animation.cancel();
    animation = null;
  }
  $("motionState").textContent = message;
}
function prepare() {
  const [title, axis, dist, ms, steps] = motions[$("effect").selectedIndex];
  $("actorTitle").textContent = title;
  const reduce = root.dataset.motion === "reduce";
  $("muteMotion").checked = reduce;
  $("muteMotion").disabled = prefers.matches;
  $("recipe").value = reduce
    ? "0 ms　/　直接到达终态"
    : ms * Number($("speed").value) +
      " ms　/　" +
      axis +
      ($("effect").selectedIndex === 0 ? " 0 → " : " ") +
      dist +
      "u → 0　/　" +
      steps +
      " 步";
  $("speed").disabled = reduce;
  stopMotion(reduce ? "已减少动效。" : "已就绪。");
}
$("effect").onchange = $("speed").onchange = prepare;
$("replay").onclick = () => {
  stopMotion("正在播放…");
  if (root.dataset.motion === "reduce") {
    stopMotion("已直接到达终态。");
    return;
  }
  const [, axis, dist, ms, steps] = motions[$("effect").selectedIndex];
  const frames = $("effect").selectedIndex === 0 ? [0, -1, -2, -1, 0] : [dist, 0];
  animation = $("actor").animate(
    frames.map((x) => ({ transform: "translate" + axis + "(" + x + "px)" })),
    { duration: ms * Number($("speed").value), easing: "steps(" + steps + ",end)" },
  );
  animation.onfinish = () => stopMotion("已完成。");
};
$("interrupt").onclick = () => stopMotion("已中断并恢复终态。");
$("reduce").addEventListener("change", prepare);
prefers.addEventListener("change", prepare);
$("muteMotion").onchange = () => {
  $("reduce").checked = $("muteMotion").checked;
  syncMotion();
  prepare();
};
prepare();
$("percent").oninput = (e) => {
  $("meter").value = e.target.value;
  $("meterText").value = e.target.value + "%";
};
const press = $("press");
function depth(active) {
  $("depth").textContent = active ? "底厚 1u" : "底厚 4u";
}
press.onpointerdown = () => depth(true);
press.onpointerenter = (e) => {
  if (e.buttons === 1 && press.matches(":active")) depth(true);
};
press.onpointerleave = press.onpointercancel = press.onblur = () => depth(false);
window.addEventListener("pointerup", () => depth(false));
press.onkeydown = (e) => {
  if (e.key === " " || e.key === "Enter") depth(true);
};
press.onkeyup = () => depth(false);
press.onclick = () => {
  $("pressCount").value = "触发 " + ++activations + " 次";
  if (!$("sound").checked) return;
  try {
    audio ??= new AudioContext();
    const tone = audio.createOscillator(),
      gain = audio.createGain();
    tone.type = "square";
    tone.frequency.value = 460;
    gain.gain.value = 0.025;
    tone.connect(gain).connect(audio.destination);
    tone.start();
    tone.stop(audio.currentTime + 0.038);
  } catch {
    $("sound").checked = false;
    notify("此浏览器无法合成提示音");
  }
};
$("modalTest").onclick = () => ask("弹窗出现", "焦点已进入弹窗。按 Esc 后焦点应回到打开按钮。");
