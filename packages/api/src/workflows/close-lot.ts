import {
  createWorkflow,
  transform,
  when,
  WorkflowResponse,
} from "@medusajs/framework/workflows-sdk"
import { acquireLockStep, releaseLockStep } from "@medusajs/medusa/core-flows"
import { getClosableLotStep, setLotFieldsStep } from "./steps/lot"

export const closeLotWorkflow = createWorkflow(
  "close-lot",
  function (input: { lot_id: string }) {
    const lotLock = transform(input, ({ lot_id }) => `lot:${lot_id}`)
    acquireLockStep({ key: lotLock, timeout: 10, ttl: 30 })

    const closable = getClosableLotStep({ lot_id: input.lot_id })

    when({ closable }, ({ closable }) => closable.close).then(() => {
      setLotFieldsStep(
        transform({ input, closable }, ({ input, closable }) => ({
          id: input.lot_id,
          update: closable.update,
        }))
      )
    })

    releaseLockStep({ key: lotLock })

    return new WorkflowResponse(
      transform({ closable }, ({ closable }) => ({
        closed: closable.close,
        status: closable.update.status ?? null,
      }))
    )
  }
)
