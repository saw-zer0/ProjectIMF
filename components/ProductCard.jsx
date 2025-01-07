'use client'

import { useState } from 'react'
import Image from 'next/image'

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import ProductDetailsDrawer from '@/components/ProductDetailsDrawer'

const textShadowStyle = { textShadow: '0 1px 2px rgba(0, 0, 0, 0.4)' };

export default function ProductCard({ product }) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)

  return (
    <>
      <Card className="overflow-hidden group transition-all duration-300 hover:shadow-lg" style={textShadowStyle}>
        <div className="relative h-full overflow-hidden">
          {/* Gradient background */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#60a5fa] to-[#f875aa]">
            <div className="absolute inset-0 bg-white/10 backdrop-blur-[2px]"></div>
          </div>
          
        {/* Content overlay */}
        <div className="relative z-10 h-full flex flex-col lg:flex-row">
          {/* Image placeholder (can be replaced with an actual image if needed) */}
          <div className="w-full lg:w-2/3 h-64 lg:h-auto">
            <Image
              src={product.image}
              alt="Happy baby with our formula"
              width={300}
              height={300}
            /> 
          </div> 
            {/* Text content */}
            <div className="w-full md:w-1/3 p-2 flex flex-col justify-end">
            <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-l from-black/60 via-black/10 to-transparent " />
            <div className="relative z-20 text-white">
              <h2 className="text-2xl font-bold mb-2">{product.name}</h2>
              <p className="text-sm mb-4">{product.description}</p>
              <div className="flex justify-between items-center">
                  <Button 
                    variant="secondary" 
                    className="bg-white text-black hover:bg-gray-200"
                    onClick={() => setIsDrawerOpen(true)}
                  >
                    View Details
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>
      <ProductDetailsDrawer 
        product={product} 
        isOpen={isDrawerOpen} 
        onClose={() => setIsDrawerOpen(false)} 
      />
    </>
  )
}

