import * as React from "react"
import { Slot } from "@radix-ui/react-slot"

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean
  variant?: "default" | "outline" | "ghost" | "link" | "danger"
  size?: "default" | "sm" | "lg" | "icon"
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = "", variant = "default", size = "default", asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    
    // Base classes
    let classes = "inline-flex items-center justify-center whitespace-nowrap rounded-xl text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 disabled:pointer-events-none disabled:opacity-50 "
    
    // Variant classes
    if (variant === "default") classes += "bg-teal-600 text-white hover:bg-teal-700 shadow-sm "
    else if (variant === "outline") classes += "border border-slate-300 bg-transparent hover:bg-slate-100 text-slate-700 "
    else if (variant === "ghost") classes += "hover:bg-slate-100 hover:text-slate-900 text-slate-700 "
    else if (variant === "link") classes += "text-teal-600 underline-offset-4 hover:underline "
    else if (variant === "danger") classes += "bg-rose-500 text-white hover:bg-rose-600 shadow-sm "

    // Size classes
    if (size === "default") classes += "h-10 px-4 py-2 "
    else if (size === "sm") classes += "h-8 rounded-lg px-3 text-xs "
    else if (size === "lg") classes += "h-12 rounded-xl px-8 text-base "
    else if (size === "icon") classes += "h-10 w-10 "

    classes += className

    return (
      <Comp
        className={classes}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }
