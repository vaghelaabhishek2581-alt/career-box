import { useState } from "react"
import { ShoppingCart, Package, MinusCircle, PlusCircle } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { DialogWrapper } from "@/components/ui/dialog-wrapper"
import { useToast } from "@/hooks/use-toast"

interface AddToCartDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  productTitle: string
  productPrice: number
  productImage?: string
  onSave: (formData: any) => void
}

export default function AddToCartDialog({
  open,
  onOpenChange,
  productTitle,
  productPrice,
                                          onSave
}: AddToCartDialogProps) {
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [quantity, setQuantity] = useState(1)

  const handleSubmit = async () => {
    if (!isFormValid) {
      toast({
        title: "Invalid Quantity",
        description: "Please select a quantity between 1 and 100.",
        duration: 5000,
      })
      return
    }

    setIsSubmitting(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      onSave({ quantity })
    } catch (error) {
      toast({
        title: "Failed to Add to Cart",
        description: "There was an error adding the item to cart. Please try again.",
        duration: 5000,
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const isFormValid = quantity >= 1 && quantity <= 100

  const incrementQuantity = () => {
    if (quantity < 100) {
      setQuantity(q => q + 1)
    }
  }

  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity(q => q - 1)
    }
  }

  return (
    <DialogWrapper
      open={open}
      onOpenChange={onOpenChange}
      title="Add to Cart"
      description={productTitle}
      subDescription={`Price: ₹${productPrice.toFixed(2)}`}
      icon={<ShoppingCart className="text-emerald-500" />}
      onSave={handleSubmit}
      saveButtonText={isSubmitting ? "Adding to Cart..." : "Add to Cart"}
      saveButtonDisabled={!isFormValid || isSubmitting}
      variant="default"
      className="rounded-3xl overflow-hidden"
    >
      <div className="space-y-6">
        <div className="space-y-2">
          <Label className="flex items-center text-gray-700 dark:text-gray-300">
            <Package className="mr-2 w-4 h-4 text-emerald-500" />
            Quantity
          </Label>
          <div className="flex items-center space-x-4">
            <button
              onClick={decrementQuantity}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              type="button"
            >
              <MinusCircle className="w-5 h-5 text-emerald-500" />
            </button>
            <Input
            autoComplete="nope"
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, Math.min(100, parseInt(e.target.value) || 1)))}
              className="w-20 text-center rounded-xl border-2 border-emerald-100/50 dark:border-gray-700/50 focus:border-emerald-300 dark:focus:border-emerald-600"
              min={1}
              max={100}
            />
            <button
              onClick={incrementQuantity}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              type="button"
            >
              <PlusCircle className="w-5 h-5 text-emerald-500" />
            </button>
          </div>
        </div>

        <div className="mt-4 p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl">
          <div className="flex justify-between items-center text-sm font-medium">
            <span className="text-gray-600 dark:text-gray-400">Total Price:</span>
            <span className="text-emerald-600 dark:text-emerald-400">₹{(productPrice * quantity).toFixed(2)}</span>
          </div>
        </div>
      </div>
    </DialogWrapper>
  )
}
