export function mapLink(place) {
  return `https://www.google.com/maps/search/?${new URLSearchParams({ api: 1, query: place })}`
}

export const phoneLink = (phone) => `tel:${phone.replace(/[^+\d]/g, '')}`
