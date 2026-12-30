export function mapLink(address) {
  return `https://www.google.com/maps/search/?${new URLSearchParams({ api: 1, query: address })}`
}

export const phoneLink = (phone) => `tel:${phone.replace(/[^+\d]/g, '')}`
