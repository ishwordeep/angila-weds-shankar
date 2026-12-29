import { wedding } from '../config/wedding.js'

const format = (iso, options) =>
  new Intl.DateTimeFormat('en-GB', { timeZone: wedding.timeZone, ...options }).format(new Date(iso))

export const weekday = (iso) => format(iso, { weekday: 'long' })
export const longDate = (iso) => format(iso, { day: 'numeric', month: 'long', year: 'numeric' })
export const dayOfMonth = (iso) => format(iso, { day: 'numeric' })
export const monthName = (iso) => format(iso, { month: 'long' })
export const time = (iso) => format(iso, { hour: 'numeric', minute: '2-digit', hour12: true }).toLowerCase()

export const dottedDate = (iso, year = 'numeric') =>
  format(iso, { day: '2-digit', month: '2-digit', year }).split('/').join(' · ')
