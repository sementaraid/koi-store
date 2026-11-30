import { createClient, type InferClient } from '@mercurjs/client'
import type { Routes } from '@acme/api/_generated'

export const useCustomerToken = () => useCookie<string | null>('_medusa_jwt', { default: () => null })

export const useSdk = (): InferClient<Routes> => {
  const { medusaBackendUrl, medusaPublishableKey } = useRuntimeConfig().public
  const token = useCustomerToken()

  return createClient({
    baseUrl: medusaBackendUrl,
    fetchOptions: {
      headers: { 'x-publishable-api-key': medusaPublishableKey },
    },
    headers: (): Record<string, string> =>
      token.value ? { authorization: `Bearer ${token.value}` } : {},
  })
}
