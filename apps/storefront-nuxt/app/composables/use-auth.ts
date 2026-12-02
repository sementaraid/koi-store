import type { LoginInput, RegisterInput } from '~/utils/auth'

type TokenResponse = { token: string }

const TOKEN_COOKIE = '_medusa_jwt'
const MEMBER_COOKIE = '_medusa_member_jwt'
const SESSION_DAYS = 30

export const useAuthLot = (redirect: Ref<string>) => {
  const sdk = useSdk()
  const lotId = computed(() => redirect.value.match(/^\/lelang\/([^/?#]+)/)?.[1] ?? '')

  return useAsyncData(
    () => `auth-lot-${lotId.value}`,
    () =>
      lotId.value
        ? sdk.store.lots.$id
            .query({ $id: lotId.value })
            .then(({ lot }) => ({
              number: `Lot ${String(lot.lot_number).padStart(2, '0')}`,
              title: lot.title ?? lot.variety ?? '',
              photo: lot.photos[0],
            }))
            .catch(() => null)
        : Promise.resolve(null),
  )
}

export const useCustomer = () => {
  const sdk = useSdk()
  const token = useCustomerToken()

  return useAsyncData(
    'customer',
    () =>
      token.value
        ? sdk.store.customers.me
            .query({ fields: 'id,email,first_name,last_name,phone,*addresses' } as never)
            .then((res) => res.customer)
            .catch(() => null)
        : Promise.resolve(null),
    { watch: [token] },
  )
}

// The farm form needs the account email and phone before it can render. Sharing
// the header's `customer` key races Nuxt's dedupe (a second call cancels the
// first and the status can stay `pending`), so it fetches under its own key.
export const useFarmRegisterCustomer = () => {
  const sdk = useSdk()
  const token = useCustomerToken()

  return useAsyncData(
    'farm-register-customer',
    () =>
      token.value
        ? sdk.store.customers.me
            .query({ fields: 'id,email,phone' } as never)
            .then((res) => res.customer)
            .catch(() => null)
        : Promise.resolve(null),
    { watch: [token] },
  )
}

export const useAuth = () => {
  const sdk = useSdk()
  const nuxtApp = useNuxtApp()

  const saveToken = (token: string | null, remember = true) =>
    nuxtApp.runWithContext(() => {
      const expires = token ? tokenMaxAge(token) : undefined
      const cookie = useCookie<string | null>(TOKEN_COOKIE, {
        maxAge: remember && expires !== undefined ? Math.min(expires, SESSION_DAYS * 86_400) : undefined,
        sameSite: 'lax',
        secure: !import.meta.dev,
      })
      cookie.value = token
      refreshCookie(TOKEN_COOKIE)
    })

  const signIn = (email: string, password: string) =>
    (
      sdk.auth.$actorType.$authProvider.mutate({
        $actorType: 'customer',
        $authProvider: 'emailpass',
        email,
        password,
      } as never) as unknown as Promise<TokenResponse>
    ).then((res) => res.token)

  const saveMemberToken = (token: string | null, remember = true) =>
    nuxtApp.runWithContext(() => {
      const expires = token ? tokenMaxAge(token) : undefined
      const cookie = useCookie<string | null>(MEMBER_COOKIE, {
        maxAge: remember && expires !== undefined ? Math.min(expires, SESSION_DAYS * 86_400) : undefined,
        sameSite: 'lax',
        secure: !import.meta.dev,
      })
      cookie.value = token
      refreshCookie(MEMBER_COOKIE)
    })

  const signInMember = (email: string, password: string) =>
    (
      sdk.auth.$actorType.$authProvider.mutate({
        $actorType: 'member',
        $authProvider: 'emailpass',
        email,
        password,
      } as never) as unknown as Promise<TokenResponse>
    ).then((res) => (tokenActorId(res.token) ? res.token : null))

  // Farm registration (D-003/D-030): the first member token has an empty actor id,
  // so `signInMember` drops it. This keeps the raw token for `POST /vendor/sellers`.
  const signInMemberRaw = (email: string, password: string) =>
    (
      sdk.auth.$actorType.$authProvider.mutate({
        $actorType: 'member',
        $authProvider: 'emailpass',
        email,
        password,
      } as never) as unknown as Promise<TokenResponse>
    ).then((res) => res.token)

  const login = async ({ email, password }: LoginInput, remember: boolean) => {
    const mail = email.trim()
    const [token, member] = await Promise.all([
      signIn(mail, password),
      signInMember(mail, password).catch(() => null),
    ])
    saveToken(token, remember)
    saveMemberToken(member, remember)
  }

  const register = async (input: RegisterInput) => {
    const email = input.email.trim()
    const { first, last } = splitFullName(input.fullName)
    const registration = await (
      sdk.auth.$actorType.$authProvider.register.mutate({
        $actorType: 'customer',
        $authProvider: 'emailpass',
        email,
        password: input.password,
      } as never) as unknown as Promise<TokenResponse>
    ).then((res) => res.token)

    await sdk.store.customers.mutate({
      email,
      first_name: first,
      last_name: last,
      phone: waPhone(input.phone),
      fetchOptions: { headers: { authorization: `Bearer ${registration}` } },
    } as never)

    saveToken(await signIn(email, input.password))
  }

  const logout = async () => {
    saveToken(null)
    saveMemberToken(null)
    clearNuxtData('customer')
    clearNuxtData('farm')
    await navigateTo(ROUTES.home)
  }

  return { login, register, logout, signInMemberRaw, saveMemberToken }
}
