import { createClient, type InferClient } from '@mercurjs/client'
import type { Routes } from '@acme/api/_generated'

export const useCustomerToken = () => useCookie<string | null>('_medusa_jwt', { default: () => null })

export const useMemberToken = () => useCookie<string | null>('_medusa_member_jwt', { default: () => null })

const createStoreClient = (token: { value: string | null }): InferClient<Routes> => {
  const { medusaBackendUrl, medusaPublishableKey } = useRuntimeConfig().public
  if (!medusaBackendUrl) throw new Error('BACKEND_PUBLIC_URL is not set')
  if (!medusaPublishableKey) throw new Error('PUBLISHABLE_KEY is not set')

  return createClient({
    baseUrl: medusaBackendUrl,
    fetchOptions: {
      headers: { 'x-publishable-api-key': medusaPublishableKey },
    },
    headers: (): Record<string, string> =>
      token.value ? { authorization: `Bearer ${token.value}` } : {},
  })
}

export const useSdk = (): InferClient<Routes> => createStoreClient(useCustomerToken())

export const useVendorSdk = (): InferClient<Routes> => createStoreClient(useMemberToken())
