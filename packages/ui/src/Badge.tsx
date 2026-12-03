import type { ComponentProps, ReactNode } from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"


const SIGNAL = "border-signal bg-signal text-signal-foreground"
const SUCCESS = "border-success bg-success text-success-foreground"
const WARNING = "border-warning bg-warning text-warning-foreground"
const NEUTRAL = "border-border bg-surface text-foreground"

const badgeVariants = cva(
  "inline-flex h-6 w-fit shrink-0 items-center gap-1 rounded-badge border px-2 text-xs font-bold whitespace-nowrap [&_svg]:pointer-events-none [&_svg]:size-3.5 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        signal: SIGNAL,
        success: SUCCESS,
        warning: WARNING,
        neutral: NEUTRAL,
        live: SIGNAL,
        urgent: SIGNAL,
        attention: WARNING,
        muted: "border-border bg-muted text-muted-foreground",
        info: "border-accent bg-accent text-accent-foreground",
      },
    },
    defaultVariants: { variant: "neutral" },
  }
)

type BadgeProps = Omit<ComponentProps<"span">, "children"> &
  VariantProps<typeof badgeVariants> & {
    children: ReactNode
    icon?: ReactNode
  }

function Badge({ className, variant, icon, children, ...props }: BadgeProps) {
  return (
    <span
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    >
      {icon ? <span aria-hidden className="contents">{icon}</span> : null}
      {children}
    </span>
  )
}

export { Badge, badgeVariants }
export type { BadgeProps }
