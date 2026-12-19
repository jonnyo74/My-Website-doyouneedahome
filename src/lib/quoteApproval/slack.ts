import crypto from 'node:crypto'
import type { Slack } from './run.ts'

/** Verifies Slack's request signature (v0) and rejects stale timestamps. */
export function verifySlackSignature(signingSecret: string, rawBody: string, timestamp: string | null, signature: string | null, nowSec = Math.floor(Date.now() / 1000)): boolean {
  if (!signingSecret || !timestamp || !signature) return false
  if (Math.abs(nowSec - Number(timestamp)) > 60 * 5) return false
  const expected = 'v0=' + crypto.createHmac('sha256', signingSecret).update(`v0:${timestamp}:${rawBody}`).digest('hex')
  const a = Buffer.from(expected), b = Buffer.from(signature)
  return a.length === b.length && crypto.timingSafeEqual(a, b)
}

export function botSlack(token: string): Slack {
  const call = async (method: string, body: Record<string, unknown>) => {
    const res = await fetch(`https://slack.com/api/${method}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json; charset=utf-8', authorization: `Bearer ${token}` },
      body: JSON.stringify(body),
    })
    const j = await res.json()
    if (!j.ok) throw new Error(`slack ${method}: ${j.error}`)
    return j
  }
  return {
    openDm: async (userId) => (await call('conversations.open', { users: userId })).channel.id,
    post: async (channel, text, threadTs) => (await call('chat.postMessage', { channel, text, thread_ts: threadTs, unfurl_links: false })).ts,
  }
}
