"use strict";
group("catalog", () => {
  $("toast").hidden = true;
});
group("subtabs");
let draft = "松湖小屋",
  favorite = false,
  previous = null,
  editMode = "";
function showDraft(msg) {
  for (const id of ["save", "rename", "del", "fav", "copy", "more", "inspect"]) $(id).disabled = !draft;
  $("draft").textContent = (draft ? draft + " · " : "") + msg;
  $("fav").setAttribute("aria-pressed", String(favorite));
  $("fav").textContent = favorite ? "★ 已收藏" : "☆ 收藏";
  $("undo").hidden = !previous;
}
function update(name, message, fav = favorite) {
  previous = { draft, favorite };
  draft = name;
  favorite = fav;
  showDraft(message);
}
$("undo").onclick = () => {
  if (!previous) return;
  ({ draft, favorite } = previous);
  previous = null;
  showDraft("已撤销");
  $("create").focus();
};
function editor(mode) {
  editMode = mode;
  $("editTitle").textContent = mode === "new" ? "新建世界 · 暂存为草稿，可撤销" : "编辑本地草稿";
  $("name").value = mode === "new" ? "新世界" : draft;
  $("editor").showModal();
  $("name").select();
}
$("create").onclick = () => editor("new");
$("rename").onclick = $("edit").onclick = () => editor("edit");
$("dismiss").onclick = () => $("editor").close();
$("draftForm").onsubmit = (e) => {
  e.preventDefault();
  if (!$("name").value.trim()) return;
  update($("name").value.trim(), "草稿已更新", editMode === "new" ? false : favorite);
  $("editor").close();
  notify("已更新操作按钮页的草稿");
};
$("save").onclick = () => {
  const saved = draft,
    button = $("save");
  if (button.getAttribute("aria-busy") === "true") return;
  button.setAttribute("aria-busy", "true");
  button.setAttribute("aria-disabled", "true");
  button.textContent = "保存中…";
  setTimeout(() => {
    button.removeAttribute("aria-busy");
    button.removeAttribute("aria-disabled");
    button.textContent = "保存草稿";
    if (saved !== draft) return;
    try {
      sessionStorage.setItem("ore-example-draft", draft);
      showDraft("已保存到本标签页");
    } catch {
      showDraft("浏览器不允许写入，草稿仍在当前页面");
    }
  }, 700);
};
try {
  const old = sessionStorage.getItem("ore-example-draft");
  if (old && old.length <= 32) {
    draft = old;
    showDraft("从本标签页恢复");
  }
} catch {}
$("del").onclick = () =>
  ask(
    "删除当前草稿？",
    "将从编辑区移除「" + draft + "」。已保存的副本不受影响，可在下一次编辑前撤销。",
    "删除",
    () => {
      update("", "草稿已移除", false);
      $("undo").focus();
      hideMenu("more", "copyMenu");
    },
    true,
  );
$("fav").onclick = () => update(draft, favorite ? "已移出收藏" : "已收藏", !favorite);
$("inspect").onclick = () =>
  ask(draft, "本地示例 · " + (favorite ? "已收藏" : "未收藏") + "。草稿保存在本标签页，关闭后可能丢失。");
function hideMenu(id, menu) {
  $(menu).hidden = true;
  $(id).setAttribute("aria-expanded", "false");
}
function disclosure(id, menu) {
  $(id).onclick = () => {
    const open = $(menu).hidden;
    $(menu).hidden = !open;
    $(id).setAttribute("aria-expanded", String(open));
    if (open) $(menu).querySelector("button").focus();
  };
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !$(menu).hidden && !$("modal").open) {
      e.preventDefault();
      hideMenu(id, menu);
      $(id).focus();
    }
  });
  document.addEventListener("focusin", (e) => {
    if (e.target !== $(id) && !$(menu).contains(e.target)) hideMenu(id, menu);
  });
}
disclosure("more", "copyMenu");
disclosure("context", "contextList");
$("copy").onclick =
  $("copyAll").onclick =
  $("copyName").onclick =
    (e) => {
      update(
        draft.slice(0, 27) + " 副本",
        "副本已成为当前草稿",
        e.currentTarget !== $("copyName") && favorite,
      );
      hideMenu("more", "copyMenu");
      $("copy").focus();
    };
