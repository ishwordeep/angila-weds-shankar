export const venueAddress = (event) => `${event.venue}, ${event.city}`

export function mapLink(event) {
  return `https://www.google.com/maps/search/?${new URLSearchParams({ api: 1, query: venueAddress(event) })}`
}

export const phoneLink = (phone) => `tel:${phone.replace(/[^+\d]/g, '')}`
