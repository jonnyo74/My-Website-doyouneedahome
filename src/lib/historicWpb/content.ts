// Copy and facts for the Historic West Palm Beach hub
// (/communities/historic-west-palm-beach).
//
// Every fact here comes from the research files in docs/historic-wpb/01-04
// (branch docs/historic-wpb-research), which give the page number of each
// source. Claims those files list under "Not verified - do not publish" are
// left out on purpose. Before adding a fact, follow
// docs/historic-community-development-playbook.md.

import survey from './surveyStats.json' with { type: 'json' }
import type { SourceKey } from './sources'

export const NAME = 'Historic West Palm Beach'
export const SLUG = 'historic-west-palm-beach'
export const PATH = `/communities/${SLUG}`
export const DATE_MODIFIED = '2026-12-12'

export const META = {
  title: 'Historic West Palm Beach Homes for Sale | District Map & Guide',
  description:
    'Homes for sale in West Palm Beach’s historic districts, from El Cid to Old Northwood, with a district map, sourced history, house styles and what designation means.',
}

/** Status of a neighborhood guide page in the historic series. */
export type GuideStatus = 'live' | 'planned'

export interface District {
  /** City FACILITYID from the City GIS layer. */
  id: string
  name: string
  /** Name the City GIS layer uses, for the survey join. */
  gisName: string
  kind: 'residential' | 'commercial' | 'institutional'
  /** Build priority in the neighborhood series (1 = first batch). Residential only. */
  priority?: 1 | 2 | 3
  /** A finished guide on this site. Only pages that exist are linked. */
  guide?: { href: string; label: string }
  where: string
  /** Period of significance from the National Register nomination, where there is one. */
  era?: string
  nr?: { year: number; name: string; ref: string }
  /** Local designation year, only where two sources agree. */
  localYear?: number
  story: string
  character: string
  cite: SourceKey[]
}

