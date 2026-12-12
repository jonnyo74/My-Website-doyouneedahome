// Checks the rendered HTML of every community page in the sitemap against
// docs/community-page-standard.md: no section heading before the listings.
//
//   npm run audit:listings -- http://localhost:3000

const base = (process.argv[2] ?? 'http://localhost:3000').replace(/\/$/, '')

const sitemap = await (await fetch(`${base}/sitemap.xml`)).text()
const slugs = [...sitemap.matchAll(/\/communities\/([a-z0-9-]+)</g)].map((m) => m[1])

// City pages carry a "City · region" eyebrow and are outside the standard for now.
const isCityPage = (html) => />City(<!-- -->)? · /.test(html)

let cityPages = 0
const failures = []
const noFeed = []
for (const slug of slugs) {
  const res = await fetch(`${base}/communities/${slug}`)
  if (!res.ok) {
    failures.push(`${slug}: HTTP ${res.status}`)
    continue
  }
  const html = (await res.text()).replace(/<script\b[\s\S]*?<\/script>/g, '')
  if (isCityPage(html)) {
    cityPages += 1
    continue
  }
  const listings = html.search(/<section[^>]*\bid="listings"/)
  if (listings < 0) {
    failures.push(`${slug}: no listings section`)
    continue
  }
  const headings = html.slice(0, listings).match(/<h2\b/g)?.length ?? 0
  if (headings) failures.push(`${slug}: ${headings} section heading(s) above the listings`)
  if (!html.includes('YLOPO_resultsWidget') && !html.includes('Loading homes for sale')) noFeed.push(slug)
}

console.log(`${slugs.length - cityPages} community and neighborhood pages checked (${cityPages} city pages skipped).`)
if (noFeed.length) console.log(`No listing feed in the page (check each is a documented exception): ${noFeed.join(', ')}`)
if (failures.length) {
  console.error(failures.join('\n'))
  process.exit(1)
}
console.log('All compliant.')
