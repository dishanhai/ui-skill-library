#!/usr/bin/env node
import { readFileSync } from 'node:fs'
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import { z } from 'zod'
import { artStyles, brief, catalog, documents, inputs, skills, surfaces, tasks, typographyChecks } from './library.mjs'

const { version } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))
const server = new McpServer({ name: 'ui-skill-library', version }, {
  instructions: 'Use get_ui_brief for each interface surface. Identify the actual host independently of its preview. Add typography checks when type is in scope, keeping the requested style. For standalone illustration, painting, space rendering or identity work, use read_ui_guide directly.'
})
const annotations = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false }
const text = value => ({ content: [{ type: 'text', text: value }] })

server.registerTool('list_ui_skills', {
  description: 'List design skills, typography checks, artwork treatments, surface IDs, tasks, input methods and guides.',
  inputSchema: {},
  annotations
}, () => text(catalog()))

server.registerTool('get_ui_brief', {
  description: 'Start UI design or review here. Add task for layout and typography for focused type checks. Set review to true for the eight-step UI/UX audit. Pick game-terminal for in-game machines, even in HTML demos.',
  inputSchema: {
    surface: z.enum(surfaces).describe('Where the action happens. Use game for unspecified game screens or unknown if the host is unclear.'),
    task: z.enum(tasks).optional().describe('Dominant user goal in this region, e.g. compare readings, monitor a process or recover a failed import. Omit when unclear.'),
    typography: z.array(z.enum(typographyChecks)).min(1).max(typographyChecks.length).optional()
      .describe('Type checks to add to any style, e.g. ["mixed-script","numbers"] for Chinese and changing readings. Omit for unrelated tasks.'),
    review: z.boolean().optional().describe('Include the shared UI/UX audit for reviews, cleanup or acceptance. Request once across surfaces.'),
    style: z.enum(skills).optional().describe('Requested style ID. Omit to keep existing visuals.'),
    art: z.enum(artStyles).optional().describe('Optional artwork or sky background, independent of the interface style. Omit when no artwork is requested.'),
    inputs: z.array(z.enum(inputs)).max(inputs.length).optional().describe('Supported input methods to verify, e.g. keyboard and pointer.')
  },
  annotations
}, args => text(brief(args)))

server.registerTool('read_ui_guide', {
  description: 'Read a complete SKILL.md or a named Markdown reference from this library. Use list_ui_skills for valid names. Examples and scripts are not executed.',
  inputSchema: {
    skill: z.enum(skills).describe('Skill ID'),
    guide: z.string().regex(/^[a-z0-9-]{1,64}$/).optional().describe('Reference name without extension, e.g. surfaces. Omit for SKILL.md.')
  },
  annotations
}, ({ skill, guide }) => {
  const body = documents.get(skill + (guide ? '/references/' + guide + '.md' : '/SKILL.md'))
  return body ? text(body) : { ...text('Unknown guide for this skill. Check list_ui_skills.'), isError: true }
})

for (const [name, body] of documents) {
  const mimeType = 'text/markdown'
  server.registerResource(name, 'ui-skill://library/' + name, { mimeType }, uri => ({
    contents: [{ uri: uri.href, mimeType, text: body }]
  }))
}

if (process.argv[2] === '--check') {
  console.error(`UI Skill Library ${version} · ${skills.length} skills · ${documents.size} documents`)
} else {
  await server.connect(new StdioServerTransport())
}
