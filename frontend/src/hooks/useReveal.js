import { useEffect } from 'react'

// Fades .reveal elements in as they enter the viewport (styles in index.css).
// Content stays visible unless this runs: the hidden start state only applies once
// <html data-reveal-ready> is set, and it's skipped for reduced motion or old browsers.
export function useReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )

    document.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => observer.observe(el))
    document.documentElement.setAttribute('data-reveal-ready', '')

    return () => {
      observer.disconnect()
      document.documentElement.removeAttribute('data-reveal-ready')
    }
  }, [])
}
