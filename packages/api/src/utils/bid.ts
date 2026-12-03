const rupiah = (n: number) => `Rp${n.toLocaleString("id-ID")}`

export type BidTooLowMessageInput = {
  minimum: number
  current_price: number
  has_bid: boolean
}

export const bidTooLowMessage = ({
  minimum,
  current_price,
  has_bid,
}: BidTooLowMessageInput) => {
  const head = `Bid minimal ${rupiah(minimum)}.`
  return has_bid ? `${head} Harga sekarang ${rupiah(current_price)}.` : head
}
