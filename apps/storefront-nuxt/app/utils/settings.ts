export type ProfileInput = { firstName: string; lastName: string; phone: string }

export type ProfileErrors = Partial<Record<keyof ProfileInput, string>>

const nameError = (value: string, label: string) => {
  const text = value.trim()
  if (!text) return `Masukkan ${label}`
  return text.length > 50 ? `${label[0].toUpperCase()}${label.slice(1)} maksimal 50 karakter` : undefined
}

const phoneError = (value: string) => {
  const text = value.trim()
  if (!text) return 'Masukkan nomor telepon'
  if (text.length > 20) return 'Nomor telepon maksimal 20 digit'
  return /^[+\d][\d\s-]*$/.test(text) ? undefined : 'Nomor telepon hanya boleh berisi angka'
}

export const validateProfile = (input: ProfileInput): ProfileErrors =>
  Object.fromEntries(
    Object.entries({
      firstName: nameError(input.firstName, 'nama depan'),
      lastName: nameError(input.lastName, 'nama belakang'),
      phone: phoneError(input.phone),
    }).filter(([, message]) => message),
  ) as ProfileErrors
