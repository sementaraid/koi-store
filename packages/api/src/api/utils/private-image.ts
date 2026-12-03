import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { MedusaError, Modules } from "@medusajs/framework/utils"

const CONTENT_TYPE: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
}

const VIDEO_CONTENT_TYPE: Record<string, string> = {
  mp4: "video/mp4",
  webm: "video/webm",
  mov: "video/quicktime",
}

const sendPrivateFile = async (
  req: MedusaRequest,
  res: MedusaResponse,
  fileKey: string,
  notFoundMessage: string,
  contentTypes: Record<string, string>
) => {
  const fileModule = req.scope.resolve(Modules.FILE)
  let bytes: Buffer
  try {
    bytes = await fileModule.getAsBuffer(fileKey)
  } catch {
    throw new MedusaError(MedusaError.Types.NOT_FOUND, notFoundMessage)
  }

  const ext = fileKey.split(".").pop() ?? ""
  const contentType = Object.prototype.hasOwnProperty.call(contentTypes, ext)
    ? contentTypes[ext]
    : undefined
  res.setHeader("Content-Type", contentType ?? "application/octet-stream")
  if (!contentType) res.setHeader("Content-Disposition", "attachment")
  res.setHeader("Cache-Control", "private, no-store")
  res.send(bytes)
}

export const sendPrivateImage = (
  req: MedusaRequest,
  res: MedusaResponse,
  fileKey: string,
  notFoundMessage: string
) => sendPrivateFile(req, res, fileKey, notFoundMessage, CONTENT_TYPE)

export const sendPrivateVideo = (
  req: MedusaRequest,
  res: MedusaResponse,
  fileKey: string,
  notFoundMessage: string
) => sendPrivateFile(req, res, fileKey, notFoundMessage, VIDEO_CONTENT_TYPE)
