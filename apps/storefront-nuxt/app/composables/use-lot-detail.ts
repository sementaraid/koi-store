import { ClientError } from '@mercurjs/client'
import type { MyBidRow } from '~/utils/account'
import type { AcceptedBid, LotNotice, StoreLotDetail } from '~/utils/bidding'

export type LotPanelMode = 'closed' | 'ending' | 'unavailable' | 'loading' | 'guest' | 'join' | 'waiting' | 'bid'

type Viewer = { joined: boolean; fee: number; balance: number | null; myBid: MyBidRow | null }

type Failure = { code?: string; status?: number; message: string }

const toFailure = (error: unknown): Failure | null =>
  error instanceof ClientError ? { code: error.code, status: error.status, message: error.message } : null

export const useLotDetail = (id: string) => {
  const sdk = useSdk()
  const token = useCustomerToken()
  const route = useRoute()
  const now = useNow()

  const lot = useAsyncData(`lot-${id}`, () =>
    sdk.store.lots.$id
      .query({ $id: id })
      .then((res) => res.lot as StoreLotDetail | null)
      .catch((error: unknown) => {
        if (error instanceof ClientError && error.status === 404) return null
        throw error
      }),
  )

  const readMyBid = () =>
    sdk.store.myBids
      .query({ lot_id: id } as never)
      .then((res) => res.lots.find((row) => row.lot_id === id) ?? null)

  const viewer = useLazyAsyncData(
    `lot-viewer-${id}`,
    async (): Promise<Viewer | null> => {
      if (!token.value) return null
      if (!lot.data.value) await lot
      const current = lot.data.value
      if (!current) return null
      const open = joinAvailable(current)
      const [join, myBid, wallet] = await Promise.all([
        open
          ? sdk.store.lots.$id.join.query({ $id: id }).catch((error: unknown) => {
              if (error instanceof ClientError && error.status === 401) return undefined
              return { joined: false, join_fee: null }
            })
          : null,
        readMyBid().catch(() => null),
        open ? sdk.store.wallet.query({ limit: 1, offset: 0 }).catch(() => null) : null,
      ])
      if (join === undefined) return null
      return {
        joined: join?.joined ?? false,
        fee: join?.join_fee ?? current.auction.join_fee,
        balance: wallet?.balance ?? null,
        myBid,
      }
    },
    { watch: [token] },
  )

  const accepted = useState<AcceptedBid | null>(`lot-accepted-${id}`, () => null)
  const extension = ref<LotNotice | null>(null)
  const disconnected = ref(false)

  const isClosed = (value: StoreLotDetail) => value.cancelled || value.sold !== null

  const mode = computed<LotPanelMode>(() => {
    const current = lot.data.value
    if (!current) return 'unavailable'
    if (isClosed(current)) return 'closed'
    if (!joinAvailable(current)) return 'unavailable'
    if (current.auction.status === 'live' && Date.parse(current.end_time) <= now.value) return 'ending'
    if (!token.value) return 'guest'
    if (!viewer.data.value) return viewer.status.value === 'success' ? 'guest' : 'loading'
    if (!viewer.data.value.joined) return 'join'
    return current.auction.status === 'live' ? 'bid' : 'waiting'
  })

  const standing = computed(() =>
    bidStanding(standingForLot(viewer.data.value?.myBid), accepted.value, lot.data.value?.current_price ?? null),
  )

  const minimum = computed(() => {
    const current = lot.data.value
    if (!current) return 0
    const afterAccepted = accepted.value?.currentPrice != null ? accepted.value.currentPrice + current.kb : 0
    return Math.max(minimumNextBid(current), afterAccepted)
  })

  const refreshLot = async () => {
    const fresh = await sdk.store.lots.$id.query({ $id: id })
    lot.data.value = fresh.lot
  }

  const toLogin = () =>
    navigateTo({ path: ROUTES.login, query: { sessionExpired: 'true', redirect: route.fullPath } })

  const placeBid = async (amount: number) => {
    try {
      const res = await sdk.store.bids.mutate({ lot_id: id, amount })
      accepted.value = { amount, currentPrice: res.current_price ?? null, endTime: res.end_time ?? null }
      refreshLot().catch(() => undefined)
      return null
    } catch (error) {
      const failure = toFailure(error)
      if (failure?.status === 401) {
        await toLogin()
        return null
      }
      if (!failure) return BID_NETWORK_FAILURE
      const info = bidFailureInfo(failure.code, failure.status, failure.message)
      if (info.refresh) refreshLot().catch(() => undefined)
      return info
    }
  }

  const join = async () => {
    const fee = viewer.data.value?.fee ?? lot.data.value?.auction.join_fee ?? 0
    try {
      await sdk.store.lots.$id.join.mutate({ $id: id })
      await viewer.refresh()
      return null
    } catch (error) {
      const failure = toFailure(error)
      if (failure?.status === 401) {
        await toLogin()
        return null
      }
      const info = joinFailureInfo(failure?.code, failure?.status, failure?.message ?? '', fee)
      if (info.refresh) viewer.refresh()
      return info
    }
  }

  watch(
    () => lot.data.value?.end_time,
    (current, previous) => {
      const minutes = lot.data.value?.auction.extend_window_minutes ?? 0
      const notice = current && previous ? extensionNotice(previous, current, minutes) : null
      if (notice) extension.value = notice
    },
  )

  let timer: ReturnType<typeof setTimeout> | undefined
  let failures = 0

  const tick = async () => {
    if (!document.hidden) {
      try {
        await refreshLot()
        if (mode.value === 'bid' && viewer.data.value) {
          const myBid = await readMyBid().catch(() => undefined)
          if (myBid !== undefined) viewer.data.value = { ...viewer.data.value, myBid }
        }
        failures = 0
      } catch {
        failures += 1
      }
      disconnected.value = failures > 0
    }
    const current = lot.data.value
    if (!current || isClosed(current)) return
    timer = setTimeout(tick, pollDelayMs(failures))
  }

  onMounted(() => {
    const current = lot.data.value
    if (current && !isClosed(current)) timer = setTimeout(tick, LOT_POLL_MS)
  })
  onBeforeUnmount(() => clearTimeout(timer))

  return { lot, viewer, mode, standing, minimum, accepted, extension, disconnected, now, placeBid, join }
}

export type LotDetail = ReturnType<typeof useLotDetail>
