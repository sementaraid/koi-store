import type { ReactNode } from "react"

export type RenderIfProps<T> = {
  when: T
  children: (value: NonNullable<T>) => ReactNode
}

export function RenderIf<T>({ when, children }: RenderIfProps<T>) {
  return when ? children(when as NonNullable<T>) : null
}
