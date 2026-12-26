"use strict";
const $ = (id) => document.getElementById(id);
const root = document.body;
const themes = ["classic", "industrial", "cosmic"];
const art = { classic: "valley", industrial: "foundry", cosmic: "orbit" };
function setTheme(key) {
  if (!themes.includes(key)) return;
  $("theme").value = root.dataset.theme = key;
  for (const btn of document.querySelectorAll("[data-pick]"))
    btn.setAttribute("aria-pressed", String(btn.dataset.pick === key));
  for (const img of document.querySelectorAll("[data-scene]")) img.src = "../assets/art/" + art[key] + ".svg";
  for (const link of document.querySelectorAll("#nav a")) {
    const url = new URL(link.href);
    if (root.dataset.chosen) url.searchParams.set("theme", key);
    url.searchParams.set("reduce", $("reduce").checked ? "1" : "0");
    link.href = url.href;
  }
  document.dispatchEvent(new CustomEvent("themechange", { detail: key }));
}
const params = new URLSearchParams(location.search);
if (themes.includes(params.get("theme"))) root.dataset.chosen = "yes";
$("theme").onchange = (e) => {
  root.dataset.chosen = "yes";
  setTheme(e.target.value);
};
document.querySelectorAll("[data-pick]").forEach(
  (btn) =>
    (btn.onclick = () => {
      root.dataset.chosen = "yes";
      setTheme(btn.dataset.pick);
    }),
);
const prefers = matchMedia("(prefers-reduced-motion: reduce)");
function syncMotion() {
  if (prefers.matches) $("reduce").checked = true;
  $("reduce").disabled = prefers.matches;
  root.dataset.motion = $("reduce").checked ? "reduce" : "normal";
  setTheme(root.dataset.theme);
}
prefers.addEventListener("change", syncMotion);
$("reduce").checked = params.get("reduce") === "1";
$("reduce").onchange = syncMotion;
if (root.dataset.chosen) root.dataset.theme = params.get("theme");
syncMotion();
$("navButton").onclick = () =>
  $("navButton").setAttribute(
    "aria-expanded",
    String($("navButton").getAttribute("aria-expanded") !== "true"),
  );
