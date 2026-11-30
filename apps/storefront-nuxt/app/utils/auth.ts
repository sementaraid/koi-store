export type LoginInput = { email: string; password: string }

export type RegisterInput = { fullName: string; email: string; phone: string; password: string }

export type FieldErrors<T> = Partial<Record<keyof T, string>>

export const LOGIN_NOTICES: Record<string, string> = {
  sessionExpired: 'Sesi Anda telah berakhir. Masuk lagi untuk melanjutkan.',
  sessionRequired: 'Masuk dulu untuk melanjutkan.',
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const emailError = (value: string) => {
  const email = value.trim()
  if (!email) return 'Masukkan email Anda'
  if (email.length > 60) return 'Email maksimal 60 karakter'
  return EMAIL_PATTERN.test(email) ? undefined : 'Format email tidak valid'
}

const passwordError = (value: string) => {
  if (!value) return 'Masukkan kata sandi'
  if (value.length < 8) return 'Kata sandi minimal 8 karakter'
  if (value.length > 64) return 'Kata sandi maksimal 64 karakter'
  if (!/[A-Z]/.test(value) || !/[a-z]/.test(value)) return 'Kata sandi harus memuat huruf besar dan kecil'
  if (!/\d/.test(value)) return 'Kata sandi harus memuat satu angka'
  return /[^A-Za-z0-9]/.test(value) ? undefined : 'Kata sandi harus memuat satu karakter khusus'
}

const nameError = (value: string) => {
  const name = value.trim()
  if (!name) return 'Masukkan nama lengkap'
  if (name.length < 2) return 'Nama minimal 2 karakter'
  return name.length > 100 ? 'Nama maksimal 100 karakter' : undefined
}

export const normalizePhone = (value: string) => value.replace(/\D/g, '')

const phoneError = (value: string) => {
  const digits = normalizePhone(value)
  if (!digits) return 'Masukkan nomor WhatsApp'
  return /^8\d{8,12}$/.test(digits)
    ? undefined
    : 'Nomor WhatsApp harus 9 sampai 13 digit dan diawali angka 8'
}

const compact = <T>(errors: FieldErrors<T>): FieldErrors<T> =>
  Object.fromEntries(Object.entries(errors).filter(([, message]) => message)) as FieldErrors<T>

export const validateLogin = (input: LoginInput) =>
  compact<LoginInput>({
    email: emailError(input.email),
    password: input.password ? undefined : 'Masukkan kata sandi Anda',
  })

export const validateRegister = (input: RegisterInput) =>
  compact<RegisterInput>({
    fullName: nameError(input.fullName),
    email: emailError(input.email),
    phone: phoneError(input.phone),
    password: passwordError(input.password),
  })

export const splitFullName = (value: string) => {
  const [first = '', ...rest] = value.trim().split(/\s+/)
  return { first, last: rest.join(' ') }
}

export const waPhone = (value: string) => `+62${normalizePhone(value)}`

export const PASSWORD_CHECKS = [
  { id: 'length', label: '8+ karakter', test: (value: string) => value.length >= 8 && value.length <= 64 },
  {
    id: 'case',
    label: 'Huruf besar & kecil',
    test: (value: string) => /[A-Z]/.test(value) && /[a-z]/.test(value),
  },
  { id: 'digit', label: 'Ada angka', test: (value: string) => /\d/.test(value) },
  { id: 'symbol', label: 'Ada simbol', test: (value: string) => /[^A-Za-z0-9]/.test(value) },
] as const

export const passwordChecks = (value: string) =>
  PASSWORD_CHECKS.map((check) => ({ id: check.id, label: check.label, ok: check.test(value) }))

export const passwordScore = (value: string) => passwordChecks(value).filter((check) => check.ok).length

export const passwordLabel = (score: number) =>
  (['Lemah', 'Lemah', 'Cukup', 'Kuat', 'Sangat kuat'] as const)[Math.min(score, 4)]

const KNOWN_ERRORS: [RegExp, string][] = [
  [/identity with email already exists|already exists/i, 'Email ini sudah terdaftar. Silakan masuk dengan email tersebut.'],
  [/invalid email or password|unauthorized|invalid credentials/i, 'Email atau kata sandi salah. Periksa kembali dan coba lagi.'],
  [/password.*(minimum|length)|too short/i, 'Kata sandi belum memenuhi syarat minimal.'],
]

export const authErrorMessage = (error: unknown, fallback: string) => {
  if (error instanceof TypeError) return 'Tidak bisa terhubung ke server. Periksa koneksi Anda lalu coba lagi.'
  const raw = error instanceof Error ? error.message : String(error ?? '')
  return KNOWN_ERRORS.find(([pattern]) => pattern.test(raw))?.[1] ?? fallback
}

export const safeRedirect = (value: unknown, home: string = ROUTES.home) => {
  if (typeof value !== 'string') return home
  const path = value.trim()
  if (!path.startsWith('/') || path.startsWith('//') || path.startsWith('/\\')) return home
  return path
}

export const tokenActorId = (token: string) => {
  try {
    const payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))) as {
      actor_id?: string
    }
    return payload.actor_id || null
  } catch {
    return null
  }
}

export const tokenMaxAge = (token: string) => {
  try {
    const payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))) as { exp?: number }
    return payload.exp ? Math.max(0, payload.exp - Math.floor(Date.now() / 1000)) : undefined
  } catch {
    return undefined
  }
}
