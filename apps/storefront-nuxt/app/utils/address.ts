import { normalizePhone, splitFullName } from '~/utils/auth'

export type AddressInput = {
  name: string
  fullName: string
  address1: string
  address2: string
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
  address_2?: string | null
  city?: string | null
  province?: string | null
  postal_code?: string | null
  country_code?: string | null
  phone?: string | null
  is_default_shipping?: boolean | null
}

export type AddressErrors = Partial<Record<keyof AddressInput, string>>

export const ADDRESS_LABELS = ['Rumah', 'Kolam', 'Kantor'] as const

const nameError = (value: string, label: string) => {
  const text = value.trim()
  if (!text) return `Masukkan ${label}`
  return text.length > 50 ? `${label[0].toUpperCase()}${label.slice(1)} maksimal 50 karakter` : undefined
}

/** Digits after the +62 prefix: drops a typed +62 / 62 / leading 0. */
export const localPhone = (value: string) => normalizePhone(value).replace(/^(62|0)+/, '')

const fullNameJoin = (address: AddressRecord) => [address.first_name, address.last_name].filter(Boolean).join(' ')

export const emptyAddress = (): AddressInput => ({
  name: '',
  fullName: '',
  address1: '',
  address2: '',
  city: '',
  province: '',
  postalCode: '',
  phone: '',
  isDefault: false,
})

export const addressToInput = (address: AddressRecord): AddressInput => ({
  name: address.address_name ?? '',
  fullName: fullNameJoin(address),
  address1: address.address_1 ?? '',
  address2: address.address_2 ?? '',
  city: address.city ?? '',
  province: address.province ?? '',
  postalCode: address.postal_code ?? '',
  phone: localPhone(address.phone ?? ''),
  isDefault: Boolean(address.is_default_shipping),
})

export const addressToPayload = (input: AddressInput) => {
  const { first, last } = splitFullName(input.fullName)
  return {
    address_name: input.name.trim() || undefined,
    first_name: first,
    last_name: last,
    address_1: input.address1.trim(),
    address_2: input.address2.trim(),
    city: input.city.trim(),
    province: input.province.trim(),
    postal_code: input.postalCode.trim(),
    country_code: 'id',
    phone: `+62${localPhone(input.phone)}`,
    is_default_shipping: input.isDefault,
    is_default_billing: input.isDefault,
  }
}

const recipientError = (value: string) => {
  if (!value.trim()) return 'Masukkan nama penerima'
  const { first, last } = splitFullName(value)
  return first.length > 50 || last.length > 50 ? 'Nama penerima terlalu panjang' : undefined
}

const phoneError = (value: string) => {
  const digits = localPhone(value)
  if (!digits) return 'Masukkan nomor HP'
  return /^8\d{8,12}$/.test(digits) ? undefined : 'Nomor HP harus 9 sampai 13 digit dan diawali angka 8'
}

export const validateAddress = (input: AddressInput): AddressErrors => {
  const errors: AddressErrors = {
    name: input.name.trim().length > 50 ? 'Label maksimal 50 karakter' : undefined,
    fullName: recipientError(input.fullName),
    address1: !input.address1.trim()
      ? 'Masukkan alamat lengkap'
      : input.address1.trim().length > 200
        ? 'Alamat maksimal 200 karakter'
        : undefined,
    address2: input.address2.trim().length > 200 ? 'Catatan maksimal 200 karakter' : undefined,
    city: nameError(input.city, 'kota'),
    province: nameError(input.province, 'provinsi'),
    postalCode: /^\d{5}$/.test(input.postalCode.trim()) ? undefined : 'Kode pos Indonesia terdiri dari 5 angka',
    phone: phoneError(input.phone),
  }
  return Object.fromEntries(Object.entries(errors).filter(([, message]) => message)) as AddressErrors
}

/** "Nama · 0812…" line shown on a card. */
/** "0812 1111 0001" from a stored "+6281211110001". */
export const displayPhone = (value: string) =>
  `0${localPhone(value)}`.replace(/^(\d{4})(\d{4})(\d+)$/, '$1 $2 $3')

export const addressContact = (address: AddressRecord) =>
  [fullNameJoin(address), address.phone ? displayPhone(address.phone) : '']
    .filter((part) => part && part.trim())
    .join(' · ')

export const addressLines = (address: AddressRecord) =>
  [
    address.address_1,
    [address.city, address.province].filter(Boolean).join(', ') +
      (address.postal_code ? ` ${address.postal_code}` : ''),
  ].filter((line) => line && line.trim())
