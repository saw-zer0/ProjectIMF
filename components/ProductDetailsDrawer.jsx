import {
    Drawer,
    DrawerClose,
    DrawerContent,
    DrawerDescription,
    DrawerFooter,
    DrawerHeader,
    DrawerTitle,
  } from "@/components/ui/drawer"
  import { Button } from "@/components/ui/button"
  import { X } from 'lucide-react'
  
  export default function ProductDetailsDrawer({ product, isOpen, onClose }) {
    return (
      <Drawer open={isOpen} onOpenChange={onClose}>
        <DrawerContent>
          <DrawerHeader className="relative">
            <DrawerTitle>{product.name}</DrawerTitle>
            <DrawerDescription>{product.description}</DrawerDescription>
            <DrawerClose className="absolute right-4 top-4">
              <X className="h-4 w-4" />
              <span className="sr-only">Close</span>
            </DrawerClose>
          </DrawerHeader>
          <div className="p-4 pb-0">
            <div className="flex flex-col space-y-4">
              <div className="flex justify-between items-center">
                <span className="font-semibold">Price:</span>
              </div>
              {product.features && (
                <div>
                  <span className="font-semibold">Features:</span>
                  <ul className="list-disc list-inside mt-2">
                    {product.features.map((feature, index) => (
                      <li key={index}>{feature}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
          <DrawerFooter>
            <Button onClick={onClose}>Add to Cart</Button>
            <DrawerClose asChild>
              <Button variant="outline">Cancel</Button>
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    )
  }
  
  