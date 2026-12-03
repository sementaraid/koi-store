import { MedusaError } from "@medusajs/framework/utils"
import { createStep, StepResponse } from "@medusajs/framework/workflows-sdk"
import { WALLET_MODULE } from "../../modules/wallet"
import type WalletModuleService from "../../modules/wallet/service"
import { walletBalance } from "../../api/store/wallet/route"

const rupiah = (n: number) => `Rp${n.toLocaleString("id-ID")}`

export const checkWalletBalanceStep = createStep(
  "check-wallet-balance",
  async (input: { wallet_id: string | null; amount: number }, { container }) => {
    const balance = input.wallet_id
      ? await walletBalance(container, input.wallet_id)
      : 0
    if (balance < input.amount) {
      throw new MedusaError(
        MedusaError.Types.INVALID_DATA,
        `Saldo ${rupiah(balance)} kurang dari biaya pasang lelang ${rupiah(input.amount)}.`,
        "insufficient_balance"
      )
    }
    return new StepResponse(balance)
  }
)

export type ChargeListingFeeStepInput = {
  wallet_id: string | null
  amount: number
  auction_id: string
  created_by: string
}

export const chargeListingFeeStep = createStep(
  "charge-listing-fee",
  async (input: ChargeListingFeeStepInput, { container }) => {
    if (!input.wallet_id) {
      throw new MedusaError(
        MedusaError.Types.INVALID_DATA,
        "Dompet petani belum dibuat, jadi biaya pasang lelang belum bisa dicatat.",
        "insufficient_balance"
      )
    }
    const service = container.resolve<WalletModuleService>(WALLET_MODULE)
    const [transaction] = await service.createWalletTransactions([
      {
        wallet_id: input.wallet_id,
        type: "listing_fee",
        amount: -input.amount,
        reference: input.auction_id,
        created_by: input.created_by,
      },
    ])
    return new StepResponse(transaction)
  }
)
