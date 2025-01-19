import React from 'react'
import { Button } from '@/components/ui/button'
import { GlassesIcon as Sunglasses, Umbrella, FootprintsIcon as Sandals } from 'lucide-react'

export function ProductCollectionBanner({ title, products }) {
  const icons = [Sunglasses, Umbrella, Sandals]

  return (
    (<div
      className="flex flex-col items-center justify-center h-full  p-8">
      <h2 className="text-4xl font-bold mb-6">{title}</h2>
      <div className="flex justify-around w-full mb-6">
        {products.map((product, index) => (
          <div key={product} className="flex flex-col items-center">
            {React.createElement(icons[index], { size: 64 })}
            <span className="mt-2">{product}</span>
          </div>
        ))}
      </div>
      <Button variant="secondary">View Collection</Button>
    </div>)
  );
}

