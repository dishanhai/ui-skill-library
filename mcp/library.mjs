import { readFileSync, realpathSync } from 'node:fs'
import { join } from 'node:path'

const root = realpathSync(new URL('../', import.meta.url))
const manifest = JSON.parse(readFileSync(join(root, 'MANIFEST.json'), 'utf8'))
export const skills = manifest.skills
export const documents = new Map()

// Preload only published Markdown. Client arguments are never filesystem paths.
for (const { path } of manifest.files) {
  const match = /^([a-z0-9-]+)\/(?:SKILL|references\/[a-z0-9-]+)\.md$/.exec(path)
  if (!match || !skills.includes(match[1])) continue
  const file = join(root, path)
  if (realpathSync(file) !== file) throw new Error('Unexpected link in ' + path)
  documents.set(path, readFileSync(file, 'utf8').replaceAll('\r\n', '\n'))
}

// Lowercase H2 IDs are also the public MCP enum values. Prose headings stay in the guide.
const rules = documents.get('vibe-ui-ux/references/surfaces.md')
const [intro, ...parts] = rules.split(/^## /m)
const sections = new Map()
for (const part of parts) {
  const id = part.split('\n', 1)[0]
  if (!/^[a-z-]+$/.test(id)) continue
  if (sections.has(id)) throw new Error('Duplicate surface section ' + id)
  sections.set(id, '## ' + part.trim())
}
export const surfaces = [...sections.keys()].filter(id => !id.startsWith('input-'))
export const inputs = [...sections.keys()].filter(id => id.startsWith('input-')).map(id => id.slice(6))

const directions = new Map()
const guides = new Map()
for (const skill of skills) {
  const entry = documents.get(skill + '/SKILL.md')
  const section = entry?.split(/^## Target surface\n/m)[1]?.split(/^## /m)[0].trim()
  if (!section) throw new Error('Missing Target surface in ' + skill)
  directions.set(skill, section)
  const prefix = skill + '/references/'
  guides.set(skill, [...documents.keys()].filter(p => p.startsWith(prefix)).map(p => p.slice(prefix.length, -3)))
}

export function catalog() {
  return [
    'Choose the final surface before the style. Use unknown if the context is unresolved.',
    'Surfaces · ' + surfaces.join(', '),
    'Inputs · ' + inputs.join(', '),
    'Skills and optional guide names for read_ui_guide',
    ...skills.map(skill => '- ' + [skill, ...guides.get(skill)].join(' · '))
  ].join('\n')
}

export function brief({ surface, style = 'vibe-ui-ux', inputs = [] }) {
  const result = [intro.trim(), 'Selected surface · ' + surface]
  if (surface.startsWith('game-')) result.push(sections.get('game'))
  result.push(sections.get(surface))
  for (const input of new Set(inputs)) result.push(sections.get('input-' + input))
  result.push(
    '## ' + style + ' · Adapt only examples that fit ' + surface,
    directions.get(style),
    'Use read_ui_guide with skill "' + style + '" for the full rules. ' +
      'Preserve the target interaction and verify it with the requested inputs. State what was simulated.'
  )
  return result.join('\n\n')
}
