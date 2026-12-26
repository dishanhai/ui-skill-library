// Codex installs a single plugin directory. Mirror only published library files
// into that boundary, keeping all sibling links usable without a checkout.
import { existsSync, lstatSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { pathToFileURL } from 'node:url'

const root = join(import.meta.dirname, '..')
const manifest = JSON.parse(readFileSync(join(root, 'MANIFEST.json'), 'utf8'))
const target = 'plugins/ui-skill-library/'
const specialist = 'plugins/ore-terminal/skills/'

function file(path) {
  let current = root
  for (const part of path.split('/')) {
    if (!/^[a-zA-Z0-9][a-zA-Z0-9._-]*$/.test(part)) throw new Error('Invalid path ' + path)
    current = join(current, part)
    if (lstatSync(current, { throwIfNoEntry: false })?.isSymbolicLink()) {
      throw new Error('Unexpected link in ' + path)
    }
  }
  return current
}

function agent(source, skill) {
  // Keep standalone prompts in the source tree. Scope plugin prompts when
  // users also have an independent copy of a skill or the Ore Terminal plugin.
  const original = skill === 'ore-terminal' ? 'ore-terminal:ore-terminal' : skill
  const prompt = '$ui-skill-library:' + skill
  const text = source.toString('utf8').replaceAll('\r\n', '\n')
    .replace('$' + original + ' ', prompt + ' ')
    // The standalone all-products list uses names outside the portable schema.
    // The default covers all hosts without depending on conflicting aliases.
    .replace('  products:\n  - chatgpt\n  - codex\n  - api\n  - atlas\n', '')
  if (!text.includes(prompt + ' ') || text.includes('  products:\n')) {
    throw new Error('Check plugin metadata for ' + skill)
  }
  return Buffer.from(text)
}

export function libraryFiles() {
  const sources = new Set([...manifest.skills, 'artwork'])
  const files = new Map()
  for (const { path } of manifest.files) {
    let relative
    if (sources.has(path.split('/')[0])) relative = path
    else if (path.startsWith(specialist)) relative = path.slice(specialist.length)
    else continue
    const [skill] = relative.split('/')
    const dest = target + 'skills/' + relative
    if (skill === 'ui-design' || files.has(dest)) throw new Error('Conflicting entry ' + path)
    let data = readFileSync(file(path))
    // Only the full package has a sibling Vibe guide for this standalone plugin.
    if (relative === 'ore-terminal/SKILL.md') {
      const link = 'For UI reviews, apply the [eight-step audit](../vibe-ui-ux/references/audit.md) alongside the machine checks below.'
      data = Buffer.from(data.toString('utf8').replace('## Pick the active layer', link + '\n\n## Pick the active layer'))
    }
    files.set(dest, relative.endsWith('/agents/openai.yaml') ? agent(data, skill) : data)
  }
  return files
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const files = libraryFiles()
  for (const [path, data] of files) {
    const dest = file(path)
    if (existsSync(dest) && readFileSync(dest).equals(data)) continue
    mkdirSync(dirname(dest), { recursive: true })
    writeFileSync(dest, data)
  }
  console.log('Built UI Skill Library plugin from ' + files.size + ' published files')
}