export const DISTRICTS: District[] = [
  {
    id: 'HD-13', name: 'El Cid', gisName: 'El Cid', kind: 'residential', priority: 1,
    guide: { href: '/communities/el-cid', label: 'El Cid neighborhood guide' },
    where: 'Along South Flagler Drive on the Lake Worth Lagoon, from Flamingo Drive south to Dyer Road, back to the commercial strip on South Dixie Highway.',
    era: '1921 to 1945',
    nr: { year: 1995, name: 'El Cid Historic District', ref: '95001064' },
    story:
      'Much of El Cid sits on Benjamin Lanehart’s homestead, patented in 1884 and farmed for pineapples. The Palm Beach Company, owned by the Phipps family, filed the El Cid plat in 1922, and most of the houses went up between 1923 and 1926. The name comes from the Spanish hero Rodrigo Díaz de Vivar.',
    character:
      'Mediterranean Revival is the largest group, about 40% of the contributing buildings counted in the nomination, with Mission, nine pre-1945 Monterey houses, Colonial Revival and a few Moderne houses. It has more architect-designed houses than any other district here, including works by Harvey and Clarke, Maurice Fatio and Belford Shoumate.',
    cite: ['nrElCid', 'elCidMarker'],
  },
  {
    id: 'HD-12', name: 'Flamingo Park', gisName: 'Flamingo Park', kind: 'residential', priority: 1,
    guide: { href: '/communities/flamingo-park', label: 'Flamingo Park neighborhood guide' },
    where: 'South of Grandview Heights, between Parker Avenue on the west and Georgia Avenue, Florida Avenue and the FEC tracks on the east, from Park Place south to Avon Road and Claremore Drive.',
    era: 'about 1921 to 1949',
    nr: { year: 2000, name: 'Flamingo Park Historic Residential District', ref: '00000785' },
    story:
      'Businessman and later mayor M. E. Gruber bought the tract in April 1921 and the plat was filed that May. Lots sold slowly until Gruber auctioned the unsold ones in January 1923; then came more than forty houses in 1924 and about three times that many in 1925. The nomination describes the ground as a sandy ridge, the highest natural elevation in the area. The original deed restrictions limited ownership to white buyers; they are no longer valid.',
    character:
      'Mission Revival dominates, about 70% of the historic buildings in the nomination’s count, with 27 Mediterranean Revival houses from 1924 to 1926, frame and masonry vernacular, and Minimal Traditional houses from the late 1930s and 1940s.',
    cite: ['nrFlamingo', 'nrRice'],
  },
  {
    id: 'HD-01', name: 'Grandview Heights', gisName: 'Grandview Heights', kind: 'residential', priority: 1,
    guide: { href: '/communities/grandview-heights', label: 'Grandview Heights neighborhood guide' },
    where: 'South of downtown and Okeechobee Boulevard, from M Street south to Park Place, between Howard Park and the FEC tracks.',
    era: 'about 1914 to 1948',
    nr: { year: 1999, name: 'Grandview Heights Historic District', ref: '99000795' },
    story:
      'Three plats make up the district: Palm Beach Heights (July 1912), the Moss and Heisler Addition (September 1912), which introduced the Florida Avenue median, and Grandview Heights itself, filed January 28, 1920 on a former pineapple field. More than 100 lots sold at the opening sale. City directories show mostly working people: sheet metal workers, grocers, carpenters and salesmen.',
    character:
      'Mostly frame vernacular houses, often with Craftsman detail; Mission accounts for more than 20% and Craftsman bungalows about 15%. Three 1920s Mediterranean Revival houses were moved here in the 1980s from the demolished Hillcrest neighborhood.',
    cite: ['nrGrandview'],
  },
  {
    id: 'HD-07', name: 'Old Northwood', gisName: 'Old Northwood', kind: 'residential', priority: 1,
    guide: { href: '/communities/old-northwood', label: 'Old Northwood neighborhood guide' },
    where: 'North of downtown, from 26th Street to 35th Street between Broadway and North Dixie Highway.',
    era: '1921 to 1944',
    nr: { year: 1994, name: 'Old Northwood Historic District', ref: '94000368' },
    story:
      'The land included Rev. Elbridge Gale’s 1880s homestead, which he named Mangonia. The Pinewood Development Company, whose principals included David F. Dunkle, Orrin Randolph and G. W. Bingham, bought 400 acres in early 1921 and sold lots at auction; almost 100 homes stood by September 1924. Every block was laid out with a 14-foot alley behind the lots.',
    character:
      'About 35% of the houses are Mediterranean Revival, counting Mission variants, with vernacular houses, bungalows and Colonial Revival. Many lots have a garage apartment on the alley. John Volk’s firm built five houses on 32nd Street in 1925.',
    cite: ['nrOldNorthwood'],
  },
  {
    id: 'HD-11', name: 'Prospect Park / Southland Park', gisName: 'Prospect/Southland Park', kind: 'residential', priority: 1,
    guide: { href: '/communities/prospect-park-southland-park', label: 'Prospect Park / Southland Park neighborhood guide' },
    where: 'Between El Cid and Central Park, from Monceaux Road south to Monroe Drive and from Lake Worth back to South Dixie Highway.',
    era: 'about 1920 to 1948',
    nr: { year: 2011, name: 'Prospect Park/Southland Park Historic District', ref: '11000181' },
    localYear: 1993,
    story:
      'One district made of separate plats. Hubert F. Krantz developed Prospect Park, borrowing the design of a Brooklyn subdivision with curving streets and English street names, and gave it its own water and electrical systems, a pier on Lake Worth and landscaping from his own nursery. Southland Park followed in 1923, then Monceaux in 1926 and El Cid Court in 1937.',
    character:
      'Frame and masonry vernacular, Mission from the 1920s, Mediterranean Revival, Monterey from the late 1930s, and a few early modern houses, including a 1933 International Style house on Monroe Drive. Four parks sit inside the district.',
    cite: ['nrProspect'],
  },
  {
    id: 'HD-14', name: 'Mango Promenade', gisName: 'Mango Promenade', kind: 'residential', priority: 2,
    guide: { href: '/communities/mango-promenade', label: 'Mango Promenade neighborhood guide' },
    where: 'South of downtown, just east of South Dixie Highway between El Cid and the Norton Museum of Art, around Austin Lane, Coconut Lane and Cranesnest Way.',
    era: 'about 1910 to 1947',
    nr: { year: 1999, name: 'Mango Promenade Historic District', ref: '99000801' },
    story:
      'Several small plats from 1913 to 1936 make up the district. The Delavan Lodge Addition created the Mango Promenade, a walkway with houses facing it and garages at the rear. The nomination calls the neighborhood one of the city’s earliest upper-middle-class suburbs and says no later West Palm Beach suburb copied the walkway plan. The district’s small park was an African American cemetery from 1902 to 1921, the nomination records.',
    character: 'American Foursquare and frame vernacular houses predominate, with Craftsman bungalows, Colonial Revival, a few Mission houses and two Monterey.',
    cite: ['nrMango'],
  },
  {
    id: 'HD-04', name: 'Central Park', gisName: 'Central Park', kind: 'residential', priority: 2,
    guide: { href: '/communities/central-park-west-palm-beach', label: 'Central Park neighborhood guide' },
    where: 'East of South Dixie Highway and South Olive Avenue, from Monroe Drive south to Southern Boulevard.',
    era: 'about 1922 to 1949',
    nr: { year: 1999, name: 'Central Park Historic District', ref: '99000898' },
    story:
      'It began as the Estates of South Palm Beach, announced in December 1917 by a New York firm headed by Alfred H. Wagg and dedicated in January 1918 before about 2,500 visitors. The Central Park name was applied in April 1922.',
    character: 'Mission Revival is the most common style, followed by frame and masonry vernacular, with Craftsman, Monterey and a 1941 International Style quadriplex on Conniston Road.',
    cite: ['nrCentralPark'],
  },
  {
    id: 'HD-18', name: 'Sunshine Park', gisName: 'Sunshine Park', kind: 'residential', priority: 2,
    guide: { href: '/communities/sunshine-park', label: 'Sunshine Park neighborhood guide' },
    where: 'Beside Flamingo Park, on its eastern side.',
    story:
      'The Rice House nomination describes Flamingo Park as developed in two additions, Sunshine Park (1920) and Flamingo Park (1921), both projects of M. E. Gruber. The City now lists Sunshine Park as a district of its own.',
    character: 'The City’s survey records 232 buildings here, Mission Revival most often.',
    cite: ['nrRice', 'nrFlamingo', 'cityGis'],
  },
  {
    id: 'HD-03', name: 'Belair', gisName: 'Belair', kind: 'residential', priority: 2,
    guide: { href: '/communities/belair', label: 'Belair neighborhood guide' },
    where: 'Between South Flagler Drive and South Dixie Highway, from Plymouth Road north to Pilgrim Road.',
    localYear: 1993,
    story:
      'The state historical marker records an 1885 homestead grant, a pineapple plantation run by Englishman Richard Hone, and the June 1923 Belair plat by William and Sophie Ohlhaber, whose family’s house was the first one built. Houses went up through the 1920s and early 1930s; the Depression left many lots empty.',
    character: 'Mediterranean Revival, Mission Revival and wood-frame and masonry vernacular houses, all residential.',
    cite: ['belairMarker', 'cityGis'],
  },
  {
    id: 'HD-09', name: 'Northwood Hills', gisName: 'Northwood Hills', kind: 'residential', priority: 2,
    guide: { href: '/communities/northwood-hills', label: 'Northwood Hills neighborhood guide' },
    where: 'West of Old Northwood and Northboro Park.',
    story:
      'Northwood Hills was one of the Pinewood Development Company’s Northwood projects; the Northboro Park nomination calls it the company’s third development.',
    character: 'The largest district by building count in the City’s survey: 817 buildings, Mission Revival most often, then masonry vernacular and Minimal Traditional.',
    cite: ['nrOldNorthwood', 'nrNorthboro', 'cityGis'],
  },
  {
    id: 'HD-06', name: 'Northboro Park', gisName: 'Northboro Park', kind: 'residential', priority: 3,
    guide: { href: '/communities/northboro-park', label: 'Northboro Park neighborhood guide' },
    where: 'Just north of Old Northwood, from 36th Street to 40th Street between Broadway and North Flagler Drive.',
    era: 'about 1923 to 1956',
    nr: { year: 2007, name: 'Northboro Park Historic District', ref: '07000059' },
    story:
      'The nomination calls it a natural northern expansion of Old Northwood, built on Northwood plats and older plats including Elbridge Gale’s 1892 Lake Worth plat. Northboro Elementary began about 1925 as a private school started by the Northwood company.',
    character:
      'Vernacular and Mission Revival houses lead, with more than thirty Mission houses from 1923 to 1926. The only house known to be architect-designed is Frederick Seelman’s 1929 house on 37th Street.',
    cite: ['nrNorthboro'],
  },
  {
    id: 'HD-02', name: 'Northwood Harbor', gisName: 'Northwood Harbor', kind: 'residential', priority: 3,
    guide: { href: '/communities/northwood-harbor', label: 'Northwood Harbor neighborhood guide' },
    where: 'From 44th Street north to 59th Street, between Flagler Drive and the Broadway commercial strip.',
    story:
      'A 2007 City document describes most pre-war houses as vacation homes that became year-round homes after World War II, with a boulevard median on 54th Street.',
    character: 'Mission Revival and vernacular houses first, then Minimal Traditional, Ranch, Art Moderne and bungalows. The City survey records 540 buildings.',
    cite: ['cityNorthwoodHarbor', 'cityGis'],
  },
  {
    id: 'HD-08', name: 'West Northwood', gisName: 'West Northwood', kind: 'residential', priority: 3,
    guide: { href: '/communities/west-northwood', label: 'West Northwood neighborhood guide' },
    where: 'A few blocks between Old Northwood and Northwood Hills.',
    localYear: 1993,
    story: 'One of the City’s smallest residential districts: the City survey records 35 buildings.',
    character: 'Mission Revival is the style the City survey records most often.',
    cite: ['cityGis'],
  },
  {
    id: 'HD-15', name: 'Vedado-Hillcrest', gisName: 'Vedado-Hillcrest', kind: 'residential', priority: 3,
    guide: { href: '/communities/vedado', label: 'Vedado-Hillcrest neighborhood guide' },
    where: 'Just north of Southern Boulevard and west of Parker Avenue, around the Paseo streets.',
    era: '1924 to 1927, then 1946 to 1956',
    nr: { year: 2010, name: 'Vedado Historic District', ref: '10000821' },
    localYear: 2007,
    story:
      'Suburban Developers Company platted Vedado in November 1924 and marketed it as “A Residential Park,” with Spanish street names, a dedicated park and no sidewalks. A few houses went up in 1925 and 1926, then building stopped until after World War II.',
    character: 'Mostly postwar Ranch and Minimal Traditional houses of concrete block, with a few 1920s Mission and Mediterranean Revival houses.',
    cite: ['nrVedado'],
  },
  {
    id: 'HD-05', name: 'Historic Northwest', gisName: 'Northwest', kind: 'residential', priority: 3,
    guide: { href: '/communities/historic-northwest', label: 'Historic Northwest neighborhood guide' },
    where: 'Northwest of downtown, roughly Tamarind Avenue to Rosemary Avenue and Third Street to Eleventh Street (the National Register district).',
    era: '1915 to 1941',
    nr: { year: 1992, name: 'Northwest Historic District', ref: '91002005' },
    story:
      'The center of Black life in West Palm Beach. It grew from the settlement families formed north of town after leaving the Styx on Palm Beach island, and churches founded there became its institutions. In November 1929 a City ordinance confined Black residents to the Northwest and Pleasant City; it stood until 1960. Its National Register district was listed in 1992, before any other district in the city.',
    character: 'Frame vernacular houses on raised piers, shotgun rows, bungalows and masonry vernacular, with eight churches.',
    cite: ['nrNorthwest', 'hspbcAfrican', 'cra'],
  },
  {
    id: 'HD-10', name: 'Clematis Street', gisName: 'Clematis St', kind: 'commercial',
    where: 'Downtown’s historic commercial street.',
    nr: { year: 1998, name: 'Clematis Street Historic Commercial District', ref: '98001230' },
    story: 'Downtown’s historic main street, which grew from a shell road through Flagler’s town.',
    character: 'Commercial buildings.',
    cite: ['nrClematis'],
  },
  { id: 'HD-17', name: 'Northwood Road', gisName: 'Northwood Road', kind: 'commercial', where: 'The commercial street through Northwood Village.', story: 'A commercial district.', character: 'Commercial buildings.', cite: ['cityGis'] },
  { id: 'HD-16', name: 'St. Ann’s', gisName: 'St Anns', kind: 'institutional', where: 'Downtown, the St. Ann church campus.', story: 'A church campus.', character: 'Church and school buildings.', cite: ['cityGis'] },
  { id: 'HD-19', name: 'Dreyfoos School of the Arts', gisName: 'Dreyfoos School of the Arts', kind: 'institutional', where: 'The school campus north of downtown.', story: 'A school campus.', character: 'School buildings.', cite: ['cityGis'] },
]

