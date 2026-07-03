import type { TeamMember } from "@/types";

export const teamMembers: TeamMember[] = [
  { id: "tm1", name: "Akhil Rao", title: "Founder & CEO", photo: "https://randomuser.me/api/portraits/men/45.jpg" },
  { id: "tm2", name: "Isabella Moreau", title: "Senior Luxury Advisor", photo: "https://randomuser.me/api/portraits/women/65.jpg" },
  { id: "tm3", name: "Marcus Whitfield", title: "Director of Urban Properties", photo: "https://randomuser.me/api/portraits/men/32.jpg" },
  { id: "tm4", name: "Sofia Alvarado", title: "Estates & Ranch Specialist", photo: "https://randomuser.me/api/portraits/women/44.jpg" },
  { id: "tm5", name: "Daniel Reyes", title: "Waterfront & Rental Advisor", photo: "https://randomuser.me/api/portraits/men/76.jpg" },
  { id: "tm6", name: "Naomi Chen", title: "Head of Design & Marketing", photo: "https://randomuser.me/api/portraits/women/33.jpg" },
];

export const companyStats = [
  { label: "Properties Sold", value: 1280, suffix: "+" },
  { label: "Total Sales Volume", value: 3.4, suffix: "B", prefix: "$" },
  { label: "Client Satisfaction", value: 98, suffix: "%" },
  { label: "Years of Excellence", value: 18, suffix: "+" },
];

export const timeline = [
  { year: "2008", title: "The Beginning", description: "AKHIL Estates opens its first office with a team of three, focused on coastal California listings." },
  { year: "2013", title: "National Expansion", description: "Expanded into New York and Aspen, representing landmark penthouses and mountain estates." },
  { year: "2017", title: "Design & Marketing Studio", description: "Launched an in-house creative studio to deliver cinematic property storytelling." },
  { year: "2021", title: "$1B in Annual Sales", description: "Crossed $1B in annual transaction volume across five states." },
  { year: "2026", title: "AKHIL Today", description: "A team of 40+ advisors serving discerning clients across 12 markets nationwide." },
];
