export type PropertyStatus = "for-sale" | "for-rent" | "sold";
export type PropertyType = "villa" | "apartment" | "penthouse" | "townhouse" | "estate";

export interface PropertyImage {
  src: string;
  alt: string;
}

export interface FloorPlan {
  name: string;
  size: string;
  bedrooms: number;
  bathrooms: number;
  image: string;
}

export interface Property {
  id: string;
  slug: string;
  title: string;
  type: PropertyType;
  status: PropertyStatus;
  price: number;
  rentPeriod?: "month" | "year";
  location: string;
  address: string;
  lat: number;
  lng: number;
  beds: number;
  baths: number;
  area: number;
  yearBuilt: number;
  featured: boolean;
  description: string;
  amenities: string[];
  images: PropertyImage[];
  floorPlans: FloorPlan[];
  agentId: string;
}

export interface Agent {
  id: string;
  slug: string;
  name: string;
  title: string;
  photo: string;
  phone: string;
  email: string;
  bio: string;
  deals: number;
  rating: number;
  specialties: string[];
  social: {
    instagram?: string;
    linkedin?: string;
    twitter?: string;
  };
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  photo: string;
  quote: string;
  rating: number;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  image: string;
  author: string;
  date: string;
  readTime: string;
}

export interface TeamMember {
  id: string;
  name: string;
  title: string;
  photo: string;
}
