"use strict";
group("sections");
const storeKey = "ore-settings-demo-1",
  defaults = {
    wname: "松湖小屋",
    worldMode: "生存",
    difficulty: "普通",
    sim: 8,
    coords: true,
    compass: false,
    light: 90,
    large: false,
    subs: true,
  };
const fields = $("settingsForm").elements;
function getWorld() {
  const model = {};
  for (const [key, value] of Object.entries(defaults))
    model[key] =
      typeof value === "boolean"
        ? $(key).checked
        : typeof value === "number"
          ? Number($(key).value)
          : key === "difficulty"
            ? fields.difficulty.value
            : $(key).value;
  return model;
}
function valid(s) {
  return (
    s &&
    typeof s.wname === "string" &&
    s.wname.trim() &&
    s.wname.length <= 40 &&
    ["生存", "创造"].includes(s.worldMode) &&
    ["和平", "简单", "普通", "困难"].includes(s.difficulty) &&
    Number.isInteger(s.sim) &&
    s.sim >= 4 &&
    s.sim <= 12 &&
    Number.isInteger(s.light) &&
    s.light >= 40 &&
    s.light <= 100 &&
    ["coords", "compass", "large", "subs"].every((k) => typeof s[k] === "boolean")
  );
}
let saved = defaults;
try {
  const stored = JSON.parse(localStorage.getItem(storeKey));
  if (valid(stored)) saved = stored;
  else if (stored) $("saveState").textContent = "本机示例存档格式异常，已读取默认值。";
} catch {
  $("saveState").textContent = "此浏览器无法读取本机示例。";
}
function paintWorld() {
  const s = getWorld(),
    changed = Object.keys(defaults).some((k) => s[k] !== saved[k]);
  $("dirty").textContent = changed ? "● 尚未保存" : "与已载入值一致";
  $("worldTitle").textContent = s.wname.trim() || "未命名";
  $("summary").textContent = [s.worldMode, s.difficulty, s.sim + " 区块"].join(" · ");
  $("modeHelp").textContent =
    s.worldMode === "创造" ? "使用无限资源，自由搭建场景。" : "收集资源、制作工具，在有限的生命值下探索。";
  $("werr").hidden = !!s.wname.trim();
  $("wname").setAttribute("aria-invalid", String(!$("werr").hidden));
  $("dist").value = s.sim + " 区块";
  $("lightOut").value = s.light + "%";
  $("sky").style.filter = "brightness(" + s.light + "%)";
  $("hint").textContent =
    [s.coords ? "X 120  Y 68  Z 24" : "", s.compass ? "↑ 北" : ""].join("  ").trim() || "已隐藏方向和坐标";
  $("caption").hidden = !s.subs;
  $("readText").style.fontSize = s.large ? "1.4rem" : "1rem";
  $("revert").disabled = !changed;
}
function fillWorld(s) {
  for (const key of Object.keys(defaults))
    if (typeof s[key] === "boolean") $(key).checked = s[key];
    else if (key === "difficulty") fields.difficulty.value = s[key];
    else $(key).value = s[key];
  paintWorld();
}
fillWorld(saved);
$("settingsForm").oninput = () => {
  paintWorld();
  $("saveState").textContent = "仅在按下保存后写入本机。";
};
$("settingsForm").onsubmit = (e) => {
  e.preventDefault();
  const s = getWorld();
  if (!valid(s)) {
    $("generalTab").click();
    $("wname").focus();
    $("saveState").textContent = "请检查世界名称。";
    return;
  }
  s.wname = s.wname.trim();
  try {
    localStorage.setItem(storeKey, JSON.stringify(s));
    saved = s;
    fillWorld(saved);
    $("saveState").textContent = "已保存到本机示例。";
  } catch {
    $("saveState").textContent = "无法写入本机存储。修改仍保留在本页。";
  }
};
$("revert").onclick = () => {
  fillWorld(saved);
  $("saveState").textContent = "已恢复载入值。";
  $("apply").focus();
};
$("reset").onclick = () =>
  ask(
    "重置全部设置？",
    "本页草稿会恢复初始值。保存前可放弃修改以恢复已载入值。",
    "重置",
    () => {
      fillWorld(defaults);
      $("saveState").textContent = "已重置草稿。保存后才会覆盖本机示例。";
    },
    true,
  );
document.querySelectorAll("#nav a").forEach((a) =>
  a.addEventListener("click", (e) => {
    if (!$("revert").disabled && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
      e.preventDefault();
      ask("放弃未保存的更改？", "离开此页会丢失当前草稿。", "离开", () => location.assign(a.href), true);
    }
  }),
);
