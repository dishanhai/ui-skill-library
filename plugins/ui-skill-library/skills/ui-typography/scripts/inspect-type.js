/* Evaluate this expression once on an authorized page after layout settles.
   Compare CSS without reading text, form values, IDs or URLs. Never request fonts. */
(() => {
  'use strict';
  const textTags = new Set([
    'a', 'p', 'span', 'pre', 'code', 'li', 'dt', 'dd', 'th', 'td', 'caption',
    'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'label', 'legend', 'summary', 'figcaption'
  ]);
  const controls = new Set(['button', 'select', 'textarea', 'input']);
  const skip = new Set(['script', 'style', 'template', 'noscript', 'canvas', 'iframe', 'svg']);
  const nativeFields = ['font-family', 'font-size'];
  const roleFields = [...nativeFields, 'font-weight', 'font-style', 'font-stretch',
    'line-height', 'letter-spacing', 'word-spacing', 'text-transform', 'font-variant-numeric',
    'font-feature-settings', 'font-variation-settings', 'font-optical-sizing'];
  const groups = new Map();
  const counts = {};
  const hints = [];
  let visited = 0, inspected = 0, peers = 0, omitted = 0, truncated = false;

  function note(code, path, detail) {
    counts[code] = (counts[code] || 0) + 1;
    if (hints.length < 80) hints.push({ code, path, ...detail });
    else omitted++;
  }

  function compareRole(el, css, path, role) {
    // Keep the comparison key internal. A role can have deliberate local or interaction variants.
    const inherited = name => el.closest('[' + name + ']')?.getAttribute(name);
    const key = JSON.stringify([
      role, inherited('lang')?.toLowerCase(), css.direction, css.writingMode,
      inherited('data-type-state'), inherited('aria-disabled'), inherited('aria-current'),
      inherited('aria-selected'), inherited('aria-pressed'), inherited('aria-expanded'),
      inherited('aria-checked'), !!el.closest(':disabled'), !!el.closest(':focus'),
      el.matches(':hover'), el.matches(':active')
    ]);
    const first = groups.get(key);
    if (!first) {
      groups.set(key, { path, css });
      return;
    }
    peers++;
    const fields = roleFields.filter(name => css.getPropertyValue(name) !== first.css.getPropertyValue(name));
    if (fields.length) note('check-role-style', path, { peer: first.path, fields });
  }

  function inspect(el, path) {
    const control = controls.has(el.localName);
    const role = el.getAttribute('data-type-role')?.trim();
    const textLeaf = !el.firstElementChild && el.firstChild?.nodeType === 3;
    if (!role && !control && !textTags.has(el.localName) && !textLeaf) return;
    if (el.localName === 'input' && ['hidden', 'file', 'image', 'color', 'range', 'radio', 'checkbox'].includes(el.type)) return;
    if (el.checkVisibility && !el.checkVisibility({ opacityProperty: true, contentVisibilityAuto: true })) return;
    const css = getComputedStyle(el);
    const rect = el.getBoundingClientRect();
    if (css.visibility !== 'visible' || css.opacity === '0' || !rect.width || !rect.height) return;
    inspected++;
    if (role) compareRole(el, css, path, role);
    if (control) {
      const parent = getComputedStyle(el.parentElement);
      const fields = nativeFields.filter(name => css.getPropertyValue(name) !== parent.getPropertyValue(name));
      if (fields.length) note('check-control-font', path, { fields });
      if (el.localName !== 'button') return;
    }
    if (el.isContentEditable) return;
    const axes = [];
    if (['hidden', 'clip'].includes(css.overflowX) && el.clientWidth && el.scrollWidth > el.clientWidth + 1) axes.push('x');
    if (['hidden', 'clip'].includes(css.overflowY) && el.clientHeight && el.scrollHeight > el.clientHeight + 1) axes.push('y');
    if (axes.length) note('check-clipping', path, { axes });
  }

  // Walk incrementally so large trees and deep paths do not require an unbounded snapshot.
  function walk(parent, prefix, depth) {
    let index = 0;
    for (let el = parent.firstElementChild; el; el = el.nextElementSibling) {
      if (visited >= 5000) {
        truncated = true;
        return;
      }
      visited++;
      index++;
      if (skip.has(el.localName)) continue;
      const path = prefix + ' > :nth-child(' + index + ')';
      inspect(el, path);
      if (!el.firstElementChild) continue;
      if (depth < 32) walk(el, path, depth + 1);
      else truncated = true;
    }
  }
  if (document.body) walk(document.body, 'body', 1);

  const set = document.fonts;
  const fonts = { status: set?.status ?? 'unavailable', sampled: 0, errors: 0, truncated: false };
  if (set) {
    for (const face of set) {
      if (fonts.sampled >= 512) {
        fonts.truncated = true;
        break;
      }
      fonts.sampled++;
      if (face.status === 'error') fonts.errors++;
    }
  }
  return {
    visited, inspected, peers, fonts, counts, hints, omitted, truncated,
    scope: 'Current light DOM. Compare each marked group with its first sample. CSS and loading hints cannot identify rendered glyphs. Check Rendered Fonts and inspect each difference.'
  };
})()
