// Builds the evergreen guide PDFs into private/reports/ from the same JSON the
// website renders, so the download and the landing page can never disagree.
//
//   node scripts/generate-guide-pdfs.mjs
//
// Then regenerate the cover images:
//
//   node scripts/generate-report-covers.mjs
//
// The county market-report PDFs are NOT produced here — they are built by the
// kit in scripts/pbc-county-report/.

import { readFileSync } from 'node:fs'
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'
import { PdfDoc, COLORS } from './lib/pdf.mjs'
import { installFonts } from './lib/fonts.mjs'

const OUT_DIR = 'private/reports'
const AUTHOR = 'Christine Dekant & John Oliver | DO Homes Group'
// Same record src/lib/site.ts exports as OFFICE_ADDRESS, so the PDFs and the
// site cannot drift apart again.
const office = JSON.parse(readFileSync('src/lib/officeAddress.json', 'utf8'))
const BRAND_FOOTNOTE =
  `DO Homes Group at Premier Brokers International, ${office.street}, ${office.suite}, ` +
  `${office.city}, ${office.state} ${office.zip}. (561) 783-7733 | doyouneedahome.com`

const relocation = JSON.parse(
  await import('node:fs/promises').then((fs) =>
    fs.readFile('src/content/relocation-guide.json', 'utf8'),
  ),
)
const condo = JSON.parse(
  await import('node:fs/promises').then((fs) =>
    fs.readFile('src/content/condo-due-diligence.json', 'utf8'),
  ),
)

// The Old Palm guide is typeset from the community page's own record.
const oldPalm = await import('../src/lib/oldPalm.ts')

await installFonts()
await mkdir(OUT_DIR, { recursive: true })

// ── 1. Relocation Decision Guide ─────────────────────────────────────────────

