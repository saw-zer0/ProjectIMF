import Image from 'next/image'
import { Button } from "@/components/ui/button"
import Header from '@/components/Header'
import AnimatedContent from '@/components/AnimatedContent'
import SquigglyBackground from '@/components/SquigglyBackground'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#fff6f6]">
      <SquigglyBackground />
      <Header />

      <AnimatedContent>
        <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <section className="banner mb-16">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#f875aa] mb-6 text-center">About BabyNurture</h1>
            <p className="text-lg sm:text-xl text-gray-600 mb-8 text-center max-w-3xl mx-auto">
              At BabyNurture, we're dedicated to providing the best nutrition for your little ones. Our journey began with a simple mission: to create baby formula that's as close to nature as possible.
            </p>
          </section>

          <section className="our-story mb-16 bg-[#ffdfdf] rounded-lg p-8">
            <div className="flex flex-col md:flex-row items-center">
              <div className="md:w-1/2 mb-8 md:mb-0 md:pr-8">
                <h2 className="text-2xl sm:text-3xl font-bold text-[#f875aa] mb-4">Our Story</h2>
                <p className="text-gray-600 mb-4">
                  Founded by parents who understand the importance of quality nutrition, BabyNurture was born out of love and a commitment to excellence. We've partnered with leading nutritionists and pediatricians to develop formulas that support your baby's growth and development.
                </p>
                <p className="text-gray-600">
                  Our team is passionate about creating products that give parents peace of mind and babies the best start in life.
                </p>
              </div>
              <div className="md:w-1/2">
                <Image
                  src="/placeholder.svg?height=300&width=400"
                  alt="BabyNurture founders"
                  width={400}
                  height={300}
                  className="rounded-lg shadow-lg"
                />
              </div>
            </div>
          </section>

          <section className="our-values mb-16">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#f875aa] mb-6 text-center">Our Values</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { title: "Quality", description: "We use only the finest, carefully sourced ingredients." },
                { title: "Safety", description: "Rigorous testing ensures the highest standards of safety." },
                { title: "Innovation", description: "We're constantly researching to improve our formulas." },
                { title: "Transparency", description: "We believe in clear, honest communication with parents." },
                { title: "Sustainability", description: "Our packaging and practices prioritize the environment." },
                { title: "Support", description: "We're here to support parents every step of the way." }
              ].map((value, index) => (
                <div key={index} className="value-item bg-white rounded-lg shadow-lg p-6">
                  <h3 className="text-xl font-semibold text-[#f875aa] mb-2">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="our-commitment bg-[#aedefc] rounded-lg p-8 mb-16">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4 text-center">Our Commitment</h2>
            <p className="text-white text-center mb-6">
              We're committed to supporting your baby's health and happiness. That's why we:
            </p>
            <ul className="list-disc list-inside text-white mb-6 max-w-2xl mx-auto">
              <li>Use organic ingredients whenever possible</li>
              <li>Avoid artificial additives and preservatives</li>
              <li>Tailor our formulas to different stages of development</li>
              <li>Continuously research and improve our products</li>
              <li>Provide educational resources for parents</li>
            </ul>
            <div className="text-center">
              <Button className="bg-white text-[#f875aa] hover:bg-[#ffdfdf]">Learn More About Our Process</Button>
            </div>
          </section>

          <section className="cta text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#f875aa] mb-4">Join the BabyNurture Family</h2>
            <p className="text-lg sm:text-xl text-gray-600 mb-6">
              Experience the difference of thoughtfully crafted baby formula. Your little one deserves the best start in life.
            </p>
            <Button className="bg-[#f875aa] hover:bg-[#e6648e] text-white text-lg px-8 py-3">
              Shop Our Products
            </Button>
          </section>
        </main>
      </AnimatedContent>

      <footer className="bg-[#aedefc] py-6 mt-12">
        <div className="container mx-auto px-4 text-center text-white">
          <p className="text-sm sm:text-base">&copy; 2023 BabyNurture. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

