/**
 * Sites we never send visitors to from a guide page: club, brokerage, builder and title-company
 * sites (John, 2026-12-12: "do not want to send folks to my competition"). Guide data keeps the
 * URLs as research records; the page drops the link, and lists the source by name only.
 */
const NO_LINK_HOSTS = [
  'woodfield.org', 'brokensoundclub.org', 'rpycc.org', 'bocawestcc.org',
  'bocawest.com', 'premierlivingfl.com', 'bayittitle.com', 'glhomes.com',
]

export function isNoLinkUrl(url: string): boolean {
  if (!/^https?:\/\//i.test(url)) return false
  const host = new URL(url).hostname.toLowerCase()
  return NO_LINK_HOSTS.some((h) => host === h || host.endsWith(`.${h}`))
}
