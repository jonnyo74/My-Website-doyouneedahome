import { botSlack } from './slack.ts'
import { upstashStore } from './store.ts'
import type { Deps } from './run.ts'

export function realDeps(): Deps | null {
  const { SLACK_BOT_TOKEN, UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN, QUOTE_OWNER_SLACK_ID } = process.env
  if (!SLACK_BOT_TOKEN || !UPSTASH_REDIS_REST_URL || !UPSTASH_REDIS_REST_TOKEN) return null
  return {
    slack: botSlack(SLACK_BOT_TOKEN),
    store: upstashStore(UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN),
    ownerSlackId: QUOTE_OWNER_SLACK_ID || 'U03E7GM5YS0',
    communities: (process.env.QUOTE_COMMUNITIES || '').split(',').filter(Boolean),
  }
}
export const authorized = (req: Request) => !!process.env.CRON_SECRET && req.headers.get('authorization') === `Bearer ${process.env.CRON_SECRET}`
