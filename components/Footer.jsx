"use client"

import React, { useEffect, useRef, useState } from "react"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Facebook, Instagram, Linkedin, MapPin, Phone, Mail } from "lucide-react"
import { usePathname } from "next/navigation"
import Image from "next/image"

const Footer = ({className}) => {
  const pathname = usePathname()
  const isContactPage = pathname === "/contact"
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState("")

  const formRef = useRef(null)
  const contentRef = useRef(null)
  const socialRef = useRef(null)

  useEffect(() => {
    const animateElements = async () => {
      const { gsap, ScrollTrigger } = await import("gsap/all")
      gsap.registerPlugin(ScrollTrigger)

      const ctx = gsap.context(() => {
        // Animate form elements
        gsap.from(formRef.current?.children, {
          scrollTrigger: {
            trigger: formRef.current,
            start: "top bottom",
            end: "bottom bottom",
          },
          y: 50,
          opacity: 0,
          duration: 0.8,
          stagger: 0.2,
        })

        // Animate content columns
        gsap.from(contentRef.current?.children, {
          scrollTrigger: {
            trigger: contentRef.current,
            start: "top bottom",
            end: "bottom bottom",
          },
          y: 30,
          opacity: 0,
          duration: 0.6,
          stagger: 0.15,
        })

        // Animate social icons
        gsap.from(socialRef.current?.children, {
          scrollTrigger: {
            trigger: socialRef.current,
            start: "top bottom",
          },
          scale: 0,
          opacity: 0,
          duration: 0.5,
          stagger: 0.1,
        })
      })

      return () => ctx.revert()
    }

    animateElements()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitMessage("")

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500))

      setSubmitMessage("Thank you for subscribing!")
      setEmail("")
      setMessage("")
    } catch (error) {
      console.error("Error submitting form:", error)
      setSubmitMessage("An error occurred. Please try again.")
    } finally {
      setIsSubmitting(false)
    }

    // Clear message after 3 seconds
    setTimeout(() => setSubmitMessage(""), 3000)
  }

  const year = new Date().getFullYear()
  return (
    <footer className={isContactPage? "hidden" : "block" + " relative mt-32 z-25 " }>
      {/* Wave SVG with gradient */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0] transform translate-y-[-97%]">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
        <path fill="#60a5fa" fill-opacity="1" d="M0,192L60,208C120,224,240,256,360,266.7C480,277,600,267,720,245.3C840,224,960,192,1080,181.3C1200,171,1320,181,1380,186.7L1440,192L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"></path>
      </svg>

      </div>

      <div className="bg-[#60a5fa]">
          <Image src="/logo.png" alt="IMF Logo" width={150} height={150} className="mx-auto py-3" />
        <div className=" mx-auto container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Form Section with radial gradient background */}
            <div className="relative ">
              <div className="absolute inset-0 bg-gradient-to-r from-[#60a5fa]/20 via-transparent to-[#60a5fa]/20 rounded-lg opacity-50" />
              <div className={className + "relative max-w-md mx-auto p-8 rounded-lg shadow-xl bg-slate-100/10 backdrop-blur-sm"}>
                <h2 className="text-3xl font-bold text-white mb-6 bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                  Never Miss Out
                </h2>
                <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      type="text"
                      placeholder="First name"
                      className="bg-white/90 border-none backdrop-blur-sm"
                      required
                    />
                    <Input
                      type="text"
                      placeholder="Last name"
                      className="bg-white/90 border-none backdrop-blur-sm"
                      required
                    />
                  </div>
                  <Input
                    type="email"
                    placeholder="Email"
                    className="bg-white/90 border-none backdrop-blur-sm"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <Textarea
                    placeholder="Your Message"
                    className="bg-white/90 border-none backdrop-blur-sm min-h-[120px]"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                  />
                  <Button 
                  variant="outline"
                    type="submit"
                    disabled={isSubmitting}
                    className="block mx-auto bg-gradient-to-r from-[#f875aa] to-[#aedefc] text-white hover:from-[#e6648e] hover:to-[#9cc7e5] " 

                   >
                    Submit</Button>

                  {submitMessage && <p className="text-white text-sm mt-2">{submitMessage}</p>}
                </form>
              </div>
            </div>

            {/* Content Columns with subtle gradient backgrounds */}
            <div ref={contentRef} className="grid grid-cols-1 md:grid-cols-2">
              <div className="text-white mb-4">
                <h3 className="text-xl font-semibold mb-4 bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                  Services
                </h3>
                <ul className="space-y-2">
                  <li>
                    <a
                      href="/about"
                      className="hover:bg-gradient-to-r hover:from-[#e6648e] hover:to-[#e87fa0] hover:bg-clip-text hover:text-transparent transition-all"
                    >
                      About Us
                    </a>
                  </li>
                  <li>
                    <a
                      href="/products"
                      className="hover:bg-gradient-to-r hover:from-[#e6648e] hover:to-[#e87fa0] hover:bg-clip-text hover:text-transparent transition-all"
                    >
                      All Products
                    </a>
                  </li>
                  <li>
                    <a
                      href="/blogs"
                      className="hover:bg-gradient-to-r hover:from-[#e6648e] hover:to-[#e87fa0] hover:bg-clip-text hover:text-transparent transition-all"
                    >
                      Blogs
                    </a>
                  </li>
                </ul>
              </div>

              <div className="text-white ">
                <h3 className="text-xl font-semibold mb-4 bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                  Legal
                </h3>
                <ul className="space-y-2">
                  <li>
                    <a
                      href="#"
                      className="hover:bg-gradient-to-r hover:from-[#e6648e] hover:to-[#e87fa0] hover:bg-clip-text hover:text-transparent transition-all"
                    >
                      Terms & Conditions
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="hover:bg-gradient-to-r hover:from-[#e6648e] hover:to-[#e87fa0] hover:bg-clip-text hover:text-transparent transition-all"
                    >
                      Privacy Policy
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="hover:bg-gradient-to-r hover:from-[#e6648e] hover:to-[#e87fa0] hover:bg-clip-text hover:text-transparent transition-all"
                    >
                      Terms of use
                    </a>
                  </li>
                </ul>
              </div>

              <div className="text-white mt-4">
                <h3 className="text-xl font-semibold mb-4 bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                  For any queries
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2">
                    <div className="bg-gradient-to-r from-[#e6648e] to-[#e87fa0] p-2 rounded-full">
                      <MapPin className="h-5 w-5 text-white" />
                    </div>
                    <span>Biratnagar</span>
                  </li>
                  <li className="flex items-center justify-start gap-2">
                    <div className="bg-gradient-to-r from-[#e6648e] to-[#e87fa0] p-2 rounded-full">
                      <Phone className="h-5 w-5 text-white" />
                    </div>
                    <span className="w-max">+977 21-591008</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="bg-gradient-to-r from-[#e6648e] to-[#e87fa0] p-2 rounded-full">
                      <Mail className="h-5 w-5 text-white" />
                    </div>
                    <span>info@imlifesciences.com.np</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Social Icons with gradient backgrounds */}
          <div ref={socialRef} className="flex justify-center gap-4 mt-8 py-4 border-t border-white/20">
            <a href="https://www.facebook.com/IMFlifesciences/" className="group">
              <div className="bg-gradient-to-r from-[#e6648e] to-[#e87fa0] p-3 rounded-full transition-transform transform hover:scale-110">
                <Facebook className="h-6 w-6 text-white" />
              </div>
            </a>
            <a href="https://www.instagram.com/imflifesciences" className="group">
              <div className="bg-gradient-to-r from-[#e6648e] to-[#e87fa0] p-3 rounded-full transition-transform transform hover:scale-110">
                <Instagram className="h-6 w-6 text-white" />
              </div>
            </a>
            <a href="https://www.linkedin.com/" className="group">
              <div className="bg-gradient-to-r from-[#e6648e] to-[#e87fa0] p-3 rounded-full transition-transform transform hover:scale-110">
                <Linkedin className="h-6 w-6 text-white" />
              </div>
            </a>
          </div>
        </div>
      </div>
        <div className="container mx-auto py-2 text-center text-sm">
          <p>© {year} IMF. All rights reserved.</p>
        </div>

    </footer>
  )
}

export default Footer

