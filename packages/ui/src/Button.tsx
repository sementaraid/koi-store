import { isValidElement } from "react"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "./cn"


const LINK = "h-auto bg-transparent px-0"

const buttonVariants = cva(
  "group/button relative isolate inline-flex shrink-0 items-center justify-center gap-2 font-medium whitespace-nowrap select-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 motion-reduce:transition-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        solid:
          "rounded-button bg-primary bg-linear-to-b/srgb from-primary-top to-primary font-semibold text-primary-foreground shadow-button-primary hover:from-primary",
        soft: "rounded-control bg-secondary text-foreground hover:bg-divider",
        outline:
          "rounded-button border border-outline-edge bg-background font-semibold text-foreground shadow-button-outline hover:bg-secondary",
        ghost: "rounded-control text-foreground hover:bg-secondary",
        link: "rounded-control text-accent-ink underline-offset-4 hover:underline",
        neutral: "rounded-control bg-foreground text-background hover:bg-foreground/90",
        destructive:
          "rounded-control bg-destructive text-signal-foreground hover:bg-destructive/90",
      },
      size: {
        xs: "h-6 gap-1 px-3 text-xs max-md:after:absolute max-md:after:top-1/2 max-md:after:left-1/2 max-md:after:h-11 max-md:after:w-full max-md:after:min-w-11 max-md:after:-translate-1/2 max-md:after:content-[''] [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 gap-1.5 px-4 text-sm max-md:after:absolute max-md:after:-inset-y-1.5 max-md:after:inset-x-0 max-md:after:content-['']",
        md: "h-12 px-4 text-base md:h-10 md:text-sm",
        lg: "h-12 px-5 text-base",
        xl: "h-12 px-6 text-base",
        "icon-xs":
          "size-6 gap-0 px-0 max-md:after:absolute max-md:after:-inset-2.5 max-md:after:content-[''] [&_svg:not([class*='size-'])]:size-3",
        "icon-sm":
          "size-8 gap-0 px-0 max-md:after:absolute max-md:after:-inset-1.5 max-md:after:content-['']",
        "icon-md": "size-12 gap-0 px-0 md:size-10",
        "icon-lg": "size-12 gap-0 px-0",
        "icon-xl": "size-12 gap-0 px-0",
      },
    },
    compoundVariants: [
      { variant: "link", class: LINK },
      { variant: ["soft", "ghost"], class: "text-foreground" },
    ],
    defaultVariants: {
      variant: "solid",
      size: "md",
    },
  }
)

function Button({
  className,
  variant,
  size,
  render,
  nativeButton = !render || !isValidElement(render) || render.type === "button",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      render={render}
      nativeButton={nativeButton}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
}

export { Button, buttonVariants }
