'use client'

import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function AnimatedContent({ children }) {
  useGSAP(() => {
    // Existing animations
    gsap.from('.hero', {
      opacity: 0,
      y: 50,
      duration: 1,
      ease: 'power3.out'
    })

    gsap.from('.banner', {
      opacity: 0,
      y: 50,
      duration: 1,
      ease: 'power3.out'
    })

    gsap.from('.feature-item', {
      opacity: 0,
      y: 50,
      duration: 0.8,
      stagger: 0.2,
      scrollTrigger: {
        trigger: '.features',
        start: 'top 80%'
      }
    })

    gsap.from('.product-card', {
      opacity: 0,
      y: 50,
      duration: 0.8,
      stagger: 0.2,
      scrollTrigger: {
        trigger: '.products',
        start: 'top 80%'
      }
    })

    gsap.from('.y-floaters', {
      y: '20px',
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut'
    })

    gsap.from('.diag-floaters', {
      y: '20px',
      x: '10px',
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    })

    gsap.from('.testimonial-card', {
      opacity: 0,
      y: 50,
      duration: 0.8,
      stagger: 0.2,
      scrollTrigger: {
        trigger: '.testimonials',
        start: 'top 80%'
      }
    })

    gsap.from('.cta', {
      opacity: 0,
      y: 50,
      duration: 0.8,
      scrollTrigger: {
        trigger: '.cta',
        start: 'top 80%'
      }
    })

    // New animations for the About page
    gsap.from('.our-story', {
      opacity: 0,
      x: -50,
      duration: 1,
      scrollTrigger: {
        trigger: '.our-story',
        start: 'top 80%'
      }
    })

    gsap.from('.value-item', {
      opacity: 0,
      y: 50,
      duration: 0.8,
      stagger: 0.2,
      scrollTrigger: {
        trigger: '.our-values',
        start: 'top 80%'
      }
    })

    gsap.from('.our-commitment', {
      opacity: 0,
      scale: 0.9,
      duration: 1,
      scrollTrigger: {
        trigger: '.our-commitment',
        start: 'top 80%'
      }
    })

    gsap.from('.product', {
      duration: 1,
      scrollTrigger: {
        trigger: '.our-team',
        start: 'top 80%'
      }
    })

  })

  return children
}

