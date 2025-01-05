'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'

export default function FloatingImage({ src, alt, className }) {
    const imageRef = useRef(null)
    return (
        <div ref={imageRef} className={`diag-floaters absolute z-10 ${className}`}>
            <Image src={src} alt={alt} width={50} height={50} />
        </div>
    )
}

