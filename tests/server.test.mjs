import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { after, before, test } from 'node:test'
import { Client } from '@modelcontextprotocol/sdk/client/index.js'
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js'

const root = new URL('../', import.meta.url)
const read = path => readFileSync(new URL(path, root), 'utf8').replaceAll('\r\n', '\n')
const library = JSON.parse(read('MANIFEST.json'))
const treatments = ['hand-drawn', 'oil-painting', 'space-rendering']
const target = id => read(id + '/SKILL.md').split('## Target surface\n')[1].split('\n## ')[0].trim()
const client = new Client({ name: 'library-tests', version: '1.0.0' })
const transport = new StdioClientTransport({
  command: process.execPath,
  args: [fileURLToPath(new URL('mcp/server.mjs', root))],
  cwd: import.meta.dirname
})

before(async () => client.connect(transport))
after(async () => client.close())

async function call(name, args = {}) {
  const result = await client.callTool({ name, arguments: args })
  assert.ok(!result.isError, result.content[0].text)
  return result.content[0].text
}

test('clients discover the catalog, the brief and the read tool', async () => {
  const { tools } = await client.listTools()
  assert.deepEqual(tools.map(t => t.name).sort(), ['get_ui_brief', 'list_ui_skills', 'read_ui_guide'])
  assert.ok(tools.every(t => t.annotations.readOnlyHint && !t.annotations.openWorldHint))
  const index = await call('list_ui_skills')
  for (const id of library.skills) assert.ok(index.includes(id))
  assert.match(index, /^- vibe-ui-ux .*\baudit\b/m)
  assert.match(index, /game-world/)
  assert.match(index, /surfaces/)
})

