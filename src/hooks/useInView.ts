import { useState, useEffect, RefObject } from 'react'

export function useInView<T extends HTMLElement>(
  ref: RefObject<T | null>,
  threshold = 0.1
): boolean {
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const element = ref.current

    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
        }
      },
      { threshold }
    )

    observer.observe(element)

    return () => {
      observer.unobserve(element)
    }
  }, [ref, threshold])

  return inView
}