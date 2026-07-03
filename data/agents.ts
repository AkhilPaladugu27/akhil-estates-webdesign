import type { Agent } from "@/types";

export const agents: Agent[] = [
  {
    id: "a1",
    slug: "isabella-moreau",
    name: "Isabella Moreau",
    title: "Senior Luxury Advisor",
    photo: "https://randomuser.me/api/portraits/women/65.jpg",
    phone: "+1 (310) 555-0142",
    email: "isabella.moreau@akhilestates.com",
    bio: "Isabella has closed over $1.2B in luxury coastal real estate across California, specializing in architectural and view properties.",
    deals: 214,
    rating: 4.9,
    specialties: ["Coastal Villas", "New Development", "Architectural Homes"],
    social: { instagram: "#", linkedin: "#" },
  },
  {
    id: "a2",
    slug: "marcus-whitfield",
    name: "Marcus Whitfield",
    title: "Director of Urban Properties",
    photo: "https://randomuser.me/api/portraits/men/32.jpg",
    phone: "+1 (212) 555-0187",
    email: "marcus.whitfield@akhilestates.com",
    bio: "Marcus leads the firm's urban portfolio, representing landmark penthouses and townhouses across New York and Washington D.C.",
    deals: 176,
    rating: 4.8,
    specialties: ["Penthouses", "Townhouses", "Historic Renovations"],
    social: { instagram: "#", linkedin: "#", twitter: "#" },
  },
  {
    id: "a3",
    slug: "sofia-alvarado",
    name: "Sofia Alvarado",
    title: "Estates & Ranch Specialist",
    photo: "https://randomuser.me/api/portraits/women/44.jpg",
    phone: "+1 (970) 555-0126",
    email: "sofia.alvarado@akhilestates.com",
    bio: "Sofia represents mountain and vineyard estates, guiding clients through complex land and legacy-property transactions.",
    deals: 132,
    rating: 5.0,
    specialties: ["Mountain Estates", "Vineyards", "Land Acquisition"],
    social: { linkedin: "#" },
  },
  {
    id: "a4",
    slug: "daniel-reyes",
    name: "Daniel Reyes",
    title: "Waterfront & Rental Advisor",
    photo: "https://randomuser.me/api/portraits/men/76.jpg",
    phone: "+1 (305) 555-0169",
    email: "daniel.reyes@akhilestates.com",
    bio: "Daniel specializes in waterfront residences and premium leasing across Miami and the Pacific Northwest.",
    deals: 158,
    rating: 4.7,
    specialties: ["Waterfront Homes", "Leasing", "Investment Properties"],
    social: { instagram: "#", twitter: "#" },
  },
];

export function getAgentById(id: string) {
  return agents.find((a) => a.id === id);
}

export function getAgentBySlug(slug: string) {
  return agents.find((a) => a.slug === slug);
}
