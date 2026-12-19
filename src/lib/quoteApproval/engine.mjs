// Agent quote approval engine. Zero dependencies, transport-agnostic.
// The engine never talks to Slack. It produces an outbox (messages to send)
// and ingests inbox items (replies). A courier (the scheduled Claude task, or
// a future Slack bot) moves messages. State lives OUTSIDE the repo.
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import crypto from 'node:crypto'

export const AGENT_IDS = ['john', 'christine']
export const DISPLAY = { john: 'John', christine: 'Christine' }
export const OUTSTANDING_CAP = 5
export const LAG_BUSINESS_DAYS = 2

// ───────── state ─────────
export function stateDir() {
  return process.env.QUOTE_APPROVAL_HOME || path.join(os.homedir(), '.dynah-quote-approval')
}
function emptyState() {
  return {
    version: 1,
    agents: {
      john: { slackUserId: 'U03E7GM5YS0', dmChannelId: null, paused: false, introSent: false, repliedOnce: false, progress: 0, lastDeliveryDate: null, profile: newProfile() },
      christine: { slackUserId: null, dmChannelId: null, paused: false, introSent: false, repliedOnce: false, progress: 0, lastDeliveryDate: null, profile: newProfile() },
    },
    quotes: [],
    history: [], // append-only audit log
    seenMessages: [], // "channel:ts" already ingested
    liveDelivery: false, // stays false until John confirms the test
    lastReportDate: null,
  }
}
function newProfile() {
  return { approvedEdits: [], rejectedPhrases: [], addedPhrases: [], notes: [] }
}
export function loadState(dir = stateDir()) {
  const f = path.join(dir, 'state.json')
  if (!fs.existsSync(f)) return emptyState()
  return JSON.parse(fs.readFileSync(f, 'utf8'))
}
export function saveState(state, dir = stateDir()) {
  fs.mkdirSync(dir, { recursive: true })
  const f = path.join(dir, 'state.json')
  const tmp = f + '.' + process.pid + '.tmp'
  fs.writeFileSync(tmp, JSON.stringify(state, null, 2))
  fs.renameSync(tmp, f)
}
function log(state, quote, event, detail = {}, now = new Date()) {
  state.history.push({ at: now.toISOString(), quoteId: quote?.id ?? null, agent: quote?.agent ?? detail.agent ?? null, event, ...detail })
}

// ───────── time (Eastern) ─────────
export function easternParts(now) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hour12: false, weekday: 'short' })
      .formatToParts(now).map((x) => [x.type, x.value]),
  )
  return { date: `${p.year}-${p.month}-${p.day}`, hour: Number(p.hour) % 24, weekday: p.weekday }
}
const isWeekday = (w) => !['Sat', 'Sun'].includes(w)
export function businessDaysBetween(a, b) {
  let n = 0
  const d = new Date(a + 'T12:00:00Z')
  const end = new Date(b + 'T12:00:00Z')
  while (d < end) {
    d.setUTCDate(d.getUTCDate() + 1)
    if (d.getUTCDay() !== 0 && d.getUTCDay() !== 6) n++
  }
  return n
}

// ───────── quote lint (editorial standard) ─────────
export function lintQuote(text) {
  const problems = []
  if (!text || text.trim().length < 20) problems.push('too short')
  if (/\[[^\]]*\]|TODO|TBD|lorem|placeholder/i.test(text)) problems.push('placeholder')
  if (/could not (be )?verif|unconfirmed|not verified/i.test(text)) problems.push('"could not verify" wording')
  if (/\$\s?\d[\d,.]*\s?[kKmM]?[^.]{0,40}\b(dues|fee|fees|assessment|initiation|membership)\b|\b(dues|fee|fees|assessment|initiation|membership)\b[^.]{0,40}\$\s?\d/i.test(text)) problems.push('dues/fee dollar amount')
  return problems
}

