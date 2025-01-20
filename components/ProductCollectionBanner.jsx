import React from 'react'
import { Button } from '@/components/ui/button'
import { GlassesIcon as Sunglasses, Umbrella, FootprintsIcon as Sandals } from 'lucide-react'
import Image from 'next/image'

export function ProductCollectionBanner() {
  const icons = [Sunglasses, Umbrella, Sandals]

  return (
    (<div className="relative ">
        <Image src="/BannerMom.png" alt="Mom Banner" width={1440} height={900} className=' '/>
    </div>)
  );
}

