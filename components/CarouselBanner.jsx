'use client'

import React, { useState, useEffect } from 'react'
import { FeaturedProductBanner } from './FeaturedProductBanner'
import { ProductCollectionBanner } from './ProductCollectionBanner'
import { SpecialOfferBanner } from './SpecialOfferBanner'
import { WavyBorder } from './WavyBorder'

const banners = [
  { component: FeaturedProductBanner, props: { title: "New Arrival", product: "Ultra Comfort Headphones" } },
  { component: ProductCollectionBanner, props: { title: "NUTRITION FOR TWO" , description: "Everything you and your baby\nneed to trive during pregnancy & lactation", products: ["Sunglasses", "Beach Towel", "Flip Flops"] } },
  { component: SpecialOfferBanner, props: { title: "", discount: "20% OFF" } },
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

    return () => clearInterval(timer)
  }, [])

  const CurrentBanner = banners[currentBannerIndex].component
  const currentProps = banners[currentBannerIndex].props

  return (
    <div className="relative w-full h-96 overflow-hidden border-8 border-primary ">
      <div
        className={`absolute inset-0 transition-opacity duration-500 ${
          isTransitioning ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <CurrentBanner {...currentProps} />
      </div>
      <WavyBorder />
    </div>
  )
}

