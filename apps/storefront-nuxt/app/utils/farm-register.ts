export type FarmRegisterInput = {
  name: string
  address1: string
  city: string
  province: string
  description: string
  bankName: string
  bankOther: string
  accountNumber: string
  holderName: string
  nik: string
  password: string
}

export type FarmRegisterFiles = { ktp: File | null; photos: File[] }

export type FarmRegisterErrors = Partial<Record<keyof FarmRegisterInput | 'ktp' | 'photos' | 'phone', string>>

export const FARM_REGISTER_STEPS = [
  { title: 'Data farm', short: 'Data farm' },
  { title: 'Rekening pencairan', short: 'Rekening' },
  { title: 'Verifikasi identitas', short: 'Identitas' },
] as const

export const FARM_BANK_OTHER = 'Lainnya'

export const FARM_BANKS = ['BCA', 'BNI', 'BRI', 'Mandiri', 'BSI', 'CIMB Niaga', 'Permata', 'Danamon', FARM_BANK_OTHER] as const

export const FARM_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp']
export const MAX_FARM_FILE_BYTES = 5 * 1024 * 1024
export const MAX_FARM_PHOTOS = 6

export const emptyFarmRegister = (): FarmRegisterInput => ({
  name: '',
  address1: '',
  city: '',
  province: '',
  description: '',
  bankName: '',
  bankOther: '',
  accountNumber: '',
  holderName: '',
  nik: '',
  password: '',
})

export const farmFileError = (file: { type: string; size: number }) => {
  if (!FARM_IMAGE_TYPES.includes(file.type)) return 'Unggah gambar JPG, PNG, atau WEBP.'
  if (file.size === 0) return 'File gambar kosong.'
  return file.size > MAX_FARM_FILE_BYTES ? 'Ukuran gambar maksimal 5 MB.' : undefined
}

export const farmFileSize = (bytes: number) =>
  bytes < 1024 * 1024
    ? `${Math.max(1, Math.round(bytes / 1024))} KB`
    : `${(bytes / (1024 * 1024)).toLocaleString('id-ID', { maximumFractionDigits: 1 })} MB`

export const farmBankName = (input: Pick<FarmRegisterInput, 'bankName' | 'bankOther'>) =>
  (input.bankName === FARM_BANK_OTHER ? input.bankOther : input.bankName).trim()

export const maskNik = (value: string) =>
  /^\d{16}$/.test(value) ? `${value.slice(0, 4)} •••• •••• ${value.slice(12)}` : value

const required = (value: string, label: string, max: number) => {
  const text = value.trim()
  if (!text) return `Masukkan ${label}`
  return text.length > max ? `${label[0].toUpperCase()}${label.slice(1)} maksimal ${max} karakter` : undefined
}

const compact = (errors: FarmRegisterErrors): FarmRegisterErrors =>
  Object.fromEntries(Object.entries(errors).filter(([, message]) => message)) as FarmRegisterErrors

export const validateFarmStep = (
  step: number,
  input: FarmRegisterInput,
  files: FarmRegisterFiles,
  phone: string | null,
): FarmRegisterErrors => {
  if (step === 0) {
    return compact({
      name: required(input.name, 'nama farm', 100),
      address1: required(input.address1, 'alamat kolam', 200),
      city: required(input.city, 'kota', 100),
      province: required(input.province, 'provinsi', 100),
      phone: phone ? undefined : 'Tambahkan nomor telepon di Pengaturan dulu.',
      description: input.description.trim().length > 1000 ? 'Tentang farm maksimal 1000 karakter' : undefined,
    })
  }

  if (step === 1) {
    const account = input.accountNumber.trim()
    return compact({
      bankName: input.bankName ? undefined : 'Pilih bank',
      bankOther: input.bankName === FARM_BANK_OTHER ? required(input.bankOther, 'nama bank', 100) : undefined,
      accountNumber: !account
        ? 'Masukkan nomor rekening'
        : !/^\d+$/.test(account)
          ? 'Nomor rekening hanya boleh berisi angka'
          : account.length > 30
            ? 'Nomor rekening maksimal 30 digit'
            : undefined,
      holderName: required(input.holderName, 'nama pemilik rekening', 100),
    })
  }

  return compact({
    nik: /^\d{16}$/.test(input.nik.trim()) ? undefined : 'NIK KTP terdiri dari 16 angka',
    ktp: files.ktp ? undefined : 'Unggah foto KTP',
    photos: files.photos.length ? undefined : 'Unggah minimal satu foto kolam',
    password: input.password ? undefined : 'Masukkan kata sandi akun Anda',
  })
}

export const firstInvalidFarmStep = (input: FarmRegisterInput, files: FarmRegisterFiles, phone: string | null) =>
  FARM_REGISTER_STEPS.findIndex((_, step) => Object.keys(validateFarmStep(step, input, files, phone)).length > 0)
