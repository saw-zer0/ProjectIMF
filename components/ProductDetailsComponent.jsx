import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const ProductSection = ({
  name,
  description,
  productInfo = [],
  additionalInfo = [],
  variants = [],
  preparation = [],
  storage,
  imageUrl,
}) => {
  return (
    <div className="container mx-auto px-4 py-8 h-[48rem] max-h-[80vh] overflow-y-scroll">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="relative h-[400px] rounded-lg overflow-hidden md:sticky top-8 md:top-16 md:h-[500px]">
          <Image src={imageUrl} alt={name} fill className="object-contain" priority />
        </div>

        <div>
          <h1 className="text-3xl font-bold mb-4">{name}</h1>
          <p className="text-gray-700 mb-6">{description}</p>

          {productInfo.length > 0 && (
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Product Information</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc pl-5 space-y-2">
                  {productInfo.map((info, index) => (
                    <li key={index}>{info}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}

          {variants.length > 0 && (
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Available Variants</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc pl-5 space-y-2">
                  {variants.map((variant, index) => (
                    <li key={index}>{variant}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      <Tabs defaultValue="nutrition" className="mt-12">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="nutrition">Nutritional Benefits</TabsTrigger>
          <TabsTrigger value="preparation">Preparation</TabsTrigger>
          <TabsTrigger value="storage">Storage</TabsTrigger>
        </TabsList>

        <TabsContent value="nutrition" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Nutritional Benefits</CardTitle>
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
          <Card>
            <CardHeader>
              <CardTitle>How to Prepare</CardTitle>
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
          <Card>
            <CardHeader>
              <CardTitle>Storage Instructions</CardTitle>
            </CardHeader>
            <CardContent>
              <p>{storage || "No storage information available."}</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default ProductSection

