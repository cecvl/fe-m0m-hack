import * as React from "react"
import { Slot } from "@radix-ui/react-slot"

const buttonVariants = {
  variant: {
    default: "bg-turquoise-600 text-white hover:bg-turquoise-700 active:bg-turquoise-800",
    secondary: "bg-pink-100 text-pink-700 hover:bg-pink-200 active:bg-pink-300",
    outline: "border-2 border-turquoise-600 text-turquoise-600 hover:bg-turquoise-50",
    ghost: "hover:bg-gray-100 text-gray-700 active:bg-gray-200",
    danger: "bg-red-600 text-white hover:bg-red-700 active:bg-red-800",
  },
  size: {
    sm: "px-3 py-1.5 text-sm rounded",
    md: "px-4 py-2 text-base rounded-lg",
    lg: "px-6 py-3 text-lg rounded-lg",
  },
}

const Button = React.forwardRef(
  ({ className = "", variant = "default", size = "md", asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    const variantClass = buttonVariants.variant[variant]
    const sizeClass = buttonVariants.size[size]
    
    return (
      <Comp
        className={`
          font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed
          ${variantClass} ${sizeClass} ${className}
        `}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