let toastTimer;
function notify(text, announced = false) {
  clearTimeout(toastTimer);
  $("toast").setAttribute("aria-hidden", String(announced));
  $("toast").hidden = false;
  $("toast").textContent = text;
  toastTimer = setTimeout(() => ($("toast").hidden = true), 5000);
}
function ask(title, text, action, onAccept, danger = false) {
  const modal = $("modal");
  if (modal.open) return;
  const from = document.activeElement;
  $("toast").hidden = true;
  $("dialogTitle").textContent = title;
  $("dialogText").textContent = text;
  $("accept").hidden = !action;
  $("accept").textContent = action || "";
  $("accept").className = "ore-button " + (danger ? "danger" : "primary");
  $("cancel").textContent = action ? "取消" : "关闭";
  modal.returnValue = "";
  $("cancel").onclick = () => modal.close("cancel");
  $("accept").onclick = () => modal.close("ok");
  modal.onclose = () => {
    from?.focus();
    if (modal.returnValue === "ok") onAccept?.();
  };
  modal.showModal();
}
function group(groupId, onChange) {
  const list = $(groupId),
    tabs = [...list.querySelectorAll("[role=tab]")];
  function select(tab, focus) {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      $(t.getAttribute("aria-controls")).hidden = !on;
    });
    if (focus) tab.focus();
    onChange?.(tab);
  }
  tabs.forEach((t, i) => {
    t.onclick = () => select(t, true);
    t.onkeydown = (e) => {
      let to = {
        ArrowRight: i + 1,
        ArrowDown: i + 1,
        ArrowLeft: i - 1,
        ArrowUp: i - 1,
        Home: 0,
        End: tabs.length - 1,
      }[e.key];
      if (to !== undefined) {
        e.preventDefault();
        e.stopPropagation();
        select(tabs[(to + tabs.length) % tabs.length], true);
      }
    };
  });
  select(tabs[0], false);
}
function back() {
  const openDialog = document.querySelector("dialog[open]");
  if (openDialog) {
    openDialog.close("cancel");
    return;
  }
  if (!$("toast").hidden) {
    $("toast").hidden = true;
    return;
  }
  if ($("navButton").getAttribute("aria-expanded") === "true") {
    $("navButton").click();
    $("navButton").focus();
    return;
  }
  const current = document.querySelector("main [role=tab][aria-selected=true]");
  (
    current ||
    (document.querySelector("#nav a[aria-current]")?.getClientRects().length &&
      document.querySelector("#nav a[aria-current]")) ||
    $("navButton")
  ).focus();
}
window.addEventListener("keydown", (e) => {
  root.classList.remove("pad");
  if (e.key === "Escape" && !e.defaultPrevented && !e.isComposing && !$("modal").open) {
    e.preventDefault();
    back();
  }
});
window.addEventListener("pointerdown", () => root.classList.remove("pad"));
/* Standard-mapped pads only. Keep the keyboard as an independent path. */
function steer(key) {
  root.classList.add("pad");
  const el = document.activeElement;
  if (key === "back") {
    back();
    return;
  }
  const scope = document.querySelector("dialog[open]") || root;
  const all = [...scope.querySelectorAll("button,a[href],input,select,summary,textarea")].filter(
    (t) => t.tabIndex >= 0 && t.getClientRects().length && !t.disabled && !t.classList.contains("skip"),
  );
  if (!all.includes(el)) return all[0]?.focus();
  if (key === "ok") {
    if (el.matches("[role=tab]")) {
      const panel = $(el.getAttribute("aria-controls"));
      const first = all.find((t) => panel.contains(t));
      if (first) {
        first.focus();
        return;
      }
    }
    el.click();
    return;
  }
  const sign = key === "ArrowLeft" || key === "ArrowUp" ? -1 : 1,
    horiz = key === "ArrowLeft" || key === "ArrowRight";
  if (el.matches("[role=tab]")) {
    const vertical = el.closest("[role=tablist]").getAttribute("aria-orientation") === "vertical";
    if (horiz !== vertical) {
      el.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true }));
      return;
    }
    if (vertical && key === "ArrowRight") {
      const panel = $(el.getAttribute("aria-controls"));
      const first = all.find((t) => panel.contains(t));
      if (first) {
        first.focus();
        return;
      }
    }
  }
  if (horiz && el.matches("select,input[type=range],input[type=number]")) {
    if (el.matches("select"))
      el.selectedIndex = Math.max(0, Math.min(el.length - 1, el.selectedIndex + sign));
    else if (sign > 0) el.stepUp();
    else el.stepDown();
    for (const type of ["input", "change"]) el.dispatchEvent(new Event(type, { bubbles: true }));
    return;
  }
  const center = (t) => {
    const b = t.getBoundingClientRect();
    return [b.x + b.width / 2, b.y + b.height / 2];
  };
  const [x, y] = center(el);
  let best,
    cost = Infinity;
  for (const t of all) {
    const [u, v] = center(t),
      d = (horiz ? u - x : v - y) * sign,
      s = Math.abs(horiz ? v - y : u - x);
    if (d > 2 && d + s * 3 < cost) {
      best = t;
      cost = d + s * 3;
    }
  }
  best?.focus();
}
let polling = false,
  held = "",
  again = 0;
function poll(time) {
  const pad = [...(navigator.getGamepads?.() || [])].find((g) => g?.mapping === "standard");
  if (!pad) {
    polling = false;
    held = "";
    return;
  }
  const key =
    [
      [1, "back"],
      [0, "ok"],
      [12, "ArrowUp"],
      [13, "ArrowDown"],
      [14, "ArrowLeft"],
      [15, "ArrowRight"],
    ].find(([b]) => pad.buttons[b]?.pressed)?.[1] || "";
  if (document.hasFocus() && key && (held !== key || (key.startsWith("Arrow") && time >= again))) {
    steer(key);
    again = time + (held === key ? 100 : 320);
  }
  held = key;
  requestAnimationFrame(poll);
}
window.addEventListener("gamepadconnected", () => {
  if (!polling) {
    polling = true;
    requestAnimationFrame(poll);
  }
});
document.addEventListener(
  "keydown",
  (e) => {
    if (e.repeat && (e.key === "Enter" || e.key === " ") && e.target.matches("button,a,summary"))
      e.preventDefault();
  },
  true,
);
document.addEventListener("focusin", (e) => {
  if (!$("toast").hidden && e.target.getBoundingClientRect().bottom > $("toast").getBoundingClientRect().top)
    $("toast").hidden = true;
});
