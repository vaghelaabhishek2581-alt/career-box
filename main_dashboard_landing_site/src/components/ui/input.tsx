import * as React from "react"
import { Theme, Box } from "@radix-ui/themes"
import { cn } from "@/lib/utils"

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> { }

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <Theme>
        <Box>
          <input
            autoComplete="nope"
            type={type}
            className={cn(
              "flex h-[50px] w-full rounded-[0] border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200",
              className
            )}
            ref={ref}
            {...props}
          />
        </Box>
      </Theme>
    )
  }
)
Input.displayName = "Input"

export { Input }
