import { model } from "@medusajs/framework/utils"
import { TopupRequest } from "./topup-request"
import { WalletTransaction } from "./wallet-transaction"

export const Wallet = model.define("wallet", {
  id: model.id({ prefix: "wal" }).primaryKey(),
  transactions: model.hasMany(() => WalletTransaction, { mappedBy: "wallet" }),
  topup_requests: model.hasMany(() => TopupRequest, { mappedBy: "wallet" }),
})
