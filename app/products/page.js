'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'

import { Button } from "@/components/ui/button"

import ProductCard from '@/components/ProductCard'
import FloatingImage from '@/components/FloatingImage'
import AnimatedContent from '@/components/AnimatedContent'
import HorizontalProductCard from '@/components/HorizontalProductCard'
import ProductCarousel from '@/components/ProductCarousel'
import TabbedInterface from '@/components/TabbedInterface'
import Footer from '@/components/Footer'

// gsap.registerPlugin(ScrollTrigger)

const products = [
  { name: "Stage 1 Formula", age: "0-6 months", price: "$24.99", image: "/placeholder.svg?height=300&width=300" },
  { name: "Stage 2 Formula", age: "6-12 months", price: "$26.99", image: "/placeholder.svg?height=300&width=300" },
  { name: "Stage 3 Formula", age: "1-3 years", price: "$28.99", image: "/placeholder.svg?height=300&width=300" },
]

export default function ProductPage() {
  const heroRef = useRef(null)

  return (
    <>
    <div className="min-h-screen bg-gradient-to-b from-[#fff6f6] to-[#ffffff] relative overflow-hidden">
      <AnimatedContent>
      <main className="container mx-auto md:px-4 py-8 relative z-10">
        <section ref={heroRef} className="banner text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-[#f875aa] mb-4">Our Products</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover our range of carefully crafted formulas, designed to support your baby's growth and development at every stage.
          </p>
        </section>
        <ProductCarousel className="md:min-h-[600px] h-[50vh]"/>

        <TabbedInterface />


      </main>

      {/* <FloatingImage src="/placeholder.svg?height=50&width=50" alt="Baby bottle" className="top-1/4 left-10" />
      <FloatingImage src="/placeholder.svg?height=50&width=50" alt="Rattle" className="top-1/3 right-10" />
      <FloatingImage src="/placeholder.svg?height=50&width=50" alt="Pacifier" className="bottom-1/4 left-20" /> */}
      </AnimatedContent>
    </div>
    </>
  )
}

