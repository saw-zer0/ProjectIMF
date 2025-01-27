import Image from 'next/image'
import { Button } from "@/components/ui/button"
import AnimatedContent from '@/components/AnimatedContent'
import HorizontalSlider from '@/components/HorizontalSlider'
import Link from 'next/link'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#fff6f6] to-[#ffffff]">

      <AnimatedContent>
        <main className=" mx-auto  sm:px-6  py-12">
          <section className="bg-white banner mb-16 ">
            <div className="container mx-auto bg-[url('/about_powder.jpg')] bg-contain bg-center md:bg-left md:bg-contain bg-no-repeat py-8">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#f875aa] mb-6 text-center">About IMF</h1>
            <p className="text-lg sm:text-xl text-gray-600 mb-8 text-center max-w-3xl mx-auto">
            Our mission is to offer high-quality, scientifically-supported nutrition that helps individuals live healthier and more fulfilling lives. With a strong commitment to quality and research, IMF Life Sciences leads the way in nutritional science, ensuring that each product reflects our dedication to excellence.            </p>
            </div>
          </section>

          <section className=" container our-story mb-16 bg-[#ffdfdf] rounded-lg p-8">
            <div className="flex flex-col md:flex-row items-center justify-center w-full">
              <div className="md:w-1/2 mb-8 md:mb-0 md:pr-8">
                <h2 className="text-2xl sm:text-3xl font-bold text-center text-[#f875aa] mb-4">Story Of IMF</h2>
                <p className="text-gray-600 mb-4">
                IMF Life Sciences, our main goal is to improve people's lives through innovative solutions in the field of life sciences. We're a leading company that specializes in creating exceptional products, including formula milk, Pediatric nutrition and maternal nutrition.
    <br/>
    <br/>
What makes us unique is our strong focus on the well-being of mothers and families. We recognize the crucial role nutrition plays in shaping a healthy future, and our range of products is carefully formulated to support every stage of life.
<br/>
<br/>
IMF Life Sciences is powered by a team of experts devoted to pushing the boundaries of innovation. Our scientists, nutritionists, and researchers work together tirelessly to create products that not only meet but surpass the highest standards of quality and effectiveness.
<br/>
<br/>
As a socially responsible company, we take pride in our sustainable practices, making sure our products contribute not only to personal health but also to the well-being of our planet. Transparency, integrity, and a passion for advancing health sciences are the core values that define our company, making IMF Life Sciences your trusted partner on the journey to a healthier, happier life.
<br/>
<br/>
Join us as we continue to lead advancements in life sciences, dedicated to creating a world where well-being is a top priority. IMF Life Sciences – Nourishing Lives, Enriching Futures.                </p>
                <p className="text-gray-600">
                  Our team is passionate about creating products that give parents peace of mind and babies the best start in life.
                </p>
              </div>
              <div className="cta ">
                <Image
                  src="/baby_crawl.jpg"
                  alt="IMF founders"
                  width={400}
                  height={300}
                  className="rounded-lg shadow-lg"
                />
              </div>
            </div>
          </section>

          <section className=" container our-values mb-16">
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
            <h2 className="text-2xl sm:text-3xl font-bold text-stone-700 mb-4 text-center">Our Commitment</h2>
            <p className="text-white text-center mb-6 text-stone-700">
              We're committed to supporting your baby's health and happiness. That's why we:
            </p>
            <ul className="list-disc list-inside text-stone-700 mb-6 max-w-2xl mx-auto">
              <li>Use organic ingredients whenever possible</li>
              <li>Avoid artificial additives and preservatives</li>
              <li>Tailor our formulas to different stages of development</li>
              <li>Continuously research and improve our products</li>
              <li>Provide educational resources for parents</li>
            </ul>

          </section>

          <section className='my-12'>
            <HorizontalSlider/>
          </section>

          <section className="cta text-center my-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#f875aa] mb-4">Join the IMF Family</h2>
            <p className="text-lg sm:text-xl text-gray-600 mb-6">
              Experience the difference of thoughtfully crafted baby formula. Your little one deserves the best start in life.
            </p>
              <Link href="/products">
            <Button className="bg-[#f875aa] hover:bg-[#e6648e] text-white text-lg px-8 py-3">
              Shop Our Products
            </Button>
              </Link>
          </section>
        </main>
      </AnimatedContent>

    </div>
  )
}