function buildRelocationGuide() {
  const areas = relocation.areas
  const doc = new PdfDoc({
    title: 'Palm Beach County vs. the Treasure Coast: 2026 Relocation Decision Guide',
    author: AUTHOR,
    subject:
      'A side-by-side comparison of Palm Beach County, Martin County and St. Lucie County areas',
    runningHeader: 'Palm Beach County vs. the Treasure Coast | 2026 Relocation Decision Guide',
  })

  doc.cover({
    eyebrow: '2026 Relocation Decision Guide',
    title: 'Palm Beach County vs. the Treasure Coast',
    subtitle:
      'Jupiter or Stuart. Palm Beach Gardens or Palm City. Delray Beach or Port St. Lucie. ' +
      'Every area we work in, compared on the questions that actually decide where you live.',
    statLines: [
      `${areas.length} areas compared`,
      `${relocation.categories.length} decision categories`,
      '3 counties: Palm Beach, Martin, St. Lucie',
    ],
    byline: 'Christine Dekant & John Oliver, REALTORS(R)',
    footnote: BRAND_FOOTNOTE,
  })

  // How to use it
  doc.newPage()
  doc.eyebrow('Start here')
  doc.heading('How to Use This Guide')
  doc.paragraph(
    'Almost everyone who calls us about relocating is choosing between two versions of the same ' +
      'life: the coastal, more expensive, better-connected version in northern Palm Beach County, ' +
      'and the quieter, roomier, further-out version on the Treasure Coast. The trade is ' +
      'consistent. Moving north buys you more house, more land and more waterfront per dollar, ' +
      'plus the Martin County school district and Cleveland Clinic hospitals. It costs you ' +
      'proximity - PBI Airport goes from fifteen or thirty minutes away to an hour.',
  )
  doc.paragraph(
    'This guide is built to be skimmed, not read front to back. If you already know your one ' +
      'non-negotiable, start with the shortlists on the next page and jump straight to two or ' +
      'three areas. If you are starting from nothing, read the area profiles in order - each one ' +
      'answers the same questions, so they are directly comparable.',
  )
  doc.panel(
    [
      'Price ranges in this guide are the asking-price ranges published on our community pages, ' +
        'provided for orientation only. They are not appraisals, not MLS medians, and not a ' +
        'prediction of what any specific home will sell for.',
      'School district boundaries, HOA rules, club membership requirements and insurance costs ' +
        'vary by property and change over time. Verify anything that will affect your decision ' +
        'for the specific address you are considering.',
    ],
    { title: 'About the numbers in this guide' },
  )

  // Shortlists
  for (const list of relocation.shortlists) {
    doc.newPage()
    doc.eyebrow('Shortcuts')
    doc.heading(list.heading)
    if (list.intro) doc.paragraph(list.intro)
    doc.spacer(4)
    for (const item of list.items) {
      doc.bullet(item.title, item.body)
    }
  }

  // Area profiles, grouped by county
  const counties = ['Palm Beach County', 'Martin County', 'St. Lucie County']
  const ROWS = [
    ['Coastal vs. inland', 'setting'],
    ['Boating & waterfront access', 'boating'],
    ['Golf & private-club living', 'golf'],
    ['55+ options', 'fiftyFivePlus'],
    ['New construction', 'newConstruction'],
    ['HOA vs. non-HOA', 'hoa'],
    ['Healthcare access', 'healthcare'],
    ['Airport & transportation', 'transportation'],
    ['Pace & character', 'pace'],
    ['Fits this buyer', 'bestFor'],
    // Optional - only areas that carry the field get the row, so Wellington can
    // have an equestrian section without an empty row on the other thirteen.
    ['Equestrian estates & farms', 'equestrianEstates'],
    ['The trade-off', 'tradeOff'],
  ]

  for (const county of counties) {
    const inCounty = areas.filter((a) => a.county === county)
    if (!inCounty.length) continue

    doc.newPage()
    doc.eyebrow('Area profiles')
    doc.heading(county, { size: 26 })
    doc.paragraph(
      `${inCounty.length} area${inCounty.length === 1 ? '' : 's'} in this section: ` +
        `${inCounty.map((a) => a.name).join(', ')}.`,
    )
    doc.rule()

    for (const area of inCounty) {
      doc.ensure(200)
      doc.spacer(6)
      doc.heading(area.name, { size: 20, gap: 6 })
      doc.subheading('Home price ranges')
      for (const pr of area.priceRanges) {
        doc.bullet(null, `${pr.range}  -  ${pr.type}`)
      }
      doc.spacer(4)
      for (const [label, key] of ROWS) {
        if (!area[key]) continue
        doc.labelledRow(label, area[key])
      }
      doc.spacer(6)
      doc.rule()
    }
  }

  // Closing
  doc.newPage()
  doc.eyebrow('Next step')
  doc.heading('When You Have It Down to Two or Three')
  doc.paragraph(
    'A guide can tell you what an area is. It cannot tell you what a specific street feels like ' +
      'on a Tuesday in February, which builder cut corners in which phase, or which association ' +
      'is about to fund a project. That is the part we do.',
  )
  doc.paragraph(
    'Send us the two or three areas you narrowed it down to and what you are trying to spend. ' +
      'We will tell you honestly whether it works, and if it does not, which of the two you should ' +
      'bend on.',
  )
  doc.panel(
    [
      'Christine Dekant & John Oliver, REALTORS(R)',
      'DO Homes Group at Premier Brokers International',
      '(561) 783-7733 | info@doyouneedahome.com | doyouneedahome.com',
    ],
    { title: 'Talk to us', fill: COLORS.paper },
  )
  doc.paragraph(
    'Equal Housing Opportunity. This guide is informational and is not legal, tax, insurance or ' +
      'investment advice.',
    { size: 8, color: COLORS.slateLight },
  )

  return doc
}

// ── 2. Florida Condo Buyer's Due-Diligence and Red-Flag Checklist ────────────

