import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { join, relative, resolve, sep } from 'node:path'
import { test } from 'node:test'
import { brief, documents, inputs, skills, surfaces } from '../mcp/library.mjs'
import { libraryFiles } from '../scripts/build-library-plugin.mjs'

const root = resolve(import.meta.dirname, '..')
const plugin = 'plugins/ui-skill-library/'
const entry = plugin + 'skills/ui-design/'
const ore = plugin + 'skills/ore-terminal/'
const icons = { small: 'assets/icon-small.svg', large: 'assets/icon.svg' }
const read = path => readFileSync(join(root, path), 'utf8').replaceAll('\r\n', '\n')
const json = path => JSON.parse(read(path))
const externalAsset = /(?:\b(?:src|srcset|href|poster)\s*=|\b(?:url|fetch|import)\s*\()\s*["']?(?:https?:)?\/\/|@import\b/i
const normalize = (file, bytes) => bytes.includes(0) || /\.(jpg|png)$/.test(file)
  ? bytes : Buffer.from(bytes.toString('utf8').replaceAll('\r\n', '\n'))

test('the full plugin is self-contained and mirrors published sources, including binary assets', () => {
  const files = libraryFiles()
  const expected = [
    ...files.keys(), plugin + 'plugin.json', plugin + 'mcp.json',
    ...[plugin, entry, ore].flatMap(base => Object.values(icons).map(file => base + file)),
    entry + 'SKILL.md', entry + 'agents/openai.yaml', entry + 'assets/compare.html',
    ore + 'SKILL.md', ore + 'agents/openai.yaml', ore + 'assets/column.html', ore + 'assets/column-ore.css'
  ]
  const actual = []
  for (const file of readdirSync(join(root, plugin), { recursive: true, withFileTypes: true })) {
    assert.ok(!file.isSymbolicLink(), file.name)
    if (file.isFile()) actual.push(relative(root, join(file.parentPath, file.name)).split(sep).join('/'))
  }
  assert.deepEqual(actual.sort(), expected.sort())
  for (const [path, bytes] of files) {
    const copy = readFileSync(join(root, path))
    assert.ok(normalize(path, copy).equals(normalize(path, bytes)), 'Rebuild ' + path)
  }
  for (const [path, body] of documents) {
    assert.equal(read(plugin + 'skills/' + path), body, path)
  }
  for (const name of ['SOURCES.md', 'millennium-long-form.png', 'asteria-long-form.png']) {
    assert.ok(files.has(plugin + 'skills/artwork/' + name))
  }
})

test('the library and each skill have separate compact and detailed drawings', () => {
  const drawings = new Set()
  const ids = [...skills, 'ui-design', 'ore-terminal']
  function checkDrawing(file) {
    const svg = read(file)
    assert.match(svg, /<svg [^>]*viewBox="0 0 48 48"/, file)
    assert.doesNotMatch(svg, /<(?:script|image|foreignObject|text|style|use)\b|\son\w+=|\bhref=|url\((?!#)/i, file)
    // Ignore colour, strokes and hatch patterns when checking for reused shapes.
    const body = svg.replace(/<defs>[\s\S]*?<\/defs>/g, '')
    const paths = [...body.matchAll(/\bd="([^"]+)"/g)].map(m => m[1])
    assert.ok(paths.length, file)
    const drawing = [...new Set(paths)].join('|')
    assert.ok(!drawings.has(drawing), file)
    drawings.add(drawing)
    return svg
  }
  const card = json(plugin + 'plugin.json').extensions['com.openai'].interface
  assert.equal(card.composerIcon, './' + icons.small)
  assert.equal(card.logo, './' + icons.large)
  for (const file of Object.values(icons)) checkDrawing(plugin + file)
  for (const id of ids) {
    const base = plugin + 'skills/' + id + '/'
    const metadata = read(base + 'agents/openai.yaml')
    for (const [size, file] of Object.entries(icons)) {
      const pattern = new RegExp('^  icon_' + size + ': "([^"]+)"$', 'gm')
      const paths = [...metadata.matchAll(pattern)].map(m => m[1])
      assert.deepEqual(paths, ['./' + file], id + '/' + size)
      const svg = checkDrawing(base + file)
      if (skills.includes(id)) {
        assert.equal(read(id + '/' + file), svg)
        assert.ok(!documents.has(id + '/' + file))
      }
    }
  }
  assert.equal(drawings.size, (ids.length + 1) * 2)
})

test('all specialist entries can be selected directly and reached from the general workflow', () => {
  const router = read(entry + 'SKILL.md')
  const links = [...router.matchAll(/\]\((\.\.\/[^)]+)\)/g)].map(m => m[1])
  for (const path of links) {
    const file = resolve(root, entry, path)
    assert.ok(file.startsWith(join(root, plugin, 'skills') + sep))
    assert.ok(readFileSync(file).length, path)
  }
  const expected = [...skills, 'ore-terminal']
  assert.deepEqual(links.filter(l => l.endsWith('/SKILL.md')).sort(), expected.map(k => '../' + k + '/SKILL.md').sort())
  for (const name of ['Sci-Fi Game UI', 'Space Rendering', 'HDEL', 'MC Pixel Art']) {
    assert.ok(router.toLowerCase().includes(name.toLowerCase()), name)
  }
  for (const id of [...expected, 'ui-design']) {
    const dir = plugin + 'skills/' + id + '/'
    assert.ok(read(dir + 'SKILL.md').startsWith('---\nname: ' + id + '\n'))
    const metadata = read(dir + 'agents/openai.yaml')
    assert.ok(metadata.includes('$ui-skill-library:' + id + ' '), id)
    assert.doesNotMatch(metadata, /products:.*(?:CHAT\b|api\b|atlas\b)/s)
  }
  for (const id of [...surfaces, ...inputs]) assert.ok(router.includes('`' + id + '`'), id)
  const calls = [...router.matchAll(/^`(get_ui_brief|read_ui_guide)` `(\{.*\})`/gm)]
  assert.equal(calls.length, 3)
  for (const [, name, params] of calls) {
    const args = JSON.parse(params)
    if (name === 'get_ui_brief') {
      const output = brief(args)
      assert.ok(output.includes('## game-inventory\n') && output.includes('## github-ui ·'))
    } else {
      assert.ok(documents.has(args.skill + '/references/' + args.guide + '.md'))
    }
  }
})

test('all direct plugin entries can resolve the same UI audit offline, including from specialist styles', () => {
  const guide = 'vibe-ui-ux/references/audit.md'
  const folder = join(root, plugin, 'skills')
  assert.equal(read(plugin + 'skills/' + guide), documents.get(guide))
  for (const id of ['ui-design', ...skills, 'ore-terminal']) {
    const body = read(plugin + 'skills/' + id + '/SKILL.md')
    const links = [...body.matchAll(/\]\(([^)]+)\)/g)]
    const matches = links.filter(m => resolve(folder, id, m[1]) === join(folder, guide))
    assert.equal(matches.length, 1, id)
  }
})

for (const [skill, guides, page] of [
  ['vibe-ui-ux', ['tasks', 'patterns', 'verification', 'audit'], 'imports'],
  ['ui-typography', ['checks', 'cases', 'verification', 'sources'], 'specimen'],
  ['logo-design', ['cases', 'production'], 'proof'],
  ['rog-ui', ['showcase', 'controls', 'sources'], 'console'],
  ['asus-ui', ['showcase', 'controls', 'sources'], 'studio'],
  ['sci-fi-game-ui', ['styles', 'engineering'], 'console'],
  ['space-rendering', ['rendering', 'sources'], 'sky'],
  ['ore-ui', ['pixel-art'], 'pixel-art'],
  ['hand-drawn', ['media', 'cases', 'hdel'], 'hdel'],
  ['oil-painting', ['paint', 'van-gogh'], 'study']
]) {
  test(skill + ' guides and examples resolve inside both packages, only Markdown reaches MCP', () => {
    const body = read(skill + '/SKILL.md')
    const links = [...body.matchAll(/\]\(((?:references|assets)\/[^)]+)\)/g)].map(m => m[1])
    for (const guide of guides) assert.ok(links.includes('references/' + guide + '.md'), guide)
    assert.ok(links.includes('assets/' + page + '.html'), page)
    for (const link of links) {
      const path = skill + '/' + link
      const original = read(path)
      assert.equal(read(plugin + 'skills/' + path), original)
      if (link.endsWith('.md')) assert.equal(documents.get(path), original)
      else {
        assert.ok(!documents.has(path))
        assert.doesNotMatch(original, externalAsset, path)
      }
    }
  })
}