// ───────── proposals ─────────
export function slugId(agent, community, text) {
  const h = crypto.createHash('sha1').update(agent + '|' + community + '|' + text).digest('hex').slice(0, 8)
  return `Q-${agent.slice(0, 1).toUpperCase()}-${community}-${h}`
}
export function addProposal(state, { agent, community, pageUrl, placement, reason, text }, now = new Date()) {
  if (!AGENT_IDS.includes(agent)) throw new Error(`unknown agent ${agent}`)
  const problems = lintQuote(text)
  if (problems.length) throw new Error(`quote fails editorial lint: ${problems.join(', ')}`)
  const id = slugId(agent, community, text)
  if (state.quotes.some((q) => q.id === id)) return state.quotes.find((q) => q.id === id) // no duplicate
  const q = { id, agent, community, pageUrl, placement, reason, text, original: text, revision: 1, status: 'queued', thread: null, sentAt: null, approvedAt: null, history: [] }
  state.quotes.push(q)
  log(state, q, 'proposed', {}, now)
  return q
}

// ───────── rollout ─────────
export function tierForProgress(p) {
  // p = number of qualifying delivery days completed before today
  const day = p + 1
  if (day <= 3) return 1
  if (day <= 7) return 2
  if (day <= 12) return 3
  return 5
}
export const outstanding = (state, agent) => state.quotes.filter((q) => q.agent === agent && ['sent', 'edit_pending_confirmation'].includes(q.status))

export function planDeliveries(state, now = new Date()) {
  const { date, hour, weekday } = easternParts(now)
  const out = []
  if (!state.liveDelivery) return { live: false, date, messages: out, reason: 'live delivery not enabled' }
  if (!isWeekday(weekday)) return { live: true, date, messages: out, reason: 'weekend' }
  if (hour < 10) return { live: true, date, messages: out, reason: 'before 10 AM ET' }
  for (const id of AGENT_IDS) {
    const a = state.agents[id]
    delete a._pendingDate; delete a._pendingProgress // never carry a stale plan
    if (!a.slackUserId) continue
    if (a.paused) continue
    if (a.lastDeliveryDate === date) continue // one delivery run per day
    const open = outstanding(state, id)
    if (open.length >= OUTSTANDING_CAP) continue
    // responsiveness: progress only advances if nothing has sat unanswered too long
    const lagging = open.some((q) => q.sentAt && businessDaysBetween(q.sentAt.slice(0, 10), date) > LAG_BUSINESS_DAYS)
    const tier = tierForProgress(a.progress)
    // until the agent has replied once, hold to one quote a day
    const allowed = a.repliedOnce ? tier : 1
    const room = Math.min(allowed, OUTSTANDING_CAP - open.length)
    const queue = state.quotes.filter((q) => q.agent === id && q.status === 'queued')
    const picks = []
    const seenCommunity = new Set(open.map((q) => q.community))
    for (const q of queue) {
      if (picks.length >= room) break
      if (seenCommunity.has(q.community)) continue // SKIP/other communities first; one open per community
      picks.push(q); seenCommunity.add(q.community)
    }
    if (!picks.length) continue
    picks.forEach((q, i) => out.push({ agent: id, quoteId: q.id, slackUserId: a.slackUserId, text: formatMessage(q, DISPLAY[id], !a.introSent && i === 0), isIntro: !a.introSent && i === 0 }))
    a._pendingDate = date // committed only when a send is recorded, so a failed send retries
    a._pendingProgress = lagging ? 'hold' : 'advance'
  }
  return { live: true, date, messages: out }
}

export function recordSent(state, quoteId, { channelId, ts }, now = new Date()) {
  const q = state.quotes.find((x) => x.id === quoteId)
  if (!q) throw new Error('unknown quote')
  if (q.status !== 'queued') return q // idempotent: never double-record
  q.status = 'sent'; q.thread = { channelId, ts }; q.sentAt = now.toISOString()
  const a = state.agents[q.agent]
  a.dmChannelId = channelId
  if (!a.introSent) a.introSent = true
  if (a._pendingDate) { a.lastDeliveryDate = a._pendingDate; delete a._pendingDate }
  if (a._pendingProgress) { if (a._pendingProgress === 'advance') a.progress += 1; delete a._pendingProgress }
  log(state, q, 'sent', { channelId, ts }, now)
  return q
}

