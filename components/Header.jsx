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
import Image from 'next/image'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [hovered, setHovered] = useState(null)


  const menuItems = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/products", label: "Products" },
    { href: "/blogs", label: "Blogs" }
  ]

  return (
    <header className="py-2 md:py-1 px-4 lg:container fixed top-0 left-0 right-0 z-50 bg-white bg-opacity-70 shadow-md backdrop-blur-lg">
      <div className="mx-auto flex justify-between items-center ">
        <Link href="/" >
        <Image src="/logo.png" alt="IMF logo" width={80} height={34} />
        </Link>
        <nav className="hidden md:block">
          <ul className="flex justify-center space-x-6">
            {menuItems.map((item, index) => (
              <li key={index} className='border-b-1 transition-all duration-300'>
                <Link href={item.href} 
                className={`
                  text-[#f875aa] font-bold px-4 py-2 rounded-lg transition-all duration-300 ease-in-out
                  ${
                    hovered === item.label
                      ? "bg-sky-400 bg-opacity-20 backdrop-blur-lg"
                      : "hover:bg-stone-400 hover:bg-opacity-40 hover:backdrop-blur-lg"
                  }
                `}
                onMouseEnter={() => setHovered(item.label)}
                onMouseLeave={() => setHovered(0)} >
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
              {/* <DrawerDescription>Navigate our baby formula website</DrawerDescription> */}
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

              <Link href={"/contact"} className=" text-center rounded-lg p-3  bg-gradient-to-r from-[#f875aa] to-[#aedefc] text-white hover:from-[#e6648e] hover:to-[#9cc7e5]">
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