export const districtById = (id: string) => DISTRICTS.find((d) => d.id === id)
export const RESIDENTIAL = DISTRICTS.filter((d) => d.kind === 'residential')

interface SurveyRow {
  n: number
  contrib: number
  non: number
  styles: Record<string, number>
}

const SURVEY = survey as unknown as Record<string, SurveyRow>
const STYLE_NAME: Record<string, string> = { Monterrey: 'Monterey' }
const NOT_A_STYLE = new Set(['TBD', '(blank)', 'Commercial'])

/** City survey figures for a district: buildings, contributing buildings, and the styles it records most often. */
export function surveyFor(d: District, top = 3): { buildings: number; contributing: number; styles: string[] } | null {
  const row = SURVEY[d.gisName]
  if (!row) return null
  const styles = Object.entries(row.styles)
    .filter(([s]) => !NOT_A_STYLE.has(s))
    .sort((a, b) => b[1] - a[1])
    .slice(0, top)
    .map(([s]) => STYLE_NAME[s] ?? s)
  return { buildings: row.n, contributing: row.contrib, styles }
}

export const QUICK_FACTS: { label: string; value: string }[] = [
  { label: 'City historic districts', value: '19 in the City’s GIS layer, 15 of them residential' },
  { label: 'On the National Register', value: '11 West Palm Beach districts, listed 1992 to 2011' },
  { label: 'Main building era', value: '1910s to the 1940s, with postwar infill' },
  { label: 'What designation means', value: 'Exterior changes need City approval; interiors are not reviewed' },
]

export interface TimelineItem {
  when: string
  title: string
  text: string
  housing?: string
  cite: SourceKey[]
}

