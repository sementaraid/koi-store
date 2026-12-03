import { ROUTES, auctionsTabHref } from './routes'

export type TabIcon = 'home' | 'gavel' | 'user'

export const MAIN_NAV = [
  { label: 'Lelang', to: ROUTES.auctions },
]

export const TAB_NAV: { label: string; to: string; icon: TabIcon }[] = [
  { label: 'Beranda', to: ROUTES.home, icon: 'home' },
  { label: 'Lelang', to: ROUTES.auctions, icon: 'gavel' },
  { label: 'Akun', to: ROUTES.account, icon: 'user' },
]

// No footer routes exist yet; add entries only for routes under app/pages.
export const FOOTER_NAV: { label: string; to: string }[] = []

export const UPCOMING_HREF = auctionsTabHref('upcoming')
