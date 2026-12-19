import test from 'node:test'
import assert from 'node:assert/strict'
import * as E from '../../src/lib/quoteApproval/engine.mjs'

const MON10 = new Date('2026-12-21T15:30:00Z') // Mon 10:30 ET
const mk = () => {
  const s = JSON.parse(JSON.stringify(E.loadState('/nonexistent-dir')))
  s.agents.christine.slackUserId = 'UCHR'
  s.liveDelivery = true
  return s
}
const prop = (s, agent, community, n = 1) =>
  E.addProposal(s, { agent, community, pageUrl: `https://doyouneedahome.com/communities/${community}`, placement: 'Under the hero', reason: 'Reflects how you describe this community', text: `This is a sample proposed quote number ${n} for ${community}.` })

function sendAll(s, now) {
  const plan = E.planDeliveries(s, now)
  plan.messages.forEach((m, i) => E.recordSent(s, m.quoteId, { channelId: 'D' + m.agent, ts: `${now.getTime() / 1000}.${i}` }, now))
  return plan
}
const reply = (s, agent, q, text, ts = String(Math.random())) =>
  E.ingestReply(s, { channelId: 'D' + agent, threadTs: q.thread.ts, ts, userId: s.agents[agent].slackUserId, text })

test('routing: each agent only receives own quotes, intro first with exactly one quote', () => {
  const s = mk(); prop(s, 'john', 'jupiter'); prop(s, 'john', 'tequesta'); prop(s, 'christine', 'wellington')
  const plan = sendAll(s, MON10)
  assert.equal(plan.messages.length, 2)
  const j = plan.messages.find((m) => m.agent === 'john'), c = plan.messages.find((m) => m.agent === 'christine')
  assert.equal(j.slackUserId, 'U03E7GM5YS0'); assert.equal(c.slackUserId, 'UCHR')
  assert.match(c.text, /^Hey Christine! 👋/); assert.match(j.text, /^Hey John! 👋/)
  assert.equal((c.text.match(/Proposed quote:/g) || []).length, 1)
  assert.ok(!c.text.includes('jupiter'))
})
test('no duplicate delivery same day, none on weekend or before 10 ET, none until live', () => {
  const s = mk(); prop(s, 'john', 'a'); prop(s, 'john', 'b')
  assert.equal(E.planDeliveries(s, new Date('2026-12-21T13:00:00Z')).messages.length, 0) // 8 AM ET
  assert.equal(E.planDeliveries(s, new Date('2026-12-20T16:00:00Z')).messages.length, 0) // Sunday
  sendAll(s, MON10)
  assert.equal(E.planDeliveries(s, new Date('2026-12-21T19:00:00Z')).messages.length, 0)
  const off = mk(); off.liveDelivery = false; prop(off, 'john', 'a')
  assert.equal(E.planDeliveries(off, MON10).messages.length, 0)
})
test('recordSent is idempotent', () => {
  const s = mk(); const q = prop(s, 'john', 'a')
  E.recordSent(s, q.id, { channelId: 'D1', ts: '1.1' }); E.recordSent(s, q.id, { channelId: 'D1', ts: '9.9' })
  assert.equal(q.thread.ts, '1.1')
})
test('approval requires unmistakable wording; silence and soft yes never approve', () => {
  for (const t of ['APPROVE', 'Approved.', 'approve as written']) assert.equal(E.parseReply(t).intent, 'approve', t)
  for (const t of ['looks good', 'yes', '👍', 'approve but change the first line', 'maybe approve?', 'I do not approve', 'hmm', '']) assert.notEqual(E.parseReply(t).intent, 'approve', t)
  const s = mk(); const q = prop(s, 'john', 'a'); sendAll(s, MON10)
  const r = reply(s, 'john', q, 'looks good')
  assert.equal(q.status, 'sent'); assert.match(r.replies[0].text, /unmistakable/)
})
test('edit becomes a draft needing confirmation; edit+approve is explicit', () => {
  const s = mk(); const q = prop(s, 'john', 'a'); const q2 = prop(s, 'john', 'b'); sendAll(s, MON10)
  reply(s, 'john', q, 'EDIT: I would say this a lot more plainly than that, honestly.')
  assert.equal(q.status, 'edit_pending_confirmation'); assert.match(q.text, /sample proposed/)
  reply(s, 'john', q, 'APPROVE')
  assert.equal(q.status, 'approved'); assert.match(q.text, /more plainly/)
  assert.equal(s.agents.john.profile.approvedEdits.length, 1)
  assert.equal(q2.status, 'queued')
})
test('wrong sender cannot act; duplicate Slack events ignored', () => {
  const s = mk(); const q = prop(s, 'christine', 'a'); sendAll(s, MON10)
  E.ingestReply(s, { channelId: 'Dchristine', threadTs: q.thread.ts, ts: '5.5', userId: 'U03E7GM5YS0', text: 'APPROVE' })
  assert.equal(q.status, 'sent')
  reply(s, 'christine', q, 'APPROVE', '6.6')
  const again = E.ingestReply(s, { channelId: 'Dchristine', threadTs: q.thread.ts, ts: '6.6', userId: 'UCHR', text: 'APPROVE' })
  assert.ok(again.duplicate)
})
test('withdraw, reject, skip, pause, rewrite flow', () => {
  const s = mk(); const a = prop(s, 'john', 'a'); const b = prop(s, 'john', 'b'); const c = prop(s, 'john', 'c'); const d = prop(s, 'john', 'd')
  s.agents.john.repliedOnce = true; s.agents.john.progress = 12
  sendAll(s, MON10)
  reply(s, 'john', a, 'APPROVE'); reply(s, 'john', a, 'WITHDRAW'); assert.equal(a.status, 'withdrawn')
  reply(s, 'john', b, 'REJECT: not me'); assert.equal(b.status, 'rejected')
  reply(s, 'john', c, 'SKIP'); assert.equal(c.status, 'skipped')
  reply(s, 'john', d, 'REWRITE warmer please'); assert.equal(d.status, 'rewrite_requested')
  const n = E.submitRewrite(s, d.id, 'A warmer replacement quote for community d, said plainly.')
  assert.equal(n.revision, 2); assert.equal(d.status, 'superseded')
  assert.equal(s.agents.john.profile.notes.every((x) => x.private), true)
  reply(s, "john", a, "PAUSE"); assert.equal(s.agents.john.paused, true)
  assert.equal(E.exportApproved(s).quotes.length, 0) // withdrawn is not exported
})
test('rollout tiers, 5-outstanding cap, lag hold', () => {
  assert.deepEqual([0, 3, 7, 12].map(E.tierForProgress), [1, 2, 3, 5])
  const s = mk(); for (let i = 0; i < 12; i++) prop(s, 'john', 'c' + i, i)
  s.agents.john.repliedOnce = true; s.agents.john.progress = 12
  sendAll(s, MON10); assert.equal(E.outstanding(s, 'john').length, 5)
  assert.equal(E.planDeliveries(s, new Date('2026-12-22T15:30:00Z')).messages.length, 0) // capped
  // lag: unanswered > 2 business days holds progress
  const s2 = mk(); prop(s2, 'john', 'x'); prop(s2, 'john', 'y'); s2.agents.john.repliedOnce = true
  sendAll(s2, MON10)
  const p0 = s2.agents.john.progress
  sendAll(s2, new Date('2026-12-28T15:30:00Z')) // 4 business days later
  assert.equal(s2.agents.john.progress, p0)
})
test('editorial lint blocks fee amounts and placeholders', () => {
  const s = mk()
  assert.throws(() => E.addProposal(s, { agent: 'john', community: 'a', pageUrl: 'u', placement: 'p', reason: 'r', text: 'The initiation fee here is $150,000 and that matters a lot.' }))
  assert.throws(() => E.addProposal(s, { agent: 'john', community: 'a', pageUrl: 'u', placement: 'p', reason: 'r', text: 'We could not verify the club rules for [community].' }))
})
test('weekly report only Friday afternoon, once', () => {
  const s = mk()
  assert.ok(E.reportDue(s, new Date('2026-12-25T20:00:00Z')))
  assert.ok(!E.reportDue(s, new Date('2026-12-24T20:00:00Z')))
  assert.match(E.weeklyReport(s, ['a', 'b']), /Approval backlog/)
})
