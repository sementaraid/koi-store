import type { InferClient } from '@mercurjs/client'
import type { Routes } from '@acme/api/_generated'

type Store = InferClient<Routes>['store']
export type CatalogOrder = Awaited<ReturnType<Store['orders']['query']>>['orders'][number]

type OrderStatusLike = {
  payment_status?: string | null
  fulfillment_status?: string | null
}

export type OrderTab = 'all' | 'unpaid' | 'packing' | 'shipped' | 'done'

export const ORDER_TABS: { id: OrderTab; label: string }[] = [
  { id: 'all', label: 'Semua' },
  { id: 'unpaid', label: 'Belum dibayar' },
  { id: 'packing', label: 'Dikemas' },
  { id: 'shipped', label: 'Dikirim' },
  { id: 'done', label: 'Selesai' },
]

const PAID = new Set(['captured', 'partially_captured', 'authorized', 'partially_authorized'])

type OrderStatus = { label: string; tone: string; tab: Exclude<OrderTab, 'all'> | null }

const MUTED = 'bg-surface-soft text-subtle-foreground'

// Label map follows apps/storefront-koi/src/lib/helpers/order-status.ts.
// "Diproses" (paid, not packed yet) is listed under the Dikemas tab.
export const orderStatus = (order: OrderStatusLike): OrderStatus => {
  const payment = order.payment_status ?? ''
  const fulfillment = order.fulfillment_status ?? ''

  if (payment === 'canceled' || fulfillment === 'canceled') return { label: 'Dibatalkan', tone: MUTED, tab: null }
  if (payment === 'refunded' || payment === 'partially_refunded') {
    return { label: 'Dana dikembalikan', tone: MUTED, tab: null }
  }
  if (!PAID.has(payment)) return { label: 'Menunggu pembayaran', tone: 'bg-live-soft text-live', tab: 'unpaid' }

  switch (fulfillment) {
    case 'delivered':
    case 'partially_delivered':
      return { label: 'Selesai', tone: 'bg-success-soft text-success', tab: 'done' }
    case 'shipped':
    case 'partially_shipped':
      return { label: 'Dikirim', tone: 'bg-brand-soft text-primary', tab: 'shipped' }
    case 'fulfilled':
    case 'partially_fulfilled':
      return { label: 'Dikemas', tone: MUTED, tab: 'packing' }
    default:
      return { label: 'Diproses', tone: MUTED, tab: 'packing' }
  }
}
