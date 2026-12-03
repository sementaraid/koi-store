
export const KOI_VARIETIES = [
  "Kohaku",
  "Sanke",
  "Showa",
  "Shiro Utsuri",
  "Hi Utsuri",
  "Asagi",
  "Shusui",
  "Tancho",
  "Ogon",
  "Kujaku",
  "Chagoi",
  "Goshiki",
  "Bekko",
  "Lainnya",
] as const

export const KOI_AGES = [
  "Tosai (1 tahun)",
  "Nisai (2 tahun)",
  "Sansai (3 tahun)",
  "Yonsai (4 tahun)",
  "Gosai+ (5 tahun atau lebih)",
] as const

export const KOI_SEXES = ["Jantan", "Betina", "Belum diketahui"] as const

export const NO_CERTIFICATE_ISSUER = "Tidak ada (koi lokal)"

export const isYouTubeVideoUrl = (value: string): boolean => {
  let url: URL
  try {
    url = new URL(value)
  } catch {
    return false
  }
  if (url.protocol !== "https:") {
    return false
  }
  const host = url.hostname.toLowerCase().replace(/^(www\.|m\.)/, "")

  if (host === "youtu.be") {
    return url.pathname.slice(1).length > 0
  }
  if (host !== "youtube.com") {
    return false
  }
  if (url.pathname === "/watch") {
    return (url.searchParams.get("v") ?? "").trim().length > 0
  }
  if (url.pathname.startsWith("/shorts/")) {
    return url.pathname.slice("/shorts/".length).replace(/\/+$/, "").length > 0
  }
  return false
}
