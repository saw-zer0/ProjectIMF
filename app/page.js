import Image from 'next/image'
import { Button } from "@/components/ui/button"
import { Heart, Star, Shield, Truck } from 'lucide-react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ProductCard from '@/components/ProductCard'
import TestimonialCard from '@/components/TestimonialCard'
import AnimatedContent from '@/components/AnimatedContent'
import SquigglyBackground from '@/components/SquigglyBackground'
import ProductCarousel from '@/components/ProductCarousel'

export default function Home() {
  return (
    <div className="min-h-screen bg-[#fff6f6]">
      <SquigglyBackground />
      <Header />

      <AnimatedContent>
        <main className="container mx-auto">
          <section className="hero py-12 md:py-24">
            {/* <div className="md:w-1/2 mb-8 md:mb-0">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#f875aa] mb-4">Nurturing Your Baby with Love</h1>
              <p className="text-lg sm:text-xl text-gray-600 mb-6">Our gentle formula is designed to support your baby's growth and development with carefully selected ingredients.</p>
              <Button className="w-full sm:w-auto bg-[#f875aa] hover:bg-[#e6648e] text-white">Shop Now</Button>
            </div> */}
            <div className="product ">
              <div className='tin-can'>
                </div>
              {/* <Image
                src="/tin_can.png"
                alt="Happy baby with our formula"
                width={400}
                height={400}
                className=" tin-can"
              />

              <Image
                src="/imf_wrapper.png"
                alt="Happy baby with our formula"
                width={400}
                height={400}
                className="absolute "
              /> */}
            </div>
          </section>

          <section className="features py-12 bg-[#ffdfdf] rounded-lg shadow-lg mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-center text-[#f875aa] mb-8">Why Choose Our Formula?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: Heart, title: "Made with Love", description: "Crafted with care for your baby's needs" },
                { icon: Star, title: "Premium Quality", description: "Using only the finest ingredients" },
                { icon: Shield, title: "Safe & Trusted", description: "Rigorously tested for your peace of mind" },
                { icon: Truck, title: "Fast Delivery", description: "Right to your doorstep when you need it" }
              ].map((feature, index) => (
                <div key={index} className="feature-item flex flex-col items-center text-center">
                  <feature.icon className="w-12 h-12 text-[#aedefc] mb-4" />
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm sm:text-base text-gray-600">{feature.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="products py-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-center text-[#f875aa] mb-8">Our Products</h2>
            <ProductCarousel />
            <Button variant="outline" className="block m-auto bg-gradient-to-r from-[#f875aa] to-[#aedefc] text-white hover:from-[#e6648e] hover:to-[#9cc7e5]" >
              View More ...</Button>
          </section>

          <section className="testimonials py-12 bg-[#aedefc] rounded-lg mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-center text-white mb-8">See What Others Say</h2>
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
            <h2 className="text-2xl sm:text-3xl font-bold text-[#f875aa] mb-4">Ready to give our formula a try?</h2>
            <p className="text-lg sm:text-xl text-gray-600 mb-6">Start your baby's journey with our gentle, nurturing formula.</p>
            <Button className="w-full sm:w-auto bg-[#f875aa] hover:bg-[#e6648e] text-white text-lg px-8 py-3">Shop Now</Button>
          </section>
        </main>
      </AnimatedContent>

      <Footer />
    </div>
  )
}

