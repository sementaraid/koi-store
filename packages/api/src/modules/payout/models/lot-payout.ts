import { model } from "@medusajs/framework/utils"

export const LOT_PAYOUT_STATUSES = [
  "pending",
  "due",
  "paid",
  "cancelled",
] as const

export type LotPayoutStatus = (typeof LOT_PAYOUT_STATUSES)[number]

export const PAYOUT_DUE_REASONS = [
  "arrival_proof",
  "shipped_3_days",
  "replacement_arrived",
] as const

export type PayoutDueReason = (typeof PAYOUT_DUE_REASONS)[number]

export const PAYOUT_REFUND_KINDS = ["claim_refund", "never_shipped"] as const

export type PayoutRefundKind = (typeof PAYOUT_REFUND_KINDS)[number]

export const LotPayout = model
  .define("lot_payout", {
    id: model.id({ prefix: "pay" }).primaryKey(),
    lot_id: model.text(),
    seller_id: model.text(),
    gross_amount: model.number(),
    status: model.enum([...LOT_PAYOUT_STATUSES]).default("pending"),
    due_reason: model.enum([...PAYOUT_DUE_REASONS]).nullable(),
    due_at: model.dateTime().nullable(),
    arrival_proof_file_key: model.text().nullable(),
    arrival_proof_uploaded_at: model.dateTime().nullable(),
    bank_fee: model.number().nullable(),
    paid_at: model.dateTime().nullable(),
    paid_by: model.text().nullable(),
    transfer_reference: model.text().nullable(),
    note: model.text().nullable(),
    refund_kind: model.enum([...PAYOUT_REFUND_KINDS]).nullable(),
    refund_amount: model.number().nullable(),
    refund_reference: model.text().nullable(),
    refund_note: model.text().nullable(),
    refunded_at: model.dateTime().nullable(),
    refunded_by: model.text().nullable(),
  })
  .indexes([
    { on: ["lot_id"], unique: true },
    { on: ["seller_id", "status"] },
    { on: ["status", "due_at"] },
  ])
  .checks([
    {
      name: "lot_payout_gross_non_negative",
      expression: (columns) => `${columns.gross_amount} >= 0`,
    },
    {
      name: "lot_payout_bank_fee_non_negative",
      expression: (columns) =>
        `${columns.bank_fee} IS NULL OR ${columns.bank_fee} >= 0`,
    },
    {
      name: "lot_payout_refund_non_negative",
      expression: (columns) =>
        `${columns.refund_amount} IS NULL OR ${columns.refund_amount} >= 0`,
    },
  ])
