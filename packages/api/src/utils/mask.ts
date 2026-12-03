
const stars = (n: number) => "*".repeat(Math.max(n, 0))

const keepEnds = (value: string, head: number, tail: number) =>
  value.length <= head + tail
    ? stars(value.length)
    : value.slice(0, head) + stars(value.length - head - tail) + value.slice(value.length - tail)

const clean = (value: string | null | undefined) => value?.trim() || null

export const maskNik = (value: string | null | undefined) => {
  const v = clean(value)
  return v && keepEnds(v, 4, 2)
}

export const maskAccountNumber = (value: string | null | undefined) => {
  const v = clean(value)
  return v && keepEnds(v, 0, 4)
}

export const maskName = (value: string | null | undefined) => {
  const v = clean(value)
  return v && v.split(/\s+/).map((w) => keepEnds(w, 1, 0)).join(" ")
}

export const maskBidder = (
  firstName: string | null | undefined,
  customerId: string
) =>
  `${(firstName ?? "").trim().slice(0, 3)}***${customerId
    .slice(-2)
    .toLowerCase()}`

export const maskPhone = (value: string | null | undefined) => {
  const v = clean(value)
  if (!v) return v
  return v.startsWith("+62") ? "+62" + keepEnds(v.slice(3), 0, 3) : keepEnds(v, 0, 3)
}
