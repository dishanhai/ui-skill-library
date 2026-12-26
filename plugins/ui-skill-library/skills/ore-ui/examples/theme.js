"use strict";
const sets = [
  ["primary", "secondary", "destructive", "warning", "success", "error", "disabled", "focus", "selected"],
  [
    "background",
    "surface",
    "surface-raised",
    "surface-recessed",
    "text-primary",
    "text-secondary",
    "text-disabled",
    "ink",
    "on-action",
  ],
  [
    "border",
    "highlight",
    "shadow",
    "edge",
    "primary-rim",
    "primary-base",
    "danger-rim",
    "danger-base",
    "secondary-base",
    "wash",
  ],
];
function samples() {
  $("current").textContent = $("theme").selectedOptions[0].text;
  const css = getComputedStyle(root);
  $("colors").replaceChildren();
  for (const key of sets[$("paletteGroup").selectedIndex]) {
    const row = document.createElement("div"),
      swatch = document.createElement("i"),
      name = document.createElement("span"),
      code = document.createElement("code");
    row.className = "swatch";
    name.className = "grow";
    name.textContent = key;
    const hex = css.getPropertyValue("--ore-" + key).trim();
    swatch.style.backgroundColor = hex;
    code.textContent = hex;
    row.append(swatch, name, code);
    $("colors").append(row);
  }
}
document.addEventListener("themechange", samples);
$("paletteGroup").onchange = samples;
samples();
function calibrate(n) {
  $("cal").value = n;
  $("calText").value = n === 4 ? "✓ 校准完成 · 4 / 4" : "完成 " + n + " / 4 步";
  $("testBtn").textContent = n === 4 ? "重新校准" : n ? "继续校准" : "开始校准";
}
$("testBtn").onclick = () => calibrate(($("cal").value + 1) % 5);
$("resetBtn").onclick = () => calibrate(0);
$("enable").onchange = (e) => {
  $("testBtn").disabled = $("resetBtn").disabled = !e.target.checked;
};
