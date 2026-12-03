import type { ComponentProps } from "react"
import { cn } from "cn"

function Skeleton({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      aria-hidden
      data-slot="skeleton"
      className={cn(
        "animate-pulse rounded-control bg-surface motion-reduce:animate-none",
        className
      )}
      {...props}
    />
  )
}

export { Skeleton }
