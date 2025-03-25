"use client"

import Image from "next/image"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

function ProductDetails({ product }) {
  return (
    <>
      <div className="container">
        <div className="p-4 overflow-y-auto">
          {product.fullDescription && (
            <>
              <h3 className="font-semibold mt-4 mb-2">Full Description:</h3>
              <p className="text-sm mb-4">{product.fullDescription}</p>
            </>
          )}
          {product.ageRange && (
            <>
              <h3 className="font-semibold mt-4 mb-2">Age Range:</h3>
              <p className="text-sm mb-4">{product.ageRange}</p>
            </>
          )}
          {product.variants && product.variants.length > 0 && (
            <>
              <h3 className="font-semibold mt-4 mb-2">Variants:</h3>
              <ul className="list-disc list-inside mb-4">
                {product.variants.map((variant, index) => (
                  <li key={index} className="text-sm">{variant}</li>
                ))}
              </ul>
            </>
          )}
          {product.preparation && (
            <>
              <h3 className="font-semibold mt-4 mb-2">Preparation:</h3>
              <p className="text-sm mb-4">{product.preparation}</p>
            </>
          )}
          {product.storage && (
            <>
              <h3 className="font-semibold mt-4 mb-2">Storage:</h3>
              <p className="text-sm mb-4">{product.storage}</p>
            </>
          )}
        </div>
      </div>
    </>
  )
}

export default function ProductCard({ product, imageOnLeft }) {
  const [isOpen, setIsOpen] = useState(false)

  if (!product) {
    return null // Return null if product is undefined
  }

  return (
    <div className="relative overflow-hidden rounded-lg shadow-lg ">
      <div
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{ backgroundImage: `url(/product_backdrop.png)` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30 z-10" />
      <div className="relative z-20 flex flex-col md:flex-row items-center p-6 h-full">
        <div className={`flex-1 text-white text-center ${imageOnLeft ? "md:order-last" : ""} p-8 md:p-12`}>
          <h2 className="text-2xl font-bold mb-2">{product.name}</h2>
          <p className="mb-4">{product.shortDescription}</p>
          {/* Drawer for mobile */}
          {/* <div className="block lg:hidden">
            <Drawer open={isOpen} onOpenChange={setIsOpen}>
              <DrawerTrigger asChild>
                <Button>Learn More</Button>
              </DrawerTrigger>
              <DrawerContent>
                <DrawerHeader>
                  <DrawerTitle className="text-center">{product.name}</DrawerTitle>
                  <DrawerDescription className="text-center">{product.shortDescription}</DrawerDescription>
                </DrawerHeader>
                {product.component || <ProductDetails product={product} />}
                <DrawerFooter>
                  <DrawerClose asChild>
                    <Button variant="outline">Close</Button>
                  </DrawerClose>
                </DrawerFooter>
              </DrawerContent>
            </Drawer>
          </div> */}
          {/* Modal for larger screens */}
          <div className=" ">
            <Dialog className="max-w-5xl">
              <DialogTrigger asChild>
                <Button onClick={() => setIsOpen(true)}>Learn More</Button>
              </DialogTrigger>
              <DialogContent className="max-w-5xl">
                <DialogHeader>
                  <DialogTitle>{product.name}</DialogTitle>
                  <DialogDescription>{product.shortDescription}</DialogDescription>
                </DialogHeader>
                {product.component || <ProductDetails product={product} />}
              </DialogContent>
            </Dialog>
          </div>
        </div>
        <div className={`flex-1 ${imageOnLeft ? "md:order-first" : ""}`}>
          <Image
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            width={200}
            height={200}
            className="rounded-lg mx-auto w-64 h-64 md:w-72 md:h-72 object-contain"
          />
        </div>
      </div>
    </div>
  )
}
