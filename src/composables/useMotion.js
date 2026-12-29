import { onMounted, onUnmounted } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)
// Phone address bars resize the viewport while scrolling, which would make triggers jump.
ScrollTrigger.config({ ignoreMobileResize: true })
// The envelope always opens onto the first screen, even after a reload further down.
// Set through ScrollTrigger because it overwrites history.scrollRestoration itself.
ScrollTrigger.clearScrollMemory('manual')

/**
 * Runs `animate` scoped to a component, only for visitors who accept motion, and cleans up after it.
 * `animate` may return a function to undo anything GSAP does not track.
 */
export function useMotion(root, animate) {
  let media

  onMounted(() => {
    media = gsap.matchMedia(root.value)
    media.add('(prefers-reduced-motion: no-preference)', () => animate(root.value))
  })
  onUnmounted(() => media?.revert())
}

export const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches
export const refreshScrollMotion = () => ScrollTrigger.refresh()
export { gsap }
