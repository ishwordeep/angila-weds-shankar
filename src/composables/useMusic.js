import { ref } from 'vue'
import { gsap } from './useMotion.js'

// Browsers only allow sound after a real tap or key press.
const UNLOCKING_EVENTS = ['click', 'touchend', 'keydown']

const isPlaying = ref(false)
let track
let isWaitingForTap = false

function stopWaiting() {
  if (!isWaitingForTap) return
  isWaitingForTap = false
  UNLOCKING_EVENTS.forEach((name) => removeEventListener(name, play))
}

function waitForTap() {
  if (isWaitingForTap) return
  isWaitingForTap = true
  UNLOCKING_EVENTS.forEach((name) => addEventListener(name, play))
}

function loadTrack() {
  // Created on first use, so the file is never downloaded for a page that stays sealed.
  track = new Audio('audio/music.mp3')
  track.loop = true
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) track.pause()
    else if (isPlaying.value) track.play().catch(() => (isPlaying.value = false))
  })
}

async function play() {
  if (!track) loadTrack()
  gsap.killTweensOf(track)
  track.volume = 0
  try {
    await track.play()
  } catch (error) {
    // Opened by swipe or mouse wheel, which does not count as a tap: start at the first one that does.
    if (error.name === 'NotAllowedError') waitForTap()
    return
  }
  stopWaiting()
  isPlaying.value = true
  // Up to full, because the file itself is quiet: iPhones ignore the volume a page asks for.
  gsap.to(track, { volume: 1, duration: 2.5, ease: 'none' })
}

function pause() {
  stopWaiting()
  isPlaying.value = false
  gsap.killTweensOf(track)
  track?.pause()
}

export const useMusic = () => ({ isPlaying, play, toggle: () => (isPlaying.value ? pause() : play()) })
