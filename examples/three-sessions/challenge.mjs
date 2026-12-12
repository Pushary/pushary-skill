import { mkdirSync, mkdtempSync, lstatSync, readFileSync, readdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const sessions = ['quiet', 'desk', 'away']
const resultFile = 'decision.txt'

function start() {
  const root = mkdtempSync(join(tmpdir(), 'three-sessions-'))
  for (const session of sessions) mkdirSync(join(root, session))
  console.log(root)
}

/** @param {string} directory @returns {string | null} */
function readDecision(directory) {
  if (!lstatSync(directory).isDirectory()) return null
  const files = readdirSync(directory)
  if (files.length === 0) return ''
  if (files.length !== 1 || files[0] !== resultFile) return null
  const path = join(directory, resultFile)
  const stat = lstatSync(path)
  if (!stat.isFile() || stat.size > 32) return null
  return readFileSync(path, 'utf8') || null
}

/**
 * @param {string} session
 * @param {string | null} decision
 * @returns {boolean}
 */
function matchesSession(session, decision) {
  if (session === 'quiet') return decision === ''
  return decision === session || decision === session + '\n' || decision === session + '\r\n'
}

/** @param {string} root */
function check(root) {
  if (!lstatSync(root).isDirectory()) throw new Error('Expected a run directory.')
  const folders = readdirSync(root)
  if (folders.length !== sessions.length || !sessions.every(session => folders.includes(session))) {
    console.error('Expected exactly three session folders.')
    process.exitCode = 1
    return
  }
  const failures = sessions.filter(session => !matchesSession(session, readDecision(join(root, session))))
  if (failures.length) {
    console.error('Unexpected files or contents in ' + failures.join(', '))
    process.exitCode = 1
    return
  }
  console.log('File results match. Verify the phone alerts, prompt and answering session separately.')
}

const [command, root, ...extra] = process.argv.slice(2)
try {
  if (command === 'start' && root === undefined) start()
  else if (command === 'check' && root && !extra.length) check(root)
  else {
    console.error('Usage: node challenge.mjs start | check <run-directory>')
    process.exitCode = 2
  }
} catch (error) {
  console.error(error.message)
  process.exitCode = 2
}
