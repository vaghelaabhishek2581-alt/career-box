"use client"

import { useState } from "react"

interface UseInteractionProps {
  type: "save" | "follow" | "connect"
  initialState?: boolean
  onToggle?: (newState: boolean) => void | Promise<void>
}

export function useInteraction({ type, initialState = false, onToggle }: UseInteractionProps) {
  const [isActive, setIsActive] = useState(initialState)
  const [isLoading, setIsLoading] = useState(false)

  const toggle = async () => {
    try {
      setIsLoading(true)
      if (onToggle) {
        await onToggle(!isActive)
      }
      setIsActive(!isActive)
    } catch (error) {
      // console.error(`Error toggling ${type}:`, error)
    } finally {
      setIsLoading(false)
    }
  }

  return {
    isActive,
    isLoading,
    toggle
  }
}
