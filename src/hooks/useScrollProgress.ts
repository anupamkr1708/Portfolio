import { useState, useEffect, RefObject } from 'react'

export function useScrollProgress(ref?: RefObject<HTMLElement>): number {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      if (ref?.current) {
        const element = ref.current
        const rect = element.getBoundingClientRect()
        const elementHeight = element.scrollHeight - element.clientHeight
        const scrolled = -rect.top
        const progress = Math.max(0, Math.min(1, scrolled / elementHeight))
        setProgress(progress)
      } else {
        const windowHeight =
          document.documentElement.scrollHeight - window.innerHeight
        const scrolled = window.scrollY
        const progress = Math.max(0, Math.min(1, scrolled / windowHeight))
        setProgress(progress)
      }
    }

    const target = ref?.current || window
    target.addEventListener('scroll', handleScroll as EventListener)
    handleScroll()

    return () =>
      target.removeEventListener('scroll', handleScroll as EventListener)
  }, [ref])

  return progress
}
