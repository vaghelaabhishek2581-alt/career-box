import React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, CheckCircle2 } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { cn } from "@/lib/utils"
import * as DialogPrimitive from "@radix-ui/react-dialog"

export interface DialogWrapperProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description?: string
  subDescription?: string
  icon?: React.ReactNode
  children: React.ReactNode
  onSave?: () => void
  saveButtonText?: string
  saveButtonDisabled?: boolean
  className?: string
  variant?: 'default' | 'destructive' | 'success'
}

export function DialogWrapper({
  open, 
  onOpenChange, 
  title, 
  description,
  subDescription,
  children,
  onSave,
  saveButtonText = "Save",
  saveButtonDisabled = false,
  className = "",
  variant = 'default'
}: DialogWrapperProps) {
  // Color and style variants
  const variantStyles = {
    default: {
      headerBg: "from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800",
      iconColor: "text-blue-500",
      saveButtonBg: "from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
    },
    destructive: {
      headerBg: "from-red-50 to-pink-50 dark:from-red-900 dark:to-red-800",
      iconColor: "text-red-500",
      saveButtonBg: "from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700"
    },
    success: {
      headerBg: "from-green-50 to-teal-50 dark:from-green-900 dark:to-teal-800",
      iconColor: "text-green-500",
      saveButtonBg: "from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700"
    }
  }

  const currentVariant = variantStyles[variant]

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open && (
          <DialogContent 
            className={cn(`
              sm:max-w-[600px] 
              rounded-3xl 
              bg-white 
              dark:bg-gray-800 
              p-0 
              overflow-hidden 
              shadow-2xl 
              border 
              border-gray-200 
              dark:border-gray-700
              transform 
              transition-all 
              duration-300 
              ease-in-out
              ${className}
            `)}
          >
            <motion.div

              className="max-h-[90vh] overflow-y-auto"
            >
              {/* Header */}
              <div className={`
                p-6 
                bg-gradient-to-r 
                ${currentVariant.headerBg}
                border-b 
                border-gray-100 
                dark:border-gray-700
                flex 
                items-center 
                justify-between
              `}>
                <div>
                  <DialogHeader className="mb-1">
                    <DialogTitle className="flex items-center text-2xl font-bold text-gray-800 dark:text-white">
                      {title}
                    </DialogTitle>
                    {description && (
                      <DialogDescription className="text-gray-600 dark:text-gray-300 mt-1">
                        {description}
                      </DialogDescription>
                    )}
                    {subDescription && (
                      <div className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                        {subDescription}
                      </div>
                    )}
                  </DialogHeader>
                </div>
                <DialogPrimitive.Close 
                  className="
                    absolute 
                    right-4 
                    top-4 
                    text-gray-500 
                    hover:bg-gray-100 
                    dark:hover:bg-gray-700 
                    rounded-full 
                    transition-colors
                    focus:outline-none
                    focus:ring-2 
                    focus:ring-ring 
                    focus:ring-offset-2
                    p-1
                  "
                  type="button"
                >
                  <X className="w-6 h-6" />
                </DialogPrimitive.Close>
              </div>

              {/* Content */}
              <div className="p-6 space-y-6 bg-white dark:bg-gray-800">
                {children}
              </div>

              {/* Footer */}
              <div className="
                p-6 
                bg-gray-50 
                dark:bg-gray-900 
                border-t 
                border-gray-100 
                dark:border-gray-700 
                flex 
                justify-end 
                space-x-4
              ">
                {onSave && (
                  <button 
                    onClick={onSave}
                    disabled={saveButtonDisabled}
                    className={`
                      bg-gradient-to-r 
                      ${currentVariant.saveButtonBg}
                      text-white 
                      rounded-xl
                      shadow-xl
                      hover:shadow-2xl
                      transition-all
                      duration-300
                      ease-in-out
                      flex 
                      items-center 
                      justify-center
                      px-4 
                      py-2
                      space-x-2
                      ${saveButtonDisabled ? 'opacity-50 cursor-not-allowed' : ''}
                    `}
                  >
                    <CheckCircle2 className="w-5 h-5" />
                    <span className="text-sm font-medium">{saveButtonText}</span>
                  </button>
                )}
              </div>
            </motion.div>
          </DialogContent>
        )}
      </AnimatePresence>
    </Dialog>
  )
}
