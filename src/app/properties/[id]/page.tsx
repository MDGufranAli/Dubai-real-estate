import MainLayout from '@/components/layout/MainLayout'
import { properties } from '@/data/properties'
import Image from 'next/image'
import { notFound } from 'next/navigation'

export default async function PropertyDetail ({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  // Next 13.4+ passes params as a Promise
  const { id } = await params

  // Support both “123” and “prop123”
  const property = properties.find(p => {
    const pid = String(p.id)
    return pid === id || `prop${pid}` === id
  });

  if (!property) return notFound()

  return (
    <MainLayout>
      <section className="py-16">
        <div className="max-w-content mx-auto px-4 grid md:grid-cols-2 gap-12">
          <div>
            <Image
              src={property.image}
              alt={property.title}
              width={600}
              height={400}
              className="rounded-xl shadow-lg"
            />
          </div>

          <div>
            <h1 className="font-playfair text-3xl md:text-4xl mb-4 text-rich-navy">
              {property.title}
            </h1>
            <p className="text-desert-gold font-inter text-xl mb-6">
              {property.price}
            </p>
            <p className="font-inter text-rich-navy/80 leading-relaxed mb-6">
              {property.description}
            </p>

            <ul className="font-inter space-y-2">
              <li><strong>Bedrooms:</strong> {property.bedrooms}</li>
              <li><strong>Bathrooms:</strong> {property.bathrooms}</li>
              <li><strong>Area:</strong> {property.area.toLocaleString()} sqft</li>
              <li><strong>Location:</strong> {property.location}</li>
              <li><strong>Type:</strong> {property.type}</li>
            </ul>
          </div>
        </div>
      </section>
    </MainLayout>
  )
}