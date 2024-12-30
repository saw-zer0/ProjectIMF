import Image from 'next/image'
import { Button } from "@/components/ui/button"

export default function ProductCard({ product }) {
  return (
    <div className="product-card bg-white rounded-lg shadow-lg p-6 text-center">
      <Image 
        src="/placeholder.svg?height=200&width=200" 
        alt={product.name} 
        width={200} 
        height={200} 
        className="mx-auto mb-4"
      />
      <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
      <p className="text-gray-600 mb-4">For babies aged {product.age}</p>
      <Button className="bg-[#aedefc] hover:bg-[#9cc7e5] text-[#f875aa]">Learn More</Button>
    </div>
  )
}

