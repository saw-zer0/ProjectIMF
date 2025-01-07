'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from "@/components/ui/button"
import { Menu } from 'lucide-react'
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

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  const menuItems = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/products", label: "Products" },
    { href: "#", label: "Testimonials" },
  ]

  return (
    <header className="bg-[#fff6f6] py-4 px-6">
      <div className="container mx-auto flex justify-between items-center">
        <div className="text-xl sm:text-2xl font-bold text-[#f875aa]">Project IMF</div>
        <nav className="hidden md:block">
          <ul className="flex justify-center space-x-6">
            {menuItems.map((item, index) => (
              <li key={index}>
                <Link href={item.href} className="text-[#f875aa] hover:text-[#e6648e]">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link href={"/contact"} className="hidden rounded-lg md:block p-3  bg-gradient-to-r from-[#f875aa] to-[#aedefc] text-white hover:from-[#e6648e] hover:to-[#9cc7e5]">
          Get In Touch
        </Link>
        <Drawer open={isOpen} onOpenChange={setIsOpen}>
          <DrawerTrigger asChild>
            <Button variant="outline" size="icon" className="md:hidden">
              <Menu className="h-6 w-6 text-[#f875aa]" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Menu</DrawerTitle>
              <DrawerDescription>Navigate our baby formula website</DrawerDescription>
            </DrawerHeader>
            <nav className="px-4">
              <ul className="space-y-4">
                {menuItems.map((item, index) => (
                  <li key={index}>
                    <Link
                      href={item.href}
                      className="text-[#f875aa] hover:text-[#e6648e] text-lg"
                      onClick={() => setIsOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <DrawerFooter>

              <Link href={"/contact"} className="rounded-lg p-3  bg-gradient-to-r from-[#f875aa] to-[#aedefc] text-white hover:from-[#e6648e] hover:to-[#9cc7e5]">
                Get In Touch
              </Link>
              <DrawerClose asChild>
                <Button variant="outline">Close</Button>
              </DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      </div>
    </header>
  )
}

