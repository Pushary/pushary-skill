import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdtempSync, realpathSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const cli = fileURLToPath(new URL('./challenge.mjs', import.meta.url))

test('separates runs and rejects incomplete, crossed and extra results', t => {
  const temp = mkdtempSync(join(tmpdir(), 'pilot-test-'))
  t.after(() => rmSync(temp, { recursive: true, force: true }))
  const run = (...args) => spawnSync(process.execPath, [cli, ...args], {
    encoding: 'utf8', env: { ...process.env, TMPDIR: temp, TMP: temp, TEMP: temp },
  })
  const startRun = () => {
    const result = run('start')
    assert.equal(result.status, 0, result.stderr)
    assert.ok(result.stdout.trim())
    const root = realpathSync(result.stdout.trim())
    assert.equal(dirname(root), realpathSync(temp))
    return root
  }
  const root = startRun()
  assert.notEqual(root, startRun())
  assert.equal(run('check').status, 2)
  assert.equal(run('start', root).status, 2)
  assert.equal(run('check', root, 'extra').status, 2)
  assert.equal(run('check', join(root, 'missing')).status, 2)
  assert.equal(run('check', root).status, 1)
  const desk = join(root, 'desk', 'decision.txt')
  const away = join(root, 'away', 'decision.txt')
  writeFileSync(desk, 'away')
  writeFileSync(away, 'desk')
  assert.equal(run('check', root).status, 1)
  writeFileSync(desk, 'desk')
  writeFileSync(away, 'away\n')
  assert.equal(run('check', root).status, 0)
  const unexpected = join(root, 'unexpected')
  writeFileSync(unexpected, 'wrong folder')
  assert.equal(run('check', root).status, 1)
  rmSync(unexpected)
  writeFileSync(away, 'away\r\n')
  assert.equal(run('check', root).status, 0)
  for (const invalid of [' away', 'away\t', 'away\n\n', 'away'.padEnd(64), '']) {
    writeFileSync(away, invalid)
    assert.equal(run('check', root).status, 1, JSON.stringify(invalid))
  }
  writeFileSync(away, 'away')
  writeFileSync(join(root, 'quiet', 'unexpected'), '')
  assert.equal(run('check', root).status, 1)
  const alias = join(temp, 'alias')
  symlinkSync(root, alias, 'dir')
  assert.equal(run('check', alias).status, 2)
  const other = startRun()
  writeFileSync(join(other, 'desk', 'decision.txt'), 'desk')
  symlinkSync(away, join(other, 'away', 'decision.txt'))
  assert.equal(run('check', other).status, 1)
})
