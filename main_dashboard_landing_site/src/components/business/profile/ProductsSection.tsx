'use client'

import React, { useState } from 'react'
import { FaSearch, FaHeart, FaRegHeart, FaChevronDown, FaWhatsapp } from 'react-icons/fa'
import Image from 'next/image'
import MainHeader from '@/components/ui/main-title'

export interface Product {
  id: string
  name: string
  description: string
  category: string
  condition: 'New' | 'Refurbished' | 'Used'
  price: {
    current: number
    original?: number
  }
  image: string
  inStock: boolean
  specifications: {
    [key: string]: string
  }
  warranty?: string
  seller: {
    name: string
    rating: number
    verified: boolean
  }
}

interface ProductsSectionProps {
  products: Product[]
}

export default function ProductsSection({ products }: ProductsSectionProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedCondition, setSelectedCondition] = useState('')
  const [viewType, setViewType] = useState<'all' | 'saved'>('all')
  const [savedProducts, setSavedProducts] = useState<string[]>([])

  const categories = Array.from(new Set(products.map(product => product.category)))
  const conditions = ['New', 'Refurbished', 'Used']

  const toggleSaved = (productId: string) => {
    setSavedProducts(prev =>
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    )
  }

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = !selectedCategory || product.category === selectedCategory
    const matchesCondition = !selectedCondition || product.condition === selectedCondition
    const matchesSaved = viewType === 'all' || (viewType === 'saved' && savedProducts.includes(product.id))

    return matchesSearch && matchesCategory && matchesCondition && matchesSaved
  })

  return (
    <div className="space-y-6 bg-white rounded-2xl">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-lg font-semibold">{products.length} Products</span>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setViewType('all')}
            className={`px-6 py-2 rounded-xl transition-all border ${
              viewType === 'all'
                ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                : 'bg-white text-gray-900 border-gray-200 hover:bg-gray-50'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setViewType('saved')}
            className={`px-6 py-2 rounded-xl transition-all border ${
              viewType === 'saved'
                ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                : 'bg-white text-gray-900 border-gray-200 hover:bg-gray-50'
            }`}
          >
            Saved
          </button>
        </div>
      </div>

      {/* Search and Filter Section */}
      <div className="bg-white space-y-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
            autoComplete="nope"
              type="text"
              placeholder="Search products by name or description"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-4">
          <div className="relative min-w-[200px] flex-1">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full pl-4 pr-10 py-3 border border-gray-200 rounded-xl appearance-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            >
              <option value="">All Categories</option>
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
            <FaChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
          <div className="relative min-w-[200px] flex-1">
            <select
              value={selectedCondition}
              onChange={(e) => setSelectedCondition(e.target.value)}
              className="w-full pl-4 pr-10 py-3 border border-gray-200 rounded-xl appearance-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            >
              <option value="">All Conditions</option>
              {conditions.map(condition => (
                <option key={condition} value={condition}>{condition}</option>
              ))}
            </select>
            <FaChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((product) => (
          <div key={product.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
            {/* Product Image */}
            <div className="relative overflow-hidden">
              <img
                src={product.image || '/images/coverImg.jpg'}
                alt={product.name}
                className="object-cover"
              />
              <button
                onClick={() => toggleSaved(product.id)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white shadow-md hover:bg-gray-50"
              >
                {savedProducts.includes(product.id) ? (
                  <FaHeart className="w-5 h-5 text-red-500" />
                ) : (
                  <FaRegHeart className="w-5 h-5 text-gray-400" />
                )}
              </button>
            </div>

            {/* Product Details */}
            <div className="p-4 space-y-4">
              <div className="space-y-2">
                <MainHeader klass="cardHeading" title={product.name}></MainHeader>
                <p className="text-sm text-gray-600">{product.description}</p>
              </div>

              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-gray-900">
                  $ {product.price.current}
                </span>
                {product.price.original && (
                  <span className="text-sm text-gray-500 line-through">
                    $ {product.price.original}
                  </span>
                )}
              </div>

              <div className="flex items-center justify-between">
                <span className={`text-sm ${product.inStock ? 'text-green-600' : 'text-red-600'}`}>
                  {product.inStock ? 'In Stock' : 'Out of Stock'}
                </span>
                <span className="text-sm text-gray-600">{product.condition}</span>
              </div>

              <div className="flex gap-2">
                <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors shadow-sm hover:shadow-md">
                  Buy Now
                </button>
                <button className="px-4 py-2 text-green-600 bg-green-50 rounded-xl hover:bg-green-100 transition-colors border border-green-200">
                  <FaWhatsapp className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
} 