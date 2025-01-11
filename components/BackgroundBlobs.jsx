"use client"

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export default function BackgroundBlobs() {
  const blob1Ref = useRef(null)
  const blob2Ref = useRef(null)
  const blob3Ref = useRef(null)
  const blob4Ref = useRef(null)

  useEffect(() => {
    const blobs = [blob1Ref.current, blob2Ref.current, blob3Ref.current, blob4Ref.current]

    blobs.forEach((blob) => {
      if (blob) {
        gsap.to(blob, {
          x: gsap.utils.random(-50, 50),
          y: gsap.utils.random(-50, 50),
          duration: gsap.utils.random(15, 25),
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        })
      }
    })
  }, [])

  return (
    <div className="absolute inset-0 overflow-hidden -z-10">
      <div ref={blob1Ref} className="absolute top-1/4 left-1/4 w-48 h-48">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <path fill="#f875aa" d="M41.9,-65.3C54.4,-56.7,64.5,-44.6,71.1,-30.5C77.7,-16.4,80.8,-0.3,78.1,14.6C75.4,29.5,66.9,43.3,55.5,54.1C44.1,64.9,29.8,72.8,14.2,76.6C-1.4,80.4,-18.2,80.1,-33.4,74.3C-48.6,68.5,-62.2,57.2,-70.2,43.2C-78.2,29.2,-80.6,12.5,-78.6,-3.3C-76.6,-19.1,-70.2,-34,-60.4,-45.7C-50.6,-57.4,-37.3,-65.9,-23.5,-70.9C-9.7,-75.9,4.6,-77.4,18.4,-74.8C32.2,-72.2,45.5,-65.5,41.9,-65.3Z" transform="translate(100 100)" />
        </svg>
      </div>
      <div ref={blob2Ref} className="absolute top-1/3 right-1/4 w-40 h-40">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <path fill="#60a5fa" d="M37.9,-57.2C50.9,-51.2,64.6,-43.7,70.9,-32.1C77.2,-20.4,76.1,-4.6,73.6,11.1C71.1,26.8,67.1,42.4,57.4,53.8C47.7,65.2,32.3,72.3,16.3,75.7C0.3,79.1,-16.2,78.8,-31.5,73.5C-46.8,68.2,-60.9,58,-69.7,44.4C-78.5,30.8,-82,13.7,-79.4,-1.5C-76.8,-16.8,-68.1,-30.2,-57.3,-39.9C-46.5,-49.5,-33.6,-55.4,-21.1,-61.5C-8.6,-67.7,3.5,-74.1,15.3,-72.1C27.2,-70.1,38.8,-59.7,37.9,-57.2Z" transform="translate(100 100)" />
        </svg>
      </div>
      <div ref={blob3Ref} className="absolute bottom-1/4 left-1/3 w-56 h-56">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <path fill="#f875aa" d="M44.1,-76.8C55.6,-69.4,62.3,-54.6,68.6,-40.4C74.9,-26.2,80.8,-13.1,81.2,0.2C81.5,13.5,76.3,27,68.4,38.6C60.5,50.2,49.9,59.9,37.7,65.8C25.4,71.7,11.4,73.8,-2.4,77.6C-16.2,81.4,-32.4,86.9,-45.3,82.5C-58.2,78.1,-67.8,63.8,-74.9,48.8C-81.9,33.8,-86.4,16.9,-87,0C-87.6,-16.9,-84.2,-33.8,-75.6,-47.2C-67,-60.6,-53.2,-70.5,-38.9,-76.3C-24.6,-82.1,-9.8,-83.8,3.6,-89.4C17,-95,34,-90.5,44.1,-76.8Z" transform="translate(100 100)" />
        </svg>
      </div>
      <div ref={blob4Ref} className="absolute bottom-1/4 right-1/3 w-72 h-72 bg-[#f875aa] rounded-full mix-blend-multiply filter blur-xl opacity-70"></div>
    </div>
  )
}

