'use client'

import { createContext, useCallback, useContext } from 'react'
import type { ClientLeadMagnet } from '@/lib/leadMagnets'
import { keysForSelection, type LeadMagnetKey, type LeadMagnetSelection } from '@/lib/leadMagnetKeys'

// Hands the browser each magnet's card fields. The root layout (a server
// component) builds the map from leadMagnets.ts and passes it in, so the
// sitewide pop-up, sticky bar and CTAs never import the registry itself, which
// would ship every landing page's copy to every visitor (see leadMagnetKeys.ts).

type MagnetMap = Record<LeadMagnetKey, ClientLeadMagnet>

const LeadMagnetContext = createContext<MagnetMap | null>(null)

export default function LeadMagnetProvider({
  magnets,
  children,
}: {
  magnets: MagnetMap
  children: React.ReactNode
}) {
  return <LeadMagnetContext.Provider value={magnets}>{children}</LeadMagnetContext.Provider>
}

function useMagnetMap(): MagnetMap {
  const map = useContext(LeadMagnetContext)
  if (!map) throw new Error('Lead-magnet components must render inside <LeadMagnetProvider>')
  return map
}

/** Resolves a selection to its magnets — one, or a pair for the picker. */
export function useMagnetsForSelection(): (selection: LeadMagnetSelection) => ClientLeadMagnet[] {
  const map = useMagnetMap()
  return useCallback((selection) => keysForSelection(selection).map((k) => map[k]), [map])
}

export function useLeadMagnet(key: LeadMagnetKey | null): ClientLeadMagnet | null {
  const map = useMagnetMap()
  return key ? map[key] : null
}
