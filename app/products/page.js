'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Button } from "@/components/ui/button"
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ProductCard from '@/components/ProductCard'
import FloatingImage from '@/components/FloatingImage'
// import SVGBackground from '@/components/SVGBackground'

gsap.registerPlugin(ScrollTrigger)

const products = [
  { name: "Stage 1 Formula", age: "0-6 months", price: "$24.99", image: "/placeholder.svg?height=300&width=300" },
  { name: "Stage 2 Formula", age: "6-12 months", price: "$26.99", image: "/placeholder.svg?height=300&width=300" },
  { name: "Stage 3 Formula", age: "1-3 years", price: "$28.99", image: "/placeholder.svg?height=300&width=300" },
]

export default function ProductPage() {
  const heroRef = useRef(null)
  const productsRef = useRef(null)

  useEffect(() => {
    const hero = heroRef.current
    const productCards = productsRef.current.querySelectorAll('.product-card')

    gsap.from(hero, {
      opacity: 0,
      y: 50,
      duration: 1,
      ease: 'power3.out'
    })

    gsap.from(productCards, {
      opacity: 0,
      y: 50,
      duration: 0.8,
      stagger: 0.2,
      scrollTrigger: {
        trigger: productsRef.current,
        start: 'top 80%'
      }
    })
  }, [])

  return (
    <div className="min-h-screen bg-[#fff6f6] relative overflow-hidden">
      <Header />

      <main className="container mx-auto px-4 py-8 relative z-10">
        <section ref={heroRef} className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-[#f875aa] mb-4">Our Products</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover our range of carefully crafted formulas, designed to support your baby's growth and development at every stage.
          </p>
        </section>

        <section ref={productsRef} className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {products.map((product, index) => (
            <ProductCard key={index} product={product} />
          ))}
        </section>

        <section className="text-center mb-16">
          <h2 className="text-3xl font-bold text-[#f875aa] mb-4">Why Choose BabyNurture?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="text-xl font-semibold text-[#f875aa] mb-2">Premium Ingredients</h3>
              <p className="text-gray-600">We use only the highest quality, carefully sourced ingredients in our formulas.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="text-xl font-semibold text-[#f875aa] mb-2">Scientifically Formulated</h3>
              <p className="text-gray-600">Our products are developed by experts to support optimal growth and development.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="text-xl font-semibold text-[#f875aa] mb-2">Trusted by Parents</h3>
              <p className="text-gray-600">Join thousands of satisfied parents who trust BabyNurture for their little ones.</p>
            </div>
          </div>
        </section>

        <section className="text-center">
          <h2 className="text-3xl font-bold text-[#f875aa] mb-4">Ready to get started?</h2>
          <p className="text-xl text-gray-600 mb-6">Choose the perfect formula for your baby's stage of development.</p>
          <Button className="bg-[#f875aa] hover:bg-[#e6648e] text-white text-lg px-8 py-3">
            Shop Now
          </Button>
        </section>
      </main>

      <FloatingImage src="/placeholder.svg?height=50&width=50" alt="Baby bottle" className="top-1/4 left-10" />
      <FloatingImage src="/placeholder.svg?height=50&width=50" alt="Rattle" className="top-1/3 right-10" />
      <FloatingImage src="/placeholder.svg?height=50&width=50" alt="Pacifier" className="bottom-1/4 left-20" />

      <Footer />
    </div>
  )
}

