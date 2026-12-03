import type {
  MedusaNextFunction,
  MedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"
import {
  decryptPiiFields,
  encryptPii,
  PII_FIELDS,
} from "../../utils/pii-crypto"


type PlainObject = Record<string, unknown>

const isPlainObject = (value: unknown): value is PlainObject => {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false
  const proto = Object.getPrototypeOf(value)
  return proto === Object.prototype || proto === null
}

const isPiiField = (field: string) =>
  (PII_FIELDS as readonly string[]).includes(field)

const encryptDeep = (node: unknown): void => {
  if (!isPlainObject(node)) return
  for (const [field, value] of Object.entries(node)) {
    if (isPiiField(field) && typeof value === "string") {
      node[field] = encryptPii(value)
    } else {
      encryptDeep(value)
    }
  }
}

export const encryptPiiBody = (
  req: MedusaRequest,
  _res: MedusaResponse,
  next: MedusaNextFunction
) => {
  try {
    encryptDeep(req.body)
    encryptDeep(req.validatedBody)
    next()
  } catch (error) {
    next(error)
  }
}

export const decryptPiiResponse = (
  _req: MedusaRequest,
  res: MedusaResponse,
  next: MedusaNextFunction
) => {
  const sendJson = res.json.bind(res)
  res.json = ((body: unknown) => sendJson(decryptPiiFields(body))) as typeof res.json
  next()
}

export const encryptFarmCustomFields = (
  req: MedusaRequest,
  _res: MedusaResponse,
  next: MedusaNextFunction
) => {
  try {
    for (const body of [req.body, req.validatedBody]) {
      if (!isPlainObject(body)) continue
      const farm = body.additional_data
      if (isPlainObject(farm) && typeof farm.ktp_nik === "string") {
        farm.ktp_nik = encryptPii(farm.ktp_nik)
      }
    }
    next()
  } catch (error) {
    next(error)
  }
}
