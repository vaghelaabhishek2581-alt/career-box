"use client"
import React, { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Star, ShoppingCart, Bookmark } from "lucide-react"
import { ProductResult } from "@/types/search"
import { useInteraction } from "@/hooks/useInteraction"
import AddToCartDialog from "../dialog/AddToCartDialog"
import { useToast } from "@/hooks/use-toast"
interface ProductCardProps {
  product: ProductResult;
}
export function ProductCard({ product }: ProductCardProps) {
  const [isCartDialogOpen, setIsCartDialogOpen] = useState(false)
  const { toast } = useToast()
  const { isActive: isSaved, toggle: toggleSave } = useInteraction({
    type: "save",
    onToggle: async (newState) => {
      // TODO: Implement save functionality
    }
  })
  const handleCardClick = (e: React.MouseEvent) => {
    // Don't navigate if clicking a button
    if ((e.target as HTMLElement).closest('button')) {
      e.preventDefault()
      e.stopPropagation()
      return
    }
    // Only navigate if dialog is not open
    if (!isCartDialogOpen) {
      window.location.href = `/product/${product.id}`
    }
  }
  const handleAddToCartSuccess = (formData: any) => {
    toast({
      title: "Added to Cart!",
      description: `${formData.quantity} x ${product.name} has been added to your cart.`,
      duration: 5000,
    })
    setIsCartDialogOpen(false)
  }
  return (
    <div className="">
      <Card className="cardStyle p-[20px] group">
        <div className="flex gap-5">
          <div className="relative w-[120px] h-[120px] flex-shrink-0">
            <img
              src={product.image ? product.image : '/images/avatars/no-university.svg'}
              alt={product.name}
              className="w-full h-full object-contain bg-contain"
            />
            {product.featured && (
              <Badge
                className="absolute top-2 right-2 bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400 text-xs px-2 py-0.5 rounded-full"
              >
                Featured
              </Badge>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 onClick={handleCardClick} className="text-lg font-medium text-gray-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                  {product.name}
                </h3>
                <div className="flex items-center gap-2 mt-1">
                  <div className="flex items-center text-emerald-500 dark:text-emerald-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${i < product.rating ? "fill-current" : "fill-gray-200 dark:fill-gray-600"
                          }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    ({product.reviewCount} reviews)
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge
                  className="bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400 px-2 py-1 rounded-full"
                >
                  {product.category}
                </Badge>
                <Button
                  variant="ghost"
                  size="icon"
                  className={`h-8 w-8 ${isSaved ? 'text-emerald-600 dark:text-emerald-400' : 'text-gray-500 dark:text-gray-400'} hover:text-emerald-600 dark:hover:text-emerald-400`}
                  onClick={(e) => {
                    e.stopPropagation()
                    toggleSave().then()
                  }}
                >
                  <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
                </Button>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-6 mb-4">
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Price</p>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-medium text-emerald-600 dark:text-emerald-400">
                    ₹{product.price}
                  </span>
                  {product.originalPrice && (
                    <span className="text-sm text-gray-500 dark:text-gray-400 line-through">
                      ₹{product.originalPrice}
                    </span>
                  )}
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Brand</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{product.brand}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Stock</p>
                <Badge
                  className={`${product.inStock
                      ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400"
                      : "bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400"
                    } text-xs rounded-full`}
                >
                  {product.inStock ? "In Stock" : "Out of Stock"}
                </Badge>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  Free Delivery
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  className="rounded-full px-5 border-emerald-200 text-emerald-600 hover:bg-emerald-50 dark:border-emerald-800 dark:text-emerald-400 dark:hover:bg-emerald-900/20 transition-colors"
                  onClick={(e) => {
                    e.stopPropagation()
                    window.location.href = `/product/${product.id}`
                  }}
                >
                  View Details
                </Button>
                <Button
                  className="rounded-full px-5 bg-emerald-600 text-white hover:bg-emerald-700 dark:bg-emerald-600 dark:hover:bg-emerald-700 transition-colors"
                  onClick={(e) => {
                    e.stopPropagation()
                    setIsCartDialogOpen(true)
                  }}
                  disabled={!product.inStock}
                >
                  Add to Cart
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Card>
      <AddToCartDialog
        open={isCartDialogOpen}
        onOpenChange={setIsCartDialogOpen}
        productTitle={product.name}
        productPrice={product.price}
        productImage={product.image}
        onSave={handleAddToCartSuccess}
      />
    </div>
  )
}
