'use client'

import React, { useState, useEffect } from 'react'
import { FeaturedProductBanner } from './FeaturedProductBanner'
import { ProductCollectionBanner } from './ProductCollectionBanner'
import { SpecialOfferBanner } from './SpecialOfferBanner'
import { WavyBorder } from './WavyBorder'

const banners = [
  { component: FeaturedProductBanner, 
    props: { title: "New Arrival", 
    product: "Ultra Comfort Headphones" },
    background: "Background1.jpg"
  },
  { component: ProductCollectionBanner, 
    props: { title: "Summer Collection", 
    products: ["Sunglasses", "Beach Towel", "Flip Flops"] } ,
    background: "Background2.jpeg"

  },
  { component: SpecialOfferBanner, 
    props: { title: "Limited Time Offer", discount: "20% OFF" } ,
    background: "Background3.jpg"

  },
]

export function Carousel() {
  const [currentBannerIndex, setCurrentBannerIndex] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      setIsTransitioning(true)
      setTimeout(() => {
        setCurrentBannerIndex((prevIndex) => (prevIndex + 1) % banners.length)
        setIsTransitioning(false)
      }, 500) // Match this with the CSS transition duration
    }, 5000) // Change banner every 5 seconds

    return () => clearInterval(timer);
  }, [])

  const CurrentBanner = banners[currentBannerIndex].component
  const currentProps = banners[currentBannerIndex].props
  const currentBackground = banners[currentBannerIndex].background

  return (
    <>
            <div className='absolute botom-0 left-0 w-full h-full  '
            style={{
              backgroundImage: `url('/${currentBackground}')`,
              backgroundRepeat: 'no-repeat',
              backgroundSize: 'cover',
              mask: `url('/Wave3.svg') top/cover`,
              maskComposite: 'exclude',
              WebkitMaskComposite: 'subtract', // For WebKit browsers
              borderBottom: '0px solid #000',
            }}
            >
              
            </div>
    <div className="relative w-full h-[80vh] overflow-hidden ">
      <div
        className={`absolute inset-0 transition-opacity duration-500 ${
          isTransitioning ? 'opacity-0' : 'opacity-100'
        }`}>
        <CurrentBanner {...currentProps} />
      </div>
    </div>
    </>
  );
}

