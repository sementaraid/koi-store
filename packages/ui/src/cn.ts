import { createCn } from "cn/config"

export const cn = createCn({
  extend: {
    theme: {
      radius: ["badge", "control", "button", "card", "field", "dialog", "sheet"]
    }
  }
})
