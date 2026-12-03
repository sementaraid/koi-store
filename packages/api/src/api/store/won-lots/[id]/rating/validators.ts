import { z } from "@medusajs/framework/zod"

export const StoreRateLot = z
  .object({
    stars: z
      .unknown()
      .refine(
        (value) =>
          typeof value === "number" &&
          Number.isInteger(value) &&
          value >= 1 &&
          value <= 5,
        { message: "Bintang harus bilangan bulat 1 sampai 5." }
      )
      .transform((value) => value as number),
    comment: z
      .unknown()
      .optional()
      .refine(
        (value) =>
          value === undefined || value === null || typeof value === "string",
        { message: "Komentar harus berupa teks." }
      )
      .refine(
        (value) => typeof value !== "string" || value.trim().length <= 300,
        { message: "Komentar maksimal 300 karakter." }
      )
      .transform((value) =>
        typeof value === "string" && value.trim().length ? value.trim() : null
      ),
  })
  .strict()

export type StoreRateLotType = z.infer<typeof StoreRateLot>
