import type { InferClient } from '@mercurjs/client'
import type { Routes } from '@acme/api/_generated'

type Store = InferClient<Routes>['store']

export type AccountCustomer = Awaited<ReturnType<Store['customers']['me']['query']>>['customer']
export type MyBidRow = Awaited<ReturnType<Store['myBids']['query']>>['lots'][number]
export type WonLotRow = Awaited<ReturnType<Store['wonLots']['query']>>['lots'][number]

export type AccountData = {
  customer: AccountCustomer
  balance: number | null
  myBids: MyBidRow[]
  wonLots: WonLotRow[]
}

export type AccountAddress = {
  city: string | null
  address: string | null
}

export const accountName = (customer: AccountCustomer) =>
  [customer.first_name, customer.last_name].filter(Boolean).join(' ') || customer.email

export const accountInitials = (customer: AccountCustomer) => {
  const initials = [customer.first_name, customer.last_name]
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part?.[0]?.toUpperCase() ?? '')
    .join('')
  return initials || customer.email[0]?.toUpperCase() || '?'
}

export const primaryAddress = (customer: AccountCustomer): AccountAddress | null => {
  const addresses = customer.addresses ?? []
  const address = addresses.find((item) => item.is_default_shipping) ?? addresses[0]
  if (!address) return null
  return { city: address.city ?? null, address: address.address_1 ?? null }
}

const isBidOpen = (row: MyBidRow, now: number) =>
  (row.position === 'highest' || row.position === 'outbid') &&
  row.lot.auction.status === 'live' &&
  Date.parse(row.lot.end_time) > now

export const activeBids = (rows: MyBidRow[], now: number) =>
  rows.filter((row) => isBidOpen(row, now)).sort((a, b) => Date.parse(a.lot.end_time) - Date.parse(b.lot.end_time))

export const accountStats = (data: AccountData, now: number) => {
  const active = activeBids(data.myBids, now)
  const due = data.wonLots.filter((lot) => lot.status === 'won')
  const dueBy = due
    .map((lot) => lot.pay_by)
    .filter((value): value is string => Boolean(value))
    .sort()[0]
  return {
    active,
    highest: active.filter((row) => row.position === 'highest').length,
    outbid: active.filter((row) => row.position === 'outbid').length,
    due,
    dueAmount: due.reduce((total, lot) => total + (lot.final_price ?? 0), 0),
    dueBy: dueBy ?? null,
    wonCount: data.wonLots.length,
    unpaidCount: due.length,
    shippingCount: data.wonLots.filter((lot) => lot.status === 'shipped').length,
  }
}

export const bidStandingLabel = (position: MyBidRow['position']) =>
  position === 'highest' ? 'Anda tertinggi' : 'Bid Anda tersalip'

export const accountMenu = [
  { label: 'Ringkasan', to: ROUTES.account, icon: 'home' as const },
  { label: 'Bid Saya', to: ROUTES.myBids, icon: 'gavel' as const },
  { label: 'Pesanan katalog', to: ROUTES.orders, icon: 'box' as const },
  { label: 'Saldo & top-up', to: ROUTES.topup, icon: 'wallet' as const },
  { label: 'Alamat', to: ROUTES.addresses, icon: 'pin' as const },
  { label: 'Ulasan', to: ROUTES.reviews, icon: 'star' as const },
  { label: 'Pengaturan', to: ROUTES.settings, icon: 'gear' as const },
]

export const farmMenu = [
  { label: 'Area peternak', to: ROUTES.farmHome, icon: 'sprout' as const },
  { label: 'Lot terjual', to: ROUTES.farmSold, icon: 'box' as const },
]

export const accountBackLink = (path: string) => {
  if (path === ROUTES.account) return null
  if (path.startsWith(ROUTES.farmSold)) return { to: ROUTES.farmHome, label: 'Area peternak' }
  return { to: ROUTES.account, label: 'Akun' }
}
