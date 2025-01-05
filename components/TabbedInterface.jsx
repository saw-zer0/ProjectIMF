"use client"

import React, { useState, useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap'
import HorizontalProductCard from '@/components/HorizontalProductCard'


const tabs = [
  { id: 'tab1', label: '0-12', content: 'This is the content for Tab 1.' },
  { id: 'tab2', label: '12-24', content: 'Here is the content for Tab 2.' },
  { id: 'tab3', label: 'Child', content: 'And this is what you see in Tab 3.' },
  { id: 'tab4', label: 'Maternal', content: 'And this is what you see in Tab 3.' },
]

const products = [
    { name: "Stage 1 Formula", age: "0-6 months", price: "$24.99", image: "/placeholder.svg?height=300&width=300" },
    { name: "Stage 2 Formula", age: "6-12 months", price: "$26.99", image: "/placeholder.svg?height=300&width=300" },
    { name: "Stage 3 Formula", age: "1-3 years", price: "$28.99", image: "/placeholder.svg?height=300&width=300" },
  ]

export default function TabbedInterface({children}) {
  const [activeTab, setActiveTab] = useState(tabs[0].id)
  const boxRef = useRef(null)
  const productsRef = useRef(null)

  useLayoutEffect(() => {
    const activeTabElement = document.getElementById(activeTab)
    const tabContent = document.getElementById('tab-content')
    if (activeTabElement && boxRef.current) {
      const containerWidth = boxRef.current.parentElement.offsetWidth
      const position = activeTabElement.offsetLeft / containerWidth

      gsap.to(boxRef.current, {
        x: activeTabElement.offsetLeft,
        width: activeTabElement.offsetWidth,
        duration: 0.3,
        ease: 'sine.inOut',
        borderColor: gsap.utils.interpolate(['#3B82F6', '#10B981', '#F59E0B'], position),
    })
        gsap.to(tabContent, {
        borderTopColor: gsap.utils.interpolate(['#3B82F6', '#10B981', '#F59E0B'], position),
        duration: 0.3,
        ease: 'sine.inOut',
        })
    }
  }, [activeTab])

  return (
    (<div className=" bg-white rounded-lg shadow-lg overflow-hidden max-w-full">
      <div className="m-auto max-w-2xl relative">
        <div
          ref={boxRef}
          className="border-2 z-10 absolute bottom-0 transition-all duration-300 rounded-t-3xl"
          style={{ left: 0, width: '25%', height: '50px', borderBottomWidth:'0px' }} />
        <div className="flex flex-row">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              id={tab.id}
              className={`z-30 flex-1 text-center py-3 px-4 sm:py-4 sm:px-6 focus:outline-none transition-colors duration-300 ${
                activeTab === tab.id ? 'text-blue-600' : 'text-gray-600 hover:text-blue-500'
              }`}
              onClick={() => setActiveTab(tab.id)}>
              {tab.label}
            </button>
          ))}
        </div>
      </div>
      <div id="tab-content" className="border-2 p-4 sm:p-6">
        {tabs.map((tab) => (
          <div
            key={tab.id}
            className={`transition-opacity duration-300 ${
              activeTab === tab.id ? 'opacity-100' : 'opacity-0 absolute'
            }`}>
                    <section ref={productsRef} className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mb-16">
                      {products.map((product, index) => (
                        <HorizontalProductCard key={index} product={product} />
                      ))}
                    </section>
          </div>
        ))}
      </div>
    </div>)
  );
}

