import type {
  MedusaNextFunction,
  MedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"
import {
  maskAccountNumber,
  maskName,
  maskNik,
  maskPhone,
} from "../../utils/mask"


const PAYMENT_DETAIL_MASKS: Record<
  string,
  (value?: string | null) => string | null
> = {
  holder_name: maskName,
  account_number: maskAccountNumber,
  iban: maskAccountNumber,
  routing_number: maskAccountNumber,
}

const isPlainObject = (value: object) => {
  const proto = Object.getPrototypeOf(value)
  return proto === Object.prototype || proto === null
}

const applyMask = (
  mask: (value?: string | null) => string | null,
  value: unknown
) =>
  typeof value === "string" && value.includes("*")
    ? value
    : mask(value as string | null | undefined)

const maskPaymentDetails = (value: unknown): unknown => {
  if (Array.isArray(value)) return value.map(maskPaymentDetails)
  if (!value || typeof value !== "object") return value
  const details = value as Record<string, unknown>
  const masked = { ...details }
  for (const [field, mask] of Object.entries(PAYMENT_DETAIL_MASKS)) {
    if (field in details) {
      masked[field] = applyMask(mask, details[field])
    }
  }
  return masked
}

const digitCount = (value: string) => (value.match(/[0-9]/g) ?? []).length

const maskFreeForm = (value: unknown): unknown => {
  if (Array.isArray(value)) {
    let changed = false
    const masked = value.map((child) => {
      const next = maskFreeForm(child)
      changed ||= next !== child
      return next
    })
    return changed ? masked : value
  }
  if (!value || typeof value !== "object") {
    const text = typeof value === "number" ? String(value) : value
    if (typeof text !== "string" || text.includes("*") || digitCount(text) < 6) {
      return value
    }
    const trimmed = text.trim()
    return trimmed.startsWith("+62") || trimmed.startsWith("08")
      ? maskPhone(text)
      : maskAccountNumber(text)
  }
  if (!isPlainObject(value)) return value

  let changed = false
  const masked: Record<string, unknown> = {}
  for (const [key, child] of Object.entries(value as Record<string, unknown>)) {
    const next = maskFreeForm(child)
    changed ||= next !== child
    masked[key] = next
  }
  return changed ? masked : value
}

const maskPayoutAccount = (value: unknown): unknown => {
  if (Array.isArray(value)) {
    let changed = false
    const masked = value.map((child) => {
      const next = maskPayoutAccount(child)
      changed ||= next !== child
      return next
    })
    return changed ? masked : value
  }
  if (!value || typeof value !== "object" || !isPlainObject(value)) return value
  const account = value as Record<string, unknown>
  if (!("data" in account)) return value
  const data = maskFreeForm(account.data)
  return data === account.data ? value : { ...account, data }
}

const maskPii = (value: unknown): unknown => {
  if (Array.isArray(value)) {
    let changed = false
    const masked = value.map((child) => {
      const next = maskPii(child)
      changed ||= next !== child
      return next
    })
    return changed ? masked : value
  }
  if (!value || typeof value !== "object" || !isPlainObject(value)) return value

  let changed = false
  const masked: Record<string, unknown> = {}
  for (const [key, child] of Object.entries(value as Record<string, unknown>)) {
    let next = child
    if (key === "phone" && typeof child === "string") {
      next = applyMask(maskPhone, child)
    } else if (key === "ktp_nik" && typeof child === "string") {
      next = applyMask(maskNik, child)
    } else if (key === "payment_details") {
      next = maskPaymentDetails(child)
    } else if (key === "payout_account") {
      next = maskPii(maskPayoutAccount(child))
    } else {
      next = maskPii(child)
    }
    changed ||= next !== child
    masked[key] = next
  }
  return changed ? masked : value
}

const maskSellerRelations = (value: unknown): unknown => {
  if (Array.isArray(value)) {
    let changed = false
    const masked = value.map((child) => {
      const next = maskSellerRelations(child)
      changed ||= next !== child
      return next
    })
    return changed ? masked : value
  }
  if (!value || typeof value !== "object" || !isPlainObject(value)) return value

  let changed = false
  const masked: Record<string, unknown> = {}
  for (const [key, child] of Object.entries(value as Record<string, unknown>)) {
    const next =
      key === "seller" || key === "sellers" ? maskPii(child) : maskSellerRelations(child)
    changed ||= next !== child
    masked[key] = next
  }
  return changed ? masked : value
}

const maskResponse =
  (
    transform: (body: unknown) => unknown,
    skip: (path: string) => boolean = () => false
  ) =>
  (req: MedusaRequest, res: MedusaResponse, next: MedusaNextFunction) => {
    if (skip(req.path)) return next()
    const sendJson = res.json.bind(res)
    res.json = ((body: unknown) => sendJson(transform(body))) as typeof res.json
    next()
  }

const isAdminRevealPath = (path: string) => /^\/farms\/[^/]+\/reveal$/.test(path)

const isVendorSelfPath = (path: string) => /^\/sellers(\/|$)/.test(path)

export const storePiiMask = maskResponse(maskSellerRelations)
export const adminPiiMask = maskResponse(maskPii, isAdminRevealPath)
export const vendorPiiMask = maskResponse(maskPii, isVendorSelfPath)
