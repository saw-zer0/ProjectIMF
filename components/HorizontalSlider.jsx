'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import Image from 'next/image'

const certifications = [
  { id: 1, name: 'BIS', color: 'bg-pink-200', logo: '/bis.jpg' },
  { id: 2, name: 'HACCP', color: 'bg-blue-200', logo: '/haccp.png' },
  { id: 3, name: 'WHO/GMP', color: 'bg-green-200', logo: '/gmp.png' },
  { id: 4, name: 'ISO 9001', color: 'bg-yellow-200', logo: '/iso.png' },
  { id: 5, name: 'FSSAI', color: 'bg-purple-200', logo: '/fssai.webp' },
  { id: 6, name: 'GON (Government of Nepal)', color: 'bg-orange-200', logo: '/GON_logo.png' },
]

export default function CertificationSlider() {
  const sliderRef = useRef(null)
  const sliderContentRef = useRef(null)

  useEffect(() => {
    const slider = sliderRef.current
    const sliderContent = sliderContentRef.current
    if (!slider || !sliderContent) return

    // Clone the slider content for seamless looping
    const clone = sliderContent.cloneNode(true)
    slider.appendChild(clone)

    // Set up GSAP animation
    const totalWidth = sliderContent.offsetWidth
    const duration = totalWidth / 50 // Adjust speed here

    gsap.to(slider.children, {
      x: -totalWidth,
      duration: duration,
      ease: 'none',
      repeat: -1,
      onRepeat: () => {
        gsap.set(slider.children, { x: 0 })
      }
    })

    // Pause animation on hover
    const pauseAnimation = () => gsap.to(slider.children, { paused: true })
    const resumeAnimation = () => gsap.to(slider.children, { paused: false })

    slider.addEventListener('mouseenter', pauseAnimation)
    slider.addEventListener('mouseleave', resumeAnimation)

    return () => {
      slider.removeEventListener('mouseenter', pauseAnimation)
      slider.removeEventListener('mouseleave', resumeAnimation)
      gsap.killTweensOf(slider.children)
    }
  }, [])

  return (
    <div className="relative max-w-full mx-auto p-4 ">
      <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">Certifications</h2>
      <p className="text-center text-lg sm:text-xl text-gray-600 mb-6">
              IMF life sciences manufacturing facility is a certified company with the following certifications.
            </p>
      <div ref={sliderRef} className="flex overflow-hidden">
        <div ref={sliderContentRef} className="flex space-x-4 me-4">
          {certifications.map((cert) => (
            <div
              key={cert.id}
              className={`flex-shrink-0 ${cert.color} rounded-xl p-4 w-48 h-48 flex flex-col items-center justify-center shadow-md transition-transform hover:scale-105`}
            >
              <Image
                src={cert.logo}
                alt={`${cert.name} logo`}
                width={130}
                height={10}
                className="mb-2 "
              />
              <span className="text-gray-800 font-semibold text-center">
                {cert.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