export const TIMELINE: TimelineItem[] = [
  {
    when: 'Before 1870',
    title: 'The Jeaga and Lake Worth',
    text: 'Before European contact the Jeaga lived along this coast as far south as Lake Worth, fishing, hunting and gathering shellfish. The lake itself is named for Colonel William Jenkins Worth of the Second Seminole War.',
    cite: ['hspbcJeaga'],
  },
  {
    when: '1870s to 1890s',
    title: 'Homesteads and pineapple fields',
    text: 'The first permanent settlers farmed both shores of Lake Worth, pineapples first. Benjamin Lanehart arrived in 1875 on land that later became much of El Cid and Mango Promenade; Rev. Elbridge Gale built the first cabin on the west shore in 1884 on land that became Northwood.',
    housing: 'These homesteads and farms became the land for the 1910s and 1920s subdivisions.',
    cite: ['nrElCid', 'nrOldNorthwood'],
  },
  {
    when: '1893 to 1896',
    title: 'Flagler’s town',
    text: 'Henry Flagler filed the plat for the Town of West Palm Beach in November 1893, the year his railroad arrived, as the working town for his Palm Beach resort. Residents voted to incorporate on November 5, 1894. After two downtown fires in 1896 the council required brick or stone downtown.',
    housing: 'Downtown took a masonry character; workers’ housing and the Black community were placed on the mainland, west of the tracks.',
    cite: ['nrElCid', 'nrGrandview', 'hspbcWpb', 'nrNorton'],
  },
  {
    when: '1903 to 1918',
    title: 'County seat and the first suburbs',
    text: 'The city got its charter in 1903 and became seat of the new Palm Beach County in 1909. The West Palm Beach Canal opened in 1917. Early suburbs appeared: Palm Beach Heights and the Moss and Heisler Addition in 1912, the Mango Promenade walkway plats from 1913, and the Estates of South Palm Beach, now Central Park, dedicated in January 1918.',
    cite: ['nrElCid', 'nrGrandview', 'nrMango', 'nrCentralPark'],
  },
  {
    when: '1918 to 1919',
    title: 'Mizner arrives in Palm Beach',
    text: 'Addison Mizner came to Palm Beach with Paris Singer in 1918, and the Everglades Club opened on the island in 1919. His workshops, Mizner Industries, made tile, cast stone, ironwork and furniture, with operations in West Palm Beach.',
    housing: 'The Mediterranean look spread fast; West Palm Beach built Mission and Mediterranean Revival neighborhoods of its own in the next decade.',
    cite: ['pfpbMizner', 'hspbcMizner'],
  },
  {
    when: '1920 to 1925',
    title: 'The land boom',
    text: 'Plat after plat: Grandview Heights in 1920, Flamingo Park and the first Northwood plats in 1921, El Cid in 1922, Belair in 1923, Vedado in 1924. The population rose from 8,659 in 1920 to 26,610 in 1930.',
    housing: 'Most houses in the boom suburbs were built by contractors on speculation, not designed by architects.',
    cite: ['nrElCid', 'nrFlamingo', 'nrOldNorthwood', 'nrVedado', 'belairMarker'],
  },
  {
    when: '1926 to 1928',
    title: 'Bust and the 1928 hurricane',
    text: 'The boom collapsed from 1925. On September 16, 1928 a hurricane struck the county; the National Register nominations put the deaths at as many as 2,000, and the National Weather Service gives estimates from about 1,800 to at least 2,500 and says the exact number will never be known. A mass grave for 674 victims was dug at 25th Street and Tamarind Avenue.',
    cite: ['nrElCid', 'nws1928', 'nrMassGrave'],
  },
  {
    when: '1929 to 1941',
    title: 'Segregation by ordinance, and the Depression',
    text: 'In November 1929 the City Commission confined Black residents to the Northwest and Pleasant City; the ordinance stood until 1960. Building almost stopped in the early 1930s, then resumed with Monterey, Moderne and Colonial Revival houses. The Armory opened in 1939 and the Norton Gallery in 1941.',
    cite: ['nrNorthwest', 'nrFlamingo', 'nrArmory', 'nrNorton'],
  },
  {
    when: '1946 to 1960s',
    title: 'Postwar infill and the move west',
    text: 'Returning veterans and federal mortgage programs filled the empty 1920s lots; Vedado was largely built from 1946 to 1956. From the 1960s new subdivisions and the mall drew people and stores west of downtown.',
    housing: 'Ranch and Minimal Traditional houses sit next to 1920s houses in several districts.',
    cite: ['nrVedado', 'nrCentralPark', 'nrElCid'],
  },
  {
    when: '1988 to today',
    title: 'Preservation',
    text: 'A citywide survey began in 1988 and the first preservation ordinance passed on November 26, 1990. The property tax exemption for historic improvements took effect in 1994. National Register listings followed from 1992 (Northwest) to 2011 (Prospect Park/Southland Park), and the City’s GIS now lists 19 local districts. The restored Sunset Lounge in the Northwest reopened in 2025.',
    cite: ['cityPreservationHistory', 'cityGis', 'craSunset'],
  },
]

export interface Architect {
  name: string
  years: string
  wpb: string[]
  elsewhere?: string
  cite: SourceKey[]
}

export const ARCHITECTS: Architect[] = [
  {
    name: 'Harvey and Clarke',
    years: 'West Palm Beach firm, 1921 to 1928',
    wpb: ['At least fifteen El Cid houses, including the Dibble House on Barcelona Road (1925)', 'The Guaranty Building (1922) and the Comeau Building on Clematis Street', 'The 1925 Seaboard Air Line station on Tamarind Avenue', 'Pine Ridge Hospital, the Black community’s hospital, and churches in the Northwest', 'The Comeau House in Flamingo Park, about 1924'],
    elsewhere: 'Henry Stephen Harvey was also mayor from 1924 to 1926.',
    cite: ['nrElCid', 'nrGuaranty', 'nrComeauBldg', 'nrPineRidge', 'nrComeauHouse'],
  },
  {
    name: 'William Manly King',
    years: 'West Palm Beach office from 1921',
    wpb: ['El Cid Apartments on Almeria Road (1926)', 'The National Guard Armory, Art Moderne, 1939', 'The old Palm Beach High School and Junior College buildings', 'One documented Old Northwood house, on 34th Street; he was consulting architect to the Northwood builders'],
    cite: ['nrElCid', 'nrArmory', 'nrJuniorCollege', 'nrOldNorthwood'],
  },
  {
    name: 'Marion Sims Wyeth',
    years: 'In South Florida from 1919',
    wpb: ['Redesign of the Norton House in El Cid in the Monterey style, 1935', 'The Norton Gallery and School of Art, 1941', 'Good Samaritan Hospital, where he came as architect in charge'],
    cite: ['nrNorton', 'nrElCid', 'pfpbWyeth'],
  },
  {
    name: 'John L. Volk',
    years: 'Palm Beach office from 1927',
    wpb: ['Five Mediterranean Revival houses on 32nd Street in Old Northwood, built in 1925 by the Craig-Stevens-Volk Company', 'The 1936 Art Moderne remodel of Hatch’s Department Store', 'Sewell Hardware on Clematis Street, with Gustav Maass, 1928'],
    cite: ['nrOldNorthwood', 'nrHatch', 'nrClematis'],
  },
  {
    name: 'Maurice Fatio',
    years: 'Palm Beach office from the mid-1920s',
    wpb: ['Three El Cid houses: the Mann House (1936, Monterey), the Kallman House (1936, Colonial Revival) and the Rinker House (1938, Moderne)'],
    cite: ['nrElCid'],
  },
  {
    name: 'Hazel Augustus',
    years: 'Active from the late 1910s; died 1925',
    wpb: ['The city’s first Black architect, the Northwest nomination says', 'Payne Chapel A.M.E. Church on Ninth Street and houses in the Northwest; his own house on Division Avenue was demolished'],
    cite: ['nrNorthwest'],
  },
  {
    name: 'Theodore B. Eissfeldt',
    years: 'In Lake Worth from 1917',
    wpb: ['Designed and built developer David Dunkle’s house on 30th Street and four other Old Northwood houses'],
    cite: ['nrOldNorthwood'],
  },
  {
    name: 'Belford Shoumate, Bruce Kitchell and Frederick Seelman',
    years: '1920s to 1940s',
    wpb: ['Shoumate: the Wagner House (1937) and other El Cid buildings', 'Kitchell: the Wilcox House in El Cid (1923)', 'Seelman: a 1929 house on 37th Street, the only architect-designed house known in Northboro Park'],
    cite: ['nrElCid', 'nrNorthboro'],
  },
]

