"use client"

import { useState, useRef, useLayoutEffect } from "react"
import { gsap } from "gsap"
import ProductCard from './ProductCard';
import { ChevronDown } from "lucide-react"

const tabs = [
  {
    id: "tab1",
    label: "Infant",
    content: [
      { name: "IMF 1 200g", image: "/IMF_5.png" },
      { name: "IMF 1 400g", image: "/IMF_3.png" },
      { name: "IMF 2", image: "/IMF_6.png" },
    ],
  },
  {
    id: "tab2",
    label: "Follow Up",
    content: [
      { name: "IMF 1 200g", image: "/IMF_1.png" },
      { name: "IMF 1 400g", image: "/IMF_2.png" },
      { name: "IMF 2", image: "/IMF_4.png" },
    ],
  },
  {
    id: "tab3",
    label: "Low Birth Weight",
    content: [
      { name: "IMF Junior", description: "Chocolate Flavour", image: "/IMF_choco.png" },
      { name: "IMF Junior", description: "Vanilla Flavour", image: "/IMF_vanilla.png" },
    ],
  },
  {
    id: "tab4",
    label: "Lactose Free",
    content: [{ name: "IMF MOM", image: "/IMF_mom.png" }],
  },
  {
    id: "tab5",
    label: "Wellness",
    content: [
      { name: "IMF Junior", description: "Chocolate Flavour", image: "/IMF_choco.png" },
      { name: "IMF Junior", description: "Vanilla Flavour", image: "/IMF_vanilla.png" },
    ],
  },
  {
    id: "tab6",
    label: "Special Medicinal Use",
    content: [{ name: "IMF MOM", image: "/IMF_mom.png" }],
  },
  {
    id: "tab7",
    label: "Baby Food",
    content: [
      { name: "IMF Junior", description: "Chocolate Flavour", image: "/IMF_choco.png" },
      { name: "IMF Junior", description: "Vanilla Flavour", image: "/IMF_vanilla.png" },
    ],
  },
]

export default function TabbedInterface({children}) {
  const [activeTab, setActiveTab] = useState(tabs[0].id)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const boxRef = useRef(null)
  const productsRef = useRef(null)
  const dropdownRef = useRef(null)

  useLayoutEffect(() => {
    const activeTabElement = document.getElementById(activeTab)
    const tabContent = document.getElementById("tab-content")

    if (activeTabElement && boxRef.current && tabContent) {
      const containerWidth = boxRef.current.parentElement?.offsetWidth || 0
      const position = activeTabElement.offsetLeft / containerWidth

      gsap.to(boxRef.current, {
        x: activeTabElement.offsetLeft,
        y: activeTabElement.offsetTop,
        width: activeTabElement.offsetWidth,
        height: activeTabElement.offsetHeight,
        duration: 0.3,
        ease: "sine.inOut",
        borderColor: gsap.utils.interpolate(["#FF69B4", "#87CEEB"], position),
        boxShadow:
          "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06), 0 -2px 4px -1px rgba(255, 255, 255, 0.1)",
      })

      gsap.to(tabContent, {
        borderTopColor: gsap.utils.interpolate(["#FF69B4", "#87CEEB"], position),
        duration: 0.3,
        ease: "sine.inOut",
      })

      if (productsRef.current) {
        gsap.from(productsRef.current.children, {
          opacity: 0,
          y: 20,
          stagger: 0.1,
          duration: 0.5,
          ease: "power2.out",
        })
      }
    }

    if (dropdownRef.current) {
      if (isDropdownOpen) {
        gsap.to(dropdownRef.current, {
          height: "auto",
          opacity: 1,
          duration: 0.3,
          ease: "power2.out",
        })
      } else {
        gsap.to(dropdownRef.current, {
          height: 0,
          opacity: 0,
          duration: 0.3,
          ease: "power2.in",
        })
      }
    }
  }, [activeTab, isDropdownOpen])

  const handleTabChange = (tabId) => {
    setActiveTab(tabId)
    setIsDropdownOpen(false)
  }

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden md:pt-4 max-w-7xl mx-auto my-12">
      <div className="m-auto max-w-4xl relative">
        <div className="hidden sm:block">
          <div
            ref={boxRef}
            className="border-2 z-10 absolute top-0 transition-all duration-300 rounded-xl"
            style={{
              left: 0,
              width: "25%",
              height: "50%",
              background: "linear-gradient(to right, rgba(255,105,180,0.1), rgba(135,206,235,0.1))",
            }}
          />
          <div className="flex flex-row flex-wrap justify-center">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                id={tab.id}
                className={`max-w-max z-30 flex-1 text-center py-3 px-4 sm:py-4 sm:px-6 focus:outline-none transition-colors duration-300 ${
                  activeTab === tab.id ? "text-pink-500 font-medium" : "text-gray-600 hover:text-pink-400" 
                }`}
                onClick={() => handleTabChange(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
        <div className="sm:hidden relative">
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="w-full py-3 px-4 text-left text-pink-500 font-medium flex items-center justify-between bg-gradient-to-r from-pink-100 to-blue-100 rounded-t-lg shadow-md"
          >
            <span>{tabs.find((tab) => tab.id === activeTab)?.label}</span>
            <ChevronDown
              className={`h-5 w-5 transition-transform duration-300 ${isDropdownOpen ? "transform rotate-180" : ""}`}
            />
          </button>
          <div
            ref={dropdownRef}
            className="absolute z-50 w-full bg-white shadow-lg rounded-b-lg overflow-hidden"
            style={{ height: 0, opacity: 0 }}
          >
            {tabs.map((tab) => (
              <button
                key={tab.id}
                className={`w-full text-left py-2 px-4 transition-colors duration-300 ${
                  activeTab === tab.id
                    ? "bg-gradient-to-r from-pink-400 to-blue-300 text-white"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
                onClick={() => handleTabChange(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div id="tab-content" className="mt-4 border-t-2 p-4 sm:p-8">
        {tabs.map((tab) => (
          <div
            key={tab.id}
            className={`transition-opacity duration-300 ${activeTab === tab.id ? "opacity-100" : "opacity-0 hidden"}`}
          >
            <div ref={productsRef} className="grid grid-cols-1 gap-8">
              {tab.content.map((product, index) => (
                <ProductCard key={index} product={product} imageOnLeft={index % 2 === 0} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

