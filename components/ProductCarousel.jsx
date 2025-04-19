"use client"

import React, { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import Link from 'next/link'
import { Button } from '@/components/ui/button'


const products = [
  {
    id: 1,
    name: "IMF Premium LBW",
    image: "/IMF_1.png",
    color: "#007bb6"
  },
  {
    id: 2,
    name: "IMF Premium 3",
    image: "/IMF_2.png",
    color: "#c930b4"
  },
  {
    id: 3,
    name: "IMF Premium 1",
    image: "/IMF_3.png",
    color: "#139190"
  },
  {
    id: 4,
    name: "IMF Premium LF",
    image: "/IMF_4.png",
    color: "#eb8e4b"
  },
  {
    id: 5,
    name: "IMF Premium 1 200",
    image: "/IMF_5.png",
    color: "#31d9d9"
  },
  {
    id: 6,
    name: "IMF Premium 2",
    image: "/IMF_6.png",
    color: "#4b8c48"
  },
  {
    id: 7,
    name: "IMF MOM",
    image: "/IMF_mom.png",
    color: "#c71820"
  },
  {
    id: 8,
    name: "IMF Junior Chocolate",
    image: "/IMF_choco.png",
    color: "#241b19"
  },
  {
    id: 9,
    name: "IMF Junior Vanilla",
    image: "/IMF_vanilla.png",
    color: "#eaa919"
  },
  {
    id: 10,
    name: "IMF MCT Oil 100ml",
    image: "/Products/MCT_oil.png",
    color: "#652672"
  },
  {
    id: 11,
    name: "IMF SANMAX Vanilla",
    image: "/Products/SanMax.png",
    color: "#1c0d83"
  },
]

export default function ProductCarousel({className}) {
  const containerRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(4) // Start with middle item

  useEffect(() => {
    const container = containerRef.current
    const items = container.querySelectorAll('.carousel-item')
    
    function positionItems() {
      const spacing = window.innerWidth < 768 ? 100 : 200 // Adjust spacing for smaller screens
      const centerX = window.innerWidth / 1.5
      
      items.forEach((item, index) => {
        // Calculate position relative to active item
        let position = index - activeIndex
        
        // Calculate x position with equal spacing
        if (position < -5) {
          position += products.length
        }else if (position > 5) {
          position -= products.length
        }
        const x = position * spacing
        
        // Calculate z position for arc effect
        const z = Math.abs(position) * -200
        
        // Calculate rotation for arc effect
        const rotation = position * 11
        
        gsap.to(item, {
          x: x,
          z: z,
          rotationY: rotation,
          scale: index === activeIndex ? 1.2 : 0.8,
          opacity: index === activeIndex ? 1 : 0.7,
          duration: 0.8,
          ease: "power2.out",
          zIndex: 100 - Math.abs(position)
        })
      })
    }

    positionItems()

    // Auto-rotate every 3 seconds
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % products.length)
    }, 3000)

    // Cleanup
    return () => clearInterval(interval)
  }, [activeIndex])

  const handleClick = (index) => {
    setActiveIndex(index)
  }

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % products.length)
  }

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + products.length) % products.length)
  }

  return (
    <div className="container overflow-hidden mx-auto relative min-h-fit w-full   perspective-1000">
      <div className="absolute " />
      
      {/* Navigation Buttons */}
      <button
        onClick={handlePrev}
        className="absolute left-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white p-4 shadow-lg hover:bg-gray-100"
        aria-label="Previous product"
      >
        ←
      </button>
      <button
        onClick={handleNext}
        className="absolute right-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white p-4 shadow-lg hover:bg-gray-100"
        aria-label="Next product"
      >
        →
      </button>

      {/* Carousel Container */}
      <div 
        ref={containerRef}
        className={"relative min-h-[550px] h-[75vh] w-full preserve-3d"+" " + className}
        style={{ perspective: "1000px" }}
      >
        {products.map((product, index) => (
          <div
            key={product.id}
            className={`carousel-item absolute left-1/2 top-1/4 h-[220px] w-[150px] md:h-[300px] md:w-[220px] lg:h-[350px] lg:w-[250px] md:-translate-x-1/2 -translate-y-1/2 cursor-pointer transition-shadow duration-300 hover:shadow-2xl`}
            onClick={() => handleClick(index)}
            style={{ transform: `translateX(-50%)` }}
          >
            <div 
              className="relative h-full w-full rounded-lg shadow-lg"
              style={{
                background: `linear-gradient(45deg, ${product.color}, ${product.color}88)`,
                border: `2px solid ${product.color}`,
              }}
            >
              <div className="absolute inset-0 flex flex-col items-center justify-center p-2 md:p-4">
                <div className="mb-4 text-lg md:text-3xl font-bold text-white">
                  {product.name}
                </div>
                <div 
                  className="h-72 w-full rounded-lg bg-white/30 backdrop-blur-sm overflow-hidden p-4"
                  style={{
                    boxShadow: `0 0 20px ${product.color}44`
                  }}
                >
                  <img 
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-contain"
                  />
                  </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Indicators */}
      <div className="absolute -bottom-4 left-1/2  z-20 flex -translate-x-1/2 gap-2 ">
        {products.map((_, index) => (
          <button
            key={index}
            className={`h-3 w-3 rounded-full transition-all border-2 ${
              index === activeIndex ? 'bg-[#f875aa] w-6' : ' bg-[#aedefc] w-3'
            }`}
            onClick={() => handleClick(index)}
            aria-label={`Go to product ${index + 1}`}
          />
        ))}
      </div>
      
    </div>
  )
}

