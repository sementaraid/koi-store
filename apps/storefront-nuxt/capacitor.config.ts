import type { CapacitorConfig } from '@capacitor/cli'

// The mobile apps bundle the static SPA from `bun run generate:mobile`.
const config: CapacitorConfig = {
  appId: 'com.sementaraid.koistore',
  appName: 'Koi Store',
  webDir: '.output/public',
}

export default config
