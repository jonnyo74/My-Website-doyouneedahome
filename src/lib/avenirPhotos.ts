// John Oliver's December 2026 photographs of Avenir: neighborhood entry signs, the
// clubhouse exteriors and a community lake. Resized from the originals, metadata
// stripped, nothing retouched. A sign photo shows that neighborhood's entrance only.
const CREDIT = 'Photo: John Oliver, December 2026.'

export interface AvenirPhoto { src: string; alt: string; width: number; height: number; credit: string }

/** Keyed by the registry key in avenirNeighborhoods.ts. */
export const AVENIR_SIGNS: Record<string, AvenirPhoto> = {
  'apex': { src: '/images/avenir/apex-entry.jpg', alt: 'The Apex entrance at Avenir: the Apex name on a pale stone wall with fountains, date palms and a lawn', width: 1600, height: 1200, credit: CREDIT },
  'orchid-isles': { src: '/images/avenir/orchid-isles-entry.jpg', alt: 'The Orchid Isles gatehouse at Avenir, with a black name wall beside a water feature and a paver drive', width: 1600, height: 1200, credit: CREDIT },
  'lambiance': { src: '/images/avenir/lambiance-entry.jpg', alt: 'The L’Ambiance at Avenir entry sign: a tall white frame and name wall behind clipped hedges', width: 1600, height: 1200, credit: CREDIT },
  'solana-bay': { src: '/images/avenir/solana-bay-entry.jpg', alt: 'The Solana Bay at Avenir entry sign with fountain jets, red and white flowers and palms', width: 1600, height: 1200, credit: CREDIT },
  'windgate': { src: '/images/avenir/windgate-entry.jpg', alt: 'The Windgate at Avenir entry sign beside a coral-stone column hung with a holiday wreath', width: 1600, height: 1200, credit: CREDIT },
  'la-terre': { src: '/images/avenir/la-terre-entry.jpg', alt: 'The La Terre at Avenir entry sign on a stone wall beside a paver drive', width: 1600, height: 1200, credit: CREDIT },
  'regency': { src: '/images/avenir/regency-entry.jpg', alt: 'The Regency at Avenir entry sign on a curved waterfall ringed with flowers and palms', width: 1600, height: 1200, credit: CREDIT },
  'watermark': { src: '/images/avenir/watermark-entry.jpg', alt: 'The Watermark at Avenir entry sign on a stone wall with small fountains', width: 1600, height: 1200, credit: CREDIT },
  'coral-isles': { src: '/images/avenir/coral-isles-entry.jpg', alt: 'The Coral Isles entry sign at Avenir: black lettering on a coral-stone wall above tiered hedges', width: 1600, height: 1200, credit: CREDIT },
  'lake-ridge': { src: '/images/avenir/lake-ridge-entry.jpg', alt: 'The Lake Ridge at Avenir entry sign on a coral-stone wall with royal palms behind it', width: 1600, height: 1200, credit: CREDIT },
}

export const AVENIR_PLACES = {
  'blueHeron': { src: '/images/avenir/blue-heron-clubhouse.jpg', alt: 'Blue Heron Clubhouse at Avenir behind its stone sign reading Clubhouse, 12255 Avenir Drive', width: 1600, height: 1200, credit: CREDIT },
  'blueHeronLawn': { src: '/images/avenir/blue-heron-clubhouse-lawn.jpg', alt: 'The columned porch of Blue Heron Clubhouse at Avenir across a wide lawn', width: 1600, height: 1200, credit: CREDIT },
  'greatEgret': { src: '/images/avenir/great-egret-clubhouse-sign.jpg', alt: 'The Great Egret Clubhouse sign at 13475 Avenir Drive, above a small water feature', width: 1600, height: 1200, credit: CREDIT },
  'lake': { src: '/images/avenir/avenir-lake.jpg', alt: 'A lake with a fountain in Avenir, seen through a row of coconut palms, with homes on the far side', width: 1600, height: 1200, credit: CREDIT },
}
