"use client"

import React, { useState, useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap'

const tabs = [
  { id: 'tab1', label: 'Tab 1', content: 'This is the content for Tab 1.' },
  { id: 'tab2', label: 'Tab 2', content: 'Here is the content for Tab 2.' },
  { id: 'tab3', label: 'Tab 3', content: 'And this is what you see in Tab 3.' },
]

export default function TabbedInterface() {
  const [activeTab, setActiveTab] = useState(tabs[0].id)
  const boxRef = useRef(null)

  useLayoutEffect(() => {
    const activeTabElement = document.getElementById(activeTab)
    if (activeTabElement && boxRef.current) {
      const containerWidth = boxRef.current.parentElement.offsetWidth
      const position = activeTabElement.offsetLeft / containerWidth

      gsap.to(boxRef.current, {
        x: activeTabElement.offsetLeft,
        width: activeTabElement.offsetWidth,
        duration: 0.3,
        ease: 'power2.inOut',
        backgroundColor: gsap.utils.interpolate(['#3B82F6', '#10B981', '#F59E0B'], position),
      })
    }
  }, [activeTab])

  return (
    (<div className="bg-white rounded-lg shadow-lg overflow-hidden max-w-full">
      <div className="relative w-max-">
        <div
          ref={boxRef}
          className="z-10 absolute bottom-0 transition-all duration-300 rounded-t-md"
          style={{ left: 0, width: '33.33%', height: '10px' }} />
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
      <div className="p-4 sm:p-6">
        {tabs.map((tab) => (
          <div
            key={tab.id}
            className={`transition-opacity duration-300 ${
              activeTab === tab.id ? 'opacity-100' : 'opacity-0 absolute'
            }`}>
            {tab.content}
          </div>
        ))}
      </div>
    </div>)
  );
}

