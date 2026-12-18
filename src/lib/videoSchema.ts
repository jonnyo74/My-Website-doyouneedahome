/**
 * The only place VideoObject JSON-LD is built. Every video goes through here
 * so a date-only or zone-less uploadDate cannot reach a page: the type rejects
 * it at compile time, buildVideoSchema rejects it at render time, and
 * scripts/check-video-schema.mjs rejects it at prebuild.
 *
 * uploadDate is the video's real YouTube publish instant, never a guess. Read it
 * from the watch page (<meta itemprop="uploadDate">, given in Pacific time) and
 * write the same instant in Eastern: -04:00 during daylight saving, else -05:00.
 */

type Offset = `${'+' | '-'}${number}:${number}` | 'Z'

export type IsoDateTime = `${number}-${number}-${number}T${number}:${number}:${number}${Offset}`

export type VideoSchemaInput = {
  id: string
  title: string
  description: string
  durationSeconds: number
  uploadDate: IsoDateTime
}

const ISO_DATE_TIME = /^(\d{4}-\d{2}-\d{2})T([01]\d|2[0-3]):[0-5]\d:[0-5]\d(Z|[+-](0\d|1[0-4]):[0-5]\d)$/

export function isIsoDateTime(value: string): boolean {
  const match = ISO_DATE_TIME.exec(value)
  if (!match) return false
  // Date.parse rolls 2025-02-30 over into March, so round-trip the calendar day.
  const day = new Date(`${match[1]}T00:00:00Z`)
  return !Number.isNaN(day.getTime()) && day.toISOString().startsWith(match[1])
}

export function isoDuration(seconds: number): string {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `PT${m > 0 ? `${m}M` : ''}${s}S`
}

export function buildVideoSchema(video: VideoSchemaInput) {
  if (!isIsoDateTime(video.uploadDate)) {
    throw new Error(`Video ${video.id}: uploadDate "${video.uploadDate}" is not an ISO 8601 datetime with a timezone`)
  }
  // No contentUrl: Google wants the media file itself there, which YouTube does
  // not expose. embedUrl is the right property for a YouTube player.
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: video.title,
    description: video.description,
    thumbnailUrl: [`https://i.ytimg.com/vi/${video.id}/maxresdefault.jpg`],
    uploadDate: video.uploadDate,
    duration: isoDuration(video.durationSeconds),
    embedUrl: `https://www.youtube.com/embed/${video.id}`,
    publisher: {
      '@type': 'Organization',
      name: 'DO Homes Group',
      url: 'https://doyouneedahome.com',
    },
  }
}