function buildCondoChecklist() {
  const doc = new PdfDoc({
    title: "Florida Condo Buyer's Due-Diligence and Red-Flag Checklist",
    author: AUTHOR,
    subject: 'Documents to request and questions to ask before buying a Florida condominium',
    runningHeader: "Florida Condo Buyer's Due-Diligence and Red-Flag Checklist | 2026 Edition",
  })

  const documentsSection = condo.sections.find((s) => s.heading.startsWith('Documents to Review'))
  const questionsSection = condo.sections.find((s) => s.heading.startsWith('Questions to Ask'))

  doc.cover({
    eyebrow: '2026 Edition',
    title: "Florida Condo Buyer's Due-Diligence and Red-Flag Checklist",
    subtitle:
      'In Florida, the association is half the purchase. This is the checklist we walk our own ' +
      'condo buyers through - what to request, what to look for in it, and what should make you ' +
      'slow down.',
    statLines: [
      `${condo.sections.length} checklist sections`,
      `${documentsSection?.items.length ?? 0} documents to request`,
      `${questionsSection?.items.length ?? 0} questions before you offer`,
      `${condo.redFlags.length} red flags`,
    ],
    byline: 'Christine Dekant & John Oliver, REALTORS(R)',
    footnote: BRAND_FOOTNOTE,
  })

  doc.newPage()
  doc.eyebrow('Read this first')
  doc.heading('Why the Building Matters More Than the Unit')
  doc.paragraph(
    'Two identical units on the same street can be very different purchases. One sits in a ' +
      'building with funded reserves, a completed structural inspection and stable dues. The ' +
      'other sits in a building carrying a loan, an inspection it has not scheduled, and a board ' +
      'discussing an assessment in minutes nobody sent you. The unit tour tells you nothing about ' +
      'which is which. The association paperwork does.',
  )
  doc.paragraph(
    'Work through the sections in order. Ask for everything in writing, note the date each ' +
      'document arrived, and give your attorney time to actually read it. A document that cannot ' +
      'be produced is itself an answer.',
  )
  doc.panel([condo.disclaimer], { title: 'Important - please read', accent: COLORS.goldDark })

  condo.sections.forEach((section, index) => {
    doc.newPage()
    doc.eyebrow(`Section ${String(index + 1).padStart(2, '0')} of ${condo.sections.length}`)
    doc.heading(section.heading)
    if (section.intro) doc.paragraph(section.intro)
    doc.spacer(2)
    for (const item of section.items) {
      doc.bullet(item.title, item.body)
    }
  })

  doc.newPage()
  doc.eyebrow('Slow down if you see these')
  doc.heading(`${condo.redFlags.length} Red Flags`)
  doc.paragraph(
    'None of these means walk away on its own. All of them mean ask another question, and get the ' +
      'answer in writing, before your inspection period runs out.',
  )
  doc.spacer(2)
  for (const flag of condo.redFlags) {
    doc.bullet(null, flag)
  }

  doc.newPage()
  doc.eyebrow('Next step')
  doc.heading('Send Us the Building')
  doc.paragraph(
    'Tell us the building you are considering and we will tell you what we know about it, and ' +
      'what we would ask the association first. There is no charge and no obligation for that ' +
      'conversation.',
  )
  doc.panel(
    [
      'Christine Dekant & John Oliver, REALTORS(R)',
      'DO Homes Group at Premier Brokers International',
      '(561) 783-7733 | info@doyouneedahome.com | doyouneedahome.com',
    ],
    { title: 'Talk to us' },
  )
  doc.paragraph(
    'Equal Housing Opportunity. This checklist is general information for buyers and is not ' +
      'legal, financial, tax, insurance, engineering or inspection advice.',
    { size: 8, color: COLORS.slateLight },
  )

  return doc
}

// ── 3. Old Palm Golf Club Buyer & Membership Guide ───────────────────────────

