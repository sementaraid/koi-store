export type NewPasswordInput = { password: string; confirm: string }

export const validateForgotEmail = (email: string): string | undefined =>
  // Reuse the login email rules; the password half is a placeholder.
  validateLogin({ email, password: '-' }).email

export const validateNewPassword = ({ password, confirm }: NewPasswordInput): FieldErrors<NewPasswordInput> => {
  const errors: FieldErrors<NewPasswordInput> = {}
  if (!password) errors.password = 'Masukkan kata sandi baru'
  else if (password.length < 8) errors.password = 'Kata sandi minimal 8 karakter'
  else if (password.length > 64) errors.password = 'Kata sandi maksimal 64 karakter'
  else if (!/[A-Z]/.test(password) || !/[a-z]/.test(password)) errors.password = 'Kata sandi harus memuat huruf besar dan kecil'
  else if (!/\d/.test(password)) errors.password = 'Kata sandi harus memuat satu angka'
  else if (!/[^A-Za-z0-9]/.test(password)) errors.password = 'Kata sandi harus memuat satu karakter khusus'

  if (!confirm) errors.confirm = 'Ulangi kata sandi baru'
  else if (confirm !== password) errors.confirm = 'Kata sandi tidak sama'
  return errors
}

export const RESET_NEUTRAL_MESSAGE =
  'Jika email ini terdaftar, kami sudah mengirim tautan atur ulang kata sandi. Periksa kotak masuk dan folder spam Anda.'
