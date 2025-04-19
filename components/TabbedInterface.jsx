"use client"

import { useState, useRef, useLayoutEffect } from "react"
import { gsap } from "gsap"
import ProductCard from "./ProductCard"
import { ChevronDown } from "lucide-react"
import IMFJunior from "./IMFJunior"
import products from "@/app/tabbed-page/products"
import ProductDetailsComponent from "./ProductDetailsComponent"

const tabs = [
  {
    id: "tab1",
    label: "Infant Milk",
    content: [
      {
        name: "IMF PREMIUM 1",
        shortDescription: "Infant milk formula for newborns and infants up to 6 months.",
        image: "/IMF_5.png",
        fullDescription:
          "IMF PREMIUM infant milk formula with a balanced composition for new-born babies and infants from the first day up until 6 months of life.",
        ageRange: "0-6 months",
        variants: ["200g", "400g"],
        preparation:
          "Wash hands and sterilize utensils. Heat drinking water, cool to lukewarm. Add required amount of powder to water as per feeding table. Mix until dissolved. Test temperature before feeding.",
        storage:
          "Store in cool, dry conditions away from direct heat. Use within 3 weeks of opening. Reclose can after each use.",
        component: <ProductDetailsComponent {...products["imf-premium-1"]} />,
      },
      {
        name: "IMF PREMIUM 1",
        shortDescription: "Infant milk formula for newborns and infants up to 6 months.",
        image: "/IMF_3.png",
        fullDescription:
          "IMF PREMIUM infant milk formula with a balanced composition for new-born babies and infants from the first day up until 6 months of life.",
        ageRange: "0-6 months",
        variants: ["200g", "400g"],
        preparation:
          "Wash hands and sterilize utensils. Heat drinking water, cool to lukewarm. Add required amount of powder to water as per feeding table. Mix until dissolved. Test temperature before feeding.",
        storage:
          "Store in cool, dry conditions away from direct heat. Use within 3 weeks of opening. Reclose can after each use.",
        component: <ProductDetailsComponent {...products["imf-premium-1"]} />,
      },
    ],
  },
  {
    id: "tab2",
    label: "Follow Up",
    content: [
      {
        name: "IMF PREMIUM 2",
        shortDescription: "Follow-up formula for infants from 6 to 12 months.",
        image: "/IMF_6.png",
        fullDescription: "Follow-up formula for infants from 6 to 12 months.",
        ageRange: "6-12 months",
        variants: ["400g", "800g"],
        preparation:
          "Wash hands and sterilize utensils. Heat drinking water, cool to lukewarm. Add required amount of powder to water as per feeding table. Mix until dissolved. Test temperature before feeding.",
        storage:
          "Store in cool, dry conditions away from direct heat. Use within 3 weeks of opening. Reclose can after each use.",
        component: <ProductDetailsComponent {...products["imf-premium-2"]} />,

      },
      {
        name: "IMF PREMIUM 3",
        shortDescription: "Follow-up formula for children from 12 to 24 months.",
        image: "/IMF_2.png",
        fullDescription: "Follow-up formula for children from 12 to 24 months.",
        ageRange: "12-24 months",
        variants: ["400g", "800g"],
        preparation:
          "Wash hands and sterilize utensils. Heat drinking water, cool to lukewarm. Add required amount of powder to water as per feeding table. Mix until dissolved. Test temperature before feeding.",
        storage:
          "Store in cool, dry conditions away from direct heat. Use within 3 weeks of opening. Reclose can after each use.",
        component: <ProductDetailsComponent {...products["imf-premium-3"]} />,

      },
    ],
  },
  {
    id: "tab3",
    label: "Low Birth Weight Formula",
    content: [
      {
        name: "IMF PREMIUM LBW",
        shortDescription: "Formula for premature or low birth weight infants.",
        image: "/IMF_1.png",
        fullDescription: "Formula for premature or low birth weight infants.",
        ageRange: "0-12 months",
        variants: ["400g"],
        preparation:
          "Wash hands and sterilize utensils. Heat drinking water, cool to lukewarm. Add required amount of powder to water as per feeding table. Mix until dissolved. Test temperature before feeding.",
        storage:
          "Store in cool, dry conditions away from direct heat. Use within 3 weeks of opening. Reclose can after each use.",
        component: <ProductDetailsComponent {...products["imf-premium-lbw"]} />,

      },
    ],
  },
  {
    id: "tab4",
    label: "Lactose Free Formula",
    content: [
      {
        name: "IMF PREMIUM LF",
        shortDescription: "Lactose and sucrose free formula for infants with intolerances.",
        image: "/IMF_4.png",
        fullDescription: "Lactose and sucrose free formula for infants with intolerances.",
        ageRange: "0-12 months",
        variants: ["400g"],
        preparation:
          "Wash hands and sterilize utensils. Heat drinking water, cool to lukewarm. Add required amount of powder to water as per feeding table. Mix until dissolved. Test temperature before feeding.",
        storage:
          "Store in cool, dry conditions away from direct heat. Use within 3 weeks of opening. Reclose can after each use.",
        component: <ProductDetailsComponent {...products["imf-premium-lf"]} />,

      },
    ],
  },
  {
    id: "tab5",
    label: "Child Health",
    content: [
      {
        name: "IMF JUNIOR",
        shortDescription: "Nutritional supplement for children aged 2 to 12 years - Chocolate Flavour",
        image: "/IMF_choco.png",
        fullDescription: "Nutritional supplement for children aged 2 to 12 years - Chocolate Flavour",
        ageRange: "2-12 years",
        variants: ["500g"],
        preparation: "Mix with water or milk as per instructions on the packaging.",
        storage: "Store in cool, dry conditions away from direct heat. Use within 4 weeks of opening.",
        component: <IMFJunior />,
      },
      {
        name: "IMF JUNIOR",
        shortDescription: "Nutritional supplement for children aged 2 to 12 years - Vanilla Flavour",
        image: "/IMF_vanilla.png",
        fullDescription: "Nutritional supplement for children aged 2 to 12 years - Vanilla Flavour",
        ageRange: "2-12 years",
        variants: ["500g"],
        preparation: "Mix with water or milk as per instructions on the packaging.",
        storage: "Store in cool, dry conditions away from direct heat. Use within 4 weeks of opening.",
        component: <IMFJunior />,

      },
    ],
  },
  {
    id: "tab6",
    label: "Maternal Nutrition",
    content: [
      {
        name: "IMF MOM",
        shortDescription: "Nutritional supplement for mothers.",
        image: "/IMF_mom.png",
        fullDescription: "Nutritional supplement for mothers.",
        ageRange: "Adults",
        variants: ["30 sachets"],
        preparation: "Mix one sachet with 200ml of water or milk.",
        storage: "Store in cool, dry conditions away from direct heat.",
        component: <ProductDetailsComponent {...products["imf-mom"]} />,
      },
    ],
  },
  {
    id: "tab7",
    label: "Adult Nutrition",
    content: [
      {
        name: "IMF SANMAX Vanilla",
        shortDescription: "Special formula for medicinal use - Vanilla Flavour",
        image: "/Products/SanMax.png?height=300",
        fullDescription: "Special formula for medicinal use - Vanilla Flavour",
        ageRange: "0-12 months",
        variants: ["400g"],
        preparation:
          "Wash hands and sterilize utensils. Heat drinking water, cool to lukewarm. Add required amount of powder to water as per feeding table. Mix until dissolved. Test temperature before feeding.",
        storage:
          "Store in cool, dry conditions away from direct heat. Use within 3 weeks of opening. Reclose can after each use.",
        component: <ProductDetailsComponent {...products["imf-sanmax"]} />,

      },
    ],
  },
  {
    id: "tab8",
    label: "Wellness",
    content: [
      {
        name: "Cocosure 200ml",
        shortDescription: "Wellness oil - Coconut Flavour",
        image: "/Products/DSC01506.png",
        fullDescription: "lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        ageRange: "2-12 years",
        variants: ["200ml"],
        preparation: "Mix with water or milk as per instructions on the packaging.",
        storage: "Store in cool, dry conditions away from direct heat. Use within 4 weeks of opening.",
        component: <ProductDetailsComponent {...products["cocosure"]} />,
        
      },
      {
        name: "IMF MCT Oil 100ml",
        shortDescription: "MCT oil 100ml by IMF",
        image: "/Products/MCT_oil.png",
        fullDescription: "lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        ageRange: "2-12 years",
        variants: ["100ml"],
        preparation: "Mix with water or milk as per instructions on the packaging.",
        storage: "Store in cool, dry conditions away from direct heat. Use within 4 weeks of opening.",
        component: <ProductDetailsComponent {...products["imf-mct-oil"]} />,
        
      },
    ],
  },
  {
    id: "tab9",
    label: "Special Medicinal Food",
    content: [
      {
        name: "IMF Lacto D",
        shortDescription: "Special formula for medicinal use - Chocolate Flavour",
        image: "/Products/DSC01516.png",
        fullDescription: "Special formula for medicinal use - Chocolate Flavour",
        ageRange: "0-12 months",
        variants: ["400g"],
        preparation:
          "Wash hands and sterilize utensils. Heat drinking water, cool to lukewarm. Add required amount of powder to water as per feeding table. Mix until dissolved. Test temperature before feeding.",
        storage:
          "Store in cool, dry conditions away from direct heat. Use within 3 weeks of opening. Reclose can after each use.",
        component: <ProductDetailsComponent {...products["lacto-d"]} />,

        },
      {
        name: "IMF Lacto GG",
        shortDescription: "Special formula for medicinal use - Vanilla Flavour",
        image: "/Products/DSC01497.png",
        fullDescription: "Special formula for medicinal use - Vanilla Flavour",
        ageRange: "0-12 months",
        variants: ["400g"],
        preparation:
          "Wash hands and sterilize utensils. Heat drinking water, cool to lukewarm. Add required amount of powder to water as per feeding table. Mix until dissolved. Test temperature before feeding.",
        storage:
          "Store in cool, dry conditions away from direct heat. Use within 3 weeks of opening. Reclose can after each use.",
          component: <ProductDetailsComponent {...products["lacto-gg"]} />,
        
        },
    ],
  },
  // {
  //   id: "tab10",
  //   label: "Baby Food Cereals",
  //   content: [
  //     {
  //       name: "IMF Cereals",
  //       shortDescription: "Nutritional supplement for children aged 2 to 12 years - Chocolate Flavour",
  //       image: "/IMF_choco.png",
  //       fullDescription: "Nutritional supplement for children aged 2 to 12 years - Chocolate Flavour",
  //       ageRange: "2-12 years",
  //       variants: ["500g"],
  //       preparation: "Mix with water or milk as per instructions on the packaging.",
  //       storage: "Store in cool, dry conditions away from direct heat. Use within 4 weeks of opening.",
  //       component: <IMFJunior />,
  //     },
  //   ],
  // },
]

