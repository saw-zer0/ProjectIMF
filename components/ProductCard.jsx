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

export default function ProductCard({ product, imageOnLeft }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="relative overflow-hidden rounded-lg shadow-lg">
      <div
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{ backgroundImage: `url(/product_backdrop.png)` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30 z-10" />
      <div className="relative z-20 flex flex-col md:flex-row items-center p-6 h-full">
        <div className={`flex-1 text-white ${imageOnLeft ? "md:order-last text-right" : ""} p-8 md:p-12`}>
          <h2 className="text-2xl font-bold mb-2">{product.name}</h2>
          <p className="mb-4">{product.label}</p>
          <div className="md:hidden">
            <Drawer open={isOpen} onOpenChange={setIsOpen}>
              <DrawerTrigger asChild>
                <Button variant="outline">Learn More</Button>
              </DrawerTrigger>
              <DrawerContent>
                <DrawerHeader>
                  <DrawerTitle>{product.name}</DrawerTitle>
                  <DrawerDescription>{product.label}</DrawerDescription>
                </DrawerHeader>
                <DrawerFooter>
                  <DrawerClose asChild>
                    <Button variant="outline">Close</Button>
                  </DrawerClose>
                </DrawerFooter>
              </DrawerContent>
            </Drawer>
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

