import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const ProductSection = ({ name, imageUrl, productInfo, variants, additionalInfo, preparation, storage }) => {
  return (
    <section className="container mx-auto h-[48rem] max-h-[80vh] py-12 overflow-y-scroll">
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Image Section */}
        <div className="relative h-[400px] rounded-lg overflow-hidden md:sticky top-8 md:top-16 md:h-[500px] p-1 bg-gradient-to-br from-purple-500 to-indigo-500">
          <div className="relative h-full w-full bg-white rounded-lg overflow-hidden">
            <Image src={imageUrl || "/placeholder.svg"} alt={name} fill className="object-contain" priority />
          </div>
        </div>

        {/* Product Details Section */}
        <div>
          <h1 className="text-3xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
            {name}
          </h1>

          {/* Product Information Card */}
          <Card className="mb-6 bg-gradient-to-br from-slate-50 to-slate-100 border-none shadow-md">
            <CardHeader className="bg-gradient-to-r from-purple-100 to-indigo-100 rounded-t-lg">
              <CardTitle className="text-purple-800">Product Information</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc pl-5 space-y-2">
                {productInfo.map((info, index) => (
                  <li key={index}>{info}</li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Variants Card */}
          <Card className="mb-6 bg-gradient-to-br from-slate-50 to-slate-100 border-none shadow-md">
            <CardHeader className="bg-gradient-to-r from-indigo-100 to-purple-100 rounded-t-lg">
              <CardTitle className="text-indigo-800">Available Variants</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc pl-5 space-y-2">
                {variants.map((variant, index) => (
                  <li key={index}>{variant}</li>
                ))}
              </ul>
            </CardContent>
          </Card>

        </div>
      </div>
          {/* Tabs Section */}
          <Tabs defaultValue="nutrition" className="mt-12">
            <TabsList className="grid w-full grid-cols-3 bg-gradient-to-r from-purple-100 via-indigo-100 to-purple-100">
              <TabsTrigger
                value="nutrition"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-indigo-500 data-[state=active]:text-white"
              >
                Nutritional Benefits
              </TabsTrigger>
              <TabsTrigger
                value="preparation"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-indigo-500 data-[state=active]:text-white"
              >
                Preparation
              </TabsTrigger>
              <TabsTrigger
                value="storage"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-indigo-500 data-[state=active]:text-white"
              >
                Storage
              </TabsTrigger>
            </TabsList>

            <TabsContent value="nutrition" className="mt-6">
              <Card className="bg-gradient-to-br from-slate-50 to-slate-100 border-none shadow-md">
                <CardHeader className="bg-gradient-to-r from-purple-100 to-indigo-100 rounded-t-lg">
                  <CardTitle className="text-purple-800">Nutritional Benefits</CardTitle>
                </CardHeader>
                <CardContent>
                  {additionalInfo.length > 0 ? (
                    <ul className="list-disc pl-5 space-y-2">
                      {additionalInfo.map((info, index) => (
                        <li key={index}>{info}</li>
                      ))}
                    </ul>
                  ) : (
                    <p>Nutritional information to be available soon.</p>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="preparation" className="mt-6">
              <Card className="bg-gradient-to-br from-slate-50 to-slate-100 border-none shadow-md">
                <CardHeader className="bg-gradient-to-r from-indigo-100 to-purple-100 rounded-t-lg">
                  <CardTitle className="text-indigo-800">How to Prepare</CardTitle>
                </CardHeader>
                <CardContent>
                  {preparation.length > 0 ? (
                    <ol className="list-decimal pl-5 space-y-2">
                      {preparation.map((step, index) => (
                        <li key={index}>{step}</li>
                      ))}
                    </ol>
                  ) : (
                    <p>No preparation instructions available.</p>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="storage" className="mt-6">
              <Card className="bg-gradient-to-br from-slate-50 to-slate-100 border-none shadow-md">
                <CardHeader className="bg-gradient-to-r from-purple-100 to-indigo-100 rounded-t-lg">
                  <CardTitle className="text-purple-800">Storage Instructions</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>{storage || "No storage information available."}</p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
    </section>
  )
}

export default ProductSection
