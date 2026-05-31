import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(ScrollTrigger, SplitText)

interface ScrollAnimationOptions {
  start?: string
  end?: string
  scrub?: boolean
  markers?: boolean
}

export function createScrollAnimation(
  trigger: string | HTMLElement,
  elements: string | HTMLElement | HTMLElement[],
  options: ScrollAnimationOptions = {}
) {
  return gsap.from(elements, {
    opacity: 0,
    y: 30,
    duration: 0.8,
    stagger: 0.1,
    ease: 'power3.out',
    scrollTrigger: {
      trigger,
      start: options.start || 'top 80%',
      end: options.end || 'bottom 20%',
      scrub: options.scrub || false,
      markers: options.markers || false,
    },
  })
}

export { gsap, ScrollTrigger, SplitText }