/** How a link between a house and an architect is described on this page. */
export const ATTRIBUTION_LEVELS: { level: string; means: string; example: string }[] = [
  { level: 'Documented design', means: 'A National Register nomination, City record or archive names the architect for that building.', example: 'Fatio’s Rinker House in El Cid.' },
  { level: 'Documented builder or remodel', means: 'A record names who built or remodeled it, which is not the same as who designed it.', example: 'Wyeth’s 1935 redesign of the Norton House.' },
  { level: 'Documented materials or workshop', means: 'A record says materials or fittings came from a named maker or are of a named type.', example: 'The Rice House’s Mizner-type cast-stone columns.' },
  { level: 'Style influence', means: 'The house belongs to a style a designer made popular. Nothing more is claimed.', example: 'A Mediterranean Revival house in Flamingo Park.' },
  { level: 'Not documented', means: 'A claim with no record behind it, such as a listing that calls a house “Mizner-designed.” We do not repeat these.', example: 'Any “Mizner home” in West Palm Beach.' },
]

export const MIZNER = {
  intro:
    'Addison Mizner designed his famous houses on Palm Beach island, outside the West Palm Beach city limits. In our research we found no source that credits him with any building in West Palm Beach, so no house on this page, and no listing we show, is called Mizner-designed.',
  points: [
    'Mizner came to Palm Beach with Paris Singer in 1918; the Everglades Club opened on the island in 1919.',
    'His company, Mizner Industries, made roof tile, cast stone, ironwork, pottery and furniture. Sources place its West Palm Beach operations on Bunker Road or where Georgia Avenue runs today; they disagree on the exact site.',
    'The clearest documented link in the city is the Clifton Rice House in Flamingo Park (1927). Rice was a tile importer who counted Mizner among his business associates. His house has a keyhole window of a type used in Mizner houses, Mizner cast-stone columns, and a fireplace copied from one in a Mizner house in Palm Beach. Its architect is recorded as unknown.',
    'West Palm Beach’s Mediterranean Revival and Mission houses belong to the same era and style family. The National Register nominations explain the style mostly through the 1915 San Diego exposition, the railroads and Florida’s Spanish heritage.',
  ],
  cite: ['pfpbMizner', 'hspbcMizner', 'nrRice', 'nrElCid', 'nrFlamingo'] as SourceKey[],
}

export type StyleKey =
  | 'mediterranean' | 'mission' | 'bungalow' | 'frame' | 'masonry' | 'foursquare' | 'monterey' | 'colonial' | 'moderne' | 'minimal' | 'ranch' | 'shotgun'

export interface Style {
  key: StyleKey
  name: string
  period: string
  lookFor: string[]
  where: string
  owners?: string
  cite: SourceKey[]
}

export const STYLES: Style[] = [
  { key: 'mediterranean', name: 'Mediterranean Revival', period: '1920s', lookFor: ['Barrel clay tile roofs and stucco walls', 'Arched doors, windows and loggias', 'Wrought iron balconets and grilles', 'Casement windows set deep in the wall'], where: 'El Cid (the largest group), Old Northwood, Flamingo Park, Prospect Park/Southland Park, Belair', owners: 'The City expects tile roofs to be replaced in kind and says metal roofs do not suit this style.', cite: ['nrRice', 'nrElCid', 'nrOldNorthwood', 'cityFaq'] },
  { key: 'mission', name: 'Mission Revival', period: '1920s', lookFor: ['Shaped or curved parapets', 'Flat roofs behind the parapet, often with tile accents', 'Stucco walls and arched openings'], where: 'The most common style in Flamingo Park and Central Park; strong in Grandview Heights, Northboro Park and Sunshine Park', owners: 'Same roof and window guidance as Mediterranean Revival.', cite: ['nrFlamingo', 'nrCentralPark', 'nrGrandview', 'nrNorthboro', 'cityFaq'] },
  { key: 'bungalow', name: 'Craftsman bungalow', period: 'about 1910 to 1925', lookFor: ['Low gable roof with exposed rafters', 'Brackets under the gables', 'A wide front porch on tapered piers'], where: 'Grandview Heights, Mango Promenade, Central Park, Old Northwood, Northwest', owners: 'The City says metal roofs can suit these houses and asks owners to repair original wood windows.', cite: ['nrGrandview', 'nrMango', 'cityFaq'] },
  { key: 'frame', name: 'Frame vernacular', period: '1890s to 1940s', lookFor: ['Wood frame on concrete block or brick piers', 'Clapboard or stucco siding', 'A full-width front porch'], where: 'The main house type in the Northwest; common in Grandview Heights, Mango Promenade and Flamingo Park', owners: 'Vinyl siding does not meet the City’s standards; additions go to the side or rear.', cite: ['nrNorthwest', 'nrGrandview', 'cityFaq'] },
  { key: 'masonry', name: 'Masonry vernacular', period: '1920s to 1940s', lookFor: ['Stuccoed concrete block or hollow tile', 'Simple detailing and a plain roofline'], where: 'Grandview Heights, Central Park, Old Northwood, Northboro Park', cite: ['nrGrandview', 'nrCentralPark'] },
  { key: 'foursquare', name: 'American Foursquare', period: 'about 1910 to 1925', lookFor: ['A two-story square box', 'Hipped roof, often with a dormer', 'A full-width porch'], where: 'Mango Promenade (where it predominates), Central Park, Grandview Heights', cite: ['nrMango', 'nrCentralPark'] },
  { key: 'monterey', name: 'Monterey', period: 'mid-1930s to 1940s', lookFor: ['Two stories', 'A cantilevered balcony across the second floor'], where: 'El Cid (nine pre-1945 houses, including the Norton House remodel), Central Park, Prospect Park/Southland Park', cite: ['nrElCid', 'nrNorton', 'nrCentralPark'] },
  { key: 'colonial', name: 'Colonial and Dutch Colonial Revival', period: '1910s to 1940s', lookFor: ['Symmetrical front', 'Gable-end chimneys', 'Dutch Colonial: a gambrel roof'], where: 'El Cid, Old Northwood, Mango Promenade, Central Park, Grandview Heights', cite: ['nrElCid', 'nrMango', 'nrCentralPark'] },
  { key: 'moderne', name: 'Art Moderne and early modern', period: 'mid-1930s to 1940s', lookFor: ['Flat roof and smooth walls', 'Rounded corners, glass block, steel windows'], where: 'A few houses in El Cid and Prospect Park/Southland Park; the Old Northwood fire station', cite: ['nrElCid', 'nrProspect', 'nrOldNorthwood'] },
  { key: 'minimal', name: 'Minimal Traditional', period: 'late 1930s to 1950s', lookFor: ['One story, small and simple', 'Low gable roof with little overhang'], where: 'Vedado-Hillcrest, Flamingo Park, Northboro Park, Old Northwood', cite: ['nrVedado', 'nrFlamingo'] },
  { key: 'ranch', name: 'Ranch', period: '1946 to 1956 here', lookFor: ['Long and low, one story', 'Concrete block, often with aluminum or jalousie windows'], where: 'Vedado-Hillcrest (its second period) and postwar infill elsewhere', owners: 'The City says metal roofs do not suit Ranch houses.', cite: ['nrVedado', 'cityFaq'] },
  { key: 'shotgun', name: 'Shotgun', period: '1910s to 1930s', lookFor: ['One room wide, rooms in a line front to back', 'A gable facing the street'], where: 'The Northwest only, in rows on Douglass Avenue and Seventh Street', cite: ['nrNorthwest'] },
]