$("vol").oninput = (e) => ($("volume").textContent = e.target.value + "%");
function step(n) {
  const v = Number($("players").value) + n;
  $("players").value = v;
  $("minus").disabled = v <= 1;
  $("plus").disabled = v >= 8;
  if (v <= 1) $("plus").focus();
  if (v >= 8) $("minus").focus();
}
$("minus").onclick = () => step(-1);
$("plus").onclick = () => step(1);
$("distance").oninput = (e) => {
  const bad = !e.target.validity.valid;
  e.target.setAttribute("aria-invalid", String(bad));
  $("distHelp").textContent = bad ? "请输入 4 至 12 的整数。" : "";
};
$("search").oninput = (e) => {
  const key = e.target.value.trim().toLowerCase();
  const fields = [...$("fields").children];
  fields.forEach((row) => (row.hidden = !row.textContent.toLowerCase().includes(key)));
  $("noFields").hidden = fields.some((row) => !row.hidden);
};
let capturing = false;
function setKey(key) {
  if (
    !$("keyChoice").querySelector('[value="' + key + '"]') &&
    ![...$("keyChoice").options].some((o) => o.value === key)
  )
    $("keyChoice").add(new Option(key, key));
  $("keyChoice").value = key;
  $("bind").textContent = key;
  capturing = false;
}
$("keyChoice").onchange = (e) => setKey(e.target.value);
$("bind").onclick = () => {
  if (capturing) setKey($("keyChoice").value);
  else {
    capturing = true;
    $("bind").textContent = "按 A–Z…";
  }
};
$("bind").onblur = () => setKey($("keyChoice").value);
$("bind").onkeydown = (e) => {
  if (!capturing || e.isComposing || e.ctrlKey || e.altKey || e.metaKey) return;
  if (e.key === "Escape" || /^[a-z]$/i.test(e.key)) {
    e.preventDefault();
    setKey(e.key === "Escape" ? $("keyChoice").value : e.key.toUpperCase());
  }
};
let current = 0,
  worlds = ["松湖小屋", "铜谷工坊", "白桦林地", "北风群岛", "云海驿站"];
function worldPage() {
  const list = $("worldList");
  list.replaceChildren();
  const order =
    document.querySelector("[name=sort]:checked").value === "recent"
      ? worlds
      : [...worlds].sort((a, b) => a.localeCompare(b, "zh"));
  for (const name of order.slice(current * 2, current * 2 + 2)) {
    const btn = document.createElement("button");
    btn.textContent = name + "　›";
    btn.className = "link-row";
    btn.onclick = () =>
      ask(name, "本地示例世界。可将此名称载入操作按钮页的草稿，随后可撤销。", "载入草稿", () => {
        update(name, "已载入", false);
        $("cat0").click();
      });
    list.append(btn);
  }
  $("prev").disabled = current === 0;
  $("next").disabled = (current + 1) * 2 >= order.length;
  $("pageNum").value = current + 1 + " / " + Math.ceil(order.length / 2);
}
$("prev").onclick = () => {
  current--;
  worldPage();
  if ($("prev").disabled) $("next").focus();
};
$("next").onclick = () => {
  current++;
  worldPage();
  if ($("next").disabled) $("prev").focus();
};
document.querySelectorAll("[name=sort]").forEach(
  (n) =>
    (n.onchange = () => {
      current = 0;
      worldPage();
    }),
);
worldPage();
$("back").onclick = () => $("cat0").click();
function read(flag) {
  $("badge").textContent = flag ? "已读" : "1 条未读";
  $("notice").textContent = "探索记录 · " + $("badge").textContent;
}
$("read").onclick = () => {
  read(true);
  ask("探索记录", "在松湖小屋附近发现了一座废弃工坊。");
};
let timer;
function tip(on) {
  clearTimeout(timer);
  $("tip").hidden = !on;
}
$("help").onpointerenter = (e) => {
  if (e.pointerType === "mouse") timer = setTimeout(() => tip(true), 350);
};
$("help").parentElement.onpointerleave = () => {
  if (document.activeElement !== $("help")) tip(false);
};
$("help").onfocus = () => tip(true);
$("help").onclick = () => tip(true);
$("help").onblur = () => tip(false);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !$("pane3").hidden && !$("tip").hidden) {
    e.preventDefault();
    tip(false);
  }
});
$("showModal").onclick = () => ask("本地演示", "这里的世界和加载结果均为离线示例。按 Esc 或关闭按钮返回。");
$("confirm").onclick = () =>
  ask(
    "重置探索记录？",
    "将恢复一条未读的示例记录，清除当前加载结果。",
    "重置",
    () => {
      read(false);
      resetLoad();
    },
    true,
  );
