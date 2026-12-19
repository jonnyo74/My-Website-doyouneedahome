import test from 'node:test'
import assert from 'node:assert/strict'
import crypto from 'node:crypto'
import { runCron, handleMessageEvent } from './run.ts'
import { verifySlackSignature } from './slack.ts'
// @ts-ignore
import * as E from './engine.mjs'

function fakes() {
  const posts: any[] = []
  let doc: any = null, locked = false, n = 0, failNext = false
  const slack = {
    openDm: async (u: string) => 'D' + u,
    post: async (channel: string, text: string, threadTs?: string) => { if (failNext) { failNext = false; throw new Error('boom') } posts.push({ channel, text, threadTs }); return `${1000 + ++n}.0001` },
  }
  const store = { lock: async () => !locked && (locked = true), unlock: async () => { locked = false }, load: async () => (doc ? JSON.parse(doc) : null), save: async (s: any) => { doc = JSON.stringify(s) } }
  const seed = (fn: (s: any) => void) => { const s = doc ? JSON.parse(doc) : E.loadState('/nonexistent'); fn(s); doc = JSON.stringify(s) }
  return { posts, slack, store, seed, get: () => JSON.parse(doc), fail: () => { failNext = true }, lockIt: () => { locked = true } }
}
const MON = new Date('2026-12-21T15:30:00Z')
const q = (agent: string, c: string) => ({ agent, community: c, pageUrl: 'u', placement: 'p', reason: 'r', text: `A perfectly fine sample quote about ${c} here.` })

test('cron sends DMs via bot, records threads, retries a failed send, never duplicates', async () => {
  const f = fakes()
  f.seed((s) => { s.liveDelivery = true; s.agents.christine.slackUserId = 'UC'; E.addProposal(s, q('john', 'a')); E.addProposal(s, q('christine', 'b')) })
  const d = { slack: f.slack, store: f.store, ownerSlackId: 'UJ', communities: ['a', 'b'], now: MON }
  f.fail()
  const r1: any = await runCron(d)
  assert.equal(r1.errors.length, 1); assert.equal(r1.sent.length, 1)
  const r2: any = await runCron({ ...d, now: new Date(MON.getTime() + 15 * 60e3) })
  assert.equal(r2.sent.length, 1) // the failed one retried
  const r3: any = await runCron({ ...d, now: new Date(MON.getTime() + 30 * 60e3) })
  assert.equal(r3.sent.length, 0)
  assert.equal(f.posts.length, 2)
  assert.ok(f.posts.every((p) => /^D/.test(p.channel)))
})
test('reply in thread approves; ack posted in thread; non-thread and duplicates ignored', async () => {
  const f = fakes()
  f.seed((s) => { s.liveDelivery = true; E.addProposal(s, q('john', 'a')) })
  const d = { slack: f.slack, store: f.store, ownerSlackId: 'UJ', communities: [], now: MON }
  await runCron(d)
  const th = f.get().quotes[0].thread
  const ev = { channel: th.channelId, thread_ts: th.ts, ts: '2000.1', user: 'U03E7GM5YS0', text: 'APPROVE' }
  assert.equal(((await handleMessageEvent(d, { ...ev, thread_ts: undefined } as any)) as any).ignored, 'not in a thread')
  assert.equal(f.get().quotes[0].status, 'sent')
  await handleMessageEvent(d, ev); await handleMessageEvent(d, ev)
  assert.equal(f.get().quotes[0].status, 'approved')
  assert.equal(f.posts.filter((p) => p.threadTs).length, 1)
})
test('weekly report goes to the owner on Friday only, once', async () => {
  const f = fakes(); f.seed((s) => { s.liveDelivery = true })
  const fri = new Date('2026-12-25T20:00:00Z')
  const d = { slack: f.slack, store: f.store, ownerSlackId: 'UJ', communities: ['a'], now: fri }
  assert.equal(((await runCron(d)) as any).reported, true)
  assert.equal(((await runCron(d)) as any).reported, false)
  assert.equal(f.posts[0].channel, 'DUJ')
})
test('locked store skips the run', async () => {
  const f = fakes(); f.lockIt()
  assert.deepEqual(await runCron({ slack: f.slack, store: f.store, ownerSlackId: 'U', communities: [], now: MON }), { skipped: 'locked' })
})
test('slack signature verification', () => {
  const secret = 's3cret', body = '{"a":1}', ts = '1766000000'
  const sig = 'v0=' + crypto.createHmac('sha256', secret).update(`v0:${ts}:${body}`).digest('hex')
  assert.ok(verifySlackSignature(secret, body, ts, sig, 1766000010))
  assert.ok(!verifySlackSignature(secret, body + 'x', ts, sig, 1766000010))
  assert.ok(!verifySlackSignature(secret, body, ts, sig, 1766009999)) // stale
  assert.ok(!verifySlackSignature('', body, ts, sig, 1766000010))
})
