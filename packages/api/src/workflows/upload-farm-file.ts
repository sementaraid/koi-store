import { createWorkflow, WorkflowResponse } from "@medusajs/framework/workflows-sdk"
import { uploadFilesStep } from "@medusajs/medusa/core-flows"

export type UploadFarmFileWorkflowInput = {
  filename: string
  mimeType: string
  content: string
  access: "public" | "private"
}

export const uploadFarmFileWorkflow = createWorkflow(
  "upload-farm-file",
  function (input: UploadFarmFileWorkflowInput) {
    const files = uploadFilesStep({
      files: [
        {
          filename: input.filename,
          mimeType: input.mimeType,
          content: input.content,
          access: input.access,
        },
      ],
    })

    return new WorkflowResponse(files)
  }
)
