"use client"

import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const products = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=400&fit=crop",
    title: "Aliquam congue nisl ele ac ligula convallis, luctus blandit augue.",
    originalPrice: "R$ 582,90",
    price: "R$ 238,41",
    installment: "5x de R$ 47,68 sem juros",
    discount: "15%",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=400&h=400&fit=crop",
    title: "Aliquam congue nisl ele ac ligula convallis, luctus blandit augue.",
    originalPrice: "R$ 582,90",
    price: "R$ 238,41",
    installment: "5x de R$ 47,68 sem juros",
    discount: "23%",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop",
    title: "Aliquam congue nisl ele ac ligula convallis, luctus blandit augue.",
    originalPrice: "R$ 582,90",
    price: "R$ 238,41",
    installment: "5x de R$ 47,68 sem juros",
    discount: null,
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop",
    title: "Aliquam congue nisl ele ac ligula convallis, luctus blandit augue.",
    originalPrice: "R$ 582,90",
    price: "R$ 238,41",
    installment: "5x de R$ 47,68 sem juros",
    discount: "9%",
  },
]

export function ProductsSection() {
  return (
    <section className="py-12 px-6 lg:px-12">
      {/* Title */}
      <div className="flex justify-end mb-8">
        <div className="text-right">
          <h2 className="text-2xl lg:text-3xl font-bold text-[#333] mb-2">
            Oportunidades para economizar
          </h2>
          <div className="w-48 h-1 bg-[#5a9a9a] ml-auto" />
        </div>
      </div>

      {/* Products Grid */}
      <div className="relative">
        {/* Left Arrow */}
        <button className="absolute left-0 top-1/2 -translate-y-1/2 z-10 text-[#5a9a9a] hover:text-[#4a8a8a] transition-colors">
          <ChevronLeft className="h-10 w-10" />
        </button>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-12">
          {products.map((product) => (
            <div key={product.id} className="group">
              {/* Product Image */}
              <div className="relative aspect-square mb-4 bg-[#f8f8f8] overflow-hidden">
                {product.discount && (
                  <div className="absolute top-4 left-4 z-10 w-12 h-12 rounded-full bg-[#7ec8c8] flex flex-col items-center justify-center text-white text-sm font-medium">
                    <span>{product.discount}</span>
                    <span className="text-xs">Off</span>
                  </div>
                )}
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Product Info */}
              <div className="space-y-2">
                <p className="text-[#333] text-sm leading-relaxed line-clamp-2">
                  {product.title}
                </p>
                <p className="text-[#999] text-sm line-through">
                  de {product.originalPrice}
                </p>
                <p className="text-[#333] text-xl font-bold">{product.price}</p>
                <p className="text-sm text-[#333]">
                  5x de <span className="text-[#5a9a9a]">R$ 47,68</span> sem juros
                </p>
                <Button className="w-full mt-4 bg-[#5a9a9a] hover:bg-[#4a8a8a] text-white font-medium py-3">
                  Adicionar ao carrinho
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Right Arrow */}
        <button className="absolute right-0 top-1/2 -translate-y-1/2 z-10 text-[#5a9a9a] hover:text-[#4a8a8a] transition-colors">
          <ChevronRight className="h-10 w-10" />
        </button>
      </div>
    </section>
  )
}
