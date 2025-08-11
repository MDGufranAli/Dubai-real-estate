export interface Property {
  id: number | string;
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

export const properties: Property[] = [
  {
    id: 1,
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
    id: 2,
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
  {
    id: 'prop3',
    title: 'Emirates Hills Mansion',
    price: 'AED 40,000,000',
    bedrooms: 7,
    bathrooms: 9,
    area: 18000,
    type: 'villa',
    location: 'Emirates Hills',
    featured: true,
    image: '/images/property-3.png',
    description:
      'Opulent 7-bedroom mansion overlooking the golf course. Features include home theater, indoor swimming pool, and landscaped gardens.',
  },
  {
    id: 'prop4',
    title: 'Dubai Marina Apartment',
    price: 'AED 8,200,000',
    bedrooms: 3,
    bathrooms: 4,
    area: 3200,
    type: 'apartment',
    location: 'Dubai Marina',
    featured: false,
    image: '/images/property-4.png',
    description:
      'Premium 3-bedroom apartment with marina views. Features include designer kitchen, private balcony, and access to world-class amenities.',
  },
  {
    id: 5,
    title: 'Bluewaters Island Penthouse',
    price: 'AED 15,000,000',
    bedrooms: 4,
    bathrooms: 5,
    area: 6000,
    type: 'apartment',
    location: 'Bluewaters Island',
    featured: false,
    image: '/images/property-1.png',
    description:
      'Exclusive 4-bedroom penthouse with breathtaking views of the Arabian Gulf and Dubai Eye. Features include private pool and smart home technology.',
  },
  {
    id: 6,
    title: 'District One Mansion',
    price: 'AED 32,000,000',
    bedrooms: 6,
    bathrooms: 8,
    area: 15000,
    type: 'villa',
    location: 'District One',
    featured: false,
    image: '/images/property-2.png',
    description:
      'Luxurious 6-bedroom mansion with Crystal Lagoon views. Features include contemporary design, smart home automation, and expansive outdoor entertaining areas.',
  },
  {
    id: 7,
    title: 'DIFC Luxury Apartment',
    price: 'AED 12,500,000',
    bedrooms: 3,
    bathrooms: 4,
    area: 4000,
    type: 'apartment',
    location: 'DIFC',
    featured: true,
    image: '/images/property-3.png',
    description:
      'Sophisticated 3-bedroom residence in the heart of Dubai\'s financial district. Features include designer finishes, floor-to-ceiling windows, and stunning city views.',
  },
  {
    id: 8,
    title: 'Jumeirah Bay Island Villa',
    price: 'AED 50,000,000',
    bedrooms: 5,
    bathrooms: 7,
    area: 10000,
    type: 'villa',
    location: 'Jumeirah Bay Island',
    featured: true,
    image: '/images/property-4.png',
    description:
      'Exclusive 5-bedroom beachfront villa on Jumeirah Bay Island with private pool, rooftop terrace, and panoramic sea views.',
  },
];
