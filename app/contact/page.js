'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export default function ContactPage() {
  const spheresRef = useRef(null)

  useEffect(() => {
    if (!spheresRef.current) return

    const colors = ['#60a5fa', '#f875aa']
    const numSpheres = 20

    // Create and animate spheres
    for (let i = 0; i < numSpheres; i++) {
      const sphere = document.createElement('div')
      const size = gsap.utils.random(30, 100)
      
      gsap.set(sphere, {
        width: size,
        height: size,
        borderRadius: '50%',
        backgroundColor: gsap.utils.random(colors),
        position: 'absolute',
        x: gsap.utils.random(0, window.innerWidth),
        y: gsap.utils.random(0, window.innerHeight),
        opacity: gsap.utils.random(0.4, 0.7),
        filter: 'blur(8px)',
        boxShadow: '0 0 20px rgba(255, 255, 255, 0.5)',
      })

      spheresRef.current.appendChild(sphere)

      gsap.to(sphere, {
        x: `+=${gsap.utils.random(-200, 200)}`,
        y: `+=${gsap.utils.random(-200, 200)}`,
        scale: gsap.utils.random(0.5, 1.5),
        duration: gsap.utils.random(4, 8),
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
    }

    // Parallax effect on mouse move
    const handleMouseMove = (e) => {
      const mouseX = e.clientX / window.innerWidth
      const mouseY = e.clientY / window.innerHeight

      gsap.to(spheresRef.current.children, {
        x: `+=${(mouseX - 0.5) * 50}`,
        y: `+=${(mouseY - 0.5) * 50}`,
        duration: 1,
        ease: 'power2.out',
      })
    }

    window.addEventListener('mousemove', handleMouseMove)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      if (spheresRef.current) {
        spheresRef.current.innerHTML = ''
      }
    }
  }, [])

  return (
    <div className="min-h-screen w-full   ">
      <div className="min-h-screen w-full bg-gradient-to-br from-[#60a5fa] to-[#f875aa] absolute h-full overflow-hidden" >
      <div ref={spheresRef} className="absolute inset-0 mix-blend-screen" />
        </div>
      <div className="relative z-10 container mx-auto px-4 py-16 flex items-center justify-center min-h-screen">
        <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="w-full max-w-md rounded-2xl overflow-hidden">
            <div className="bg-white/90 p-8 shadow-lg">
              <h1 className="text-4xl font-bold text-center text-[#f875aa] mb-8">
                Contact Us
              </h1>
            </div>
            <div className="p-8 backdrop-blur-xl bg-white/20 border border-white/50 shadow-[0_8px_32px_0_rgba(31,38,135,0.37)]">
              <form className="space-y-6">
                <div className="space-y-4">
                  <div className="relative">
                    <Input
                      type="text"
                      placeholder="Your Name"
                      className="w-full px-4 py-3 bg-white/30 border-white/50 text-gray-800 placeholder:text-gray-600 rounded-lg backdrop-blur-sm focus:border-[#60a5fa] focus:ring-[#60a5fa]"
                    />
                  </div>
                  <div className="relative">
                    <Input
                      type="email"
                      placeholder="Your Email"
                      className="w-full px-4 py-3 bg-white/30 border-white/50 text-gray-800 placeholder:text-gray-600 rounded-lg backdrop-blur-sm focus:border-[#60a5fa] focus:ring-[#60a5fa]"
                    />
                  </div>
                  <div className="relative">
                    <Input
                      type="text"
                      placeholder="Subject"
                      className="w-full px-4 py-3 bg-white/30 border-white/50 text-gray-800 placeholder:text-gray-600 rounded-lg backdrop-blur-sm focus:border-[#60a5fa] focus:ring-[#60a5fa]"
                    />
                  </div>
                  <div className="relative">
                    <Textarea
                      placeholder="Your Message"
                      className="w-full px-4 py-3 bg-white/30 border-white/50 text-gray-800 placeholder:text-gray-600 rounded-lg backdrop-blur-sm focus:border-[#60a5fa] focus:ring-[#60a5fa] min-h-[150px]"
                    />
                  </div>
                </div>
                <Button 
                  className="w-full py-3 px-6 bg-[#f875aa] hover:bg-[#f875aa]/90 text-white font-semibold rounded-lg transition-all duration-300"
                  type="submit"
                >
                  Send Message
                </Button>
              </form>
            </div>
          </div>
          <div className="text-white space-y-6">
            <h2 className="text-3xl font-bold mb-4">Get in Touch</h2>
            <p className="text-lg">
              We're here to help and answer any question you might have. We look forward to hearing from you!
            </p>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>info@imflifesciences.com.np</span>
              </div>
              <div className="flex items-center space-x-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>+977 21-591008</span>
              </div>
              <div className="flex items-center space-x-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>Biratnagar</span>
              </div>
            </div>
            <div className="mt-8">
              <h3 className="text-xl font-semibold mb-2">Office Hours</h3>
              <p>Sunday - Friday: 9:00 AM - 6:00 PM</p>
              <p>Saturday Closed</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

