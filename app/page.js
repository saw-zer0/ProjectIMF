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
import HeroWave from '@/components/HeroWave'
import Carousel from '@/components/Carousel'
import TestimonialSection from '@/components/TestimonialCard'
import StickyContactBubble from '@/components/StickyContactBubble'
import Footer from '@/components/Footer'



export default function Home() {
  return (
    <>
    <div className="min-h-screen bg-baby-pink overflow-hidden">


      <AnimatedContent>
        <main className="mx-auto relative ">
          <div className="animate-none">
          <section className=" hero border-hidden flex justify-start relative lg:h-[85vh] "
            style={{
              background: `url('/baby_crawl.jpg') center/cover no-repeat, linear-gradient(90deg,rgba(255, 255, 255, 0) 0%,rgba(96, 165, 250, 0.48) 60%, #60a5faa9 100%)`,
              backgroundBlendMode: 'multiply',
              mask: `url('/HeroWave.svg') bottom/cover no-repeat, linear-gradient(#000 0 0)`,
              maskComposite: 'exclude',
              borderBottom: '0px solid #000',
            }}
            >
              {/* <div className="absolute top-0 left-0 w-full h-full "
              style={{
                width: '100%',
                height: '100%',
                background: `url('/baby_crawl.svg') center/cover no-repeat`,
                zIndex: 100,
              }}
              /> */}
              <Image
              src="/milk_fall.png"
              alt="Happy baby with our formula"
              width={800}
              height={400}
              className="milk-splash-bottom absolute top-10 z-1 r md:-top-0 hidden md:block"
              /> 
            <div className="relative md:w-2/3 text-left pt-12 mb-8 md:mb-0  ps-8 md:ps-12 z-3">
              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-[#3d3d3d] leading-10 mb-4"><span className=' rounded-xl p-2 bg-[#f875aa] text-[#aedefc]'>Nurturing</span> Your Baby </h1>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#3d3d3d] leading-10 mb-4">with Love</h1>
            <Link href="/products">
              
              <Button className="bg-[#f875aa] hover:bg-[#e6648e] text-white">Shop Now</Button>
              </Link>
            </div>
            <div className="product hidden md:block">
              <div className='tin-can' style={{
                background: `url('/imf_wrapper.png') var(--left) 0, url('/tin_can.png')`,
                backgroundSize: 'auto 100%',
                backgroundBlendMode: 'multiply',
                maskImage: `url('/tin_can.png')`,
                maskSize: 'auto 100%',
              }}>
                </div>
            </div>
            <div className="absolute bottom-0 left-0 w-full h-6  bg-[#ffffff] z-[100]"/>
          </section>

          <section className="relative text-white  md:px-12 lg:px-24 -mt-1 bg-baby-pink z-50">
            <AboutUs />
          </section>
          </div>

          <section className=" relative features ">
            <Carousel/>  
          </section>

          <section className="products bg-gradient-to-b from-[ffdfdf] to-indigo-400">
          <div className='mt-12 relative'>
            <h2 className=" relative londrina-shadow-regular text-3xl font-bold text-center text-[#f875aa]">Our Products</h2>
            <div className="h-2 w-20 mx-auto rounded-full bg-gradient-to-r from-pink-300 to-blue-300 my-2  "></div>
            <div className="text-center text-gray-700 text-lg sm:text-xl mb-8">Looking for the IMF branded formula most like the one you may be using today?"

</div>
            <Link href="/products">
            <Button variant="outline" className="block mx-auto bg-gradient-to-r from-[#f875aa] to-[#aedefc] text-white hover:from-[#e6648e] hover:to-[#9cc7e5] " >
              View More ...</Button>
            </Link>
            <ProductCarousel />
            
            </div>
          </section>
          <div className='-mt-48'>
            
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
              
          <section className="cta text-center bg-gradient-to-b from-[#ffdfdf] from-3%  via-[#ffffff] via-80% to-[#ffdfdf]">
              <h2 className=" londrina-shadow-regular text-3xl font-bold text-[#f875aa] mb-4">You Can Find Us At</h2>
              <div className="h-2 w-20 mx-auto rounded-full bg-gradient-to-r from-pink-300 to-blue-300 mb-4 mt-8 "></div>
              
              <Image
              src="/map.png"
              alt="Our Location"
              width={800}
              height={500}
              className="mx-auto"
              />
          </section>

          <section className="relative testimonials px-12 md:px-24 py-12 rounded-b-lg mb-12  bg-gradient-to-b from-[#ffdfdf] from-1% to-[#60a5fa]">
          <div className='absolute top-0 left-0 w-full h-full  bg-[#ffdfdf]'
            style={{
                mask: `url('/Wave2.svg') top/cover no-repeat`,
                
            }}
            />
          <div className='absolute top-0 left-0 w-full h-full  bg-[#ffffff]'
            style={{
                mask: `url('/testimonial_mask2.svg') bottom/cover no-repeat`,
                
            }}
            />
            <h2 className="londrina-shadow-regular relative text-2xl sm:text-3xl md:text-4xl font-bold text-center  mb-8 z-50 text-[#f875aa] ">See What Others Say</h2>
            <div className="relative h-2 w-20 mx-auto rounded-full bg-gradient-to-r from-pink-300 to-blue-300 mb-4 mt-8 z-50"></div>

              <TestimonialSection/>
          </section>

          <section className="cta py-12 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#f875aa] mb-4">Ready to give our formula a try?</h2>
            <p className="text-lg sm:text-xl text-gray-600 mb-6">Start your baby's journey with our gentle, nurturing formula.</p>
          </section>
        </main>
        <StickyContactBubble/>
      </AnimatedContent>

    </div>
    </>
  )
}