for (const k of ["markRead", "markNew"])
  $(k).onclick = () => {
    read(k === "markRead");
    hideMenu("context", "contextList");
    $("context").focus();
  };
let messages = 0;
$("showToast").onclick = () => {
  const msg = "本地通知 " + ++messages + " 已发送";
  $("notice").textContent = msg;
  notify(msg, true);
};
let loadStep = 0,
  request;
function resetLoad() {
  clearTimeout(request);
  loadStep = 0;
  $("refresh").removeAttribute("aria-disabled");
  $("refresh").textContent = "加载列表";
  $("empty").hidden = false;
  for (const k of ["loading", "loaded", "err"]) $(k).hidden = true;
}
$("refresh").onclick = () => {
  if (loadStep === 2) {
    resetLoad();
    return;
  }
  if (!$("loading").hidden) return;
  $("refresh").setAttribute("aria-disabled", "true");
  $("refresh").textContent = "读取中…";
  $("empty").hidden = $("err").hidden = true;
  $("loading").hidden = false;
  request = setTimeout(() => {
    $("loading").hidden = true;
    $("refresh").removeAttribute("aria-disabled");
    loadStep++;
    $(loadStep === 1 ? "err" : "loaded").hidden = false;
    $("refresh").textContent = loadStep === 1 ? "重试" : "重新演示";
  }, 600);
};
let stock = 6,
  coils = 0,
  used = 0,
  selected = true,
  equipped = false;
const slots = [...document.querySelectorAll("[data-slot]")];
function paint(msg) {
  $("inventory").value = msg;
  $("stock").textContent = stock;
  $("coils").textContent = coils;
  $("craft").disabled = used !== 2;
  $("clear").disabled = used === 0;
  $("oreSlot").setAttribute("aria-pressed", String(selected));
  $("equip").setAttribute("aria-pressed", String(equipped));
  $("resource").value = "剩余粗铜 × " + stock;
  $("equipmentState").textContent = equipped ? "设备已装配线圈" : "设备未装配";
  $("oreSlot").setAttribute("aria-label", "选择粗铜，剩余 " + stock);
  $("equip").setAttribute("aria-label", (equipped ? "卸下" : "装配") + "线圈，现有 " + coils);
}
function emptySlot(b) {
  b.replaceChildren();
  b.setAttribute("aria-label", "槽位 " + b.dataset.slot + " 空");
}
for (const b of slots)
  b.onclick = () => {
    if (b.children.length) {
      emptySlot(b);
      used--;
      stock++;
      return paint("已收回粗铜");
    }
    if (!selected || stock === 0) return paint(stock ? "请先选择粗铜" : "没有剩余粗铜");
    let img = new Image(40);
    img.src = "../assets/icons/raw.svg";
    img.alt = "";
    b.append(img);
    b.setAttribute("aria-label", "槽位 " + b.dataset.slot + " 粗铜，点击收回");
    used++;
    stock--;
    paint(used === 2 ? "配方就绪" : used > 2 ? "多余材料，请收回至两份" : "再放入一份粗铜");
  };
