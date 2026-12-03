import { model } from "@medusajs/framework/utils"

export const PiiRevealAudit = model
  .define("pii_reveal_audit", {
    id: model.id({ prefix: "piirev" }).primaryKey(),
    actor_type: model.text(),
    actor_id: model.text(),
    record_type: model.text(),
    record_id: model.text(),
    field: model.text(),
  })
  .indexes([{ on: ["record_type", "record_id"] }])
