import { MedusaError, MedusaService } from "@medusajs/framework/utils"
import { TopupRequest } from "./models/topup-request"
import { Wallet } from "./models/wallet"
import { WalletTransaction } from "./models/wallet-transaction"

const appendOnly = (..._args: unknown[]): never => {
  throw new MedusaError(
    MedusaError.Types.NOT_ALLOWED,
    "Wallet transactions are append-only. Record an adjustment instead."
  )
}

class WalletModuleService extends MedusaService({
  Wallet,
  WalletTransaction,
  TopupRequest,
}) {
  updateWalletTransactions = appendOnly
  softDeleteWalletTransactions = appendOnly
  restoreWalletTransactions = appendOnly
  deleteWalletTransactions = appendOnly
}

export default WalletModuleService
