"use client";
import React, { useState, useEffect, useRef } from "react"
import Image from 'next/image'
import Link from 'next/link'
import {Button} from '@/components/ui/button'
import { gsap } from "gsap"

const carouselData = [
  {
    rightImage: "/IMF_3.png",
  },
  {
    rightImage: "/IMF_6.png",
  },
  {
    rightImage: "/IMF_2.png",
  }

]

export default function Carousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const carouselRef = useRef(null)

  const rightImageRef = useRef(null)

  const animateCarousel = () => {
    if (carouselRef.current && rightImageRef.current) {


      gsap.to(rightImageRef.current, {
        opacity: 0,
        x: 20,
        duration: 0.7,
          onComplete: () => {
          setCurrentIndex((prevIndex) => (prevIndex + 1) % carouselData.length)
        },
      })
    }
  }

  useEffect(() => {
    if (rightImageRef.current) {


      gsap.to(rightImageRef.current, {
        opacity: 1,
        x: 0,
        duration: 0.7,
      })
    }
  }, [currentIndex]) // Removed unnecessary currentIndex dependency

  useEffect(() => {
    const interval = setInterval(() => {
      animateCarousel()
    }, 5000) // Change slide every 5 seconds

    return () => clearInterval(interval)
  }, [])

  return (
    <>
        <div className="absolute inset-0 h-full w-full lg:w-2/3 xl:m-auto">
        <img
          src={"/About_img.png"}
          alt="Left image"
          className="relative h-full left-0 object-cover lg:object-contain "
          
        />
        <div className="absolute inset-0 h-full w-[100%] "

         />
        </div>

    <div ref={carouselRef} className="relative w-full container mx-auto h-full ">
      <div className="absolute inset-0 flex items-center justify-between">
        <div className="text-center w-1/2 lg:w-2/3 px-4">
        <div className="relative w-full lg:w-2/3 text-left pt-20 mb-8 md:mb-0 ps-2 md:ps-12 z-3">
              <h1 className="text-2xl sm:text-3xl lg:text-3xl xl:4xl font-bold text-[#1e1e1e] leading-10 mb-4"><span className=' rounded-xl p-[6px] bg-[#f875aa] text-[#fdfdfd] '>Nurturing</span> Your Baby <br className="hidden lg:block"/> with Love</h1>
            <Link href="/products">
              <Button className="bg-[#f875aa] hover:bg-[#e6648e] text-white">Learn More</Button>
            </Link>
        </div>
        </div>
        <div className="w-1/2 h-full flex items-center justify-center md:bg-[url('/milk_fall.png')] bg-contain bg-no-repeat ">
          <img
            ref={rightImageRef}
            src={carouselData[currentIndex].rightImage || "/placeholder.svg"}
            alt="Right image"
            className="w-1/2 lg:w-2/3 lg:max-w-60 xl:max-w-72  h-full object-contain hidden end-0 md:block"
          />
        </div>
      </div>
    </div>


    </>
  )
}