export interface Material {
  name: string
  what: string
  check: string
  cite: SourceKey[]
}

export const MATERIALS: Material[] = [
  { name: 'Clay barrel tile', what: 'Two-piece tile: concave pans with convex covers. The federal preservation brief says clay tile can last about a century, and roofs usually fail at the fasteners, flashing and underlayment rather than the tile.', check: 'Ask how old the underlayment is, not just the tile, and get a roofer who works on tile. Insurers ask for roof age.', cite: ['npsBriefs', 'cityFaq'] },
  { name: 'Stucco', what: 'Lime-based before the late 1800s, then portland cement, over wood or metal lath. Most damage starts with water from roofs, gutters, flashing or the foundation.', check: 'Look for cracks and patches in a different texture; hard cement patches on soft old stucco can crack.', cite: ['npsBriefs'] },
  { name: 'Cast stone', what: 'Precast concrete made to look like carved stone, used for columns, door and window surrounds and fireplaces. It is now treated as a historic material in its own right.', check: 'Rusting reinforcement can crack it; repairs are specialist work.', cite: ['npsBriefs', 'nrRice'] },
  { name: 'Pecky cypress', what: 'Cypress with pockets left by a fungus, used for ceilings, beams and doors. The Rice House and a high-style Central Park house have it.', check: 'Old stock is usually matched with reclaimed wood. Check for active insects and moisture like any wood.', cite: ['nrRice', 'nrCentralPark'] },
  { name: 'Dense old-growth pine', what: 'Often called Dade County pine: South Florida slash pine, a dense, resin-rich wood used for framing and floors in early South Florida houses.', check: 'It can still rot when wet and termites can still eat it. Have it inspected like any wood.', cite: ['feisSlashPine', 'kwPine'] },
  { name: 'Cuban and Spanish tile', what: 'The term means different things: cement floor tile or clay roof tile. Clifton Rice imported tile from Cuba and Spain from 1923, and his own house has Spanish clay floor tile from Cuba.', check: 'Ask the seller what the tile is and where it came from; cracked cement tile is hard to match.', cite: ['nrRice'] },
  { name: 'Steel casements and jalousies', what: 'Steel windows were common from 1890 to 1950; rust is the main repair problem. Central Park has steel jalousie corner windows from 1941.', check: 'Many can be repaired and weatherproofed. The City generally does not allow vinyl replacements; it names aluminum impact windows as acceptable replacements where originals are beyond repair.', cite: ['npsBriefs', 'nrCentralPark', 'cityFaq'] },
  { name: 'Wood sash windows', what: 'Original wood double-hung or casement windows.', check: 'The City asks owners to repair originals where possible and replace in kind only when they are beyond repair.', cite: ['cityFaq', 'npsBriefs'] },
  { name: 'Wrought iron', what: 'Nearly pure, forged iron for balconets, grilles and gates, softer than brittle cast iron.', check: 'Rust at the anchors can crack the stucco around them.', cite: ['npsBriefs'] },
  { name: 'Porches and raised foundations', what: 'Frame houses in the Northwest stand on concrete block piers; porches were the living space of many early houses.', check: 'The federal brief names moisture decay and wood-eating insects as common porch problems; check posts and ledgers. Enclosing a front porch needs City approval.', cite: ['nrNorthwest', 'npsBriefs', 'cityFaq'] },
]

export interface Person {
  name: string
  role: 'Resident' | 'Developer or builder' | 'Visitor' | 'Performer'
  district: string
  text: string
  cite: SourceKey[]
}

export const PEOPLE: Person[] = [
  { name: 'Ralph and Ann Norton', role: 'Resident', district: 'El Cid', text: 'Ralph Norton, a Chicago steel executive and art collector, bought his Barcelona Road house in 1935 and founded the Norton Gallery and School of Art in 1941. Sculptor Ann Weaver Norton married him in 1948; the house and her gardens are now the Ann Norton Sculpture Gardens.', cite: ['nrNorton', 'ansg'] },
  { name: 'Dr. Alice Frederick Mickens', role: 'Resident', district: 'Historic Northwest', text: 'Civic leader and educator who lived on Fourth Street from about 1917. Her house is on the National Register. She was a friend of Mary McLeod Bethune.', cite: ['nrNorthwest', 'nrMickens'] },
  { name: 'Clifton Rice', role: 'Resident', district: 'Flamingo Park', text: 'Engineer, contractor and tile importer who lived on Claremore Drive from 1927. His house is individually listed on the National Register for him and for its tile work.', cite: ['nrRice'] },
  { name: 'Charles Chillingworth and Marshall Rinker', role: 'Resident', district: 'El Cid', text: 'The El Cid nomination names El Cid as home to the town’s first attorney, Charles Chillingworth, and to Rinker Materials founder Marshall Rinker, whose house Maurice Fatio designed.', cite: ['nrElCid'] },
  { name: 'Hubert F. Krantz', role: 'Developer or builder', district: 'Prospect Park / Southland Park', text: 'German-born developer of Prospect Park, who built his own Mediterranean Revival house on Argyle Road.', cite: ['nrProspect'] },
  { name: 'David F. Dunkle', role: 'Developer or builder', district: 'Old Northwood', text: 'Lawyer, mayor from 1920 and a principal of the Pinewood Development Company. He was convicted in 1928 over Guaranty Company funds; the Florida Supreme Court overturned the conviction in 1929.', cite: ['nrOldNorthwood', 'nrNorthboro'] },
  { name: 'Mary McLeod Bethune, Howard Thurman and Ralph Bunche', role: 'Visitor', district: 'Historic Northwest', text: 'Among the Black leaders who visited West Palm Beach from the 1930s. The Northwest nomination says the Mickens family hosted many such visitors at a time when hotels for Black travelers were scarce; it does not say who stayed or when.', cite: ['nrNorthwest'] },
  { name: 'Cab Calloway and Fats Waller', role: 'Performer', district: 'Historic Northwest', text: 'Named in the National Register nomination among the entertainers at the Sunset Lounge, built in 1933. City and Historical Society sources add Count Basie, Ella Fitzgerald and Louis Armstrong, without dates.', cite: ['nrNorthwest', 'craSunset'] },
]

