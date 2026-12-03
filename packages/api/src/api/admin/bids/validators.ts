import { z } from "@medusajs/framework/zod"

export const AdminRemoveBid = z
  .object({
    reason: z
      .unknown()
      .transform((value) => (typeof value === "string" ? value.trim() : ""))
      .refine((value) => value.length > 0, {
        message: "Alasan penghapusan wajib diisi.",
      })
      .refine((value) => value.length <= 500, {
        message: "Alasan maksimal 500 karakter.",
      }),
  })
  .strict()

export type AdminRemoveBidType = z.infer<typeof AdminRemoveBid>
