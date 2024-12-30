'use client'

import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from "@/components/ui/button"
import { Heart, Star, Shield, Truck } from 'lucide-react'
import Header from '@/components/Header'
import ProductCard from '@/components/ProductCard'
import TestimonialCard from '@/components/TestimonialCard'

gsap.registerPlugin(ScrollTrigger)

export default function Home() {
  useGSAP(() => {
    gsap.from('.hero', {
      opacity: 0,
      y: 50,
      duration: 1,
      ease: 'power3.out'
    })

    gsap.from('.feature-item', {
      opacity: 0,
      y: 50,
      duration: 0.8,
      stagger: 0.2,
      scrollTrigger: {
        trigger: '.features',
        start: 'top 80%'
      }
    })

    gsap.from('.product-card', {
      opacity: 0,
      y: 50,
      duration: 0.8,
      stagger: 0.2,
      scrollTrigger: {
        trigger: '.products',
        start: 'top 80%'
      }
    })

    gsap.from('.testimonial-card', {
      opacity: 0,
      y: 50,
      duration: 0.8,
      stagger: 0.2,
      scrollTrigger: {
        trigger: '.testimonials',
        start: 'top 80%'
      }
    })

    gsap.from('.cta', {
      opacity: 0,
      y: 50,
      duration: 0.8,
      scrollTrigger: {
        trigger: '.cta',
        start: 'top 80%'
      }
    })
  })

  return (
    <div className="min-h-screen bg-[#fff6f6]">
      <Header />
      
      <main className="container mx-auto px-4">
        <section className="hero py-12 md:py-24 flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-8 md:mb-0">
            <h1 className="text-4xl md:text-5xl font-bold text-[#f875aa] mb-4">Nurturing Your Baby with Love</h1>
            <p className="text-xl text-gray-600 mb-6">Our gentle formula is designed to support your baby's growth and development with carefully selected ingredients.</p>
            <Button className="bg-[#f875aa] hover:bg-[#e6648e] text-white">Shop Now</Button>
          </div>
          <div className="md:w-1/2">
            <Image 
              src="/placeholder.svg?height=400&width=400" 
              alt="Happy baby with our formula" 
              width={400} 
              height={400} 
              className="rounded-full border-4 border-[#aedefc]"
            />
          </div>
        </section>

        <section className="features py-12 bg-[#ffdfdf] rounded-lg shadow-lg mb-12">
          <h2 className="text-3xl font-bold text-center text-[#f875aa] mb-8">Why Choose Our Formula?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Heart, title: "Made with Love", description: "Crafted with care for your baby's needs" },
              { icon: Star, title: "Premium Quality", description: "Using only the finest ingredients" },
              { icon: Shield, title: "Safe & Trusted", description: "Rigorously tested for your peace of mind" },
              { icon: Truck, title: "Fast Delivery", description: "Right to your doorstep when you need it" }
            ].map((feature, index) => (
              <div key={index} className="feature-item flex flex-col items-center text-center">
                <feature.icon className="w-12 h-12 text-[#aedefc] mb-4" />
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="products py-12">
          <h2 className="text-3xl font-bold text-center text-[#f875aa] mb-8">Our Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Stage 1 Formula", age: "0-6 months" },
              { name: "Stage 2 Formula", age: "6-12 months" },
              { name: "Stage 3 Formula", age: "1-3 years" }
            ].map((product, index) => (
              <ProductCard key={index} product={product} />
            ))}
          </div>
        </section>

        <section className="testimonials py-12 bg-[#aedefc] rounded-lg mb-12">
          <h2 className="text-3xl font-bold text-center text-white mb-8">What Parents Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: "Sarah M.", quote: "This formula has been a lifesaver for us. Our little one loves it!" },
              { name: "John D.", quote: "We've tried many formulas, but this is by far the best." },
              { name: "Emily L.", quote: "The peace of mind this formula gives us is priceless." }
            ].map((testimonial, index) => (
              <TestimonialCard key={index} testimonial={testimonial} />
            ))}
          </div>
        </section>

        <section className="cta py-12 text-center">
          <h2 className="text-3xl font-bold text-[#f875aa] mb-4">Ready to give our formula a try?</h2>
          <p className="text-xl text-gray-600 mb-6">Start your baby's journey with our gentle, nurturing formula.</p>
          <Button className="bg-[#f875aa] hover:bg-[#e6648e] text-white text-lg px-8 py-3">Shop Now</Button>
        </section>
      </main>

      <footer className="bg-[#aedefc] py-6 mt-12">
        <div className="container mx-auto px-4 text-center text-white">
          <p>&copy; 2023 Baby Formula Co. All rights reserved.</p>
          <div className="mt-2">
            <Link href="/privacy" className="hover:underline">Privacy Policy</Link>
            {' | '}
            <Link href="/terms" className="hover:underline">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}

