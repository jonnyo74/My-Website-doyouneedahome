import Link from 'next/link'
import type { ComponentProps } from 'react'
import ExtLink from '@/components/ExtLink'

/** A data-driven link that may point inside the site or off it. */
export default function SourceLink({ href, ...rest }: ComponentProps<'a'> & { href: string }) {
  return href.startsWith('/') ? <Link href={href} {...rest} /> : <ExtLink href={href} {...rest} />
}
