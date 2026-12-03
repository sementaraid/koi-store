import { z } from "@medusajs/framework/zod"

export const CUSTOMER_PII_FIELDS = ["phone"] as const

export type CustomerPiiField = (typeof CUSTOMER_PII_FIELDS)[number]

export const AdminRevealCustomerPii = z
  .object({
    field: z
      .unknown()
      .transform((value) => (typeof value === "string" ? value : ""))
      .refine((value) => value === "phone", {
        message: "Kolom yang bisa ditampilkan hanya nomor telepon.",
      })
      .transform(() => "phone" as const),
  })
  .strict()

export type AdminRevealCustomerPiiType = z.infer<typeof AdminRevealCustomerPii>
