import fs from "fs/promises"
import path from "path"
import type { RemoteQueryFunction } from "@medusajs/framework/types"
import {
  ContainerRegistrationKeys,
  Modules,
} from "@medusajs/framework/utils"
import { createStep, StepResponse } from "@medusajs/framework/workflows-sdk"

type Query = Omit<RemoteQueryFunction, symbol>

export const ORPHAN_KTP_RETENTION_DAYS = 30

export const orphanKtpRetentionMs = () => {
  const days = Number(process.env.ORPHAN_KTP_RETENTION_DAYS)
  const valid = Number.isFinite(days) && days >= 1 ? days : ORPHAN_KTP_RETENTION_DAYS
  return valid * 24 * 60 * 60 * 1000
}

export const ORPHAN_KTP_BATCH_SIZE = 100

const PRIVATE_DIR = path.join(process.cwd(), "private-uploads")

const KTP_KEY = /^private-\d+-ktp\.(jpg|jpeg|png|webp)$/

const SELLER_PAGE = 500

const referencedKeys = async (query: Query): Promise<Set<string>> => {
  const keys = new Set<string>()
  for (let skip = 0; ; skip += SELLER_PAGE) {
    const { data } = await query.graph({
      entity: "seller",
      fields: ["id", "custom_fields.ktp_photo_key"],
      pagination: { skip, take: SELLER_PAGE, order: { id: "ASC" } },
    })
    for (const row of data as {
      custom_fields?: { ktp_photo_key?: string | null } | null
    }[]) {
      const key = row.custom_fields?.ktp_photo_key
      if (key) keys.add(key)
    }
    if (data.length < SELLER_PAGE) return keys
  }
}

export type OrphanKtpInput = { retention_ms: number; batch_size: number }

export const listOrphanKtpFilesStep = createStep(
  "list-orphan-ktp-files",
  async (input: OrphanKtpInput, { container }) => {
    let names: string[]
    try {
      names = await fs.readdir(PRIVATE_DIR)
    } catch {
      return new StepResponse([] as string[])
    }

    const cutoff = Date.now() - input.retention_ms
    const old: string[] = []
    for (const name of names) {
      if (!KTP_KEY.test(name)) continue
      const stat = await fs.stat(path.join(PRIVATE_DIR, name)).catch(() => null)
      if (!stat?.isFile() || stat.mtimeMs >= cutoff) continue
      old.push(name)
    }
    if (!old.length) return new StepResponse([] as string[])

    const query = container.resolve<Query>(ContainerRegistrationKeys.QUERY)
    const referenced = await referencedKeys(query)
    return new StepResponse(
      old.filter((key) => !referenced.has(key)).slice(0, input.batch_size)
    )
  }
)

export const deleteOrphanKtpFilesStep = createStep(
  "delete-orphan-ktp-files",
  async (keys: string[], { container }) => {
    const safe = keys.filter((key) => KTP_KEY.test(key))
    if (safe.length) {
      await container.resolve(Modules.FILE).deleteFiles(safe)
    }
    return new StepResponse(safe)
  }
)
