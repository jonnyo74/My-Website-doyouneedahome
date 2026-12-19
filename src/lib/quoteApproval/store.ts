import type { Store } from './run.ts'

/** State in Upstash Redis (Vercel Marketplace) over REST. One JSON document plus a short lock. */
export function upstashStore(url: string, token: string, key = 'dynah:quote-approval:state'): Store {
  const cmd = async (...args: (string | number)[]) => {
    const res = await fetch(url, { method: 'POST', headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' }, body: JSON.stringify(args) })
    const j = await res.json()
    if (j.error) throw new Error(`upstash: ${j.error}`)
    return j.result
  }
  const lockKey = key + ':lock'
  return {
    lock: async () => (await cmd('SET', lockKey, '1', 'NX', 'EX', 45)) === 'OK',
    unlock: async () => { await cmd('DEL', lockKey) },
    load: async () => { const v = await cmd('GET', key); return v ? JSON.parse(v) : null },
    save: async (s) => { await cmd('SET', key, JSON.stringify(s)) },
  }
}
