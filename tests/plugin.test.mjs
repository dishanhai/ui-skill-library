import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { test } from 'node:test'
import { brief, documents, skills } from '../mcp/library.mjs'

const root = new URL('../', import.meta.url)
const read = path => readFileSync(new URL(path, root), 'utf8').replaceAll('\r\n', '\n')
const workflow = 'plugins/ui-skill-library/skills/ore-terminal/'

test('Ore Terminal ships only as a UI Skill Library workflow with a local study', () => {
  assert.ok(!existsSync(new URL('plugins/ore-terminal/', root)))
  const { files } = JSON.parse(read('MANIFEST.json'))
  assert.ok(!files.some(({ path }) => path.startsWith('plugins/ore-terminal/')))
  assert.ok(!skills.includes('ore-terminal'))
  const body = read(workflow + 'SKILL.md')
  assert.match(body, /^---\nname: ore-terminal\n/)
  assert.ok(body.includes('](../ore-ui/assets/tokens.json)'))
  assert.deepEqual(JSON.parse(read(workflow + '../ore-ui/assets/tokens.json')), JSON.parse(read('ore-ui/assets/tokens.json')))
  for (const asset of ['column.html', 'column-ore.css']) {
    assert.ok(body.includes('](assets/' + asset + ')'), asset)
  }
  const readme = read('README.md')
  assert.ok(readme.includes('$ui-skill-library:ore-terminal'))
  assert.doesNotMatch(readme, /codex plugin add ore-terminal@dishanhai-ui|plugins\/ore-terminal\//)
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
      assert.ok(body.includes('](../' + key + '.md)'), key)
      assert.equal(read(workflow + '../' + key + '.md'), documents.get(key + '.md'), key)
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
