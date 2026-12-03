import { ContainerRegistrationKeys } from "@medusajs/framework/utils"
import type {
  AuthenticatedMedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"
import { winnersById } from "../../vendor/claims/route"
import { lotNumbers } from "../../store/lots/route"
import {
  toWonLotPaymentProof,
  type WonLotPaymentProof,
} from "../../store/won-lots/route"
import { maskName } from "../../../utils/mask"
import { PAY_WINDOW_MS } from "../../../utils/pay-window"
import type { AdminGetLotsParamsType } from "./validators"


export type AdminLotPaymentRow = {
  id: string
  lot_number: number
  title: string | null
  seller: { name: string }
  winner: { name: string } | null
  winner_customer_id: string | null
  final_price: number | null
  closed_at: string | null
  pay_by: string | null
  overdue: boolean
  proof: WonLotPaymentProof
}

export type AdminLotsResponse = {
  lots: AdminLotPaymentRow[]
  count: number
  limit: number
  offset: number
}

type LotRow = {
  id: string
  status: string
  final_price: number | null
  closed_at: Date | string | null
  winner_customer_id: string | null
  payment_proof_file_key: string | null
  payment_proof_status: string | null
  payment_proof_reason: string | null
  payment_proof_uploaded_at: Date | string | null
  product?: { title?: string | null } | null
  auction?: { seller?: { name?: string | null } | null } | null
}

const iso = (value: unknown): string | null =>
  value ? new Date(value as string).toISOString() : null

export const GET = async (
  req: AuthenticatedMedusaRequest<unknown, AdminGetLotsParamsType>,
  res: MedusaResponse<AdminLotsResponse>
) => {
  const { status, overdue, limit = 20, offset = 0 } = req.validatedQuery
  const query = req.scope.resolve(ContainerRegistrationKeys.QUERY)
  const now = Date.now()
  const cutoff = new Date(now - PAY_WINDOW_MS)

  const { data, metadata } = await query.graph({
    entity: "lot",
    fields: [
      "id",
      "status",
      "final_price",
      "closed_at",
      "winner_customer_id",
      "payment_proof_file_key",
      "payment_proof_status",
      "payment_proof_reason",
      "payment_proof_uploaded_at",
      "created_at",
      "auction.id",
      "auction.seller.name",
      "product.title",
    ],
    filters: {
      status,
      ...(overdue === "true" ? { closed_at: { $lt: cutoff } } : {}),
    },
    pagination: {
      skip: offset,
      take: limit,
      order: { closed_at: "ASC", id: "ASC" },
    },
  })
  const rows = data as unknown as (LotRow & { created_at: Date | string })[]

  const winners = await winnersById(req.scope, [
    ...new Set(
      rows
        .map((row) => row.winner_customer_id)
        .filter((id): id is string => typeof id === "string")
    ),
  ])
  const numbers = await lotNumbers(req.scope, rows)

  res.json({
    lots: rows.map((row) => {
      const closedAt = iso(row.closed_at)
      const payBy = closedAt
        ? new Date(new Date(closedAt).getTime() + PAY_WINDOW_MS).toISOString()
        : null
      const winnerName = row.winner_customer_id
        ? winners.get(row.winner_customer_id)?.name
        : undefined
      return {
        id: row.id,
        lot_number: numbers.get(row.id) as number,
        title: row.product?.title ?? null,
        seller: { name: row.auction?.seller?.name ?? "" },
        winner: winnerName ? { name: maskName(winnerName) as string } : null,
        winner_customer_id: row.winner_customer_id ?? null,
        final_price: row.final_price ?? null,
        closed_at: closedAt,
        pay_by: payBy,
        overdue: payBy !== null && new Date(payBy).getTime() < now,
        proof: toWonLotPaymentProof(row as unknown as Record<string, unknown>),
      }
    }),
    count: metadata?.count ?? 0,
    limit,
    offset,
  })
}