// ───────── message formats ─────────
export function introText(name) {
  return `Hey ${name}! 👋

We're working on making DoYouNeedAHome.com feel more personal by incorporating your knowledge, personality and professional opinions throughout our neighborhood and community pages.

The goal is for potential clients to get to know you before they ever pick up the phone.

I'll occasionally send you proposed quotes based on your experience and editorial style. Nothing will be published under your name without your approval.

Please be honest. If something doesn't sound like you, change it, reject it or tell me how you would actually say it. Your feedback will help improve future drafts.

We'll start with just one quote at a time so this doesn't become another overwhelming task.

Here's your first one!`
}
export function formatMessage(q, name, withIntro = false) {
  const body = `🏡 DYNAH — Agent Quote Review  _(ref ${q.id}${q.revision > 1 ? `, revision ${q.revision}` : ''})_

*Community:* ${q.community}
*Page URL:* ${q.pageUrl}
*Proposed placement:* ${q.placement}
*Reason for this observation:* ${q.reason}

*Proposed quote:*

"${q.text}"

Reply in this thread with:

*APPROVE* — Approve exactly as written.
*EDIT* — Provide replacement wording.
*REWRITE* — Request another version.
*REJECT* — Discard this quotation.
*SKIP* — Move to another community.
*PAUSE* — Temporarily suspend requests.`
  return withIntro ? `${introText(name)}\n\n${body}` : body
}

