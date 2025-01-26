"use client"

import React, { useState, useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap'
import HorizontalProductCard from '@/components/HorizontalProductCard'
import ProductCard from './ProductCard';


const tabs = [
  { id: 'tab1', label: '0-12', content: [
    { name: "IMF 1 200g", image: "/IMF_5.png",  },
    { name: "IMF 1 400g", image: "/IMF_3.png" },
    { name: "IMF 2", image: "/IMF_6.png" },
  ] },
  { id: 'tab2', label: '12-24', content: [
    { name: "IMF 1 200g", image: "/IMF_1.png",  },
    { name: "IMF 1 400g", image: "/IMF_2.png" },
    { name: "IMF 2", image: "/IMF_4.png" },
  ] },
  { id: 'tab3', label: 'Child', content: [
    { name: "IMF Junior", description: "Chocolate Flavour", image: "/IMF_choco.png",  },
    { name: "IMF Junior", description: "Vanilla Flavour", image: "/IMF_vanilla.png",  },
   
  ] },
  { id: 'tab4', label: 'Maternal', content: [
    { name: "IMF MOM", image: "/IMF_mom.png",  }
  ]},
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
    (<div className=" bg-white rounded-lg shadow-lg overflow-hidden pt-4 max-w-full my-12">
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
      <div id="tab-content" className="border-2 p-4 sm:p-4">
        {tabs.map((tab) => (
          <div
            key={tab.id}
            className={`transition-opacity duration-300 ${
              activeTab === tab.id ? 'opacity-100' : 'opacity-0 absolute'
            }`}>
                    <section ref={productsRef} className="grid grid-cols-1 gap-8 mb-16">
                      {tab.content.map((product, index) => (
                        <ProductCard key={index} product={product} imageOnLeft={ index%2 == 0 }/>
                      ))}
                    </section>
          </div>
        ))}
      </div>
    </div>)
  );
}

