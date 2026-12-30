import { wedding } from '../config/wedding.js'

const format = (iso, options) =>
  new Intl.DateTimeFormat('en-GB', { timeZone: wedding.timeZone, ...options }).format(new Date(iso))

export const weekday = (iso) => format(iso, { weekday: 'long' })
export const time = (iso) => format(iso, { hour: 'numeric', minute: '2-digit', hour12: true }).toLowerCase()
export const fullDate = ({ day, month, year }) => `${day} ${month} ${year}`
