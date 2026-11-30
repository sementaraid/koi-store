export type AddressInput = {
  name: string
  firstName: string
  lastName: string
  address1: string
  city: string
  province: string
  postalCode: string
  phone: string
  isDefault: boolean
}

export type AddressRecord = {
  id: string
  address_name?: string | null
  first_name?: string | null
  last_name?: string | null
  address_1?: string | null
  city?: string | null
  province?: string | null
  postal_code?: string | null
  country_code?: string | null
  phone?: string | null
  is_default_shipping?: boolean | null
}

export type AddressErrors = Partial<Record<keyof AddressInput, string>>

const nameError = (value: string, label: string) => {
  const text = value.trim()
  if (!text) return `Masukkan ${label}`
  return text.length > 50 ? `${label[0].toUpperCase()}${label.slice(1)} maksimal 50 karakter` : undefined
}

export const emptyAddress = (): AddressInput => ({
  name: '',
  firstName: '',
  lastName: '',
  address1: '',
  city: '',
  province: '',
  postalCode: '',
  phone: '',
  isDefault: false,
})

export const addressToInput = (address: AddressRecord): AddressInput => ({
  name: address.address_name ?? '',
  firstName: address.first_name ?? '',
  lastName: address.last_name ?? '',
  address1: address.address_1 ?? '',
  city: address.city ?? '',
  province: address.province ?? '',
  postalCode: address.postal_code ?? '',
  phone: address.phone ?? '',
  isDefault: Boolean(address.is_default_shipping),
})

export const validateAddress = (input: AddressInput): AddressErrors => {
  const errors: AddressErrors = {
    name: input.name.trim().length > 50 ? 'Nama alamat maksimal 50 karakter' : undefined,
    firstName: nameError(input.firstName, 'nama depan'),
    lastName: nameError(input.lastName, 'nama belakang'),
    address1: !input.address1.trim()
      ? 'Masukkan alamat lengkap'
      : input.address1.trim().length > 200
        ? 'Alamat maksimal 200 karakter'
        : undefined,
    city: nameError(input.city, 'kota'),
    province: nameError(input.province, 'provinsi'),
    postalCode: /^\d{5}$/.test(input.postalCode.trim()) ? undefined : 'Kode pos Indonesia terdiri dari 5 angka',
    phone: input.phone.trim() ? undefined : 'Masukkan nomor telepon',
  }
  return Object.fromEntries(Object.entries(errors).filter(([, message]) => message)) as AddressErrors
}

export const addressLines = (address: AddressRecord) =>
  [
    [address.first_name, address.last_name].filter(Boolean).join(' '),
    address.address_1,
    [address.city, address.province].filter(Boolean).join(', ') +
      (address.postal_code ? ` ${address.postal_code}` : ''),
    address.phone,
  ].filter((line) => line && line.trim())
