"use client"

import Image from 'next/image'
import { Button } from "@/components/ui/button"
import BackgroundBlobs from '@/components/BackgroundBlobs'
import FloatingImage from './FloatingImage'
import Link from 'next/link'

export default function AboutUs() {
  return (
    <div className='relative'>
    <BackgroundBlobs />
    <div className=" max-w-screen-xl relative container mx-auto  lg:mt-0 px-4 py-4 overflow-hidden	 backdrop-blur-lg">
      <h2 className="londrina-shadow-regular text-center text-3xl font-bold  text-[#f875aa] mt-4">About IMF</h2>
      <div className="h-2 w-20 mx-auto rounded-full bg-gradient-to-r from-pink-300 to-blue-300 mb-4 mt-8 "></div>

      <div className="flex flex-col md:flex-row items-center gap-8 relative z-10 ">
        <div className="relative h-min"
          
        >
              {/* <Image
                src="/aboutImage2.jpg"
                alt="About Us"
                width={900}
                height={900}
                className="-mt-8"
                style={{
                  mask: `url('/about_blob.svg')`,
                  maskSize: 'contain',
                  maskRepeat: 'no-repeat'
                }}
              /> */}
              <Image
                src="/aboutImage2.png"
                alt="About Us"
                width={400}
                height={400}
                className="-mt-8"
                
              />
          
        </div>
        <div className="w-full md:w-1/2 py-8 md:py-24">
          <p className="text-gray-800 font-medium mb-6 ">
            We are a passionate team dedicated to creating innovative solutions that make a difference. 
            Our mission is to empower businesses and individuals with cutting-edge technology and 
            exceptional service. With years of experience and a commitment to excellence, we strive 
            to exceed expectations and deliver results that matter.
          </p>
          <Link href="/about">
          <Button className="w-auto bg-[#f875aa] hover:bg-[#e6648e] text-white text-lg px-8 py-3">Learn More</Button>
          </Link>
        </div>
      </div>
    </div>
    <FloatingImage src="/HeroImg1" alt="Baby bottle" />
    
    </div>
  )
}

