import { NextResponse } from 'next/server'
import { authorized, realDeps } from '@/lib/quoteApproval/deps'
import { runCron } from '@/lib/quoteApproval/run'

export const maxDuration = 60

// Vercel Cron sends GET with Authorization: Bearer $CRON_SECRET.
export async function GET(req: Request) {
  if (!authorized(req)) return new NextResponse('unauthorized', { status: 401 })
  const deps = realDeps()
  if (!deps) return NextResponse.json({ ok: false, error: 'not configured' }, { status: 503 })
  return NextResponse.json({ ok: true, ...(await runCron(deps)) })
}
