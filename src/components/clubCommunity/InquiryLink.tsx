import ExtLink from '@/components/ExtLink'
import type { ClubInquiryType } from '@/lib/clubInquiry'
import { CLUB_INQUIRY_TYPES } from '@/lib/clubInquiry'
import { INQUIRY_ID, btnPrimary } from './ui'

/**
 * A call to action that takes the reader to the page's one inquiry form with
 * the right topic already chosen. It is a plain in-page link, so it works
 * without script; ClubInquiry reads `data-inquiry` to preselect the topic.
 */
export default function InquiryLink({
  type,
  children,
  className = btnPrimary,
  address,
  askAboutPhotos = false,
  village,
}: {
  type: ClubInquiryType
  /** Defaults to the topic's own label. */
  children?: React.ReactNode
  className?: string
  /** A street or property address to carry into the form. */
  address?: string
  /** Have the form ask what the reader liked (needs `photoAsk` on ClubInquiry). */
  askAboutPhotos?: boolean
  /** A village key to preselect, on pages whose form asks for one. */
  village?: string
}) {
  return (
    <ExtLink href={`#${INQUIRY_ID}`} data-inquiry={type} data-address={address} data-village={village} data-ask-photos={askAboutPhotos ? '' : undefined} className={className}>
      {children ?? CLUB_INQUIRY_TYPES[type].label}
    </ExtLink>
  )
}
