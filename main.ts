import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const entry =
  'I cut the call at your wedding vows, Priya, because in 9 years you thanked me zero times and your barista 312.'

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output'

if (entry.length < 1 || entry.length > 140 || entry.trim().length === 0) {
  throw new Error(`entry must be 1-140 non-blank characters, got ${entry.length}`)
}

mkdirSync(outDir, { recursive: true })
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8')
