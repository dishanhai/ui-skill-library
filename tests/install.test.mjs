import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8')

test('one-click links and Windows setup use the same pinned server as the CLI', () => {
  const readme = read('README.md')
  const cli = readme.match(/^codex mcp add ui-skill-library -- npx (.+)$/m)
  assert.ok(cli, 'Missing Codex registration command')
  const args = cli[1].trim().split(' ')
  const config = { command: 'npx', args }
  assert.match(args[3], /^--package=https:\/\/codeload\.github\.com\/dishanhai\/ui-skill-library\/tar\.gz\/[a-f0-9]{40}$/)
  assert.deepEqual(args, ['--yes', '--ignore-scripts', '--prefer-offline', args[3], 'ui-skill-library-mcp'])

  const urls = [...readme.matchAll(/\]\((https:\/\/[^)]+\?name=ui-skill-library&config=[^)]+)\)/g)].map(m => new URL(m[1]))
  assert.deepEqual(urls.map(u => u.hostname + u.pathname), ['insiders.vscode.dev/redirect/mcp/install', 'cursor.com/en/install-mcp'])
  const json = readme.match(/```json\s+([\s\S]+?)\s+```/)
  assert.deepEqual(JSON.parse(json[1]).mcpServers['ui-skill-library'], config)
  for (const url of urls) {
    const value = url.searchParams.get('config')
    const decoded = url.hostname === 'cursor.com' ? Buffer.from(value, 'base64').toString() : value
    assert.deepEqual(JSON.parse(decoded), config)
  }
  const setup = read('Install-Codex.cmd')
  const { version } = JSON.parse(read('package.json'))
  const revision = args[3].split('/').at(-1)
  assert.ok(readme.includes('[the pinned ' + version + ' source](https://github.com/dishanhai/ui-skill-library/commit/' + revision + ')'))
  assert.ok(readme.includes('\nnpx ' + args.join(' ') + ' --check'))
  assert.ok(setup.includes('UI Skill Library ' + version + ' for Codex'))
  assert.ok(setup.includes(cli[0].trim()))
  assert.ok(setup.includes('npx ' + args.join(' ') + ' --check'))
})
