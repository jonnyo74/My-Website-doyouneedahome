import { buildVideoSchema, type VideoSchemaInput } from '@/lib/videoSchema'

export default function VideoJsonLd({ video }: { video: VideoSchemaInput }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(buildVideoSchema(video)).replace(/</g, '\\u003c') }}
    />
  )
}