test('task selects one layout independently of host, inputs, style, art and review', async () => {
  const expected = ['read', 'browse', 'compare', 'edit', 'configure', 'monitor', 'operate', 'recover', 'showcase']
  const tool = (await client.listTools()).tools.find(t => t.name === 'get_ui_brief')
  assert.deepEqual(tool.inputSchema.properties.task.enum, expected)
  assert.ok(!tool.inputSchema.required.includes('task'))
  const catalog = await call('list_ui_skills')
  assert.ok(catalog.includes('Optional task · ' + expected.join(', ')))
  const guide = await call('read_ui_guide', { skill: 'vibe-ui-ux', guide: 'tasks' })
  const [intro, ...choices] = guide.split(/^## /m).map(x => x.trim())
  assert.deepEqual(choices.map(c => c.split('\n')[0]), expected)
  const audit = read('vibe-ui-ux/references/audit.md').trim()
  for (const args of [
    { surface: 'web', inputs: ['touch'] },
    { surface: 'game-terminal', inputs: ['gamepad'], style: 'sci-fi-game-ui', art: 'space-rendering', review: true }
  ]) {
    const original = await call('get_ui_brief', args)
    assert.ok(!original.includes(intro))
    for (const [i, task] of expected.entries()) {
      const output = await call('get_ui_brief', { ...args, task })
      const added = intro + '\n\n## ' + choices[i] + '\n\n'
      assert.ok(output.includes(added))
      assert.equal(output.replace(added, ''), original)
      assert.equal(output.split(audit).length - 1, Number(!!args.review))
      for (const [j, choice] of choices.entries()) assert.equal(output.includes(choice), i === j)
    }
  }
  for (const task of ['dashboard', '', true, ['edit'], '../audit', 'toString']) {
    const result = await client.callTool({ name: 'get_ui_brief', arguments: { surface: 'web', task } })
    assert.equal(result.isError, true)
  }
  assert.equal(await call('read_ui_guide', { skill: 'vibe-ui-ux', guide: 'patterns' }),
    read('vibe-ui-ux/references/patterns.md'))
})

test('type checks compose with an existing theme, task and audit without restyling', async () => {
  const expected = ['choose', 'hierarchy', 'mixed-script', 'alignment', 'numbers', 'loading']
  const schema = (await client.listTools()).tools.find(t => t.name === 'get_ui_brief').inputSchema
  assert.deepEqual(schema.properties.typography?.items?.enum, expected)
  assert.ok(!schema.required.includes('typography'))
  assert.ok((await call('list_ui_skills')).includes('Optional typography · ' + expected.join(', ')))
  const skill = 'ui-typography'
  const guide = await call('read_ui_guide', { skill, guide: 'checks' })
  const [intro, ...checks] = guide.split(/^## /m).map(part => part.trim())
  assert.deepEqual(checks.map(c => c.split('\n')[0]), expected)
  const audit = read('vibe-ui-ux/references/audit.md').trim()
  for (const args of [
    { surface: 'web', task: 'read' },
    { surface: 'desktop', style: 'microsoft-fluent', inputs: ['keyboard'], review: true },
    { surface: 'game-terminal', task: 'monitor', style: 'ore-ui', art: 'hand-drawn', inputs: ['gamepad'] },
    { surface: 'game-hud', style: skill, review: true }
  ]) {
    const original = await call('get_ui_brief', args)
    assert.ok(!original.includes(intro))
    for (const typography of [...expected.map(id => [id]), ['numbers', 'mixed-script', 'numbers'], expected]) {
      const withType = await call('get_ui_brief', { ...args, typography })
      const requested = [...new Set(typography)]
      const section = [intro, ...requested.map(id => '## ' + checks[expected.indexOf(id)])].join('\n\n')
      assert.equal(withType.replace(section + '\n\n', ''), original)
      assert.equal(withType.split(audit).length - 1, Number(!!args.review))
      for (const [i, check] of checks.entries()) {
        assert.equal(withType.split(check).length - 1, Number(requested.includes(expected[i])))
      }
    }
  }
  for (const typography of [[], true, 'choose', ['numbers', 'unknown'], ['../audit'], [...expected, 'numbers']]) {
    const result = await client.callTool({ name: 'get_ui_brief', arguments: { surface: 'web', typography } })
    assert.equal(result.isError, true)
  }
  assert.equal(await call('read_ui_guide', { skill, guide: 'verification' }), read(skill + '/references/verification.md'))
})

test('every named style keeps the requested surface and returns its own guidance', async () => {
  for (const style of library.skills) {
    const brief = await call('get_ui_brief', { surface: 'game-hud', style, inputs: ['gamepad'] })
    assert.match(brief, /## game-hud\b/)
    assert.match(brief, /## input-gamepad\b/)
    assert.doesNotMatch(brief, /## (web|input-touch)\b/)
    const guidance = target(style)
    assert.ok(guidance && brief.includes(guidance), style)
  }
})

test('a game in a browser and a website for players have different layout constraints', async () => {
  const game = await call('get_ui_brief', { surface: 'game-inventory', style: 'github-ui', inputs: ['keyboard', 'pointer'] })
  assert.match(game, /## game-inventory\b/)
  assert.match(game, /## input-pointer\b/)
  assert.match(game, /## input-keyboard\b/)
  assert.match(game, /@game/)
  const site = await call('get_ui_brief', { surface: 'web', style: 'github-ui' })
  assert.match(site, /## web\b/)
  assert.doesNotMatch(site, /## game\b/)
})

test('unknown context leaves structure open and never picks a brand', async () => {
  const text = await call('get_ui_brief', { surface: 'unknown' })
  assert.match(text, /## unknown\b/)
  assert.doesNotMatch(text, /## web\b|## game\b|github-ui|star-lifter-ui|rog-ui|asus-ui/)
})

test('both laptop styles keep the chosen host and resolve their own named guides', async () => {
  for (const skill of ['rog-ui', 'asus-ui']) {
    for (const [surface, input] of [['web', 'touch'], ['desktop', 'gamepad'], ['game-menu', 'keyboard']]) {
      const body = await call('get_ui_brief', { surface, style: skill, inputs: [input] })
      const headings = body.split('\n').filter(line => line.startsWith('## '))
      assert.ok(headings.includes('## ' + surface))
      assert.ok(headings.includes('## input-' + input))
      assert.equal(headings.includes('## game'), surface === 'game-menu')
      assert.ok(headings.some(line => line.startsWith('## ' + skill + ' ·')))
    }
    for (const guide of ['showcase', 'controls', 'sources']) {
      assert.equal(await call('read_ui_guide', { skill, guide }), read(skill + '/references/' + guide + '.md'))
    }
    const composition = await call('get_ui_brief', { surface: 'web', style: skill, art: 'hand-drawn' })
    assert.ok(composition.includes(target(skill)) && composition.includes(target('hand-drawn')))
  }
})

test('game briefs combine cockpit or terminal controls with the requested art and keep pixel art under Ore UI', async () => {
  const { tools } = await client.listTools()
  const styles = tools.find(t => t.name === 'get_ui_brief').inputSchema.properties.style.enum
  assert.deepEqual(styles, library.skills)
  assert.equal(new Set(styles).size, 18)
  const index = await call('list_ui_skills')
  for (const [style, surface, input, art] of [
    ['sci-fi-game-ui', 'game-terminal', 'gamepad', 'hand-drawn'],
    ['sci-fi-game-ui', 'game-hud', 'gamepad', 'space-rendering'],
    ['ore-ui', 'game-inventory', 'pointer']
  ]) {
    const body = await call('get_ui_brief', { surface, style, inputs: [input], art })
    const headings = body.split('\n').filter(line => line.startsWith('## '))
    assert.ok(headings.includes('## ' + surface))
    assert.ok(headings.includes('## input-' + input))
    assert.ok(body.includes(target(style)))
    for (const layer of treatments) assert.equal(body.includes(target(layer)), art === layer, layer)
  }
  for (const [skill, guide] of [
    ['sci-fi-game-ui', 'styles'], ['sci-fi-game-ui', 'engineering'],
    ['space-rendering', 'rendering'], ['space-rendering', 'sources'],
    ['hand-drawn', 'hdel'], ['ore-ui', 'pixel-art']
  ]) {
    const row = index.split('\n').find(line => line.startsWith('- ' + skill + ' · '))
    assert.ok(row?.split(' · ').includes(guide), skill + '/' + guide)
    assert.equal(await call('read_ui_guide', { skill, guide }), read(skill + '/references/' + guide + '.md'))
  }
  for (const id of ['hdel', 'pixel-art', 'mc-pixel-art', 'ui-design', 'ore-terminal']) {
    assert.ok(!styles.includes(id), id)
  }
})

test('a review adds the shared audit once and keeps the original host, input, style and art', async () => {
  const { tools } = await client.listTools()
  const schema = tools.find(t => t.name === 'get_ui_brief').inputSchema
  assert.equal(schema.properties.review?.type, 'boolean')
  assert.ok(!schema.required.includes('review'))
  const guide = await call('read_ui_guide', { skill: 'vibe-ui-ux', guide: 'audit' })
  assert.deepEqual([...guide.matchAll(/^## (\d+)\. /gm)].map(m => Number(m[1])), [1, 2, 3, 4, 5, 6, 7, 8])
  for (const args of [
    { surface: 'web' },
    { surface: 'game-inventory', style: 'github-ui', inputs: ['keyboard'], art: 'hand-drawn' },
    { surface: 'desktop', style: 'microsoft-fluent' },
    { surface: 'mobile', style: 'google-ui', inputs: ['touch'] },
    { surface: 'desktop', style: 'rog-ui', inputs: ['gamepad'] },
    { surface: 'web', style: 'asus-ui', art: 'oil-painting' },
    { surface: 'game-terminal', style: 'sci-fi-game-ui', inputs: ['gamepad'], art: 'hand-drawn' },
    { surface: 'game-hud', style: 'sci-fi-game-ui', inputs: ['gamepad'], art: 'space-rendering' },
    { surface: 'embedded' }, { surface: 'unknown' }
  ]) {
    const design = await call('get_ui_brief', args)
    assert.equal(await call('get_ui_brief', { ...args, review: false }), design)
    assert.ok(!design.includes(guide.trim()))
    const review = await call('get_ui_brief', { ...args, review: true })
    assert.equal(review.split(guide.trim()).length, 2)
    assert.ok(review.includes(design), args.surface)
  }
  const invalid = await client.callTool({ name: 'get_ui_brief', arguments: { surface: 'web', review: 'false' } })
  assert.equal(invalid.isError, true)
})

test('art direction composes with host guidance without changing the controls or repeating a skill', async () => {
  const tools = (await client.listTools()).tools
  const schema = tools.find(t => t.name === 'get_ui_brief').inputSchema
  assert.deepEqual(schema.properties.art.enum, treatments)
  const index = await call('list_ui_skills')
  assert.ok(index.split('\n').includes('Optional art layer · ' + treatments.join(', ')))
  assert.ok(!schema.required.includes('art'))
  for (const args of [
    { surface: 'game-menu', style: 'microsoft-fluent', inputs: ['gamepad'] },
    { surface: 'mobile', inputs: ['touch', 'keyboard'] }
  ]) {
    const original = await call('get_ui_brief', args)
    for (const art of treatments) {
      const combined = await call('get_ui_brief', { ...args, art })
      const guidance = target(art)
      assert.ok(!original.includes(guidance))
      assert.equal(combined.split(guidance).length, 2)
      assert.ok(combined.includes(target(args.style ?? 'vibe-ui-ux')))
      assert.equal(await call('get_ui_brief', { ...args, style: art, art }),
        await call('get_ui_brief', { ...args, style: art }))
    }
  }
  const invalid = await client.callTool({ name: 'get_ui_brief', arguments: { surface: 'web', art: 'apple-ui' } })
  assert.equal(invalid.isError, true)
})

test('game briefs add exactly the matching playbook section independently of the skin', async () => {
  const skill = 'game-terminal-ui'
  const guide = await call('read_ui_guide', { skill, guide: 'playbook' })
  const rules = new Map(guide.split(/^## /m).slice(1).map(section => {
    const [id, ...lines] = section.split('\n')
    return [id, lines.join('\n').trim()]
  }))
  const games = ['game', 'game-hud', 'game-menu', 'game-inventory', 'game-terminal', 'game-world']
  assert.deepEqual([...rules.keys()].sort(), games.sort())
  for (const surface of [...games, 'web', 'desktop', 'mobile', 'embedded', 'unknown']) {
    for (const options of [{}, { style: 'ore-ui' }, { style: 'star-lifter-ui' }, { style: 'github-ui' },
      { style: skill }, { style: 'apple-ui', art: 'hand-drawn' }, { art: 'oil-painting' },
      { style: 'sci-fi-game-ui', art: 'hand-drawn' }, { style: 'sci-fi-game-ui', art: 'space-rendering' }]) {
      const brief = await call('get_ui_brief', { surface, ...options })
      for (const [id, rule] of rules) {
        assert.ok(rule.length > 0)
        assert.equal(brief.split(rule).length - 1, Number(surface === id), [surface, options.style, options.art, id].join(' / '))
      }
    }
  }
})

test('each surface selects its own rules, shared game checks only when applicable, and no duplicate inputs', async () => {
  for (const surface of ['game', 'game-hud', 'game-menu', 'game-inventory', 'game-terminal', 'game-world',
    'desktop', 'mobile', 'embedded', 'web', 'unknown']) {
    const text = await call('get_ui_brief', { surface, inputs: ['touch', 'touch'] })
    const sections = text.split('\n').filter(line => line.startsWith('## '))
    assert.ok(sections.includes('## ' + surface))
    assert.equal(sections.includes('## game'), surface.startsWith('game'))
    assert.equal(sections.filter(s => s === '## input-touch').length, 1)
  }
})

test('all published skill guides round-trip through tools and resources, excluding other files', async () => {
  const docs = library.files.map(f => f.path).filter(p => /^[^/]+\/(SKILL|references\/[^/]+)\.md$/.test(p))
  const { resources } = await client.listResources()
  assert.deepEqual(resources.map(r => r.name).sort(), docs.sort())
  for (const { name, uri } of resources) {
    const [skill, folder, file] = name.split('/')
    const args = folder === 'references' ? { skill, guide: file.slice(0, -3) } : { skill }
    assert.equal(await call('read_ui_guide', args), read(name))
    const { contents } = await client.readResource({ uri })
    assert.equal(contents[0].text, read(name))
  }
})

test('invalid requests and attempts to read outside the catalog fail without killing the server', async () => {
  for (const args of [{}, { surface: 'bogus' }, { surface: 'game', inputs: ['bogus'] }, { surface: 'web', style: '../' }]) {
    const result = await client.callTool({ name: 'get_ui_brief', arguments: args })
    assert.equal(result.isError, true)
  }
  for (const guide of ['missing', 'constructor', '../../README', 'assets/issues.html', 'C:\\config']) {
    const result = await client.callTool({ name: 'read_ui_guide', arguments: { skill: 'github-ui', guide } })
    assert.equal(result.isError, true)
  }
  await assert.rejects(client.readResource({ uri: 'file:///README.md' }))
  assert.match(await call('get_ui_brief', { surface: 'game-world' }), /## game-world\b/)
})
