const RUPIAH = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0,
})

const JAKARTA = { timeZone: 'Asia/Jakarta' } as const

const MONTH = new Intl.DateTimeFormat('id-ID', { month: 'short', ...JAKARTA })
const DAY = new Intl.DateTimeFormat('id-ID', { day: '2-digit', ...JAKARTA })
const TIME = new Intl.DateTimeFormat('id-ID', { hour: '2-digit', minute: '2-digit', ...JAKARTA })

const HOUR = 60
const DAY_MINUTES = 24 * HOUR

const cleanSpaces = (value: string) => value.replace(/[\u00a0\u202f]/g, ' ')

export const formatPrice = (value: number) => RUPIAH.format(value)

export const formatRating = (value: number) =>
  value.toLocaleString('id-ID', { minimumFractionDigits: 1, maximumFractionDigits: 1 })

export const formatRemaining = (minutes: number) => {
  if (minutes < HOUR) return `${minutes} mnt`
  if (minutes < DAY_MINUTES) return `${Math.floor(minutes / HOUR)} jam`
  return `${Math.floor(minutes / DAY_MINUTES)} hari`
}

export const endsWithinADay = (minutes: number) => minutes < DAY_MINUTES

export const formatMonth = (iso: string) => cleanSpaces(MONTH.format(new Date(iso)))

export const formatDay = (iso: string) => cleanSpaces(DAY.format(new Date(iso)))

export const formatTime = (iso: string) => `${cleanSpaces(TIME.format(new Date(iso)))} WIB`

const DATE = new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', year: 'numeric', ...JAKARTA })
const DATE_NO_YEAR = new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', ...JAKARTA })
const DAY_KEY = new Intl.DateTimeFormat('en-CA', JAKARTA)

const SECOND = 1000
const pad = (value: number) => String(value).padStart(2, '0')

export const formatCount = (value: number) => value.toLocaleString('id-ID')

export const formatShortPrice = (value: number) => {
  if (value >= 1_000_000) {
    return `Rp ${(value / 1_000_000).toLocaleString('id-ID', { maximumFractionDigits: 1 })} jt`
  }
  if (value >= 1_000) return `Rp ${Math.round(value / 1_000)} rb`
  return `Rp ${value}`
}

export const formatDate = (iso: string) => DATE.format(new Date(iso))

export const formatDateRange = (startIso: string, endIso: string, withYear = true) => {
  const startDay = DAY_KEY.format(new Date(startIso))
  const endDay = DAY_KEY.format(new Date(endIso))
  const end = (withYear ? DATE : DATE_NO_YEAR).format(new Date(endIso))
  if (startDay === endDay) return end
  if (startDay.slice(0, 7) === endDay.slice(0, 7)) return `${Number(startDay.slice(8))}–${end}`
  const sameYear = startDay.slice(0, 4) === endDay.slice(0, 4)
  return `${(withYear && !sameYear ? DATE : DATE_NO_YEAR).format(new Date(startIso))} – ${end}`
}

export const jakartaDay = (ms: number) => DAY_KEY.format(ms)

export const formatCountdown = (ms: number) => {
  const total = Math.max(0, Math.floor(ms / SECOND))
  const days = Math.floor(total / 86_400)
  const hours = Math.floor((total % 86_400) / 3_600)
  if (days) return `${days}h ${pad(hours)}j`
  const minutes = Math.floor((total % 3_600) / 60)
  return `${pad(hours)}:${pad(minutes)}:${pad(total % 60)}`
}

export const withinADay = (ms: number) => ms < DAY_MINUTES * 60 * SECOND

const DATE_TIME = new Intl.DateTimeFormat('id-ID', {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  ...JAKARTA,
})

export const formatDateTime = (iso: string) => cleanSpaces(DATE_TIME.format(new Date(iso)))

export const formatDateTimeShort = (iso: string) => {
  const date = new Date(iso)
  return `${cleanSpaces(DATE_NO_YEAR.format(date))}, ${cleanSpaces(TIME.format(date))} WIB`
}

export const formatAgo = (iso: string, now: number) => {
  const minutes = Math.floor(Math.max(0, now - Date.parse(iso)) / 60_000)
  if (minutes < 1) return 'baru saja'
  if (minutes < 60) return `${minutes} mnt`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours} jam`
  return `${Math.floor(hours / 24)} hari`
}
