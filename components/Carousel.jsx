"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import Image from "next/image"

export default function Carousel() {
  
  const images = [
    {sm:"BannerMom.png", lg:"BannerMomLong.png"},
    {sm:"LFLBW.png" , lg:"LFLBWLong.png"},
    {sm:"123.png" , lg:"123Long.png"}
  ]
  
  const useInterval = (callback, delay) => {
    useEffect(() => {
      const id = setInterval(callback, delay)
      return () => clearInterval(id)
    }, [callback, delay])
  }
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [startX, setStartX] = useState(0)
  const carouselRef = useRef(null)

  const nextSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length)
  }, [])

  const prevSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length)
  }, [])

  useInterval(() => {
    if (!isDragging) {
      nextSlide()
    }
  }, 3000)

  const handleDragStart = (clientX) => {
    setIsDragging(true)
    setStartX(clientX)
  }

  const handleDragEnd = (clientX) => {
    setIsDragging(false)
    const diff = startX - clientX
    const threshold = 50 // minimum drag distance to trigger slide change

    if (diff > threshold) {
      nextSlide()
    } else if (diff < -threshold) {
      prevSlide()
    }
  }

  const handleTouchStart = (e) => {
    handleDragStart(e.touches[0].clientX)
  }

  const handleTouchEnd = (e) => {
    handleDragEnd(e.changedTouches[0].clientX)
  }

  const handleMouseDown = (e) => {
    handleDragStart(e.clientX)
  }

  const handleMouseUp = (e) => {
    if (isDragging) {
      handleDragEnd(e.clientX)
    }
  }

  const handleMouseLeave = (e) => {
    if (isDragging) {
      handleDragEnd(e.clientX)
    }
  }

  useEffect(() => {
    const handleMouseUpOutside = (e) => {
      if (isDragging) {
        handleDragEnd(e.clientX)
      }
    }

    document.addEventListener("mouseup", handleMouseUpOutside)
    return () => {
      document.removeEventListener("mouseup", handleMouseUpOutside)
    }
  }, [isDragging])

  return (
    <>
    <div
      ref={carouselRef}
      className="relative cursor-grab active:cursor-grabbing select-none h-[300] sm:h-[450px] 2xl:h-[550px] overflow-hidden"
      style={{width: '100vw'}}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseLeave}
    >
      {images.map((gradient, index) => (
        <div key={index} className={`transition-opacity duration-1000 ease-in-out ${
            index === currentIndex ? "opacity-100" : "opacity-0"}
          w-full h-full absolute top-0 left-0k`}
          style={{ 
            // backgroundImage: `url(/${gradient.lg})`, 
            // backgroundPosition: 'center', 
            // backgroundSize: 'cover', 
            // backgroundRepeat: 'no-repeat', 
            // backdropFilter: 'blur(10px)', 
          }}
          >
        <div
          className={`transition-opacity duration-1000 ease-in-out ${
            index === currentIndex ? "opacity-100" : "opacity-0"
          } w-full h-full absolute top-0 left-0 lg:hidden`}
          style={{ backgroundImage: `url(/${gradient.sm})`, backgroundPosition: 'center', backgroundSize: 'contain', backgroundRepeat: 'no-repeat' }}
        />
        <div
          className={`transition-opacity duration-1000 ease-in-out ${
            index === currentIndex ? "opacity-100" : "opacity-0"
          } w-full h-full absolute top-0 left-0 hidden lg:block`}
          style={{ backgroundImage: `url(/${gradient.lg})`, backgroundPosition: 'center', backgroundSize: 'cover', backgroundRepeat: 'no-repeat'}}
        />
        </div>
      ))}
    </div>
    </>
  )
}

