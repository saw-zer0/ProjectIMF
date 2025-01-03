'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { gsap } from 'gsap'

export default function FloatingImage({ src, alt, className }) {
    const imageRef = useRef(null)

    useEffect(() => {
        const image = imageRef.current

        gsap.to(image, {
            y: '20px',
            duration: 2,
            repeat: -1,
            yoyo: true,
            ease: 'power1.inOut'
        })
    }, [])

    return (
        <div ref={imageRef} className={`absolute z-10 ${className}`}>
            <Image src={src} alt={alt} width={50} height={50} />
        </div>
    )
}

