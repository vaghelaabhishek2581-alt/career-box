import { Product } from '@/types/business';
import { NextResponse } from 'next/server';

const mockProducts: Product[] = [
    {
      id: "1",
      name: "Dell Desktop | 8gb | 512 gb",
      description: "Refurbished - Used like New",
      category: "Computers",
      condition: "Refurbished",
      price: {
        current: 120,
        original: 150
      },
      image: "",
      inStock: true,
      specifications: {
        "RAM": "8GB",
        "Storage": "512GB SSD",
        "Processor": "Intel Core i5",
        "OS": "Windows 10"
      },
      warranty: "6 months",
      seller: {
        name: "Tech Solutions",
        rating: 4.5,
        verified: true
      }
    },
    {
      id: "2",
      name: "HP Laptop | 16gb | 1TB",
      description: "Brand New - Latest Model",
      category: "Computers",
      condition: "New",
      price: {
        current: 899,
        original: 999
      },
      image: "",
      inStock: true,
      specifications: {
        "RAM": "16GB",
        "Storage": "1TB SSD",
        "Processor": "Intel Core i7",
        "OS": "Windows 11"
      },
      warranty: "2 years",
      seller: {
        name: "Tech Solutions",
        rating: 4.5,
        verified: true
      }
    },
    {
      id: "3",
      name: "HP Laptop | 16gb | 1TB",
      description: "Brand New - Latest Model",
      category: "Computers",
      condition: "New",
      price: {
        current: 899,
        original: 999
      },
      image: "",
      inStock: true,
      specifications: {
        "RAM": "16GB",
        "Storage": "1TB SSD",
        "Processor": "Intel Core i7",
        "OS": "Windows 11"
      },
      warranty: "2 years",
      seller: {
        name: "Tech Solutions",
        rating: 4.5,
        verified: true
      }
    },
    {
      id: "4",
      name: "HP Laptop | 16gb | 1TB",
      description: "Brand New - Latest Model",
      category: "Computers",
      condition: "New",
      price: {
        current: 899,
        original: 999
      },
      image: "",
      inStock: true,
      specifications: {
        "RAM": "16GB",
        "Storage": "1TB SSD",
        "Processor": "Intel Core i7",
        "OS": "Windows 11"
      },
      warranty: "2 years",
      seller: {
        name: "Tech Solutions",
        rating: 4.5,
        verified: true
      }
    }
  ]

export async function GET() {
    return NextResponse.json(mockProducts);
}