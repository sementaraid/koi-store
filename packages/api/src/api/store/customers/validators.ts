import { z } from "@medusajs/framework/zod"

export const StorePhone = z
  .string()
  .trim()
  .transform((value) => value.replace(/[\s-]/g, ""))
  .pipe(
    z
      .string()
      .min(6, "phone is required")
      .max(20, "phone must be at most 20 digits")
      .regex(/^\+?\d+$/, "phone may only contain digits and a leading +")
  )
