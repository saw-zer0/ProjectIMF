import Image from 'next/image'
import { Button } from "@/components/ui/button"

export default function HorizontalProductCard({ product, imageOnRight }) {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-8">
      <div className={`flex flex-col ${imageOnRight ? 'md:flex-row-reverse' : 'md:flex-row'}`}>
        <div className="md:w-1/2">
          <Image 
            src={product.image}
            alt={product.name}
            width={500}
            height={500}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="md:w-1/2 p-6 flex flex-col justify-center">
          <h2 className="text-2xl font-bold text-[#f875aa] mb-2">{product.name}</h2>
          <p className="text-gray-600 mb-2">For babies aged {product.age}</p>
          <p className="text-xl font-bold text-[#f875aa] mb-4">{product.price}</p>
          <p className="text-gray-700 mb-4">{product.description}</p>
          <Button className="bg-[#aedefc] hover:bg-[#9cc7e5] text-[#f875aa] w-full md:w-auto">
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  )
}