export interface DistinctHome {
  name: string
  district: string
  /** Street only for homes that are private today. */
  location: string
  year: string
  style: string
  designer: string
  why: string
  cite: SourceKey[]
}

export const HOMES_OF_DISTINCTION: DistinctHome[] = [
  { name: 'Norton House', district: 'El Cid', location: '253 Barcelona Road (Ann Norton Sculpture Gardens, open to the public)', year: '1925; remodeled 1935', style: 'Mediterranean Revival remade as Monterey', designer: 'Remodel by Marion Sims Wyeth; built by E. B. Walton', why: 'Individually listed on the National Register in 1990.', cite: ['nrNorton', 'nrElCid'] },
  { name: 'Clifton Rice House', district: 'Flamingo Park', location: 'Claremore Drive', year: '1927', style: 'Mediterranean Revival', designer: 'Architect recorded as unknown', why: 'Listed in 1996 for Rice and for its tile, cast stone and pecky cypress.', cite: ['nrRice'] },
  { name: 'Alfred J. Comeau House', district: 'Flamingo Park', location: 'Flamingo Drive', year: 'About 1924', style: 'Mediterranean Revival', designer: 'Harvey and Clarke; built by E. B. Walton', why: 'Listed in 2000; the nomination calls it the only known architect-designed private house in Flamingo Park.', cite: ['nrComeauHouse'] },
  { name: 'Mickens House', district: 'Historic Northwest', location: 'Fourth Street', year: '1917', style: 'Two-story house', designer: 'Built for Haley Mickens', why: 'Listed in 1985 for Dr. Alice Frederick Mickens.', cite: ['nrMickens', 'nrNorthwest'] },
  { name: 'Rinker House', district: 'El Cid', location: 'South Flagler Drive', year: '1938', style: 'Moderne', designer: 'Maurice Fatio', why: 'A rare modern design by a leading Palm Beach architect.', cite: ['nrElCid'] },
  { name: 'Dibble House', district: 'El Cid', location: 'Barcelona Road', year: '1925', style: 'Mediterranean Revival', designer: 'Harvey and Clarke', why: 'One of at least fifteen El Cid houses by the firm.', cite: ['nrElCid'] },
  { name: 'The 32nd Street houses', district: 'Old Northwood', location: '32nd Street', year: '1925', style: 'Mediterranean Revival', designer: 'Craig-Stevens-Volk Company', why: 'Five houses the nomination calls probably John Volk’s earliest Florida work.', cite: ['nrOldNorthwood'] },
  { name: 'Krantz House', district: 'Prospect Park / Southland Park', location: 'Argyle Road', year: 'About 1923 to 1924', style: 'Mediterranean Revival', designer: 'Not recorded', why: 'The developer’s own house.', cite: ['nrProspect'] },
]

export interface Guidance {
  t: string
  d: string
  cite?: SourceKey[]
}

export const DESIGNATION: Guidance[] = [
  { t: 'Local district versus National Register', d: 'Local designation by the City is what controls changes: exterior work in a City district needs a Certificate of Appropriateness. National Register listing is federal recognition; on its own it does not stop a private owner from changing a house. A home can be in one, both or neither.', cite: ['cityFaq', 'cityPreservation'] },
  { t: 'Contributing and noncontributing', d: 'Inside a district, the City’s survey classes each building as contributing (it adds to the district’s historic character) or noncontributing. Contributing buildings are generally not approved for demolition. Ask which a house is before you plan changes.', cite: ['cityFaq', 'cityGis'] },
  { t: 'What gets reviewed', d: 'Exterior changes are reviewed; interiors are not. Small additions can be approved by staff: under 10% of the footprint if visible from the front, or under 20% if not visible. Larger work goes to the Historic Preservation Board.', cite: ['cityFaq'] },
  { t: 'Specific rules owners run into', d: 'Vinyl fences are not allowed. Vinyl windows are generally not allowed. Tile roofs are replaced in kind. Additions go to the side or rear and step back from the front.', cite: ['cityFaq'] },
  { t: 'Tax exemption', d: 'The City offers an exemption on the added property tax value from qualifying improvements for up to ten years. You must apply before the work starts. The City gives no direct grants to homeowners.', cite: ['cityFaq', 'cityPreservationHistory'] },
  { t: 'Federal tax credits', d: 'The federal historic rehabilitation tax credit applies to income-producing buildings, not to a home you live in.', cite: ['npsTaxCredit'] },
  { t: 'Check the address yourself', d: 'Age is not designation. Plenty of 1920s houses sit outside any district, and noncontributing buildings sit inside them. The City’s historic district map and its preservation staff can confirm an address.', cite: ['cityPreservation'] },
]

export const INSURANCE: Guidance[] = [
  { t: 'Roof age drives insurance', d: 'Insurers ask the age of the roof covering. On a tile roof, the underlayment is usually what has aged; get the permit history.' },
  { t: 'Inspections insurers ask for', d: 'For older homes, Florida insurers commonly ask for a four-point inspection (roof, electrical, plumbing, heating and cooling) and a wind mitigation report. Old wiring or galvanized plumbing can affect coverage.' },
  { t: 'Flood zone is set by the parcel', d: 'El Cid, Belair and Prospect Park/Southland Park run down to the lagoon, while the Flamingo Park nomination describes a ridge, the highest natural ground in the area. Check the FEMA flood zone and elevation for the address, not the neighborhood.', cite: ['nrFlamingo'] },
  { t: 'The 50% rule and historic houses', d: 'Federal floodplain rules exclude alterations to a designated historic structure from the “substantial improvement” definition, as long as the work keeps it historic. Ask the City’s floodplain staff how this applies to the house before you plan a large renovation.', cite: ['fema'] },
  { t: 'Termites and moisture', d: 'No historic material is immune. Order a wood-destroying-organism inspection and look at crawl spaces, porches, sills and stucco around windows.' },
]

