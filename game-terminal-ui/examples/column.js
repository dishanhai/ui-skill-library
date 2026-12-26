// Local simulation. Store ratios in tenths and keep each tower's operation independent.
const el = id => document.getElementById(id)
function column(id, ratio, blocked) {
  return { id, confirmed: ratio, draft: ratio, blocked, phase: 'idle' }
}
const towers = [column('01', 20, true), column('02', 15, false)]
const simulatedSettings = new Map(towers.map(t => [t.id, t.confirmed]))
let current = towers[0]
let submissions = 0
const format = value => (value / 10).toFixed(1)
const locked = tower => tower.phase === 'pending' || tower.phase === 'unknown'
const changed = tower => tower.draft !== tower.confirmed
const messages = {
  pending: '等待回执…',
  unknown: '结果待核实',
  accepted: '已应用回流比',
  rejected: '模拟拒绝，草稿已保留',
  draft: '回流比尚未应用'
}
function render() {
  const t = current
  const full = t.blocked
  el('unit').textContent = t.id
  el('state').textContent = full ? '⚠ B 口堵塞' : '▶ 运行中'
  el('panel').classList.toggle('fault', full)
  el('blocked').checked = full
  el('feed').textContent = full ? 0 : 60
  el('light').textContent = full ? 0 : 42
  el('heavy').textContent = full ? 0 : 18
  el('inspect').textContent = full ? '检查堵塞 ›' : '查看储罐 ›'
  el('draft').textContent = format(t.draft)
  el('confirmed').textContent = format(t.confirmed)
  el('plus').setAttribute('aria-disabled', locked(t) || t.draft === 30)
  el('minus').setAttribute('aria-disabled', locked(t) || t.draft === 10)
  el('apply').setAttribute('aria-disabled', locked(t) || !changed(t))
  el('apply').textContent = locked(t) ? '已提交' : '应用设置'
  el('notice').textContent = messages[t.phase] || (full ? '重馏分罐已满，整塔暂停' : '两路出料通畅')
  el('reconcile').hidden = t.phase !== 'unknown'
  el('count').textContent = submissions
  el('back').textContent = changed(t) && !locked(t) ? '放弃草稿' : '关闭'
  el('close').setAttribute('aria-label', el('back').textContent)
}
function adjust(step) {
  if (locked(current)) return
  const value = current.draft + step
  if (value < 10 || value > 30) return
  current.draft = value
  current.phase = changed(current) ? 'draft' : 'idle'
  render()
}
el('plus').onclick = () => adjust(1)
el('minus').onclick = () => adjust(-1)
el('switch').onclick = () => {
  current = current === towers[0] ? towers[1] : towers[0]
  render()
}
el('blocked').onchange = event => {
  current.blocked = event.target.checked
  render()
}
el('apply').onclick = () => {
  const tower = current
  if (locked(tower) || !changed(tower)) return
  const outcome = el('mode').value
  const target = tower.draft
  tower.phase = 'pending'
  submissions++
  render()
  setTimeout(() => {
    if (outcome === 'reject') {
      tower.phase = 'rejected'
    } else {
      simulatedSettings.set(tower.id, target)
      if (outcome === 'delay') tower.phase = 'unknown'
      else {
        tower.confirmed = target
        tower.phase = 'accepted'
      }
    }
    if (current === tower) render()
  }, 1200)
}
el('reconcile').onclick = () => {
  if (current.phase !== 'unknown') return
  // This simulation models a successful change with a lost reply. Querying it sends no new edit.
  current.confirmed = simulatedSettings.get(current.id)
  current.phase = 'accepted'
  render()
  el('plus').focus()
}
el('inspect').onclick = () => {
  const full = current.blocked
  el('where').textContent = current.id + ' 塔 · B 口重馏分罐'
  el('gauge').value = full ? 8000 : 3200
  el('gauge').classList.toggle('full', full)
  el('capacity').textContent = el('gauge').value + ' / 8000 mB'
  el('reason').textContent = full
    ? '储罐已满，整塔暂停。请检查下游管道和储罐余量。调整回流比无法解除堵塞。'
    : '储罐仍有余量，B 口可以出料。'
  el('detail').showModal()
}
el('detail').onclose = () => {
  // A queued close can arrive after the player has already moved to a new control.
  if (document.activeElement === document.body && !el('panel').hidden) el('inspect').focus()
}
el('open').onclick = () => {
  el('open').hidden = true
  el('panel').hidden = false
  el('inspect').focus()
}
function back() {
  if (changed(current) && !locked(current)) {
    current.draft = current.confirmed
    current.phase = 'idle'
    render()
    return
  }
  el('panel').hidden = true
  el('open').hidden = false
  el('open').focus()
}
el('close').onclick = back
document.addEventListener('keydown', event => {
  if (event.repeat && ['Enter', ' ', 'Escape'].includes(event.key)) event.preventDefault()
  if (event.defaultPrevented || el('detail').open || el('panel').hidden) return
  if (event.key === 'Escape') {
    event.preventDefault()
    back()
  }
})
render()

// A fixed pixel landscape keeps the terminal legible over both sky and buildings.
function landscape() {
  const canvas = el('horizon')
  const w = canvas.width = Math.ceil(innerWidth / 3)
  const h = canvas.height = Math.ceil(innerHeight / 3)
  const ctx = canvas.getContext('2d')
  let seed = 45
  const rand = n => Math.floor((seed = seed * 16807 % 2147483647) / 2147483647 * n)
  const sky = ctx.createLinearGradient(0, 0, 0, h)
  for (const [pos, color] of [[0, '#101832'], [.3, '#455079'], [.53, '#b67d7b'], [.7, '#efad7a']]) {
    sky.addColorStop(pos, color)
  }
  ctx.fillStyle = sky
  ctx.fillRect(0, 0, w, h)
  for (let i = 0; i < w / 2; i++) {
    ctx.fillStyle = rand(3) ? '#d5d9ef60' : '#ffe4c7bb'
    ctx.fillRect(rand(w), rand(h * .34), 1, 1)
  }
  for (let i = 0; i < 34; i++) {
    ctx.fillStyle = '#edb2a024'
    ctx.fillRect(rand(w), rand(h * .29) + Math.floor(h * .32), rand(64) + 6, 1 + rand(2))
  }
  for (const [layer, color] of ['#694f63', '#3b364f', '#202336', '#11192a'].entries()) {
    for (let x = -4; x < w;) {
      const wide = 7 + rand(24)
      const y = Math.floor(h * (.64 + layer * .09)) - rand(h * .12)
      ctx.fillStyle = color
      ctx.fillRect(x, y, wide, h - y)
      if (rand(3)) {
        const top = y - rand(h * .2) - 6
        ctx.fillRect(x + 3, top, 3, y - top)
        ctx.fillRect(x + 2, top + 4, 5, 1)
        ctx.fillStyle = '#ffbe91'
        ctx.fillRect(x + 4, top - 1, 1, 1)
      }
      for (let k = 2; k < wide - 1; k += 3) {
        ctx.fillStyle = rand(3) ? '#fac29699' : '#9fb7d380'
        if (rand(2)) ctx.fillRect(x + k, y + 4, 2, 1)
      }
      x += wide + rand(2)
    }
  }
}
window.addEventListener('resize', landscape)
landscape()
