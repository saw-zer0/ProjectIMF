"use client"

import Image from 'next/image'
import { Button } from "@/components/ui/button"
import BackgroundBlobs from '@/components/BackgroundBlobs'

export default function AboutUs() {
  return (
    <section className="container max-w-screen-xl relative container mx-auto  lg:mt-0 px-4 overflow-hidden">
      <BackgroundBlobs />
      <h2 className="londrina-shadow-regular text-center text-3xl font-bold  text-[#f875aa] mt-4">About IMF</h2>
      <div className="h-2 w-20 mx-auto rounded-full bg-gradient-to-r from-pink-300 to-blue-300 mb-4 mt-8 "></div>

      <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
        <div className="relative overflow-hidden h-min"
          
        >
              <Image
                src="/about_img.jpg"
                alt="About Us"
                width={500}
                height={200}
                className=""
                style={{
                  mask: `url('/about_blob.svg')`,
                  // maskSize: 'cover',
                  maskRepeat: 'no-repeat',
                  overflow: 'hidden',
                }}
              />
          
        </div>
        <div className="w-full md:w-1/2">
          <p className="text-gray-700 mb-6">
            We are a passionate team dedicated to creating innovative solutions that make a difference. 
            Our mission is to empower businesses and individuals with cutting-edge technology and 
            exceptional service. With years of experience and a commitment to excellence, we strive 
            to exceed expectations and deliver results that matter.
          </p>
          <Button className="w-auto bg-[#f875aa] hover:bg-[#e6648e] text-white text-lg px-8 py-3">Learn More</Button>
        </div>
      </div>
    </section>
  )
}

