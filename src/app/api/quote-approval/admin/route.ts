import { NextResponse } from 'next/server'
import { authorized, realDeps } from '@/lib/quoteApproval/deps'
import { withState } from '@/lib/quoteApproval/run'
// @ts-ignore plain JS engine
import * as E from '@/lib/quoteApproval/engine.mjs'

// Operator endpoint (Bearer CRON_SECRET). Seeds quotes, sets Slack ids, flips live delivery.
export async function POST(req: Request) {
  if (!authorized(req)) return new NextResponse('unauthorized', { status: 401 })
  const deps = realDeps()
  if (!deps) return NextResponse.json({ ok: false, error: 'not configured' }, { status: 503 })
  const { cmd, ...a } = await req.json()
  const r = await withState(deps, async (s: any) => {
    switch (cmd) {
      case 'add': return E.addProposal(s, a.proposal)
      case 'set-agent': s.agents[a.agent].slackUserId = a.slackUserId; return { ok: true }
      case 'enable-live': s.liveDelivery = true; return { liveDelivery: true }
      case 'disable-live': s.liveDelivery = false; return { liveDelivery: false }
      case 'export': return E.exportApproved(s)
      case 'status': return { liveDelivery: s.liveDelivery, agents: s.agents, quotes: s.quotes.map((q: any) => ({ id: q.id, agent: q.agent, community: q.community, status: q.status })) }
      default: return { error: 'unknown cmd' }
    }
  })
  return NextResponse.json(r)
}
