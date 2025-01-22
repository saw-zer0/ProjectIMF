"use client"

import React, { useState, useRef, useEffect } from "react"
import { MapPin, Phone, Mail, X, MessageCircle, Instagram, Facebook, Linkedin } from "lucide-react"
import { Button } from "@/components/ui/button"
import gsap from "gsap"

const StickyContactBubble = () => {
  const [isOpen, setIsOpen] = useState(false)
  const bubbleRef = useRef(null)
  const panelRef = useRef(null)

  useEffect(() => {
    gsap.set(panelRef.current, { autoAlpha: 0, scale: 0.8, yPercent: 5 })
  }, [])

  useEffect(() => {
    if (isOpen) {
      gsap.to(panelRef.current, {
        autoAlpha: 1,
        scale: 1,
        yPercent: 0,
        duration: 0.3,
        ease: "back.out(1.7)",
      })
    } else {
      gsap.to(panelRef.current, {
        autoAlpha: 0,
        scale: 0.8,
        yPercent: 5,
        duration: 0.3,
        ease: "power3.in",
      })
    }
  }, [isOpen])

  const handleHover = (target, scale) => {
    gsap.to(target, {
      scale: scale,
      duration: 0.3,
      ease: "power2.out",
    })
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div ref={panelRef} className="absolute bottom-full right-0 mb-4 w-72 rounded-lg bg-white shadow-lg">
        <div className="relative p-6">
          <div className="mb-6 text-center">
            <h3 className="text-lg font-semibold bg-gradient-to-r from-[#60a5fa] to-[#e6648e] bg-clip-text text-transparent">
              Contact Us
            </h3>
          </div>

          <div className="space-y-4">
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="bg-gradient-to-r from-[#60a5fa] to-[#e6648e] p-2 rounded-full">
                <MapPin className="h-4 w-4 text-white" />
              </div>
              <span className="text-sm text-gray-600">Biratnagar</span>
            </a>

            <a
              href="tel:+97721591008"
              className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="bg-gradient-to-r from-[#60a5fa] to-[#e6648e] p-2 rounded-full">
                <Phone className="h-4 w-4 text-white" />
              </div>
              <span className="text-sm text-gray-600">+977 21-591008</span>
            </a>

            <a
              href="mailto:info@imlifesciences.com.np"
              className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="bg-gradient-to-r from-[#60a5fa] to-[#e6648e] p-2 rounded-full">
                <Mail className="h-4 w-4 text-white" />
              </div>
              <span className="text-sm text-gray-600">info@imlifesciences.com.np</span>
            </a>

            <div className="flex justify-center gap-4 pt-4 border-t">
              <a href="#" className="p-2 rounded-full hover:bg-gray-50 transition-colors" aria-label="Instagram">
                <Instagram className="h-5 w-5 text-[#60a5fa] hover:text-[#e6648e] transition-colors" />
              </a>
              <a href="#" className="p-2 rounded-full hover:bg-gray-50 transition-colors" aria-label="Facebook">
                <Facebook className="h-5 w-5 text-[#60a5fa] hover:text-[#e6648e] transition-colors" />
              </a>
              <a href="#" className="p-2 rounded-full hover:bg-gray-50 transition-colors" aria-label="LinkedIn">
                <Linkedin className="h-5 w-5 text-[#60a5fa] hover:text-[#e6648e] transition-colors" />
              </a>
            </div>
          </div>

          <Button
            size="icon"
            variant="ghost"
            className="absolute top-2 right-2 h-6 w-6"
            onClick={() => setIsOpen(false)}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div
        ref={bubbleRef}
        onMouseEnter={() => handleHover(bubbleRef.current, 1.05)}
        onMouseLeave={() => handleHover(bubbleRef.current, 1)}
      >
        <Button
          size="icon"
          className={`h-14 w-14 rounded-full bg-gradient-to-r from-[#60a5fa] to-[#e6648e] shadow-lg ${
            isOpen ? "rotate-180" : ""
          } transition-transform duration-300`}
          onClick={() => setIsOpen(!isOpen)}
        >
          <MessageCircle className="h-6 w-6 text-white" />
        </Button>
      </div>
    </div>
  )
}

export default StickyContactBubble

