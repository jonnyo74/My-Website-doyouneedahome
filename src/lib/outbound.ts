/**
 * Sites we never send visitors to (John, 2026-12-12: "do not want to send folks to my
 * competition"). Data files keep the URLs as research records; `ExtLink` shows the name
 * without a link. Restaurants, parks, government, news and owners' associations stay linked.
 */
export const NO_LINK_HOSTS = [
  // Private clubs and their operators
  'woodfield.org', 'brokensoundclub.org', 'bocawestcc.org', 'rpycc.org', 'ballenisles.org',
  'frenchmanscreek.com', 'mirasolcc.com', 'mirasolmembers.com', 'thebearsclub.com', 'admiralscove.net',
  'admiralscove.com', 'northpalmbeachcc.com', 'pgaresort.com', 'pgamembersclub.com', 'frenchmansreservecc.com',
  'eastpointe-cc.com', 'theloxahatcheeclub.org', 'oldpalmgc.com', 'panthernational.com', 'clubatibis.com',
  'experienceibis.com', 'welcometoibis.com', 'ibisplatinum.com', 'jonathanslanding.com', 'trumpnationaljupiter.com',
  'delaire.org', 'thesanctuaryofbocaraton.com', 'standrewscc.com', 'losttreeclub.com', 'oldmarshgolf.com',
  'harbourridge.com', 'tequestacountryclub.com', 'invitedclubs.com',
  // Resort and club owners' corporate sites (press releases cited by name and date)
  'salamanderhotels.com',
  // Builders and developers selling homes
  'glhomes.com', 'kolterhomes.com', 'divosta.com', 'minto.com', 'tollbrothers.com', 'akelhomes.com',
  'pultegroupseflorida.com', 's204.q4cdn.com', 'avenirpbg.com', 'touravenir.com', 'relatedross.com',
  'kitsonpartners.com', 'timbersresorts.com', 'ohanare.com', 'whitefencesflorida.com',
  // Brokerages, listing portals and title companies
  'bocawest.com', 'premierlivingfl.com', 'bayittitle.com', 'redfin.com', '55places.com', 'newhomesource.com',
  'jome.com', 'homes.com', 'echofineproperties.com', 'waterfront-properties.com', 'mirasolrealty.com',
  'u.realgeeks.media', 'meyerlucas.com', 'randrflorida.com', 'nvrealtygroup.com', 'luxuryfloridaproperties.com',
  'jupiteroceancondos.com', 'kristinwallacerealestate.com', 'frankel-realty.com', 'losttreerealty.com',
  'amprorealty.com', 'optimaproperties.com',
]

/**
 * Single pages on otherwise linkable hosts: press releases a club or builder issued
 * through a newswire. They stay in the source lists as a record, named but not linked.
 */
export const NO_LINK_PAGES = [
  'prweb.com/releases/construction_begins_on_delaire_country_club', // Delaire Country Club
  'prnewswire.com/news-releases/delaire-country-club', // Delaire Country Club
  'prweb.com/releases/2014/02/prweb11549038', // GL Homes, Seven Bridges
]

export function isNoLinkUrl(url: string): boolean {
  if (!/^https?:\/\//i.test(url)) return false
  const rest = url.slice(url.indexOf('//') + 2)
  const host = rest.split(/[/?#]/)[0].toLowerCase()
  // An archived copy of a blocked site is still that site.
  if (host === 'web.archive.org') {
    const inner = rest.match(/\/web\/[^/]+\/(https?:\/\/.+)$/i)?.[1]
    return inner ? isNoLinkUrl(inner) : false
  }
  const page = rest.replace(/^www\./i, '').toLowerCase()
  if (NO_LINK_PAGES.some((p) => page.startsWith(p))) return true
  return NO_LINK_HOSTS.some((h) => host === h || host.endsWith(`.${h}`))
}