async function buildOldPalmGuide() {
  const o = oldPalm
  const doc = new PdfDoc({
    title: 'The Complete Old Palm Golf Club Buyer & Membership Guide',
    author: AUTHOR,
    subject: 'Neighborhoods, golf, amenities, membership and ownership at Old Palm, Palm Beach Gardens',
    runningHeader: 'Old Palm Golf Club | Buyer & Membership Guide',
  })

  doc.cover({
    eyebrow: '2026 Edition',
    title: 'The Complete Old Palm Golf Club Buyer & Membership Guide',
    subtitle: o.INTRO,
    statLines: [`${o.HOME_LOTS} residential lots on the county plats`, '4 estate collections', 'Facts checked ' + o.REVIEWED.facts],
    byline: 'Christine Dekant & John Oliver, REALTORS(R)',
    footnote: BRAND_FOOTNOTE,
  })

  const start = (eyebrow, heading, intro) => {
    doc.newPage()
    doc.eyebrow(eyebrow)
    doc.heading(heading)
    if (intro) doc.paragraph(intro)
  }

  start('Start here', 'Old Palm at a Glance')
  for (const f of o.QUICK_FACTS) doc.labelledRow(f.label, f.value)
  doc.spacer(6)
  doc.paragraph(o.COUNT_NOTE)

  // The community map, rasterised from the same SVG the page shows.
  const map = await sharp('public' + o.MAP.src, { density: 144 }).flatten({ background: '#ffffff' }).resize({ width: 1100 }).jpeg({ quality: 82, progressive: false }).toBuffer({ resolveWithObject: true })
  doc.addImage('map', map.data, map.info.width, map.info.height)
  start('Community map', 'Where Everything Is')
  const mapH = 520
  const mapW = (mapH * map.info.width) / map.info.height
  doc.drawImage('map', (612 - mapW) / 2, doc.y - mapH, mapW, mapH)
  doc.spacer(mapH + 12)
  doc.paragraph('Drawn from Palm Beach County parcel, road and water data. Approximate, not a survey. ' + o.STREET_METHOD, { size: 8, color: COLORS.slateLight })

  start('Neighborhoods', 'The Collections Compared', o.STREET_METHOD)
  for (const c of o.COLLECTIONS) {
    doc.ensure(170)
    doc.subheading(c.name)
    doc.labelledRow('Lots (county)', `${c.lots}, ${c.countyAcres}`)
    doc.labelledRow('Club describes', c.clubSays)
    doc.labelledRow('Streets', c.streets)
    doc.paragraph(c.about)
    doc.spacer(4)
  }
  doc.subheading('Golf cottages')
  doc.paragraph(o.COTTAGES)

  start('Golf', 'Raymond Floyd Golf and the Bye Hole')
  for (const p of o.GOLF_POINTS) doc.bullet(p.name, p.detail)
  doc.paragraph('Tee yardages, par 72: ' + o.TEES.map((t) => `${t.tee} ${t.yards}`).join(', ') + '. ' + o.TEE_NOTE)
  for (const p of o.GOLF_POLICIES) doc.bullet(p.name, p.detail)

  start('Update ' + o.SHORT_COURSE.dated, 'The New Short Course', o.SHORT_COURSE.lead)
  for (const c of o.SHORT_COURSE.changed) doc.bullet(null, c)
  doc.paragraph(o.SHORT_COURSE.before)
  doc.paragraph(o.SHORT_COURSE.unknown)
  doc.subheading('The club rebuild')
  doc.paragraph(o.CAPITAL_NOTE)
  for (const i of o.IMPROVEMENTS) doc.bullet(i.name, i.detail)

  start('Lifestyle', 'Clubhouse, Dining and Wellness')
  for (const f of o.LIFESTYLE_FEATURES) doc.bullet(null, f)
  doc.paragraph(o.AWARD)
  for (const d of o.DINING) doc.bullet(d.name, `${d.style}. ${d.detail}`)
  doc.paragraph(o.POOLS_CASITAS)
  doc.paragraph(o.NOT_ADVERTISED)

  start('Membership', 'How Membership Has Worked', `From the offering plan and bylaws of ${o.MEMBERSHIP_DATE}. Assume later amendments exist and confirm everything for the property.`)
  for (const m of o.MEMBERSHIP_RULES) doc.bullet(m.q, m.a)
  doc.panel([o.FEE_NOTE], { title: 'About fees' })

  start('Ownership costs', 'What to Budget and Where It Is Written')
  for (const l of o.LAYERS) doc.bullet(l.name, l.what)
  doc.subheading('Add each of these for the address')
  for (const c of o.COST_BUDGET) doc.bullet(null, c)

  start('Due diligence', 'Before You Buy')
  for (const d of o.DUE_DILIGENCE) {
    doc.ensure(110)
    doc.subheading(d.group)
    for (const item of d.items) doc.bullet(null, item)
  }

  start('Competitors', 'Old Palm and Other Private Golf Communities', 'Club programs and membership rules change; confirm each with the club.')
  for (const c of o.COMPARE) doc.bullet(c.name, `${c.golf}. Short course: ${c.short}. Membership: ${c.membership}. ${c.note}.`)

  start('Market information', 'Current Sales and Listings', 'We keep sale figures out of this guide because they go stale. The live figures, computed from the MLS feed with their period and sample size, are at doyouneedahome.com/communities/old-palm. Ask us for recent closed sales by collection.')
  doc.subheading('Approximate drives from the clubhouse')
  for (const d of o.DRIVES) doc.bullet(null, `${d.place}: about ${d.miles} miles, ${d.minutes} minutes`)
  doc.paragraph(o.DRIVE_NOTE, { size: 8, color: COLORS.slateLight })

  doc.panel(
    ['Christine Dekant & John Oliver, REALTORS(R)', 'DO Homes Group at Premier Brokers International', '(561) 783-7733 | info@doyouneedahome.com | doyouneedahome.com'],
    { title: 'Talk to us' },
  )
  doc.paragraph(
    'Equal Housing Opportunity. This guide is informational and is not legal, tax, insurance or financial advice. DO Homes Group is not affiliated with Old Palm Golf Club.',
    { size: 8, color: COLORS.slateLight },
  )
  return doc
}

// ── Write everything ─────────────────────────────────────────────────────────

const builds = [
  {
    fileName: 'palm-beach-county-treasure-coast-relocation-decision-guide-2026.pdf',
    build: buildRelocationGuide,
  },
  {
    fileName: 'florida-condo-buyers-due-diligence-checklist-2026.pdf',
    build: buildCondoChecklist,
  },
  { fileName: 'old-palm-golf-club-buyer-membership-guide-2026.pdf', build: buildOldPalmGuide },
]

const only = process.argv[2]
for (const { fileName, build } of builds.filter((b) => !only || b.fileName.includes(only))) {
  const doc = await build()
  if (!doc) continue
  const buffer = doc.toBuffer()
  const out = path.join(OUT_DIR, fileName)
  await writeFile(out, buffer)
  console.log(`Wrote ${out} (${doc.pages.length} pages, ${(buffer.length / 1024).toFixed(0)} KB)`)
}