// ───────── reply parsing ─────────
const HEDGE = /\b(but|however|maybe|perhaps|not sure|unless|if you|except|although|change|tweak|instead)\b|\?/i
export function parseReply(raw) {
  const text = (raw || '').trim()
  const t = text.toLowerCase()
  if (!t) return { intent: 'ambiguous' }
  let m
  if ((m = text.match(/^\s*(edit\s*(?:\+|and|&)\s*approve)\s*[:\-—]?\s*([\s\S]+)$/i))) return { intent: 'edit_approved', text: stripQuotes(m[2]) }
  if ((m = text.match(/^\s*edit\b\s*[:\-—]?\s*([\s\S]+)$/i)) && m[1].trim().length > 15) return { intent: 'edit', text: stripQuotes(m[1]) }
  if (/^\s*(withdraw|pull (it )?(down|back)|take (it )?(down|back)|unapprove)\b/i.test(text)) return { intent: 'withdraw' }
  if (/^\s*rewrite\b/i.test(text) || /\b(another version|try again|different version)\b/i.test(t)) return { intent: 'rewrite', note: text }
  if (/^\s*reject\b/i.test(text) || /\b(discard (it|this)|never use this|doesn'?t sound like me)\b/i.test(t) && !/\bapprove/.test(t)) return { intent: 'reject', note: text }
  if (/^\s*skip\b/i.test(text)) return { intent: 'skip' }
  if (/^\s*pause\b/i.test(text)) return { intent: 'pause' }
  if (/^\s*(resume|unpause)\b/i.test(text)) return { intent: 'resume' }
  // unmistakable approval: short, starts with the word, no hedges, no negation
  if (/^\s*(approve|approved|i approve|yes,? approve|approve it|approve as written|approved as written|yes,? (publish|use) (it|this) as written)[\s.!]*$/i.test(text) && !HEDGE.test(text)) return { intent: 'approve' }
  if (/^\s*(approve|approved)\b/i.test(text) && text.length < 40 && !HEDGE.test(text) && !/\bnot\b/i.test(text)) return { intent: 'approve' }
  if (/^\s*(yes|yep|yeah|looks good|love it|ok|okay|sure|👍|✅|sounds good|great)[\s.!]*$/i.test(text)) return { intent: 'ambiguous', hint: 'soft-yes' }
  return { intent: 'ambiguous' }
}
const stripQuotes = (s) => s.trim().replace(/^["“]|["”]$/g, '').trim()

// ───────── response processing ─────────
// item: { channelId, threadTs, ts, userId, text }
// Returns { replies: [{channelId, threadTs, text}], quote }
export function ingestReply(state, item, now = new Date()) {
  const key = `${item.channelId}:${item.ts}`
  if (state.seenMessages.includes(key)) return { duplicate: true, replies: [] }
  state.seenMessages.push(key)
  const q = state.quotes.find((x) => x.thread && x.thread.channelId === item.channelId && x.thread.ts === item.threadTs)
  if (!q) return { unmatched: true, replies: [] }
  const a = state.agents[q.agent]
  if (item.userId !== a.slackUserId) { log(state, q, 'ignored_wrong_sender', { from: item.userId }, now); return { ignored: true, replies: [] } } // routing guard: only the owning agent can act on their quote
  a.repliedOnce = true
  const p = parseReply(item.text)
  const reply = (text) => ({ channelId: item.channelId, threadTs: item.threadTs, text })
  const rec = (event, extra = {}) => { q.history.push({ at: now.toISOString(), event, ...extra }); log(state, q, event, extra, now) }

  if (p.intent === 'withdraw') {
    if (q.status !== 'approved') return { quote: q, replies: [reply(`That one isn't approved yet, so there's nothing to withdraw. Current status: ${q.status}.`)] }
    q.status = 'withdrawn'; rec('withdrawn')
    return { quote: q, replies: [reply('Done — withdrawn. It will come off the site at the next publish.')] }
  }
  if (p.intent === 'pause') { a.paused = true; log(state, q, 'agent_paused', {}, now); return { quote: q, replies: [reply('Paused. No new quotes until you say RESUME.')] } }
  if (p.intent === 'resume') { a.paused = false; log(state, q, 'agent_resumed', {}, now); return { quote: q, replies: [reply('Welcome back. New quotes will resume on the next weekday.')] } }

  // a quote already decided can only be withdrawn
  if (['approved', 'rejected', 'skipped', 'superseded', 'withdrawn'].includes(q.status)) {
    return { quote: q, replies: [reply(`This one is already ${q.status}. Reply WITHDRAW if you want an approved quote taken down.`)] }
  }

  switch (p.intent) {
    case 'approve': {
      if (q.status === 'edit_pending_confirmation') { q.text = q.draftEdit; q.draftEdit = null }
      q.status = 'approved'; q.approvedAt = now.toISOString(); rec('approved', { text: q.text })
      if (q.text !== q.original) a.profile.approvedEdits.push({ from: q.original, to: q.text })
      learn(a.profile, q.original, q.text)
      return { quote: q, replies: [reply('Approved exactly as written. Thank you! ✅')] }
    }
    case 'edit_approved':
    case 'edit': {
      const problems = lintQuote(p.text)
      if (problems.length) return { quote: q, replies: [reply(`I can't publish that wording yet (${problems.join(', ')}). Send another edit?`)] }
      if (p.intent === 'edit_approved') {
        learn(a.profile, q.text, p.text); a.profile.approvedEdits.push({ from: q.original, to: p.text })
        q.text = p.text; q.status = 'approved'; q.approvedAt = now.toISOString(); rec('edited_and_approved', { text: q.text })
        return { quote: q, replies: [reply('Got your wording and approved it exactly as you wrote it. ✅')] }
      }
      q.draftEdit = p.text; q.status = 'edit_pending_confirmation'; rec('edit_drafted', { text: p.text })
      return { quote: q, replies: [reply(`Here's your wording as I have it:\n\n"${p.text}"\n\nReply *APPROVE* to publish it exactly like this, or send another EDIT.`)] }
    }
    case 'rewrite': q.status = 'rewrite_requested'; rec('rewrite_requested', { note: p.note }); a.profile.notes.push({ quoteId: q.id, private: true, note: p.note }); return { quote: q, replies: [reply("Got it — I'll send a new version.")] }
    case 'reject': q.status = 'rejected'; rec('rejected', { note: p.note }); a.profile.rejectedPhrases.push(q.original); return { quote: q, replies: [reply("Understood — discarded. It won't be used.")] }
    case 'skip': q.status = 'skipped'; rec('skipped'); return { quote: q, replies: [reply("No problem — I'll move to a different community.")] }
    default: {
      // silence/ambiguity is never approval; private chatter is kept private
      rec('ambiguous_reply'); a.profile.notes.push({ quoteId: q.id, private: true, note: item.text })
      return { quote: q, replies: [reply(p.hint === 'soft-yes' ? "Thanks! To publish it I need an unmistakable *APPROVE* in this thread. Nothing is published until then." : "I couldn't tell what you'd like. Reply APPROVE, EDIT (with your wording), REWRITE, REJECT, SKIP or PAUSE. Nothing is published until you approve.")] }
    }
  }
}
function learn(profile, from, to) {
  if (from === to) return
  const w = (s) => new Set(s.toLowerCase().match(/[a-z']{3,}/g) || [])
  const a = w(from), b = w(to)
  profile.rejectedPhrases.push(...[...a].filter((x) => !b.has(x)).slice(0, 12).map((x) => `word:${x}`))
  profile.addedPhrases.push(...[...b].filter((x) => !a.has(x)).slice(0, 12))
}
// Private notes/chatter are NEVER quote text. Only q.text becomes public.

// requeue a rewrite with new wording supplied by the drafter
export function submitRewrite(state, quoteId, newText, now = new Date()) {
  const old = state.quotes.find((x) => x.id === quoteId)
  if (!old || old.status !== 'rewrite_requested') throw new Error('quote not awaiting rewrite')
  const problems = lintQuote(newText)
  if (problems.length) throw new Error('lint: ' + problems.join(', '))
  old.status = 'superseded'
  const q = { ...old, id: slugId(old.agent, old.community, newText), text: newText, original: newText, revision: old.revision + 1, status: 'queued', thread: null, sentAt: null, approvedAt: null, history: [], draftEdit: null }
  state.quotes.push(q); log(state, q, 'rewrite_proposed', { supersedes: old.id }, now)
  return q
}

// ───────── publishing export (never pushes; a human merges the PR) ─────────
export function exportApproved(state) {
  const quotes = state.quotes.filter((q) => q.status === 'approved').sort((a, b) => a.id.localeCompare(b.id))
    .map((q) => ({ id: q.id, agent: q.agent, community: q.community, pageUrl: q.pageUrl, placement: q.placement, text: q.text, approvedAt: q.approvedAt }))
  return { generated: 'by tools/quote-approval — approved quotes only', quotes }
}

// ───────── weekly report ─────────
export function weeklyReport(state, communities, now = new Date()) {
  const since = new Date(now.getTime() - 7 * 864e5).toISOString()
  const ev = (name) => state.history.filter((h) => h.event === name && h.at >= since)
  const per = (agent) => {
    const qs = state.quotes.filter((q) => q.agent === agent)
    const done = new Set(qs.filter((q) => q.status === 'approved').map((q) => q.community))
    const open = outstanding(state, agent).length
    return { agent, proposed: ev('sent').filter((h) => h.agent === agent).length, approved: ev('approved').concat(ev('edited_and_approved')).filter((h) => h.agent === agent).length, edited: ev('edit_drafted').concat(ev('edited_and_approved')).filter((h) => h.agent === agent).length, rejected: ev('rejected').filter((h) => h.agent === agent).length, pending: open, completed: done.size, remaining: communities.length - done.size, paused: state.agents[agent].paused, tier: tierForProgress(state.agents[agent].progress) }
  }
  const rows = AGENT_IDS.map(per)
  const sum = (k) => rows.reduce((n, r) => n + r[k], 0)
  const rec = rows.map((r) => {
    if (r.paused) return `${DISPLAY[r.agent]} is paused — leave volume as is.`
    if (r.pending >= OUTSTANDING_CAP) return `${DISPLAY[r.agent]} is at the ${OUTSTANDING_CAP}-quote cap: deliveries are stopped until some are answered. Consider a personal nudge.`
    if (r.pending >= 3) return `${DISPLAY[r.agent]} has ${r.pending} waiting: hold at ${r.tier}/day.`
    if (r.pending === 0 && r.proposed > 0) return `${DISPLAY[r.agent]} is keeping up: fine to let the schedule step up (currently ${r.tier}/day).`
    return `${DISPLAY[r.agent]}: no change.`
  })
  const L = (r) => `*${DISPLAY[r.agent]}*: proposed ${r.proposed}, approved ${r.approved}, edited ${r.edited}, rejected ${r.rejected}, pending ${r.pending} · communities done ${r.completed}, remaining ${r.remaining}`
  return `📊 DYNAH — Weekly Agent Quote Report\n\n${rows.map(L).join('\n')}\n\n*Totals:* proposed ${sum('proposed')}, approved ${sum('approved')}, edited ${sum('edited')}, rejected ${sum('rejected')}, pending ${sum('pending')}\n*Approval backlog:* ${sum('pending')} awaiting a reply\n\n*Recommended delivery volume:*\n${rec.map((x) => '• ' + x).join('\n')}`
}
export function reportDue(state, now = new Date()) {
  const { date, hour, weekday } = easternParts(now)
  return weekday === 'Fri' && hour >= 14 && state.lastReportDate !== date
}
