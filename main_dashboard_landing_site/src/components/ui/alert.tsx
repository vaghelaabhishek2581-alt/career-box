import * as React from "react"
import { Box, Flex, Text } from "@radix-ui/themes"
import { ExclamationTriangleIcon } from "@radix-ui/react-icons"

export interface AlertProps {
  variant?: "soft" | "solid" | "outline"
  color?: "indigo" | "cyan" | "green" | "orange" | "crimson" | "gray"
  children: React.ReactNode
  className?: string
}

export function Alert({
  variant = "soft",
  color = "gray",
  children,
  className,
  ...props
}: AlertProps) {
  return (
    <Box className={className} {...props}>
      <div
        className={`flex gap-3 rounded-md border p-4 ${
          variant === "soft" ? "bg-opacity-15" : ""
        }`}
        style={{
          backgroundColor: `var(--${color}-${variant === "soft" ? "3" : "9"})`,
          borderColor: `var(--${color}-6)`,
          color: `var(--${color}-${variant === "soft" ? "9" : "1"})`
        }}
      >
        <ExclamationTriangleIcon className="h-4 w-4 flex-shrink-0" />
        <span style={{ flex: 1 }}>
          {children}
        </span>
      </div>
    </Box>
  )
}
