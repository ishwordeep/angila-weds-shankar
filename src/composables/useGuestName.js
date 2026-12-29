import { ref } from 'vue'

const MAX_NAME_LENGTH = 60

/** Reads the guest from a personal link such as `#for-Sharma-family`. */
function readGuestName() {
  const personalLink = /^#for-(.+)/i.exec(location.hash)
  if (!personalLink) return ''
  try {
    const name = decodeURIComponent(personalLink[1]).replace(/[-_]+/g, ' ').trim()
    return Array.from(name).slice(0, MAX_NAME_LENGTH).join('')
  } catch {
    // A mistyped link still deserves the general invitation.
    return ''
  }
}

const guestName = ref(readGuestName())
addEventListener('hashchange', () => (guestName.value = readGuestName()))

export const useGuestName = () => guestName
