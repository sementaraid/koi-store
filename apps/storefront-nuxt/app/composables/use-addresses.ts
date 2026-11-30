import type { AddressRecord } from '~/utils/address'
import type { AccountCustomer } from '~/utils/account'

export type AddressesData = {
  customer: AccountCustomer
  addresses: AddressRecord[]
}

export const useAddresses = () => {
  const sdk = useSdk()
  const token = useCustomerToken()

  return useAsyncData<AddressesData | null>(
    'account-addresses',
    async () => {
      if (!token.value) return null
      const { customer } = await sdk.store.customers.me.query({
        fields: 'id,email,first_name,last_name,phone,*addresses',
      } as never)
      return {
        customer,
        addresses: (customer.addresses ?? []) as AddressRecord[],
      }
    },
    { watch: [token] },
  )
}
