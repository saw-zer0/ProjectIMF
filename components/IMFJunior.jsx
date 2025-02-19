import Image from "next/image"

const IMFJunior = () => {
  return (
    <section className=" bg-white rounded-lg shadow-lg h-96 overflow-y-scroll my-8">
      <div className="md:flex container">
        <div className="md:w-1/3">
          <Image
            src="/IMF_choco.png"
            alt="IMF Chocolate Junior"
            width={200}
            height={200}
            className="w-auto h-96 object-contain"
          />
          <br/>
          <br/>
          <Image
            src="/IMF_vanilla.png"
            alt="IMF Chocolate Junior"
            width={200}
            height={200}
            className="w-auto h-96 object-contain"
          />
        </div>
        <div className="md:w-2/3 p-6">
          <h2 className="text-2xl font-bold mb-4">
            IMF JUNIOR CHOCOLATE AND VANILLA FLAVOUR (CHILD NUTRITION SUPPLEMENT)
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
            {["Height Growth", "Bone Strength", "Muscle Repair", "Higher Stamina", "Immunity"].map((benefit, index) => (
              <div key={index} className="text-center">
                <Image
                  src={`/${benefit}.png`}
                  alt={benefit}
                  width={50}
                  height={50}
                  className="mx-auto mb-2"
                />
                <p>{benefit}</p>
              </div>
            ))}
          </div>
          <h3 className="text-xl font-semibold mb-2">Key Features:</h3>
          <ul className="list-disc list-inside mb-4">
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
              <li key={index}>{feature}</li>
            ))}
          </ul>
          <h3 className="text-xl font-semibold mb-2">Recommended for children who have:</h3>
          <ul className="list-disc list-inside mb-4">
            {[
              "Under Weight & Height",
              "Picky & Selective Eating Habits",
              "Low Immunity & Frequent illness",
              "Low Concentration & Focus",
              "Low Energy & Stamina",
              "Weak Bones & Muscles",
              "Unhealthy Digestion & Constipation",
            ].map((condition, index) => (
              <li key={index}>{condition}</li>
            ))}
          </ul>
          <h3 className="text-xl font-semibold mb-2">Additional Benefits:</h3>
          <ul className="list-disc list-inside mb-4">
            {[
              "Triple protein formula for energy",
              "Fortified with essential vitamins & minerals to support immunity & growth",
              "Complete & Balanced Nutrition Supplement – Scientifically Formulated Health Drink For Children With all vital Nutrients Including Carbohydrate, Protein, Vitamins, & Minerals",
              "Vital Nutrients – Formulated with essential Nutrients that provide complete and balanced nutrition to help support height & weight gain, immunity, and brain development of child",
              "Growth Plus Immunity – Contains Prebiotics, Zinc, Selenium, Copper, Vitamin A, C & E. The unique mix helps support immunity. A healthy immune system means healthy growth + immunity",
              "Supports brain development – With DHA + Iron + Iodine – for brain development",
            ].map((benefit, index) => (
              <li key={index}>{benefit}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="container bg-gray-100 p-6">
        <p className="mb-4">
          IMF Junior Nutritional Supplement Powder Drink Instant Beverage Mix fortified with essential nutrients, DHA,
          Bovine Colostrum, Prebiotics & Probiotics for their overall health care. With Real Vanilla & Delicious
          Chocolate is a perfect match for your growing kids.
        </p>
        <p className="mb-4">
          IMF Junior is a specially formulated, balanced nutritional supplement that promotes all round physical and
          mental growth in children during the critical growing up years. It contains high protein content for physical
          growth, DHA for mental development and all essential vitamins and minerals.
        </p>
        <p className="mb-4">
          IMF Junior is full of the right amount of nutrients needed for your child to build a strong immune system and
          for him to recover faster and better from weakness.
        </p>
        <h3 className="text-xl font-semibold mb-2">Variants:</h3>
        <ul className="list-disc list-inside mb-4">
          <li>IMF JUNIOR VANILLA – 400 g</li>
          <li>IMF JUNIOR CHOCOLATE – 400 g</li>
        </ul>
      </div>
    </section>
  )
}

export default IMFJunior

