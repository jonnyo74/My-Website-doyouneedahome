import { Children, type ComponentProps } from 'react'
import { isNoLinkUrl } from '@/lib/outbound'

/**
 * `<a>` for any address that comes from data or leaves the site. A link to a competitor
 * becomes plain text. A pill button is dropped, so nothing looks clickable and is not;
 * a boxed card keeps its box and contents.
 */
export default function ExtLink(props: ComponentProps<'a'>) {
  const { href, className = '', children } = props
  if (typeof href !== 'string' || !isNoLinkUrl(href)) return <a {...props}>{children}</a>
  if (/\brounded-full\b/.test(className)) return null
  const box = /\brounded-(lg|xl|2xl|3xl)\b/.test(className)
    ? className.split(' ').filter((c) => !c.startsWith('hover:')).join(' ')
    : undefined
  const text = Children.map(children, (c) => (typeof c === 'string' ? c.replace(/\s*[→↗]\s*$/, '') : c))
  return <span className={box}>{text}</span>
}
