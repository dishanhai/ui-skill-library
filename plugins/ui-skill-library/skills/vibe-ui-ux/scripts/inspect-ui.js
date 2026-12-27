/* Evaluate this expression in the current Web document after layout settles.
   Read-only geometry hints. Returns no text, field values, URLs or element IDs. */
(() => {
  'use strict';
  const doc = document;
  const width = doc.documentElement.clientWidth;
  const height = doc.documentElement.clientHeight;
  const controls = [
    'a[href]', 'button', 'select', 'input:not([type="hidden"])', 'textarea', 'summary',
    '[role="button"]', '[role="link"]', '[role="tab"]', '[role="switch"]',
    '[role="checkbox"]', '[role="radio"]', '[role="combobox"]', '[role="slider"]'
  ].join(',');
  const counts = {};
  const hints = [];
  const limit = 100;
  const rect = r => [r.x, r.y, r.width, r.height].map(Math.round);
  function locate(el) {
    const path = [];
    for (let node = el; node && node.nodeType === 1; node = node.parentElement) {
      let pos = 1;
      for (let prev = node.previousElementSibling; prev; prev = prev.previousElementSibling) pos++;
      path.unshift(node.localName + ':nth-child(' + pos + ')');
      if (node === doc.body) break;
    }
    return path.join(' > ');
  }
  function note(code, el, extra = {}) {
    counts[code] = (counts[code] || 0) + 1;
    if (hints.length < limit) hints.push({code, path:locate(el), xywh:rect(el.getBoundingClientRect()), ...extra});
  }
  function hasNameHint(el) {
    const attr = name => (el.getAttribute(name) || '').trim();
    if (attr('aria-label') || attr('alt') || attr('title')) return true;
    if (attr('aria-labelledby').split(/\s+/).filter(Boolean).some(id => {
      const ref = doc.getElementById(id);
      return ref && (ref.textContent.trim() || ref.getAttribute('aria-label'));
    })) return true;
    if (el.labels && Array.from(el.labels).some(label => label.textContent.trim())) return true;
    if (el.matches('input[type="submit"],input[type="reset"],input[type="button"][value]')) return true;
    if (el.matches('select,input,textarea')) return false;
    return Boolean(el.textContent.trim() || el.querySelector('img[alt]:not([alt=""]),[aria-label]:not([aria-label=""])'));
  }
  const ids = new Set();
  for (const el of doc.querySelectorAll('[id]')) {
    if (el.id && ids.has(el.id)) note('duplicate-id', el);
    if (el.id) ids.add(el.id);
  }
  let inspected = 0, centerTests = 0;
  const inViewport = {full:0, partial:0, outside:0};
  const scrollWidth = (doc.scrollingElement || doc.documentElement).scrollWidth;
  if (scrollWidth > width + 1) note('document-overflow-x', doc.documentElement, {excess:scrollWidth-width});
  for (const el of doc.querySelectorAll(controls)) {
    const r = el.getBoundingClientRect();
    const css = getComputedStyle(el);
    if (!r.width || !r.height || css.visibility !== 'visible' || el.closest('[inert]')) continue;
    if (css.opacity === '0' && !el.labels?.length) continue;
    inspected++;
    const outside = r.right <= 0 || r.bottom <= 0 || r.left >= width || r.top >= height;
    const full = r.left >= 0 && r.top >= 0 && r.right <= width && r.bottom <= height;
    inViewport[outside ? 'outside' : full ? 'full' : 'partial']++;
    if (!hasNameHint(el)) note('check-name', el);
    if (el.matches('button,a[href],[role="button"]') && el.querySelector(controls)) note('nested-control', el);
    if (el.closest('[aria-hidden="true"]') && el.tabIndex >= 0 && !el.matches(':disabled')) note('hidden-focus', el);
    if (el.clientWidth && el.scrollWidth > el.clientWidth + 1 &&
        ['hidden','clip'].includes(css.overflowX) && !el.matches('input,textarea,select')) {
      note('check-clipping', el, {excess:el.scrollWidth-el.clientWidth});
    }
    if (el.clientHeight && el.scrollHeight > el.clientHeight + 1 &&
        ['hidden','clip'].includes(css.overflowY) && !el.matches('input,textarea,select')) {
      note('check-clipping-y', el, {excess:el.scrollHeight-el.clientHeight});
    }
    if (el.matches(':disabled,[aria-disabled="true"]') || css.pointerEvents === 'none') continue;
    if (r.width < 24 || r.height < 24) note('check-small-target', el);
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    if (x < 0 || x >= width || y < 0 || y >= height) continue;
    centerTests++;
    const hit = doc.elementFromPoint(x, y);
    if (hit && hit !== el && !el.contains(hit) && hit.closest('label')?.control !== el)
      note('check-occlusion', el, {hit:locate(hit)});
  }
  const total = Object.values(counts).reduce((sum, n) => sum + n, 0);
  return {
    viewport:{width,height}, inspected, inViewport, centerTests, counts, hints,
    omitted:total-hints.length,
    scope:'Current document, light DOM, current scroll position. Confirm each hint manually.'
  };
})()
