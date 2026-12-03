export const isShillShare = (farmBids: number, totalBids: number): boolean =>
  farmBids > 0 && farmBids * 2 >= totalBids

export const isShillUnpaid = (unpaidWins: number): boolean => unpaidWins >= 2
