import * as React from "react"

const Input = React.forwardRef(({ className = "", type = "text", ...props }, ref) => (
  <input
    type={type}
    className={`
      w-full px-4 py-2 rounded-lg border border-gray-300 bg-white
      text-gray-900 placeholder-gray-400
      focus:border-turquoise-500 focus:outline-none focus:ring-2 focus:ring-turquoise-200
      disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-500
      transition-colors
      ${className}
    `}
    ref={ref}
    {...props}
  />
))
Input.displayName = "Input"

export { Input }