test('the marketplace offers only UI Skill Library with the pinned CLI server', () => {
  const market = json('.agents/plugins/marketplace.json')
  const pkg = json(plugin + 'plugin.json')
  const card = pkg.extensions['com.openai'].interface
  assert.equal(market.name, 'dishanhai-ui')
  assert.equal(pkg.name, 'ui-skill-library')
  assert.deepEqual(market.plugins.map(p => p.name), [pkg.name])
  const [listing] = market.plugins
  assert.deepEqual(listing.source, { source: 'local', path: './plugins/ui-skill-library' })
  assert.equal(listing.category, card.category)
  assert.equal(pkg.$schema, 'https://agent-plugins.org/schemas/1.0.0/plugin.schema.json')
  assert.equal(card.displayName, 'UI Skill Library')
  assert.ok(card.shortDescription.length <= 30)
  assert.equal(card.defaultPrompt.length, 3)
  const mcp = json(plugin + 'mcp.json')
  assert.equal(mcp.$schema, 'https://agent-plugins.org/schemas/1.0.0/mcp.schema.json')
  const args = read('README.md').match(/^codex mcp add ui-skill-library -- npx (.+)$/m)[1].trim().split(' ')
  assert.deepEqual(mcp.mcpServers, { 'ui-skill-library': { type: 'stdio', command: 'npx', args } })
  assert.ok(read('README.md').includes('codex plugin add ' + pkg.name + '@' + market.name))
})

test('the comparison and all three studies work as local plugin entry points', () => {
  const folder = plugin + 'skills/'
  const comparison = entry + 'assets/compare.html'
  assert.ok(read(entry + 'SKILL.md').includes('](assets/compare.html)'))
  assert.ok(read('rog-ui/SKILL.md').includes('](assets/handheld.html)'))
  const html = read(comparison)
  const links = [...html.matchAll(/href="([^"]+)"/g)].map(m => m[1])
  const studies = ['rog-ui/assets/console.html', 'asus-ui/assets/studio.html']
  for (const path of studies) {
    for (const view of ['showcase', 'controls']) assert.ok(links.includes('../../' + path + '#' + view))
  }
  assert.ok(links.includes('../../rog-ui/assets/handheld.html'))
  const destinations = new Set(links.map(link => resolve(root, entry, 'assets', link.split('#')[0])))
  assert.equal(destinations.size, 3)
  for (const path of [comparison, ...destinations]) {
    const file = resolve(root, path)
    assert.ok(file.startsWith(resolve(root, folder) + sep), path)
    assert.doesNotMatch(readFileSync(file, 'utf8'), externalAsset, path)
  }
})
