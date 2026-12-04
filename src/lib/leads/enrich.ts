// Adds visit attribution to a Follow Up Boss event just before it is sent.
// Every lead route calls this, so the channel, community and intent tags, the
// note lines and the structured page/campaign fields are built in one place.
// The event's `source`, `system`, `type` and existing tags are never changed.

import { getArticleBySlug } from '@/lib/articles'
import { getCommunityBySlug } from '@/lib/communities'
import {
  attributionNoteLines,
  attributionTags,
  fubAttributionFields,
  sanitizeAttribution,
  type AttributionTagOptions,
} from './attribution'

/** The community a page is about: a community page, or a city blog article. */
export function communityFromUrl(url: string | undefined): string | undefined {
  if (!url) return undefined
  let path: string
  try {
    path = new URL(url).pathname
  } catch {
    return undefined
  }
  const community = path.match(/^\/communities\/([a-z0-9-]+)\/?$/)
  if (community) return getCommunityBySlug(community[1])?.name
  const blog = path.match(/^\/blog\/([a-z0-9-]+)\/?$/)
  if (blog) {
    const article = getArticleBySlug(blog[1])
    return article ? getCommunityBySlug(article.citySlug)?.name : undefined
  }
  return undefined
}

interface FubEventShape {
  message?: string
  person: { tags?: string[] } & Record<string, unknown>
}

export function enrichFubEvent<T extends FubEventShape>(
  event: T,
  sub: { attribution?: unknown; sourcePageUrl?: string },
  opts: AttributionTagOptions = {},
) {
  const attribution = sanitizeAttribution(sub.attribution)
  const community = opts.community ?? communityFromUrl(sub.sourcePageUrl)
  const extraTags = attributionTags(attribution, { ...opts, community })
  const notes = attributionNoteLines(attribution)
  return {
    ...fubAttributionFields(attribution, sub.sourcePageUrl),
    ...event,
    person: {
      ...event.person,
      tags: Array.from(new Set([...(event.person.tags ?? []), ...extraTags])),
    },
    message: [event.message, ...notes].filter(Boolean).join('\n'),
  }
}
