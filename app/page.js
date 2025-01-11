import Image from 'next/image'
import { Button } from "@/components/ui/button"
import { Heart, Star, Shield, Truck } from 'lucide-react'

import TestimonialCard from '@/components/TestimonialCard'
import AnimatedContent from '@/components/AnimatedContent'
import ProductCarousel from '@/components/ProductCarousel'
import BackgroundBlobs from '@/components/BackgroundBlobs'
import Wave2 from '@/components/Wave2'
import Wave3 from '@/components/Wave3'
import Wave4 from '@/components/Wave4'
import Link from 'next/link'
import AboutUs from '@/components/AboutSection'

export default function Home() {
  return (
    <div className="min-h-screen bg-[#fff6f6]">


      <AnimatedContent>
        <main className="mx-auto relative">
          <div className="bg-baby-pink animate-none">
          <section className="hero pt-12 overflow-hidden md:px-12 flex justify-center relative"
            style={{
              mask: `url('/HeroWave.svg') bottom/contain no-repeat, linear-gradient(#000 0 0)`,
              maskComposite: 'exclude',
              marginBottom: '-1px',
            }}
          >
            <Image
              src="/milk_splash_bottom.png"
              alt="Happy baby with our formula"
              width={600}
              height={400}
              className="milk-splash-bottom bottom-5 md:-bottom-6 xl:bottom-10"
              /> 
            <div className=" container md:w-2/3 text-left mb-8 md:mb-0 px-2 md:ps-12">
              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-[#3d3d3d] leading-10 mb-4"><span className=' rounded-xl p-2 bg-[#f875aa] text-[#aedefc]'>Nurturing</span> Your Baby </h1>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#3d3d3d] leading-10 mb-4">with Love</h1>
            <Link href="/products">
              
              <Button className="bg-[#f875aa] hover:bg-[#e6648e] text-white">Shop Now</Button>
              </Link>
            </div>
            <div className="product ">
              <div className='tin-can' style={{
                background: `url('/imf_wrapper.png') var(--left) 0, url('/tin_can.png')`,
                backgroundSize: 'auto 100%',
                backgroundBlendMode: 'multiply',
                maskImage: `url('/tin_can.png')`,
                maskSize: 'auto 100%',
              }}>
                </div>
            </div>
          </section>

          <section className=" about-us text-white  px-12 md:px-24">

            <AboutUs />
            {/* <BackgroundBlobs /> */}
          </section>
          </div>

          <section className="products bg-[#fff6f6]">
          <Wave3/>
          <div className='-mt-18'>
            <h2 className="relative text-2xl sm:text-3xl font-bold text-center text-[#f875aa] z-30">Our Products</h2>
            <ProductCarousel />
            <Link href="/products">
            <Button variant="outline" className="block mx-auto mt-24 bg-gradient-to-r from-[#f875aa] to-[#aedefc] text-white hover:from-[#e6648e] hover:to-[#9cc7e5]" >
              View More ...</Button>
            </Link>
            </div>
          </section>
          <div className='-mt-12'>
            <Wave4/>
          <section className="relative md:px-24 features pb-12 md:pb-24 bg-[#ffdfdf] rounded-lg z-20">
            <h2 className="text-2xl sm:text-3xl font-bold text-center text-[#f875aa] pt-4 -mt-2 mb-8">Why Choose Our Formula?</h2>
            <div className=" grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: Heart, title: "Customer Centric Approach", description: "Crafted with care for your baby's needs", color: "#16C47F"},
                { icon: Star, title: "Commitment to Quality", description: "Using only the finest ingredients", color: "#4CC9FE" },
                { icon: Shield, title: "Trusted By Parents", description: "Rigorously tested for your peace of mind", color: "#8B5DFF" },
                { icon: Truck, title: "Regulatory Compliance", description: "Right to your doorstep when you need it", color: "#fa4c6e" }
              ].map((feature, index) => (
                <div key={index} className={`mx-auto max-w-52 feature-item flex flex-col items-center text-center p-4 rounded-xl shadow-lg text-gray-700`}
                style={{ background: `linear-gradient(45deg, ${feature.color}, ${feature.color}44)` }}>
                  <feature.icon className={`w-12 h-12  mb-4`} />
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm sm:text-base text-gray-800">{feature.description}</p>
                </div>
              ))}
            </div>
          </section>
          </div>
              <Wave2/>
              


          <section className=" testimonials px-12 md:px-24 py-12 bg-baby-blue rounded-b-lg mb-12">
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
            <Link href="/products">
            <Button className="w-auto bg-[#f875aa] hover:bg-[#e6648e] text-white text-lg px-8 py-3">Shop Now</Button>
            </Link>
          </section>
        </main>
      </AnimatedContent>

    </div>
  )
}

