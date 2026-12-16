import { cities } from './communities'

// The header's Communities menu needs only a name and a slug per city. Header
// is a client component, so importing `cities` there shipped all of
// communities.ts (about 460 KB of JavaScript) to every visitor on every page.
// The root layout (a server component) builds this slim list and passes it in.

export type NavCity = { name: string; slug: string }
export type NavCommunityGroup = { label: string; cities: NavCity[] }

const slim = (regions: string[]): NavCity[] =>
  cities.filter((c) => regions.includes(c.region)).map((c) => ({ name: c.name, slug: c.slug }))

export function getNavCommunities(): { groups: NavCommunityGroup[]; treasureCoast: NavCity[] } {
  return {
    groups: [
      { label: 'Palm Beach County', cities: slim(['Palm Beach County', 'Barrier Island', 'Palm Beach County Barrier Island']) },
      { label: 'Northern PBC', cities: slim(['Northern Palm Beach County']) },
      { label: 'Southern PBC', cities: slim(['Southern Palm Beach County']) },
      { label: 'Western PBC', cities: slim(['Western Palm Beach County']) },
    ],
    treasureCoast: slim(['Treasure Coast']),
  }
}