$("clear").onclick = () => {
  stock += used;
  used = 0;
  slots.forEach(emptySlot);
  paint("已全部收回");
  $("oreSlot").focus();
};
$("craft").onclick = () => {
  if (used !== 2) return;
  slots.forEach(emptySlot);
  coils++;
  used = 0;
  paint("已合成线圈 × 1");
  $("equip").focus();
  $("earned").textContent = "已解锁 · 首次合成线圈";
};
const source = $("oreSlot");
let drag = null,
  suppressClick = false;
source.onclick = (e) => {
  if (suppressClick && e.detail) {
    suppressClick = false;
    return;
  }
  selected = !selected;
  paint(selected ? "已选择粗铜" : "已取消选择");
};
function targetAt(e) {
  const slot = document.elementFromPoint(e.clientX, e.clientY)?.closest("[data-slot]");
  return slot && !slot.children.length && stock > 0 ? slot : null;
}
function endDrag(drop = null) {
  if (!drag) return;
  const { id, ghost, target } = drag;
  drag = null;
  if (source.hasPointerCapture(id)) source.releasePointerCapture(id);
  if (!ghost) return;
  ghost.remove();
  target?.removeAttribute("data-drop");
  suppressClick = true;
  if (drop && stock > 0 && drop.children.length === 0) {
    selected = true;
    drop.click();
  } else paint("拖动已取消，材料未变化");
}
source.onpointerdown = (e) => {
  if (!e.isPrimary || e.button !== 0 || drag) return;
  suppressClick = false;
  if (stock === 0) return;
  drag = { id: e.pointerId, x: e.clientX, y: e.clientY };
  source.setPointerCapture(e.pointerId);
};
source.onpointermove = (e) => {
  if (!drag || drag.id !== e.pointerId) return;
  if (!drag.ghost) {
    if (Math.hypot(drag.x - e.clientX, drag.y - e.clientY) < 6) return;
    drag.ghost = source.querySelector("img").cloneNode();
    drag.ghost.className = "drag-ghost";
    root.append(drag.ghost);
  }
  drag.ghost.style.left = Math.round(e.clientX - 24) + "px";
  drag.ghost.style.top = Math.round(e.clientY - 24) + "px";
  drag.target?.removeAttribute("data-drop");
  drag.target = targetAt(e);
  drag.target?.setAttribute("data-drop", "ready");
};
source.onpointerup = (e) => {
  if (e.pointerId === drag?.id) endDrag(targetAt(e));
};
source.onlostpointercapture = source.onpointercancel = (e) => {
  if (e.pointerId === drag?.id) endDrag();
};
window.addEventListener("blur", () => endDrag());
window.addEventListener("resize", () => endDrag());
document.addEventListener("keydown", (e) => {
  if (!drag) return;
  if (e.key === "Escape") {
    e.preventDefault();
    suppressClick = true;
  }
  endDrag();
});
$("equip").onclick = () => {
  if (!coils) return paint("请先合成一枚线圈");
  equipped = !equipped;
  paint(equipped ? "已装配" : "已卸下");
};
const hot = [...document.querySelectorAll(".hot")];
hot.forEach(
  (b, i) =>
    (b.onclick = () => {
      hot.forEach((k) => k.setAttribute("aria-pressed", String(b === k)));
      paint(["粗铜 · 两份可合成线圈", "铜锭 · 在熔炼终端生产", "线圈 · 用于装配设备"][i]);
    }),
);
paint("已选择粗铜");
document.addEventListener("keydown", (e) => {
  if (
    !$("pane5").hidden &&
    !document.querySelector("dialog[open]") &&
    /^[123]$/.test(e.key) &&
    !e.altKey &&
    !e.ctrlKey &&
    !e.metaKey
  )
    hot[+e.key - 1].click();
});
