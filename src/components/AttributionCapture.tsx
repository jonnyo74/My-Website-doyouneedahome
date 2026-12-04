'use client'

import { useEffect } from 'react'
import { captureAttribution } from '@/lib/utm'

/**
 * Records how the visitor arrived (search, campaign link, another site) once
 * per full page load, so every lead form can send it. Renders nothing.
 */
export default function AttributionCapture() {
  useEffect(() => {
    captureAttribution()
  }, [])
  return null
}
