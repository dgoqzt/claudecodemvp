// GSAP utilities — import client-side only (use dynamic imports in Next.js)
import { gsap } from 'gsap'

export function fadeIn(target: string | Element, delay = 0) {
  return gsap.fromTo(
    target,
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.8, delay, ease: 'power2.out' }
  )
}

export function staggerIn(targets: string | Element[], stagger = 0.1) {
  return gsap.fromTo(
    targets,
    { opacity: 0, y: 30 },
    { opacity: 1, y: 0, duration: 0.8, stagger, ease: 'power2.out' }
  )
}
