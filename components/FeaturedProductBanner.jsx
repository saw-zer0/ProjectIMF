import React from 'react'
import { Button } from '@/components/ui/button'
import { Headphones } from 'lucide-react'

export function FeaturedProductBanner({ title, product }) {
  return (
    (<div
      className={`flex items-center justify-between h-full 
       
      p-8`}>
      <div className="space-y-4">
        <h2 className="text-4xl font-bold">{title}</h2>
        <p className="text-2xl">{product}</p>
        <Button variant="secondary">Learn More</Button>
      </div>
      <div className="flex items-center justify-center w-1/2 h-full">
        <Headphones size={200} />
      </div>
    </div>)
  );
}

