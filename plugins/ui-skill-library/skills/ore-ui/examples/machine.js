"use strict";
const machine = { phase: "idle", feed: 12, charge: 960, bars: 0, ticks: 0 };
let clock, ack;
const available = () => machine.feed >= 2 && machine.charge >= 160;
function logLine(msg) {
  $("last").textContent = $("journal").textContent;
  $("journal").textContent = msg;
}
function meter() {
  const value = Math.floor((machine.ticks * 100) / 30);
  $("job").value = value;
  $("pct").value = value + "%";
}
function display(phase, msg) {
  machine.phase = phase;
  const pending = phase === "pending",
    running = phase === "running",
    busy = running || pending || phase === "paused";
  $("runState").textContent = {
    idle: "待机",
    pending: "等待回执",
    running: "运行中",
    paused: "已暂停",
    done: "已完成",
    failed: "启动失败",
  }[phase];
  $("furnace").classList.toggle("idle", !running);
  $("start").textContent = pending
    ? "等待回执…"
    : running
      ? "暂停"
      : phase === "paused"
        ? "继续生产"
        : phase === "failed"
          ? "重试启动"
          : "启动熔炼";
  $("start").setAttribute("aria-disabled", String(pending || !available()));
  $("supply").disabled = busy || machine.feed === 12;
  $("stop").disabled = !running && phase !== "paused";
  $("reject").disabled = busy;
  $("rawCount").textContent = machine.feed;
  $("barCount").textContent = machine.bars;
  $("power").value = machine.charge;
  $("energy").value = machine.charge + " / 960 EU";
  $("journal").classList.toggle("fail", phase === "failed");
  logLine(msg);
  meter();
}
function run() {
  display("running", "正在熔炼第 " + (machine.bars + 1) + " 枚铜锭。");
  clearInterval(clock);
  clock = setInterval(() => {
    machine.ticks++;
    meter();
    if (machine.ticks < 30) return;
    clearInterval(clock);
    machine.feed -= 2;
    machine.charge -= 160;
    machine.bars++;
    display("done", available() ? "本批已结算，铜锭 +1。" : "本批已结算，资源不足，请补给。");
    if ($("auto").checked && available()) requestStart();
  }, 100);
}
function requestStart() {
  if (!available() || machine.phase === "pending") return;
  const denied = $("reject").checked;
  $("reject").checked = false;
  machine.ticks = 0;
  display("pending", "等待本地模拟器确认启动。");
  clearTimeout(ack);
  ack = setTimeout(() => {
    if (denied) display("failed", "模拟器拒绝了请求。库存未变化，可以重试。");
    else run();
  }, 650);
}
$("start").onclick = () => {
  if (machine.phase === "pending" || !available()) return;
  if (machine.phase === "running") {
    clearInterval(clock);
    display("paused", "进度已保留，尚未扣除原料。");
    return;
  }
  if (machine.phase === "paused") run();
  else requestStart();
};
$("stop").onclick = () => {
  if (machine.phase === "running") {
    clearInterval(clock);
    display("paused", "已暂停，取消确认后可继续生产。");
  }
  ask(
    "取消当前批次？",
    "本批进度将清零，已生产的铜锭不受影响。若返回，将保持暂停。",
    "取消批次",
    () => {
      machine.ticks = 0;
      display("idle", "已取消批次，未消耗资源。");
      $("start").focus();
    },
    true,
  );
};
$("supply").onclick = () => {
  machine.feed = 12;
  machine.charge = 960;
  machine.ticks = 0;
  display("idle", "已补充粗铜和储能。");
  $("start").focus();
};
