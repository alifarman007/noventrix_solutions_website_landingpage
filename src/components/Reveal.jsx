import { useEffect, useRef, useState } from 'react'

/**
 * Fades content in the first time it scrolls into view.
 *
 * The reveal attribute is only rendered when IntersectionObserver exists and
 * the visitor has not asked for reduced motion — so content is never left
 * hidden on browsers or settings that cannot animate it back in.
 */
export default function Reveal({ as: Tag = 'div', delay = 0, children, ...rest }) {
  const [enabled] = useState(
    () =>
      typeof window !== 'undefined' &&
      'IntersectionObserver' in window &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )

  const ref = useRef(null)

  useEffect(() => {
    if (!enabled) return

    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.dataset.revealed = 'true'
          observer.unobserve(entry.target)
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [enabled])

  const revealProps = enabled
    ? { 'data-reveal': '', style: { transitionDelay: `${delay}ms`, ...rest.style } }
    : {}

  return (
    <Tag ref={ref} {...rest} {...revealProps}>
      {children}
    </Tag>
  )
}
