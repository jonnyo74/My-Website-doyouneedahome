// Every source the Historic West Palm Beach hub cites. Research notes, page
// numbers and the claims each source supports are in docs/historic-wpb/01-04
// (branch docs/historic-wpb-research). All accessed 2026-12-12.

export interface Source {
  /** Short name printed after a claim. */
  short: string
  /** Full title for the source list. */
  title: string
  url: string
  group: 'National Register nominations' | 'City of West Palm Beach' | 'Historical societies and archives' | 'Other'
}

const NPS = (ref: string) => `https://npgallery.nps.gov/NRHP/GetAsset/NRHP/${ref}_text`

export const SOURCES = {
  nrElCid: { short: 'El Cid nomination', title: 'National Register nomination, El Cid Historic District (ref. 95001064)', url: 'https://npgallery.nps.gov/GetAsset/f846cd15-06b0-4888-bf01-70a26ed5a7a5', group: 'National Register nominations' },
  nrOldNorthwood: { short: 'Old Northwood nomination', title: 'National Register nomination, Old Northwood Historic District (ref. 94000368)', url: NPS('94000368'), group: 'National Register nominations' },
  nrFlamingo: { short: 'Flamingo Park nomination', title: 'National Register nomination, Flamingo Park Historic Residential District (ref. 00000785)', url: 'https://npgallery.nps.gov/GetAsset/5decc109-b642-48c6-ad34-1cbf9fceda66', group: 'National Register nominations' },
  nrGrandview: { short: 'Grandview Heights nomination', title: 'National Register nomination, Grandview Heights Historic District (ref. 99000795)', url: NPS('99000795'), group: 'National Register nominations' },
  nrNorthwest: { short: 'Northwest nomination', title: 'National Register nomination, Northwest Historic District (ref. 91002005)', url: NPS('91002005'), group: 'National Register nominations' },
  nrMango: { short: 'Mango Promenade nomination', title: 'National Register nomination, Mango Promenade Historic District (ref. 99000801)', url: NPS('99000801'), group: 'National Register nominations' },
  nrCentralPark: { short: 'Central Park nomination', title: 'National Register nomination, Central Park Historic District (Estates of South Palm Beach) (ref. 99000898)', url: NPS('99000898'), group: 'National Register nominations' },
  nrNorthboro: { short: 'Northboro Park nomination', title: 'National Register nomination, Northboro Park Historic District (ref. 07000059)', url: NPS('07000059'), group: 'National Register nominations' },
  nrVedado: { short: 'Vedado nomination', title: 'National Register nomination, Vedado Historic District (received August 2010)', url: 'https://npgallery.nps.gov/GetAsset/5b084efe-c22d-4877-9b6b-66cfe86e6485', group: 'National Register nominations' },
  nrProspect: { short: 'Prospect Park/Southland Park nomination', title: 'National Register nomination, Prospect Park/Southland Park Historic District (ref. 11000181)', url: NPS('11000181'), group: 'National Register nominations' },
  nrClematis: { short: 'Clematis Street nomination', title: 'National Register nomination, Clematis Street Historic Commercial District (ref. 98001230)', url: NPS('98001230'), group: 'National Register nominations' },
  nrNorton: { short: 'Norton House nomination', title: 'National Register nomination, Norton House (ref. 90001106)', url: NPS('90001106'), group: 'National Register nominations' },
  nrRice: { short: 'Rice House nomination', title: 'National Register nomination, Clifton Rice House (ref. 96000466)', url: NPS('96000466'), group: 'National Register nominations' },
  nrComeauBldg: { short: 'Comeau Building nomination', title: 'National Register nomination, Comeau Building (ref. 96000975)', url: NPS('96000975'), group: 'National Register nominations' },
  nrGuaranty: { short: 'Guaranty Building nomination', title: 'National Register nomination, Guaranty Building (ref. 98001483)', url: NPS('98001483'), group: 'National Register nominations' },
  nrHatch: { short: "Hatch's nomination", title: "National Register nomination, Hatch's Department Store (ref. 94000348)", url: NPS('94000348'), group: 'National Register nominations' },
  nrJuniorCollege: { short: 'Junior College nomination', title: 'National Register nomination, Old Palm Beach Junior College Building (ref. 91000601)', url: NPS('91000601'), group: 'National Register nominations' },
  nrArmory: { short: 'Armory nomination', title: 'National Register nomination, Old West Palm Beach National Guard Armory (ref. 92000142)', url: NPS('92000142'), group: 'National Register nominations' },
  nrPineRidge: { short: 'Pine Ridge Hospital nomination', title: 'National Register nomination, Old Pine Ridge Hospital (ref. 00001675)', url: NPS('00001675'), group: 'National Register nominations' },
  nrMassGrave: { short: '1928 burial site nomination', title: 'National Register nomination, Hurricane of 1928 African American Mass Burial Site (ref. 02001012)', url: NPS('02001012'), group: 'National Register nominations' },
  nrMickens: { short: 'Mickens House nomination', title: 'National Register nomination, Mickens House (ref. 85000769)', url: 'https://npgallery.nps.gov/GetAsset/ff35d9d9-165e-4564-bce6-859a8aa209ee', group: 'National Register nominations' },
  cityGis: { short: 'City GIS', title: 'City of West Palm Beach GIS, Planning/HistoricDistrict layer and Historic_Structures survey (read December 12, 2026)', url: 'https://wpbgisportal.wpb.org/server/rest/services/Planning/HistoricDistrict/FeatureServer/0', group: 'City of West Palm Beach' },
  cityPreservation: { short: 'City preservation page', title: 'City of West Palm Beach, Historic Preservation', url: 'https://www.wpb.org/Departments/Development-Services/Planning-Division/Historic-Preservation', group: 'City of West Palm Beach' },
  cityPreservationHistory: { short: 'City preservation history', title: 'City of West Palm Beach, WPB & Historic Preservation', url: 'https://www.wpb.org/Departments/Development-Services/Planning-Division/Historic-Preservation/WPB-Historic-Preservation', group: 'City of West Palm Beach' },
  cityFaq: { short: 'City preservation FAQ', title: 'City of West Palm Beach, Historic Preservation FAQs', url: 'https://www.wpb.org/Departments/Development-Services/Planning-Division/Historic-Preservation/Historic-Preservation-FAQs', group: 'City of West Palm Beach' },
  cityNorthwoodHarbor: { short: 'City Northwood Harbor document', title: 'City of West Palm Beach, Northwood Harbor Historic District (draft, November 1, 2007)', url: 'https://www.yumpu.com/en/document/view/29170799/northwood-harbor-historic-district-city-of-west-palm-beach', group: 'City of West Palm Beach' },
  cra: { short: 'CRA', title: 'City of West Palm Beach CRA, Historic Northwest', url: 'https://www.wpb.org/Departments/Community-Redevelopment-Agency/DowntownCity-Center/Historic-Northwest', group: 'City of West Palm Beach' },
  craSunset: { short: 'CRA, Sunset Lounge', title: 'City of West Palm Beach CRA, Sunset Lounge', url: 'https://www.wpb.org/Departments/Community-Redevelopment-Agency/Sunset-Lounge', group: 'City of West Palm Beach' },
  nrComeauHouse: { short: 'Comeau House nomination', title: 'National Register nomination, Alfred J. Comeau House', url: NPS('00000238'), group: 'National Register nominations' },
  hspbcAfrican: { short: 'Historical Society, African American communities', title: 'Historical Society of Palm Beach County, African American Communities', url: 'https://education.pbchistory.org/land-boom-bust/african-american-communities/', group: 'Historical societies and archives' },
  ansg: { short: 'Ann Norton Sculpture Gardens', title: 'Ann Norton Sculpture Gardens, Historic Home and History of the Gardens', url: 'https://ansg.org/historic-home/', group: 'Historical societies and archives' },
  elCidMarker: { short: 'El Cid historical marker', title: 'Florida Historical Marker, El Cid Neighborhood', url: 'https://markers.flheritage.com/home/details/566', group: 'Other' },
  hspbcWpb: { short: 'Historical Society', title: 'Historical Society of Palm Beach County, West Palm Beach community history', url: 'https://education.pbchistory.org/pbc_community/west-palm-beach/', group: 'Historical societies and archives' },
  hspbcMizner: { short: 'Historical Society, Mizner', title: 'Historical Society of Palm Beach County, The Great Architects: Mizner in Palm Beach', url: 'https://education.pbchistory.org/land-boom-bust/the-great-architects/', group: 'Historical societies and archives' },
  hspbcJeaga: { short: 'Historical Society, Jeaga', title: 'Historical Society of Palm Beach County, Early Tribes: Jeaga and Jobe', url: 'https://education.pbchistory.org/native-americans/early-tribes/jeaga-and-jobe/', group: 'Historical societies and archives' },
  pfpbMizner: { short: 'Preservation Foundation', title: 'Preservation Foundation of Palm Beach, Addison Mizner collection and exhibits', url: 'https://www.palmbeachpreservation.org/collections/addison-mizner-1872-1933/', group: 'Historical societies and archives' },
  pfpbWyeth: { short: 'Wyeth finding aid', title: 'Preservation Foundation of Palm Beach, Marion Sims Wyeth Architectural Collection finding aid', url: 'https://www.palmbeachpreservation.org/wp-content/uploads/2024/10/Wyeth_FindingAid.pdf', group: 'Historical societies and archives' },
  nws1928: { short: 'National Weather Service', title: 'National Weather Service Miami, 1928 Okeechobee Hurricane', url: 'https://www.weather.gov/mfl/okeechobee', group: 'Other' },
  belairMarker: { short: 'Belair historical marker', title: 'Florida Heritage marker, Belair Historic District (2022)', url: 'https://markers.flheritage.com/home/details/1196', group: 'Other' },
  npsBriefs: { short: 'NPS Preservation Briefs', title: 'National Park Service, Technical Preservation Services, Preservation Briefs (stucco, clay tile roofs, metal windows, wood windows, porches, cast stone)', url: 'https://www.nps.gov/orgs/1739/preservation-briefs.htm', group: 'Other' },
  npsTaxCredit: { short: 'NPS tax incentives', title: 'National Park Service, Tax Incentives for Preserving Historic Properties', url: 'https://www.nps.gov/subjects/taxincentives/index.htm', group: 'Other' },
  fema: { short: 'FEMA', title: 'FEMA, Floodplain Management Requirements for Historic Structures (44 CFR 59.1, "substantial improvement")', url: 'https://www.ecfr.gov/current/title-44/chapter-I/subchapter-B/part-59/subpart-A/section-59.1', group: 'Other' },
  feisSlashPine: { short: 'USDA Forest Service', title: 'USDA Forest Service, Fire Effects Information System: Pinus elliottii (common names include Dade County pine)', url: 'https://research.fs.usda.gov/feis/species-reviews/pinell', group: 'Other' },
  kwPine: { short: 'Key West marker 520', title: 'Key West Historic Marker Tour, marker 520, Dade County pine (building use)', url: 'https://www.keywesthistoricmarkertour.org/marker/520', group: 'Other' },
} satisfies Record<string, Source>

export type SourceKey = keyof typeof SOURCES
