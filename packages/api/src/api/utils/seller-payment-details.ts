import { z } from "@medusajs/framework/zod"

const requiredText = (max: number) =>
  z
    .string()
    .refine((value) => value.trim().length > 0, "must not be blank")
    .refine(
      (value) => value.trim().length <= max,
      `must be at most ${max} characters`
    )

export const SellerPaymentDetailsBody = z.object({
  holder_name: requiredText(100),
  bank_name: requiredText(100),
  account_number: z
    .string()
    .regex(/^\d+$/, "must contain digits only")
    .max(30, "must be at most 30 digits"),
  country_code: z.string().optional(),
  iban: z.string().nullish(),
  bic: z.string().nullish(),
  routing_number: z.string().nullish(),
  additional_data: z.record(z.string(), z.unknown()).nullish(),
})

export type SellerPaymentDetailsBodyType = z.infer<
  typeof SellerPaymentDetailsBody
>