export const RENOVATION: Guidance[] = [
  { t: 'Start with the permit history', d: 'Ask the seller for permits and past Certificates of Appropriateness. Unpermitted additions and window or roof changes become your problem.', cite: ['cityFaq'] },
  { t: 'Budget time for review', d: 'Plan exterior work around the City’s review: staff approval for small items, the Historic Preservation Board for larger ones.', cite: ['cityFaq'] },
  { t: 'Windows and roofs', d: 'Repair original wood windows where you can. Where replacement is approved, the City names aluminum impact windows as acceptable; vinyl generally is not. Replace tile roofs in kind.', cite: ['cityFaq'] },
  { t: 'Garage apartments and guest quarters', d: 'Garage apartments on the alley are part of the history of Old Northwood and other districts. Whether one can be rented or added today is a zoning question; ask the City before you count on rental income.', cite: ['nrOldNorthwood'] },
  { t: 'Use people who know old houses', d: 'Stucco, tile, cast stone and steel windows each need a specialist. The National Park Service Preservation Briefs explain the right repair methods in plain terms.', cite: ['npsBriefs'] },
]

export const BUYING: Guidance[] = [
  { t: 'Confirm the district for the address', d: 'Listing descriptions and MLS names are not reliable for designation. We match listings to the City’s boundaries, and the City can confirm any address.' },
  { t: 'Ask contributing or noncontributing', d: 'It affects what you can change and whether demolition is ever possible.' },
  { t: 'Read the nomination', d: 'If the district is on the National Register, its nomination often describes houses street by street. It is free to read and the links are in the sources below.' },
  { t: 'Price the systems, not just the charm', d: 'Roof underlayment, wiring, plumbing, windows and insurance quotes matter more than original detail when you compare two houses.' },
  { t: 'Compare districts, not just houses', d: 'Lot sizes, alleys, flood exposure and the mix of 1920s and postwar houses vary a lot from one district to the next.' },
]

export const SELLER_POINTS: Guidance[] = [
  { t: 'Documented history', d: 'A house described in a nomination, or by a named architect, is worth presenting with its sources. We cite them; we never invent them.' },
  { t: 'Contributing status and approvals', d: 'Buyers ask. Have the contributing status, permits and Certificates of Appropriateness ready.' },
  { t: 'Original materials in good repair', d: 'Tile, wood windows, cast stone and pecky cypress add appeal when they are sound. Recent roof and system work, with permits, reassures insurers and buyers.' },
  { t: 'The right comparable sales', d: 'A historic house should be priced against sales inside the same district and era, not the ZIP code average.' },
]

export interface Faq {
  q: string
  a: string
}

export const FAQS: Faq[] = [
  { q: 'How many historic districts does West Palm Beach have?', a: 'The City’s GIS layer lists 19 local historic districts, 15 of them residential, plus individually designated sites. City web pages give other totals, so we use the GIS count and name the source. Eleven West Palm Beach districts are also on the National Register of Historic Places.' },
  { q: 'Is every old house in West Palm Beach in a historic district?', a: 'No. Age is not designation. Many 1920s houses sit outside any district, and districts include newer noncontributing buildings. The City’s historic district map, or its preservation staff, can confirm an address.' },
  { q: 'Did Addison Mizner design houses in West Palm Beach?', a: 'We found no source that credits Mizner with a building in West Palm Beach. His houses are on Palm Beach island. His workshops operated in West Palm Beach, and the Clifton Rice House in Flamingo Park has documented Mizner-type cast stone and a fireplace copied from a Mizner house, but its architect is recorded as unknown.' },
  { q: 'Can I renovate a house in a historic district?', a: 'Yes. Interiors are not reviewed. Exterior changes need a Certificate of Appropriateness: staff can approve small items and additions; larger work goes to the Historic Preservation Board.' },
  { q: 'Can I replace the windows or the roof?', a: 'Usually, with approval. The City asks owners to repair original wood windows where possible; approved replacements can be aluminum impact windows, and vinyl windows are generally not allowed. Tile roofs are replaced in kind.' },
  { q: 'Are there tax breaks for historic homes?', a: 'The City offers an exemption on the added taxable value from qualifying improvements for up to ten years, applied for before work starts. The federal rehabilitation tax credit applies only to income-producing buildings.' },
  { q: 'Is SoSo a historic district?', a: 'No. SoSo is a South End neighborhood name, not one of the City’s historic districts. Parts of the South End lie inside districts such as Belair and Prospect Park/Southland Park, but the name itself is not a designation.' },
  { q: 'How do you decide which listings appear on this page?', a: 'We read every active single-family listing in the ZIP codes the districts sit in, and keep a home only when its MLS map position falls inside a City district boundary. MLS neighborhood names are not used, because the same names cover homes outside the districts. A home on a boundary street should still be confirmed with the City.' },
  { q: 'Is a historic home harder to insure?', a: 'It can take more paperwork. Insurers commonly ask for roof age, a four-point inspection and a wind mitigation report on older homes. Get quotes for the address before you commit.' },
]

export const ARTICLE_LINKS: { href: string; label: string; note: string }[] = [
  { href: '/communities/west-palm-beach', label: 'West Palm Beach community guide', note: 'The whole city: neighborhoods, prices and what is new.' },
  { href: '/blog/best-neighborhoods-in-west-palm-beach-florida', label: 'Best neighborhoods in West Palm Beach', note: 'How the historic areas compare with the rest of the city.' },
  { href: '/blog/northwood-village-west-palm-beach-neighborhood-guide', label: 'Northwood Village guide', note: 'The shops and restaurants next to the Northwood districts.' },
  { href: '/blog/palm-beach-county-home-insurance-rates-2026', label: 'Palm Beach County home insurance rates', note: 'What drives premiums, including roof age.' },
  { href: '/sun-shade', label: 'Sun & Shade', note: 'See how the sun crosses a lot and a house through the day.' },
  { href: '/value', label: 'Home valuation', note: 'What your historic home is worth today.' },
]

/**
 * Then & Now pairs. Empty until both halves are cleared for commercial web use:
 * the archival image with written permission or a verified public-domain or
 * open licence, the current image John's own or a credited free licence. The
 * page hides the section while this is empty. See
 * docs/historic-wpb/04-districts-styles-materials-images.md, section D.
 */
export interface PairImage {
  src: string
  alt: string
  width: number
  height: number
  caption: string
  credit: string
}
export const THEN_AND_NOW: { title: string; then: PairImage; now: PairImage }[] = []
