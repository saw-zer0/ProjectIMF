import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"

const IMFJunior = () => {
  return (
    <section className="container mx-auto bg-white h-[48rem] max-h-[80vh] no-scrollbar srounded-xl shadow-xl overflow-y-scroll my-12">
      {/* Product Header */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 p-6 text-white">
        <h2 className="text-2xl md:text-3xl font-bold">IMF JUNIOR CHOCOLATE AND VANILLA FLAVOUR</h2>
        <p className="text-purple-100 mt-2">CHILD NUTRITION SUPPLEMENT</p>
      </div>

      <div className="md:flex">
        {/* Product Images */}
        <div className="md:w-1/3 bg-gradient-to-b from-purple-50 to-indigo-50 p-4">
          <div className="sticky top-4">
            <div className="p-1 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-lg mb-6">
              <div className="bg-white rounded-lg p-2">
                <Image
                  src="/IMF_choco.png"
                  alt="IMF Chocolate Junior"
                  width={200}
                  height={200}
                  className="w-auto h-64 object-contain mx-auto"
                />
              </div>
            </div>

            <div className="p-1 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-lg">
              <div className="bg-white rounded-lg p-2">
                <Image
                  src="/IMF_vanilla.png"
                  alt="IMF Vanilla Junior"
                  width={200}
                  height={200}
                  className="w-auto h-64 object-contain mx-auto"
                />
              </div>
            </div>

            <div className="mt-6 text-center">
              <span className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-sm font-medium">
                400g Pack Size
              </span>
            </div>
          </div>
        </div>

        {/* Product Details */}
        <div className="md:w-2/3 p-6 max-h-[800px] overflow-y-auto">
          {/* Benefits Icons */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold mb-4 bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
              Key Benefits
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {["Height Growth", "Bone Strength", "Muscle Repair", "Higher Stamina", "Immunity"].map(
                (benefit, index) => (
                  <Card
                    key={index}
                    className="bg-gradient-to-br from-slate-50 to-slate-100 border-none shadow-sm hover:shadow-md transition-shadow"
                  >
                    <CardContent className="p-4 text-center">
                      <div className="w-12 h-12 mx-auto mb-2 bg-gradient-to-br from-purple-100 to-indigo-100 rounded-full flex items-center justify-center">
                        <Image src={`/${benefit}.png`} alt={benefit} width={30} height={30} className="mx-auto" />
                      </div>
                      <p className="text-sm font-medium text-gray-700">{benefit}</p>
                    </CardContent>
                  </Card>
                ),
              )}
            </div>
          </div>

          {/* Key Features */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold mb-4 bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
              Key Features
            </h3>
            <Card className="bg-gradient-to-br from-slate-50 to-slate-100 border-none shadow-md">
              <CardContent className="p-4">
                <ul className="space-y-2">
                  {[
                    "Scientifically designed as per ICMR Guidelines with 40+ vital Micro & Macro Nutrients",
                    "Provides best high quality protein with PDCAAS – 1",
                    "High Milk (Whey+ Casein) Protein & DHA",
                    "Supports overall growth and development of children",
                    "Premium Blend of Whey+Casein Protein with DHA iron and iodine",
                    "Contains 35 vital nutrients",
                    "Supports brain development",
                    "For overall growth and immunity",
                    "100% vegetarian source",
                  ].map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <span className="inline-block w-5 h-5 mr-2 rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 flex-shrink-0 flex items-center justify-center text-white text-xs">
                        ✓
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Recommended for */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold mb-4 bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
              Recommended for children who have
            </h3>
            <Card className="bg-gradient-to-br from-slate-50 to-slate-100 border-none shadow-md">
              <CardContent className="p-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {[
                    "Under Weight & Height",
                    "Picky & Selective Eating Habits",
                    "Low Immunity & Frequent illness",
                    "Low Concentration & Focus",
                    "Low Energy & Stamina",
                    "Weak Bones & Muscles",
                    "Unhealthy Digestion & Constipation",
                  ].map((condition, index) => (
                    <div key={index} className="flex items-center">
                      <span className="inline-block w-5 h-5 mr-2 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex-shrink-0 flex items-center justify-center text-white text-xs">
                        ✓
                      </span>
                      <span>{condition}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Additional Benefits */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold mb-4 bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
              Additional Benefits
            </h3>
            <Card className="bg-gradient-to-br from-slate-50 to-slate-100 border-none shadow-md">
              <CardContent className="p-4">
                <ul className="space-y-3">
                  {[
                    "Triple protein formula for energy",
                    "Fortified with essential vitamins & minerals to support immunity & growth",
                    "Complete & Balanced Nutrition Supplement – Scientifically Formulated Health Drink For Children With all vital Nutrients Including Carbohydrate, Protein, Vitamins, & Minerals",
                    "Vital Nutrients – Formulated with essential Nutrients that provide complete and balanced nutrition to help support height & weight gain, immunity, and brain development of child",
                    "Growth Plus Immunity – Contains Prebiotics, Zinc, Selenium, Copper, Vitamin A, C & E. The unique mix helps support immunity. A healthy immune system means healthy growth + immunity",
                    "Supports brain development – With DHA + Iron + Iodine – for brain development",
                  ].map((benefit, index) => (
                    <li key={index} className="flex items-start">
                      <span className="inline-block w-5 h-5 mr-2 mt-0.5 rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 flex-shrink-0 flex items-center justify-center text-white text-xs">
                        ✓
                      </span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Product Description */}
      <div className="bg-gradient-to-r from-purple-50 to-indigo-50 p-6">
        <div className="max-w-4xl mx-auto">
          <p className="mb-4 leading-relaxed">
            IMF Junior Nutritional Supplement Powder Drink Instant Beverage Mix fortified with essential nutrients, DHA,
            Bovine Colostrum, Prebiotics & Probiotics for their overall health care. With Real Vanilla & Delicious
            Chocolate is a perfect match for your growing kids.
          </p>
          <p className="mb-4 leading-relaxed">
            IMF Junior is a specially formulated, balanced nutritional supplement that promotes all round physical and
            mental growth in children during the critical growing up years. It contains high protein content for
            physical growth, DHA for mental development and all essential vitamins and minerals.
          </p>
          <p className="mb-4 leading-relaxed">
            IMF Junior is full of the right amount of nutrients needed for your child to build a strong immune system
            and for him to recover faster and better from weakness.
          </p>
        </div>
      </div>

      {/* Product Variants */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 p-6 text-white">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-xl font-semibold mb-4">Available Variants</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mr-4">
                  <div className="w-8 h-8 bg-yellow-100 rounded-full"></div>
                </div>
                <div>
                  <h4 className="font-medium">IMF JUNIOR VANILLA</h4>
                  <p className="text-sm text-purple-100">400g Pack</p>
                </div>
              </div>
            </div>
            <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mr-4">
                  <div className="w-8 h-8 bg-brown-500 rounded-full"></div>
                </div>
                <div>
                  <h4 className="font-medium">IMF JUNIOR CHOCOLATE</h4>
                  <p className="text-sm text-purple-100">400g Pack</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default IMFJunior
