import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { validContact } from '../utils/validate.mjs'
import { parseMerged, contributions } from '../utils/contributions.mjs'
const snapshot = JSON.parse(
  readFileSync(new URL('../utils/merged.json', import.meta.url)),
)
test('snapshot contains unique public external contributions', () => {
  assert.ok(snapshot.length >= 17)
  assert.ok(new Set(snapshot.map((i) => i.repo)).size >= 7)
  assert.equal(
    new Set(snapshot.map((i) => i.repo + i.number)).size,
    snapshot.length,
  )
  for (const i of snapshot)
    assert.ok(i.mergedAt && !/^(0peteradel|shift-core)\//i.test(i.repo))
})
test('skip incomplete, unmerged, duplicate and first-party changes', () => {
  const pr = {
    html_url: 'https://github.com/mozilla-ai/any-llm/pull/1631',
    title: 'example',
    user: { login: '0PeterAdel' },
    pull_request: { merged_at: '2026-11-24' },
  }
  const items = [
    pr,
    pr,
    { ...pr, user: { login: 'someone' } },
    { ...pr, html_url: 'https://github.com/Shift-Core/project/pull/2' },
    { ...pr, pull_request: {} },
    { ...pr, html_url: 'https://github.com/0PeterAdel/other/pull/1' },
  ]
  assert.equal(parseMerged({ items, total_count: items.length }).length, 1)
  assert.deepEqual(parseMerged({ items, total_count: 1000 }), [])
})
test('GitHub errors leave contributions visible', async (t) => {
  t.mock.method(globalThis, 'fetch', async () => {
    throw new Error('offline')
  })
  assert.deepEqual(await contributions(snapshot), snapshot)
})
test('reject empty fields, oversize contact messages and bot submissions', () => {
  const good = {
    name: 'Example',
    email: 'example@example.com',
    message: 'Project details',
  }
  assert.ok(validContact(good))
  for (const bad of [
    { email: 'no' },
    { message: ' ' },
    { name: '\nname' },
    { email: 'a@b.com,b@c.com' },
    { message: 'x'.repeat(2501) },
    { website: 'filled' },
  ]) {
    assert.equal(validContact({ ...good, ...bad }), false)
  }
  assert.equal(validContact(null), false)
})
