// Script loading is handled by YlopoInit on the parent page — do not reload here.
import { getYlopoAliases, getYlopoCitySearch, YLOPO_NEIGHBORHOOD_SEARCHES } from '@/lib/ylopoAliases'

interface Props {
  city: string
  neighborhood?: string
  minPrice?: number
  propertyTypes?: string[]
  limit?: number
}

/** The widget's `data-search` payload, shared with the empty-feed check in NeighborhoodListings. */
export function resultsWidgetSearch({ city, neighborhood, minPrice = 600000, propertyTypes, limit = 6 }: Props) {
  // Ylopo files a place under exactly one of `community`, `neighborhood`, or
  // `subdivision`, and which one is not predictable from our side — Abacoa is a
  // neighborhood, Sonoma Isles is a community, El Cid is a subdivision. Querying
  // the wrong key returns zero results with no error, which is how every
  // community page except Abacoa ended up with an empty listings widget.
  // Locations are OR'd, so we send all three and let the matching one answer.
  // Check a name with:
  //   portal.ylopo.com/api/1.0/autocomplete?q=<name>&partyWebsite=search.doyouneedahome.com
  // Some communities are filed under several names (see lib/ylopoAliases);
  // each alias gets the same three keys.
  // A few cities need a hand-built search instead of `{ city }` (see
  // YLOPO_CITY_SEARCHES); its property types replace the caller's.
  const citySearch = neighborhood ? undefined : getYlopoCitySearch(city)
  // A few neighborhoods are filed under another city (YLOPO_NEIGHBORHOOD_SEARCHES).
  const locations = neighborhood
    ? YLOPO_NEIGHBORHOOD_SEARCHES[neighborhood] ?? [neighborhood, ...getYlopoAliases(neighborhood)].flatMap((name) => [
        { community: name, city, state: 'FL' },
        { neighborhood: name, city, state: 'FL' },
        { subdivision: name, city, state: 'FL' },
      ])
    : citySearch?.locations ?? [{ city, state: 'FL' }]

  // Site-wide floor — never show listings under $400K regardless of caller.
  const effectiveMinPrice = Math.max(minPrice, 400000)
  const search: Record<string, unknown> = { locations, limit, minPrice: effectiveMinPrice, sortBy: 'listdate' }
  const types = citySearch?.propertyTypes ?? propertyTypes
  if (types?.length) search.propertyTypes = types
  return search
}

export default function YlopoResultsWidget(props: Props) {
  return (
    <div
      className="YLOPO_resultsWidget overflow-hidden rounded-2xl"
      data-search={JSON.stringify(resultsWidgetSearch(props))}
    />
  )
}
