import type { InferClient } from '@mercurjs/client'
import type { Routes } from '@acme/api/_generated'

type Store = InferClient<Routes>['store']
export type CatalogOrder = Awaited<ReturnType<Store['orders']['query']>>['orders'][number]

type OrderStatusLike = {
  status?: string | null
  payment_status?: string | null
  fulfillment_status?: string | null
}

export const orderStatusLabel = (order: OrderStatusLike) => {
  if (order.status === 'canceled') return 'Dibatalkan'
  if (order.fulfillment_status === 'fulfilled' || order.fulfillment_status === 'delivered') return 'Selesai'
  if (order.payment_status === 'awaiting') return 'Menunggu pembayaran'
  if (order.fulfillment_status === 'shipped' || order.fulfillment_status === 'partially_shipped') return 'Dikirim'
  return 'Diproses'
}

export const orderStatusTone = (order: OrderStatusLike) =>
  order.status === 'canceled'
    ? 'bg-live-soft text-live'
    : order.fulfillment_status === 'fulfilled' || order.fulfillment_status === 'delivered'
      ? 'bg-success-soft text-success'
      : 'bg-surface-soft text-subtle-foreground'
