#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const apiDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const repoRoot = path.resolve(apiDir, '../..')
const artifactDir = path.join(apiDir, '.medusa/server')
const isProduction = process.env.NODE_ENV === 'production'

const PANELS = [
  { name: 'admin', basePath: '/dashboard/' },
  { name: 'vendor', basePath: '/seller/' },
]

const fail = (message) => {
  console.error(`[bundle-dashboards] ${message}`)
  process.exit(1)
}

if (!fs.existsSync(artifactDir)) {
  fail(`${artifactDir} not found — run \`medusa build\` first (the build script chains it).`)
}

if (isProduction && !process.env.MERCUR_BACKEND_URL) {
  fail(
    'NODE_ENV=production but MERCUR_BACKEND_URL is not set — the panels would target ' +
      'http://localhost:9000. Set MERCUR_BACKEND_URL to the deployed backend origin ' +
      '(on Medusa Cloud: an environment variable with the Build toggle enabled).'
  )
}

let bundled = 0

for (const panel of PANELS) {
  const dist = path.join(repoRoot, 'apps', panel.name, 'dist')
  const indexHtml = path.join(dist, 'index.html')

  if (!fs.existsSync(indexHtml)) {
    const message =
      `apps/${panel.name}/dist/index.html not found — build the panels first ` +
      '(run the build from the repository root so Turborepo builds them, e.g. `npm run build`).'
    if (isProduction) {
      fail(message)
    }
    console.warn(`[bundle-dashboards] ${message} Skipping the ${panel.name} panel.`)
    continue
  }

  const html = fs.readFileSync(indexHtml, 'utf8')
  if (!html.includes(`${panel.basePath}assets/`)) {
    const message =
      `the ${panel.name} panel was built with the wrong base path — index.html does not ` +
      `reference ${panel.basePath}assets/, so its assets would 404 when served under ` +
      `${panel.basePath.slice(0, -1)}. This usually means the dashboard-sdk Vite plugin ` +
      'could not load medusa-config.ts at build time (check the build output for its warning).'
    if (isProduction) {
      fail(message)
    }
    console.warn(`[bundle-dashboards] ${message} Skipping the ${panel.name} panel.`)
    continue
  }

  const target = path.join(artifactDir, 'dashboards', panel.name, 'dist')
  fs.rmSync(target, { recursive: true, force: true })
  fs.cpSync(dist, target, { recursive: true })
  bundled++
  console.log(`[bundle-dashboards] ${panel.name}: apps/${panel.name}/dist -> ${path.relative(apiDir, target)}`)
}

const artifactPkgPath = path.join(artifactDir, 'package.json')
const artifactPkg = JSON.parse(fs.readFileSync(artifactPkgPath, 'utf8'))
for (const field of ['dependencies', 'devDependencies']) {
  for (const [dep, version] of Object.entries(artifactPkg[field] ?? {})) {
    if (typeof version === 'string' && version.startsWith('workspace:')) {
      delete artifactPkg[field][dep]
    }
  }
}
fs.writeFileSync(artifactPkgPath, JSON.stringify(artifactPkg, null, 2) + '\n')

console.log(
  bundled > 0
    ? `[bundle-dashboards] done — the artifact serves ${bundled} panel(s) at their configured paths.`
    : '[bundle-dashboards] done — no panels were bundled (see the warnings above).'
)
