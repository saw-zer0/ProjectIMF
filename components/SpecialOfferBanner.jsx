import React from 'react'
import { Button } from '@/components/ui/button'
import { Tag } from 'lucide-react'

export function SpecialOfferBanner({ title, discount }) {
  return (
    (<div
      className="flex items-center justify-center h-full p-8">
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-bold">{title}</h2>
        <div className="flex items-center justify-center space-x-2">
          <Tag size={32} />
          <p className="text-5xl font-extrabold">{discount}</p>
        </div>
        <p className="text-xl">On Selected Items</p>
        <Button variant="secondary">Shop Sale</Button>
      </div>
    </div>)
  );
}

