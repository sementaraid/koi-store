import type { InferClient } from '@mercurjs/client'
import type { Routes } from '@acme/api/_generated'
import type { HomePartner } from './home-data'

type Client = InferClient<Routes>

export type StoreSeller = Awaited<ReturnType<Client['store']['sellers']['query']>>['sellers'][number]

export type StoreRatings = Awaited<ReturnType<Client['store']['ratings']['query']>>

export const SELLER_FIELDS = 'id,name,handle,logo,metadata'

const text = (value: unknown) => (typeof value === 'string' && value.trim() ? value.trim() : undefined)

export const initialsOf = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? '')
    .join('')

export const toHomePartner = (seller: StoreSeller, ratings: StoreRatings | null): HomePartner => {
  const meta = (seller.metadata ?? {}) as Record<string, unknown>

  return {
    id: seller.id,
    handle: seller.handle,
    name: seller.name,
    logo: text(seller.logo),
    location: text(meta.location),
    speciality: text(meta.speciality),
    rating: ratings?.average ?? null,
    ratingCount: ratings?.count ?? 0,
  }
}
