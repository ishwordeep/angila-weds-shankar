import { wedding } from '../config/wedding.js'

export const venueAddress = (event) => `${event.venue}, ${event.city}`
const calendarStamp = (iso) => new Date(iso).toISOString().replace(/[-:]|\.\d{3}/g, '')

export function calendarLink(event) {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${event.title} · ${wedding.bride.firstName} & ${wedding.groom.firstName}`,
    dates: `${calendarStamp(event.startsAt)}/${calendarStamp(event.endsAt)}`,
    ctz: wedding.timeZone,
    location: venueAddress(event),
  })
  return `https://calendar.google.com/calendar/render?${params}`
}

export function mapLink(event) {
  return `https://www.google.com/maps/search/?${new URLSearchParams({ api: 1, query: venueAddress(event) })}`
}

export const phoneLink = (phone) => `tel:${phone.replace(/[^+\d]/g, '')}`
