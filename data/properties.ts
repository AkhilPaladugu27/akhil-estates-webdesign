import type { Property } from "@/types";

function img(id: string, alt: string) {
  return { src: `https://images.unsplash.com/${id}?q=80&w=1600&auto=format&fit=crop`, alt };
}

export const properties: Property[] = [
  {
    id: "1",
    slug: "azure-cliffside-villa",
    title: "Azure Cliffside Villa",
    type: "villa",
    status: "for-sale",
    price: 4850000,
    location: "Malibu, California",
    address: "1420 Pacific Coast Hwy, Malibu, CA 90265",
    lat: 34.0259,
    lng: -118.7798,
    beds: 5,
    baths: 6,
    area: 6200,
    yearBuilt: 2021,
    featured: true,
    description:
      "Perched above the Pacific, Azure Cliffside Villa pairs uncompromising modern architecture with sweeping ocean views. Floor-to-ceiling glass, a cantilevered infinity pool, and a private wellness wing make this one of the coast's most coveted addresses.",
    amenities: ["Infinity Pool", "Home Theater", "Wine Cellar", "Smart Home", "Private Gym", "Ocean View", "Elevator", "3-Car Garage"],
    images: [
      img("photo-1613977257363-707ba9348227", "Modern villa exterior with pool"),
      img("photo-1600596542815-ffad4c1539a9", "Living room with ocean view"),
      img("photo-1600607687939-ce8a6c25118c", "Modern kitchen"),
      img("photo-1600585154340-be6161a56a0c", "Primary bedroom"),
      img("photo-1600607687644-aac4c3eac7f4", "Spa bathroom"),
    ],
    floorPlans: [
      { name: "Ground Floor", size: "3,100 sqft", bedrooms: 2, bathrooms: 2, image: img("photo-1600566753086-00f18fb6b3ea", "Floor plan").src },
      { name: "Upper Floor", size: "3,100 sqft", bedrooms: 3, bathrooms: 4, image: img("photo-1600566753086-00f18fb6b3ea", "Floor plan").src },
    ],
    agentId: "a1",
  },
  {
    id: "2",
    slug: "skyline-penthouse-residence",
    title: "Skyline Penthouse Residence",
    type: "penthouse",
    status: "for-sale",
    price: 6200000,
    location: "Manhattan, New York",
    address: "432 Park Ave, New York, NY 10022",
    lat: 40.7614,
    lng: -73.9714,
    beds: 4,
    baths: 5,
    area: 4800,
    yearBuilt: 2019,
    featured: true,
    description:
      "A crown-jewel penthouse with 360-degree skyline views, private elevator entry, and a wraparound terrace built for entertaining. Interiors by an award-winning studio blend warm materials with museum-grade finishes.",
    amenities: ["Private Elevator", "Wraparound Terrace", "Concierge", "Wine Room", "Smart Home", "City View", "Gym Access", "Valet Parking"],
    images: [
      img("photo-1512917774080-9991f1c4c750", "Penthouse skyline view"),
      img("photo-1524758631624-e2822e304c36", "Living room interior"),
      img("photo-1560185893-a55cbc8c57e8", "Modern kitchen island"),
      img("photo-1616486338812-3dadae4b4ace", "Bedroom with view"),
      img("photo-1584622650111-993a426fbf0a", "Terrace lounge"),
    ],
    floorPlans: [
      { name: "Main Level", size: "2,400 sqft", bedrooms: 2, bathrooms: 2, image: img("photo-1600047509807-ba8f99d2cdde", "Floor plan").src },
      { name: "Upper Level", size: "2,400 sqft", bedrooms: 2, bathrooms: 3, image: img("photo-1600047509807-ba8f99d2cdde", "Floor plan").src },
    ],
    agentId: "a2",
  },
  {
    id: "3",
    slug: "willow-creek-estate",
    title: "Willow Creek Estate",
    type: "estate",
    status: "for-sale",
    price: 8950000,
    location: "Aspen, Colorado",
    address: "88 Willow Creek Rd, Aspen, CO 81611",
    lat: 39.1911,
    lng: -106.8175,
    beds: 7,
    baths: 9,
    area: 9800,
    yearBuilt: 2018,
    featured: true,
    description:
      "Set on 4 private acres framed by aspen groves and mountain peaks, this timber-and-stone estate offers a heated motor court, indoor-outdoor great room, and a guest house for visiting family.",
    amenities: ["Guest House", "Ski Room", "Sauna", "Home Theater", "Wine Cellar", "Mountain View", "Heated Driveway", "6-Car Garage"],
    images: [
      img("photo-1600585154526-990dced4db0d", "Mountain estate exterior"),
      img("photo-1493809842364-78817add7ffb", "Great room with fireplace"),
      img("photo-1600210492486-724fe5c67fb0", "Chef's kitchen"),
      img("photo-1615874959474-d609969a20ed", "Primary suite"),
      img("photo-1600210491892-03d54c0aaf87", "Spa bathroom"),
    ],
    floorPlans: [
      { name: "Main Level", size: "4,900 sqft", bedrooms: 3, bathrooms: 4, image: img("photo-1600566753190-17f0baa2a6c3", "Floor plan").src },
      { name: "Lower Level", size: "4,900 sqft", bedrooms: 4, bathrooms: 5, image: img("photo-1600566753190-17f0baa2a6c3", "Floor plan").src },
    ],
    agentId: "a3",
  },
  {
    id: "4",
    slug: "the-heron-townhouse",
    title: "The Heron Townhouse",
    type: "townhouse",
    status: "for-rent",
    price: 12500,
    rentPeriod: "month",
    location: "Georgetown, Washington D.C.",
    address: "2210 O St NW, Washington, DC 20007",
    lat: 38.9097,
    lng: -77.0654,
    beds: 4,
    baths: 4,
    area: 3400,
    yearBuilt: 2016,
    featured: false,
    description:
      "A restored Federal-style townhouse blending historic brick facades with a fully reimagined modern interior, private garden, and rooftop deck overlooking the Potomac.",
    amenities: ["Rooftop Deck", "Private Garden", "Fireplace", "Smart Home", "Wine Fridge", "Garage Parking"],
    images: [
      img("photo-1570129477492-45c003edd2be", "Townhouse exterior"),
      img("photo-1523217582562-09d0def993a6", "Living room"),
      img("photo-1556911220-e15b29be8c8f", "Kitchen"),
      img("photo-1560185127-6ed189bf02f4", "Bedroom"),
    ],
    floorPlans: [
      { name: "Full Layout", size: "3,400 sqft", bedrooms: 4, bathrooms: 4, image: img("photo-1600566753375-967bb04f6ba1", "Floor plan").src },
    ],
    agentId: "a2",
  },
  {
    id: "5",
    slug: "sapphire-bay-apartment",
    title: "Sapphire Bay Apartment",
    type: "apartment",
    status: "for-rent",
    price: 7200,
    rentPeriod: "month",
    location: "Miami Beach, Florida",
    address: "1000 S Pointe Dr, Miami Beach, FL 33139",
    lat: 25.7702,
    lng: -80.1332,
    beds: 3,
    baths: 3,
    area: 2100,
    yearBuilt: 2020,
    featured: false,
    description:
      "Bright and airy bay-front residence with a wraparound balcony, resort-style amenities, and direct access to the marina promenade.",
    amenities: ["Bay View", "Balcony", "Pool Access", "Gym Access", "Concierge", "Valet Parking"],
    images: [
      img("photo-1502672260266-1c1ef2d93688", "Bay front apartment building"),
      img("photo-1484154218962-a197022b5858", "Living room with balcony"),
      img("photo-1484101403633-562f891dc89a", "Modern kitchen"),
      img("photo-1522708323590-d24dbb6b0267", "Bedroom with bay view"),
    ],
    floorPlans: [
      { name: "Full Layout", size: "2,100 sqft", bedrooms: 3, bathrooms: 3, image: img("photo-1600566753229-3ce1c3ba0e3c", "Floor plan").src },
    ],
    agentId: "a4",
  },
  {
    id: "6",
    slug: "vista-verde-villa",
    title: "Vista Verde Villa",
    type: "villa",
    status: "sold",
    price: 3650000,
    location: "Napa Valley, California",
    address: "560 Vista Verde Rd, St. Helena, CA 94574",
    lat: 38.5054,
    lng: -122.4700,
    beds: 4,
    baths: 5,
    area: 5100,
    yearBuilt: 2017,
    featured: false,
    description:
      "Vineyard-view villa with an open-plan great room, outdoor kitchen, and infinity-edge pool overlooking rolling estate vines.",
    amenities: ["Vineyard View", "Outdoor Kitchen", "Wine Cellar", "Infinity Pool", "Guest Suite"],
    images: [
      img("photo-1613490493576-7fde63acd811", "Vineyard villa exterior"),
      img("photo-1502005229762-cf1b2da7c5d6", "Great room"),
      img("photo-1600121848594-d8644e57abab", "Outdoor kitchen"),
      img("photo-1615529182904-14819c35db37", "Primary bedroom"),
    ],
    floorPlans: [
      { name: "Full Layout", size: "5,100 sqft", bedrooms: 4, bathrooms: 5, image: img("photo-1600566753086-00f18fb6b3ea", "Floor plan").src },
    ],
    agentId: "a3",
  },
  {
    id: "7",
    slug: "obsidian-modern-estate",
    title: "Obsidian Modern Estate",
    type: "estate",
    status: "for-sale",
    price: 11200000,
    location: "Beverly Hills, California",
    address: "1104 Loma Vista Dr, Beverly Hills, CA 90210",
    lat: 34.1030,
    lng: -118.4105,
    beds: 6,
    baths: 8,
    area: 8700,
    yearBuilt: 2022,
    featured: true,
    description:
      "An architectural statement in black steel and glass, Obsidian Estate delivers gallery-like interiors, a floating staircase, and a resort-scale backyard with pool pavilion.",
    amenities: ["Pool Pavilion", "Home Theater", "Wine Cellar", "Smart Home", "City View", "Guest House", "4-Car Garage"],
    images: [
      img("photo-1600047509358-9dc75507daeb", "Modern black estate exterior"),
      img("photo-1600210491892-03d54c0aaf87", "Living space"),
      img("photo-1600585152220-90363fe7e115", "Kitchen"),
      img("photo-1600607688969-a5bfcd646154", "Primary suite"),
    ],
    floorPlans: [
      { name: "Main Level", size: "4,400 sqft", bedrooms: 3, bathrooms: 4, image: img("photo-1600566753190-17f0baa2a6c3", "Floor plan").src },
      { name: "Lower Level", size: "4,300 sqft", bedrooms: 3, bathrooms: 4, image: img("photo-1600566753190-17f0baa2a6c3", "Floor plan").src },
    ],
    agentId: "a1",
  },
  {
    id: "8",
    slug: "harborline-apartment",
    title: "Harborline Apartment",
    type: "apartment",
    status: "for-sale",
    price: 1950000,
    location: "Seattle, Washington",
    address: "2200 Westlake Ave, Seattle, WA 98121",
    lat: 47.6178,
    lng: -122.3390,
    beds: 2,
    baths: 2,
    area: 1650,
    yearBuilt: 2019,
    featured: false,
    description:
      "A refined harbor-view residence with walls of glass, a chef's kitchen, and access to a full amenity floor including spa and screening room.",
    amenities: ["Harbor View", "Concierge", "Gym Access", "Spa", "Screening Room", "Garage Parking"],
    images: [
      img("photo-1502920917128-1aa500764cbd", "Harbor front building"),
      img("photo-1600210492493-0946911123ea", "Living room"),
      img("photo-1600489000022-c2086d79f9d4", "Kitchen"),
    ],
    floorPlans: [
      { name: "Full Layout", size: "1,650 sqft", bedrooms: 2, bathrooms: 2, image: img("photo-1600566753375-967bb04f6ba1", "Floor plan").src },
    ],
    agentId: "a4",
  },
];

export function getPropertyBySlug(slug: string) {
  return properties.find((p) => p.slug === slug);
}

export function getRelatedProperties(property: Property, count = 3) {
  return properties
    .filter((p) => p.id !== property.id && (p.type === property.type || p.location === property.location))
    .slice(0, count);
}

export function getFeaturedProperties() {
  return properties.filter((p) => p.featured);
}
