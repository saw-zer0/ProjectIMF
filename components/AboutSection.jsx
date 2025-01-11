"use client"

import Image from 'next/image'
import { Button } from "@/components/ui/button"
import BackgroundBlobs from '@/components/BackgroundBlobs'

export default function AboutUs() {
  return (
    <section className="container max-w-screen-xl relative container mx-auto -mt-2 lg:mt-0 px-4 py-16 overflow-hidden">
      <BackgroundBlobs />
      <h2 className="londrina-shadow-regular text-center text-3xl font-bold  text-[#f875aa]">About IMF</h2>
      <div className="h-2 w-20 mx-auto rounded-full bg-gradient-to-r from-pink-300 to-blue-300 mb-4 mt-8 "></div>

      <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
        <div className="w-full md:w-1/2 relative">
          <svg className="w-full h-auto" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="blob-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{stopColor: '#f875aa'}} />
                <stop offset="100%" style={{stopColor: '#60a5fa'}} />
              </linearGradient>
            </defs>
            <mask id="mask0" mask-type="alpha">
              <path d="M190.312 36.4879C206.582 62.1187 201.309 102.826 182.328 134.186C163.346 165.547 
                130.807 187.559 100.226 186.353C69.6454 185.297 41.0228 161.023 21.7403 129.362C2.45775 
                97.8511 -7.48481 59.1033 6.67581 34.5279C20.9871 10.1032 59.7028 -0.149132 97.9666 
                0.00163737C136.23 0.303176 174.193 10.857 190.312 36.4879Z"/>
            </mask>
            <g mask="url(#mask0)">
              <path fill="url(#blob-gradient)" d="M190.312 36.4879C206.582 62.1187 201.309 102.826 182.328 134.186C163.346 
                165.547 130.807 187.559 100.226 186.353C69.6454 185.297 41.0228 161.023 21.7403 
                129.362C2.45775 97.8511 -7.48481 59.1033 6.67581 34.5279C20.9871 10.1032 59.7028 
                -0.149132 97.9666 0.00163737C136.23 0.303176 174.193 10.857 190.312 36.4879Z"/>
              <Image
                src="/about_img.jpg"
                alt="About Us"
                width={400}
                height={400}
                className="object-cover"
              />
            </g>
          </svg>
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

