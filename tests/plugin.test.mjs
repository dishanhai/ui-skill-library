import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { test } from 'node:test'
import { brief, documents, skills } from '../mcp/library.mjs'

const root = new URL('../', import.meta.url)
const read = path => readFileSync(new URL(path, root), 'utf8').replaceAll('\r\n', '\n')
const folder = 'plugins/ore-terminal/'
const workflow = folder + 'skills/ore-terminal/'

test('the local marketplace exposes one portable workflow without a second server', () => {
  const market = JSON.parse(read('.agents/plugins/marketplace.json'))
  const plugin = JSON.parse(read(folder + 'plugin.json'))
  assert.equal(market.name, 'dishanhai-ui')
  const entry = market.plugins.find(p => p.name === plugin.name)
  assert.deepEqual(entry.source, { source: 'local', path: './plugins/ore-terminal' })
  assert.equal(plugin.$schema, 'https://agent-plugins.org/schemas/1.0.0/plugin.schema.json')
  const ui = plugin.extensions['com.openai'].interface
  assert.equal(entry.category, ui.category)
  assert.ok(ui.shortDescription.length <= 30)
  for (const asset of [ui.logo, ui.composerIcon]) assert.ok(read(folder + asset).includes('<svg'))
  const files = readdirSync(new URL(folder, root))
  assert.ok(!files.includes('mcp.json') && !files.includes('.mcp.json'))
  assert.deepEqual(readdirSync(new URL(folder + 'skills/', root)), ['ore-terminal'])
  assert.match(read(workflow + 'SKILL.md'), /^---\nname: ore-terminal\n/)
  assert.ok(!skills.includes('ore-terminal'))
})

test('the plugin example calls resolve to the published Ore and terminal guides', () => {
  const body = read(workflow + 'SKILL.md')
  const calls = [...body.matchAll(/^`(get_ui_brief|read_ui_guide)` `(\{.*\})`/gm)]
  const loaded = new Set()
  for (const [, method, json] of calls) {
    const args = JSON.parse(json)
    if (method === 'get_ui_brief') {
      const text = brief(args)
      assert.ok(text.includes('## game-terminal\n') && text.includes('## ore-ui ·'))
      loaded.add('brief')
    } else {
      const key = args.skill + '/references/' + args.guide
      assert.ok(documents.has(key + '.md'), key)
      loaded.add(key)
    }
  }
  for (const key of ['brief', 'ore-ui/references/themes', 'ore-ui/references/game-ui',
    'game-terminal-ui/references/terminals', 'game-terminal-ui/references/minecraft']) {
    assert.ok(loaded.has(key), key)
  }
})

test('the offline plugin demo is built from the current UI and machine sources', async () => {
  const { renderPreview } = await import('../scripts/build-ore-terminal.mjs')
  const html = read(workflow + 'assets/column.html')
  assert.equal(html, renderPreview())
  assert.ok(html.includes(read('game-terminal-ui/examples/column.js')))
  assert.ok(html.includes(read('ore-ui/assets/ore-ui.css')))
  assert.ok(read(workflow + 'assets/column-ore.css').includes('var(--ore-'))
  assert.doesNotMatch(html, /(?:src|href)="https?:/i)
})
