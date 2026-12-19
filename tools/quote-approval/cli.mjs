#!/usr/bin/env node
// JSON in, JSON out. State lives in $QUOTE_APPROVAL_HOME (default ~/.dynah-quote-approval).
//   plan                      -> messages the courier must send now
//   sent <quoteId> <ch> <ts>  -> record a delivered message
//   ingest <json>             -> {channelId,threadTs,ts,userId,text}; returns replies to post
//   add <json>                -> queue a proposed quote
//   set-agent <id> <slackUserId>
//   report | report-sent | export <outfile> | status | enable-live | disable-live
import fs from 'node:fs'
import * as E from '../../src/lib/quoteApproval/engine.mjs'

const [cmd, ...args] = process.argv.slice(2)
const state = E.loadState()
const out = (o) => console.log(JSON.stringify(o, null, 2))
const communities = () => (process.env.QUOTE_COMMUNITIES || '').split(',').filter(Boolean)
let dirty = true
switch (cmd) {
  case 'plan': out(E.planDeliveries(state)); break // plan does not persist; 'sent' does
  case 'sent': E.recordSent(state, args[0], { channelId: args[1], ts: args[2] }); out({ ok: true }); break
  case 'ingest': out(E.ingestReply(state, JSON.parse(args[0]))); break
  case 'add': out(E.addProposal(state, JSON.parse(args[0]))); break
  case 'set-agent': state.agents[args[0]].slackUserId = args[1]; out({ ok: true }); break
  case 'enable-live': state.liveDelivery = true; out({ liveDelivery: true }); break
  case 'disable-live': state.liveDelivery = false; out({ liveDelivery: false }); break
  case 'report': dirty = false; out({ due: E.reportDue(state), text: E.weeklyReport(state, communities()) }); break
  case 'report-sent': state.lastReportDate = E.easternParts(new Date()).date; out({ ok: true }); break
  case 'export': dirty = false; fs.writeFileSync(args[0], JSON.stringify(E.exportApproved(state), null, 2)); out({ ok: true }); break
  case 'status': dirty = false; out({ liveDelivery: state.liveDelivery, agents: state.agents, counts: Object.fromEntries(['queued', 'sent', 'approved', 'rejected', 'skipped', 'withdrawn'].map((s) => [s, state.quotes.filter((q) => q.status === s).length])) }); break
  default: console.error('unknown command'); process.exit(1)
}
if (dirty && cmd !== 'plan') E.saveState(state)
