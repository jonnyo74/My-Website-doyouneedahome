import { NextResponse } from 'next/server'
import { realDeps } from '@/lib/quoteApproval/deps'
import { handleMessageEvent } from '@/lib/quoteApproval/run'
import { verifySlackSignature } from '@/lib/quoteApproval/slack'

export const maxDuration = 30

export async function POST(req: Request) {
  const raw = await req.text()
  const secret = process.env.SLACK_SIGNING_SECRET ?? ''
  if (!verifySlackSignature(secret, raw, req.headers.get('x-slack-request-timestamp'), req.headers.get('x-slack-signature'))) {
    return new NextResponse('bad signature', { status: 401 })
  }
  const body = JSON.parse(raw)
  if (body.type === 'url_verification') return NextResponse.json({ challenge: body.challenge })
  const ev = body.event
  // Only human DM messages; never the bot's own posts, edits or deletions.
  if (body.type !== 'event_callback' || ev?.type !== 'message' || ev.channel_type !== 'im' || ev.bot_id || ev.subtype || !ev.user) {
    return NextResponse.json({ ok: true })
  }
  const deps = realDeps()
  if (!deps) return NextResponse.json({ ok: false }, { status: 503 })
  await handleMessageEvent(deps, ev)
  return NextResponse.json({ ok: true })
}