export default function TabbedInterface() {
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
        borderColor: gsap.utils.interpolate(["#FF69B4", "#615fff"], position),
        boxShadow:
          "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06), 0 -2px 4px -1px rgba(255, 255, 255, 0.1)",
      })

      gsap.to(tabContent, {
        borderTopColor: gsap.utils.interpolate(["#FF69B4", "#615fff"], position),
        duration: 0.3,
        ease: "sine.inOut",
      })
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
    <div className="bg-white rounded-lg shadow-lg overflow-hidden max-w-7xl mx-auto my-12">
      <div className="relative p-2 bg-blue-200 rounded-t-xl shadow-lg sm:overflow-hidden">
        <div className="hidden sm:block m-auto max-w-4xl">
          <div
            ref={boxRef}
            className="border-2 z-50 absolute top-0 transition-all duration-300 rounded-xl"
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
                className={`max-w-max z-30 flex-2 text-center py-3 px-4 sm:py-4 sm:px-4 focus:outline-none opacity-90 transition-colors duration-300 bg-gradient-to-t from-zinc-50 to-zinc-100 rounded-xl m-1 ${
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
                    ? "bg-gradient-to-r from-pink-400 to-indigo-300 text-white"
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
      <div id="tab-content" className="border-t-2 p-4 sm:p-8">
        {tabs.map((tab) => (
          <div key={tab.id} className={`${activeTab === tab.id ? "" : "hidden"}`}>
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

