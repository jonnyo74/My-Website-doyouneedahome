// Source register for the estates & acreage fact table (src/lib/estates/facts.ts).
//
// RULES FOR THIS FILE
//  * Every entry is a primary source recorded in docs/estates-acreage-research.md:
//    county and city records, the state review, a utility's own map, a course
//    operator's own page. Brokerage and listing sites are never a source.
//  * Club and operator pages stay here as a record; `components/ExtLink.tsx` shows
//    them by name without a link (src/lib/outbound.ts).
//  * No dollar figures, and none of the banned phrases (facts.test.ts checks).

import { CLUBS } from '../countryClubs.ts'

export type SourceId = string

const ARCGIS = 'https://services1.arcgis.com/ZWOoUZbtaYePLlPw/arcgis/rest/services'

/**
 * The club row source: the club's first listed page, under a neutral label. Who
 * confirmed a membership group is an internal note, kept in the research file and
 * src/lib/countryClubs.ts, never in a citation.
 */
function clubSource(slug: string, label: string): { label: string; url: string } {
  const club = CLUBS.find((c) => c.slug === slug)
  if (!club || club.sources.length === 0) throw new Error(`estates sources: no CLUBS sources for ${slug}`)
  return { label, url: club.sources[0].url }
}

export const SOURCES: Record<SourceId, { label: string; url: string }> = {
  'pao-parcels': {
    label: 'Palm Beach County Property Appraiser: parcels and property details',
    url: `${ARCGIS}/Parcels_and_Property_Details_WebMercator/FeatureServer/0`,
  },
  'pbc-plats': {
    label: 'Palm Beach County: recorded plat outlines',
    url: `${ARCGIS}/Plats/FeatureServer/0`,
  },
  'pbc-cities': {
    label: 'Palm Beach County: municipal boundaries',
    url: `${ARCGIS}/PBC_Municipal_Boundaries/FeatureServer/0`,
  },
  'pbc-roads': {
    label: 'Palm Beach County: major roads',
    url: `${ARCGIS}/MajorRoads/FeatureServer/0`,
  },
  'pbc-water-areas': {
    label: 'Palm Beach County Water Utilities: water service areas',
    url: 'https://services6.arcgis.com/HzgvVfGc5cWMXq7e/arcgis/rest/services/Palm_Beach_County_Water_Service_Areas/FeatureServer/0',
  },
  'sua-area': {
    label: 'Seacoast Utility Authority: service area map',
    url: 'https://services1.arcgis.com/ZkbJeKLwpS1ygJlC/arcgis/rest/services/Seacoast_Service_Area/FeatureServer/1',
  },
  'pbg-snid': {
    label: 'City of Palm Beach Gardens: Steeplechase Neighborhood Improvement District',
    url: 'https://www.pbgfl.gov/928/Steeplechase-Neighborhood-Improvement-Di',
  },
  'oppaga-snid': {
    label: 'OPPAGA: Steeplechase Neighborhood Improvement District performance review (August 2025)',
    url: 'https://oppaga.fl.gov/Documents/ContractedReviews/Steeplechase%20NID%20Performance%20Review%20Report.pdf',
  },
  'pbg-hoa-list': {
    label: 'City of Palm Beach Gardens: homeowners and property owners associations',
    url: 'https://pbgfl.gov/DocumentCenter/View/12573/Homeowners-and-Property-Owners-Associations',
  },
  'triple-stick': {
    label: 'Triple Stick Golf Club (course operator)',
    url: 'http://www.pgamembersclub.com/triplestick',
  },
  osrm: {
    label: 'OSRM drive estimate on OpenStreetMap roads (free-flow, no traffic)',
    url: 'https://router.project-osrm.org/',
  },
  'pbc-aerial-2026': {
    label: 'Palm Beach County: 2026 aerial photography',
    url: 'https://gis.pbcgov.org/image/rest/services/Aerialphotgraphy_2026_WebMercator/ImageServer',
  },
  'sua-lcrr': {
    label: 'Seacoast Utility Authority: water service line inventory (by parcel)',
    url: 'https://services1.arcgis.com/ZkbJeKLwpS1ygJlC/arcgis/rest/services/SUA_LCRR_ServiceLineInventory_View/FeatureServer/0',
  },
  'wud-laterals': {
    label: 'Palm Beach County Water Utilities: water service lines',
    url: 'https://gis.pbcgov.org/arcgis/rest/services/WUD/WUD_Water_LateralLine/MapServer/0',
  },
  flwmi: {
    label: 'Florida Department of Health: Florida Water Management Inventory (drinking water and wastewater by parcel)',
    url: 'https://maps.floridahealth.gov/server/rest/services/FLWMI/FLWMI_Wastewater/MapServer/0',
  },
  'pbg-code-78-159': {
    label: 'City of Palm Beach Gardens Code, Sec. 78-159, Table 21',
    url: 'https://library.municode.com/fl/palm_beach_gardens/codes/code_of_ordinances?nodeId=SPBLADERE_CH78LADE_ARTIVZODI_S78-159PEUSMIMACOUSPRUS',
  },
  'pbg-annex-2017': {
    label: 'City of Palm Beach Gardens: annexation town hall presentation for Rustic Lakes, Bayhill Estates and The Preserve at Bayhill Estates (October 25, 2017)',
    url: 'https://www.pbgfl.gov/DocumentCenter/View/6266',
  },
  // City records the guides cite directly (ruling R16). No fact in facts.ts reads them.
  'pbg-zoning-map': {
    label: 'City of Palm Beach Gardens: zoning map (PDF created June 2026)',
    url: 'https://pbgfl.gov/DocumentCenter/View/21754/Color_Blind_Zoning_06032025v2',
  },
  'pbg-res-46-2025': {
    label: 'City of Palm Beach Gardens Resolution 46, 2025: Bay Hill Estates Pod 3 site plan amendment (adopted July 10, 2025)',
    url: 'https://lf.pbgfl.com/WebLink/DocView.aspx?id=5829516&dbid=4&repo=CityofPalmBeachGardens',
  },
  // Club rows (facts.ts clubRow). Basis of the membership group: research file.
  'club-bears-club': clubSource('bears-club', 'The Bear’s Club membership information'),
}
