import Link from 'next/link'
import { Button } from "@/components/ui/button"

export default function Header() {
  return (
    <header className="bg-[#fff6f6] py-4 px-6 flex justify-between items-center">
      <div className="text-2xl font-bold text-[#f875aa]">BabyNurture</div>
      <nav className="flex-grow">
        <ul className="flex justify-center space-x-6">
          <li><Link href="#" className="text-[#f875aa] hover:text-[#e6648e]">Home</Link></li>
          <li><Link href="#" className="text-[#f875aa] hover:text-[#e6648e]">About</Link></li>
          <li><Link href="#" className="text-[#f875aa] hover:text-[#e6648e]">Products</Link></li>
          <li><Link href="#" className="text-[#f875aa] hover:text-[#e6648e]">Testimonials</Link></li>
        </ul>
      </nav>
      <Button className="bg-gradient-to-r from-[#f875aa] to-[#aedefc] text-white hover:from-[#e6648e] hover:to-[#9cc7e5]">
        Contact
      </Button>
    </header>
  )
}

