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
  // Bay Hill Estates deep dive (Task 6c, research file lines B1–B26). Official records
  // only; the operator page and the resort owner's release are shown without a link.
  'sunbiz-bhe-poa': {
    label: 'Florida Division of Corporations (Sunbiz): Bay Hill Estates Property Owners Association, Inc., document N00511, Amended and Restated Articles of Incorporation (filed February 22, 2002)',
    url: 'https://search.sunbiz.org/Inquiry/CorporationSearch/ConvertTiffToPDF?storagePath=COR%5C2002%5C0226%5C60901156.tif&documentNumber=N00511',
  },
  'sunbiz-preserve-hoa': {
    label: 'Florida Division of Corporations (Sunbiz): The Preserve at Bay Hill Estates Homeowners Association, Inc., document N05000010242 (filed October 4, 2005; name changed January 18, 2008)',
    url: 'https://search.sunbiz.org/Inquiry/CorporationSearch/ByName',
  },
  'pbc-r-83-1040': {
    label: 'Palm Beach County Resolution R-83-1040: rezoning from AR to RE (September 13, 1983)',
    url: 'https://discover.pbc.gov/pzb/zoning/Resolutions-1982-1992/R-83-1040.pdf',
  },
  'pbc-r-83-1041': {
    label: 'Palm Beach County Resolution R-83-1041: planned unit development special exception, a first phase of 253 lots (September 13, 1983)',
    url: 'https://discover.pbc.gov/pzb/zoning/Resolutions-1982-1992/R-83-1041.pdf',
  },
  'pbc-r-2004-2429': {
    label: 'Palm Beach County Resolution R-2004-2429: development order amendment for the second phase, now The Preserve, petition of Lennar Homes (November 18, 2004)',
    url: 'https://discover.pbc.gov/pzb/zoning/Resolutions-2004-2014/R-2004-2429.pdf',
  },
  'pbc-r-2010-0442': {
    label: 'Palm Beach County Resolution R-2010-0442: development order amendment listing every plat of the PUD (March 31, 2010)',
    url: 'https://discover.pbc.gov/pzb/zoning/Resolutions-2004-2014/R-2010-0442.pdf',
  },
  'pbg-res-59-2024': {
    label: 'City of Palm Beach Gardens City Council agenda, November 7, 2024: Resolution 59, 2024, setbacks and fences in the Bay Hill Estates planned unit development set to RL-3 standards',
    url: 'https://swagit-attachments.granicus.com/uploads/video/agenda_file/319611/11-7_Palm_Beach_Gardens.pdf',
  },
  'pbg-pod3-site-plan': {
    label: 'City of Palm Beach Gardens: Bay Hill Estates Pod 3 approved site plan, sheets SP-1 to SP-3 (Resolution 46, 2025; July 10, 2025)',
    url: 'https://www.pbgfl.gov/DocumentCenter/View/15535',
  },
  'pbg-energov': {
    label: 'City of Palm Beach Gardens permit and planning records (EnerGov): ADMN-26-01-0052, ADMN-26-04-0066, SPLA-26-10-0009, guardhouse at 9100 Bay Hill Drive (read December 15, 2026)',
    url: 'https://palmbeachgardensfl-energovweb.tylerhost.net/apps/SelfService#/search',
  },
  'pao-course-parcel': {
    label: 'Palm Beach County Property Appraiser: golf course parcel 52414214070280010 (owner of record and deed)',
    url: 'https://pbcpao.gov/Property/Details?parcelId=52414214070280010',
  },
  'pao-gate-tract': {
    label: 'Palm Beach County Property Appraiser: gate and private road tract 52414214070010000',
    url: 'https://pbcpao.gov/Property/Details?parcelId=52414214070010000',
  },
  'pao-details': {
    label: 'Palm Beach County Property Appraiser: property detail records for each home (living area, stories, zoning, extra features; read December 15, 2026)',
    url: 'https://pbcpao.gov/',
  },
  'salamander-pga-2026-09-16': {
    label: 'Salamander Hotels & Resorts press release on PGA National Resort membership and Triple Stick (September 16, 2026)',
    url: 'https://www.salamanderhotels.com/press/news-releases/pga-national-resort-announces-transformative-membe',
  },
  // Recorded covenants for Bay Hill Estates and The Preserve, read December 16, 2026
  // (bayhill-covenants-clerk.md): the guides give each document's OR book and page.
  'pbc-clerk': {
    label: 'Palm Beach County Clerk: official records (read December 16, 2026)',
    url: 'https://erec.mypalmbeachclerk.com/',
  },
  // Club rows (facts.ts clubRow). Basis of the membership group: research file.
  'club-bears-club': clubSource('bears-club', 'The Bear’s Club membership information'),
}
