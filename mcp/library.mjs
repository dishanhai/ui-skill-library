import { readFileSync, realpathSync } from 'node:fs'
import { join } from 'node:path'

const root = realpathSync(new URL('../', import.meta.url))
const manifest = JSON.parse(readFileSync(join(root, 'MANIFEST.json'), 'utf8'))
export const skills = manifest.skills
export const artStyles = ['hand-drawn', 'oil-painting', 'space-rendering']
export const documents = new Map()

// Preload only published Markdown. Client arguments are never filesystem paths.
for (const { path } of manifest.files) {
  const match = /^([a-z0-9-]+)\/(?:SKILL|references\/[a-z0-9-]+)\.md$/.exec(path)
  if (!match || !skills.includes(match[1])) continue
  const file = join(root, path)
  if (realpathSync(file) !== file) throw new Error('Unexpected link in ' + path)
  documents.set(path, readFileSync(file, 'utf8').replaceAll('\r\n', '\n'))
}

// Guides own their public IDs. The playbook follows the game IDs.
function readSections(path) {
  const [intro, ...parts] = documents.get(path).split(/^## /m)
  const sections = new Map()
  for (const part of parts) {
    const [id, ...lines] = part.split('\n')
    if (!/^[a-z-]+$/.test(id)) continue
    const body = lines.join('\n').trim()
    if (!body || sections.has(id)) throw new Error('Empty or duplicate section ' + id + ' in ' + path)
    sections.set(id, body)
  }
  return { intro: intro.trim(), sections }
}
const { intro, sections } = readSections('vibe-ui-ux/references/surfaces.md')
const { intro: taskIntro, sections: taskGuides } = readSections('vibe-ui-ux/references/tasks.md')
export const tasks = [...taskGuides.keys()]
const { intro: typeIntro, sections: typeChecks } = readSections('ui-typography/references/checks.md')
export const typographyChecks = [...typeChecks.keys()]
const { sections: playbook } = readSections('game-terminal-ui/references/playbook.md')
const audit = documents.get('vibe-ui-ux/references/audit.md')
if (!audit?.trim()) throw new Error('Missing UI/UX audit in the library catalog')
const surfaceSection = id => '## ' + id + '\n\n' + sections.get(id)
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
    'Optional task · ' + tasks.join(', '),
    'Optional typography · ' + typographyChecks.join(', '),
    'Inputs · ' + inputs.join(', '),
    'Optional art layer · ' + artStyles.join(', '),
    'Skills and optional guide names for read_ui_guide',
    ...skills.map(skill => '- ' + [skill, ...guides.get(skill)].join(' · '))
  ].join('\n')
}

export function brief({ surface, task, style = 'vibe-ui-ux', art, inputs = [], typography = [], review = false }) {
  const result = [intro, 'Selected surface · ' + surface]
  if (surface.startsWith('game-')) result.push(surfaceSection('game'))
  result.push(surfaceSection(surface))
  if (playbook.has(surface)) result.push(playbook.get(surface))
  for (const input of new Set(inputs)) result.push(surfaceSection('input-' + input))
  if (task !== undefined) {
    if (!taskGuides.has(task)) throw new Error('Unknown UI task')
    result.push(taskIntro, '## ' + task + '\n\n' + taskGuides.get(task))
  }
  if (typography.length) {
    result.push(typeIntro)
    for (const id of new Set(typography)) {
      if (!typeChecks.has(id)) throw new Error('Unknown typography check')
      result.push('## ' + id + '\n\n' + typeChecks.get(id))
    }
  }
  result.push(
    '## ' + style + ' · Adapt only examples that fit ' + surface,
    directions.get(style),
    'Use read_ui_guide with skill "' + style + '" for the full rules.'
  )
  if (art && art !== style) {
    result.push(
      '## ' + art + ' · Artwork only',
      'Keep the interface and its behavior. Apply this treatment only to the requested artwork.',
      directions.get(art),
      'Use read_ui_guide with skill "' + art + '" for the relevant techniques.'
    )
  }
  const guidance = result.join('\n\n') + ' Preserve the target interaction and verify it with the requested inputs. State what was simulated.'
  return review ? guidance + '\n\n' + audit : guidance
}
