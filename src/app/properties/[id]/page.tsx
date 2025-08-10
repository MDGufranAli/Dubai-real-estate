import MainLayout from '@/components/layout/MainLayout';
import Image from 'next/image';
import { notFound } from 'next/navigation';

interface Property {
  id: string;
  title: string;
  price: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  type: string;
  location: string;
  featured: boolean;
  image: string;
  description: string;
}

export default async function PropertyDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id: routeId } = await params;

  // NOTE: In a real-world app this data would come from an API or DB.
  const properties: Property[] = [
    {
      id: 'prop1', // also matches numeric "1" via possibleIds
      title: 'Palm Jumeirah Villa',
      price: 'AED 25,000,000',
      bedrooms: 6,
      bathrooms: 7,
      area: 12000,
      type: 'villa',
      location: 'Palm Jumeirah',
      featured: true,
      image: '/images/property-1.png',
      description:
        'Spectacular 6-bedroom villa with private beach access and panoramic sea views. Features include infinity pool, smart home technology, and private elevator.',
    },
    {
      id: 'prop2',
      title: 'Downtown Penthouse',
      price: 'AED 18,500,000',
      bedrooms: 4,
      bathrooms: 5,
      area: 8500,
      type: 'apartment',
      location: 'Downtown Dubai',
      featured: true,
      image: '/images/property-2.png',
      description:
        'Luxurious 4-bedroom penthouse with unobstructed views of Burj Khalifa. Features floor-to-ceiling windows, private terrace, and premium finishes throughout.',
    },
    // Add remaining sample data or fetch from API
  ];

  // Accept both numeric ("1") and string ("prop1") ids
  const possibleIds = [routeId, `prop${routeId}`];
  const property = properties.find((p) => possibleIds.includes(p.id));

  if (!property) return notFound();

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
              <li>
                <strong>Bedrooms:</strong> {property.bedrooms}
              </li>
              <li>
                <strong>Bathrooms:</strong> {property.bathrooms}
              </li>
              <li>
                <strong>Area:</strong> {property.area.toLocaleString()} sqft
              </li>
              <li>
                <strong>Location:</strong> {property.location}
              </li>
              <li>
                <strong>Type:</strong> {property.type}
              </li>
            </ul>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
