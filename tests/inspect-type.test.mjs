import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { runInNewContext } from 'node:vm'

const source = readFileSync(new URL('../ui-typography/scripts/inspect-type.js', import.meta.url), 'utf8')
const denied = () => { throw new Error('Unexpected access to page content') }

// Only the DOM surface needed by the probe. Any attempt to read content or mutate a node fails.
function element(localName, { attrs = {}, css = {}, states = [], box = {}, children = [] } = {}) {
  const node = {
    localName, parentElement: null, firstElementChild: children[0] ?? null, nextElementSibling: null,
    clientWidth: 100, scrollWidth: 100, clientHeight: 24, scrollHeight: 24, ...box,
    css: {
      opacity: '1', visibility: 'visible', overflowX: 'visible', overflowY: 'visible', ...css,
      getPropertyValue(name) { return css[name] ?? '' }
    },
    getAttribute(name) {
      if (['id', 'value', 'title', 'href', 'aria-label', 'class'].includes(name)) denied()
      return attrs[name] ?? null
    },
    closest(selector) {
      const attr = selector.slice(1, -1)
      for (let el = this; el; el = el.parentElement) {
        if (selector.startsWith(':') ? el.matches(selector) : el.getAttribute(attr) !== null) return el
      }
      return null
    },
    matches(selector) { return states.includes(selector) },
    getBoundingClientRect() { return { width: this.clientWidth, height: this.clientHeight } },
    checkVisibility() { return !states.includes('hidden') }
  }
  for (const key of ['textContent', 'innerText', 'innerHTML', 'value', 'id', 'href', 'className']) {
    Object.defineProperty(node, key, { get: denied })
  }
  children.forEach((child, index) => {
    child.parentElement = node
    child.nextElementSibling = children[index + 1] ?? null
    Object.freeze(child)
  })
  return node
}

function probe(children, fonts) {
  const body = Object.freeze(element('body', { children }))
  const document = Object.freeze({ body, fonts })
  const result = runInNewContext(source, { document, getComputedStyle: el => el.css }, { timeout: 3000 })
  return JSON.parse(JSON.stringify(result))
}

test('explicit peers share language and state, with no content, CSS values or attribute values in reports', () => {
  const role = { 'data-type-role': 'private-role' }
  const css = { 'font-size': '14px', 'font-family': 'private-face' }
  const sample = (attributes = {}, extra = {}) => element('span', { attrs: { ...role, ...attributes }, css, ...extra })
  const result = probe([
    element('div', { children: [sample({ lang: 'ja' }), sample({}, { states: ['hidden'] })] }),
    sample(), sample({ 'data-type-role': 'private-other' }),
    sample({ 'aria-selected': 'true' }), sample({}, { states: [':disabled'] }),
    element('div', { attrs: { 'data-type-state': 'private-active' }, children: [sample()] }),
    sample({}, { css: { ...css, 'font-weight': '700', 'font-family': 'private-second' } }),
    sample(), sample({}, { states: [':focus'] })
  ])
  assert.equal(result.peers, 2)
  assert.equal(result.hints.length, 1)
  const [hint] = result.hints
  assert.equal(hint.code, 'check-role-style')
  assert.equal(hint.peer, 'body > :nth-child(2)')
  assert.equal(hint.path, 'body > :nth-child(7)')
  assert.deepEqual(hint.fields.sort(), ['font-family', 'font-weight'])
  assert.doesNotMatch(JSON.stringify(result), /private-/)
})

test('unmarked controls compare to their parents, never to unrelated controls or input contents', () => {
  const css = { 'font-size': '13px' }
  const result = probe([
    element('div', { css, children: [element('button', { css })] }),
    element('input', { css: { ...css, overflowX: 'hidden' }, box: { scrollWidth: 500 } }),
    element('button', { css: { 'font-weight': '700' } }),
    element('button', { css, states: ['hidden'] })
  ])
  assert.equal(result.peers, 0)
  assert.deepEqual(result.counts, { 'check-control-font': 1 })
  assert.deepEqual(result.hints[0].fields, ['font-size'])
  assert.equal(result.hints[0].path, 'body > :nth-child(2)')
})

test('labels inside disabled controls and localized containers stay separate from active defaults', () => {
  const label = size => element('span', { attrs: { 'data-type-role': 'label' }, css: { 'font-size': size } })
  const result = probe([
    element('button', { children: [label('14px')] }),
    element('button', { states: [':disabled'], children: [label('13px')] }),
    element('button', { attrs: { lang: 'zh-Hans' }, children: [label('16px')] }),
    element('button', { attrs: { lang: 'zh-hans' }, children: [label('16px')] })
  ])
  assert.equal(result.peers, 1)
  assert.deepEqual(result.hints, [])
})

test('clipping is a geometry hint on either axis, ignoring scrolling and rounding noise', () => {
  const css = { overflowX: 'hidden', overflowY: 'clip' }
  const box = { scrollHeight: 50, scrollWidth: 145 }
  const result = probe([
    element('p', { css, box }), element('p', { css, box: { scrollWidth: 101 } }),
    element('p', { css: { overflowX: 'auto', overflowY: 'scroll' }, box }),
    element('p', { css, box: { scrollHeight: 40 } }),
    element('p', { css, box: { clientWidth: 0, scrollWidth: 130 } })
  ])
  assert.deepEqual(result.counts, { 'check-clipping': 2 })
  assert.deepEqual(result.hints.map(h => h.axes), [['x', 'y'], ['y']])
})

test('plain text boxes can be located without traversing or reading text or excluded subtrees', () => {
  const box = { firstChild: { nodeType: 3, get data() { return denied() } }, scrollWidth: 120 }
  const css = { overflowX: 'hidden' }
  const result = probe([
    element('svg', { children: [element('p', { box, css })] }),
    element('div', { box, css }),
    element('div', { box: { ...box, isContentEditable: true }, css })
  ])
  assert.deepEqual(result.hints, [{ code: 'check-clipping', path: 'body > :nth-child(2)', axes: ['x'] }])
})

test('font set completion can include errors and does not reveal names or load any faces', () => {
  const faces = ['error', 'loaded', 'unloaded'].map(status => ({ status, get family() { return denied() }, load: denied }))
  const set = Object.assign(faces, { status: 'loaded', check: denied, load: denied })
  assert.deepEqual(probe([], set).fonts, { status: 'loaded', sampled: 3, errors: 1, truncated: false })
  assert.equal(probe([]).fonts.status, 'unavailable')
  const many = Object.assign(Array(513).fill(faces[0]), { status: 'loading' })
  assert.deepEqual(probe([], many).fonts, { status: 'loading', sampled: 512, errors: 512, truncated: true })
})

test('separate limits on traversal depth, visited elements and retained hints are visible', () => {
  const many = Array.from({ length: 5001 }, () => element('p', {
    css: { overflowX: 'clip' }, box: { scrollWidth: 180 }
  }))
  const result = probe(many)
  assert.equal(result.visited, 5000)
  assert.equal(result.truncated, true)
  assert.equal(result.hints.length, 80)
  assert.equal(result.omitted, 4920)
  assert.equal(result.counts['check-clipping'], 5000)
  let deep = element('p')
  for (let i = 0; i < 40; i++) deep = element('div', { children: [deep] })
  const depth = probe([deep, element('p')])
  assert.equal(depth.visited, 33)
  assert.equal(depth.truncated, true)
  assert.equal(depth.inspected, 1)
})
