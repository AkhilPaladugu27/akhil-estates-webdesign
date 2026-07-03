import type { BlogPost } from "@/types";

export const blogPosts: BlogPost[] = [
  {
    id: "b1",
    slug: "2026-luxury-market-outlook",
    title: "2026 Luxury Real Estate Market Outlook",
    excerpt:
      "From coastal villas to urban penthouses, here's what buyers and sellers should expect in the year ahead.",
    content:
      "The luxury market continues to favor architecturally distinct properties with strong provenance. Inventory remains tight in coastal and mountain markets, while urban penthouse demand is rebounding as return-to-city trends accelerate. Buyers are prioritizing wellness amenities, energy resilience, and turnkey smart-home systems, while sellers are seeing the strongest results from professional staging and cinematic marketing.",
    category: "Market Insights",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1600&auto=format&fit=crop",
    author: "Isabella Moreau",
    date: "2026-01-14",
    readTime: "6 min read",
  },
  {
    id: "b2",
    slug: "staging-secrets-from-top-agents",
    title: "Staging Secrets from Our Top-Performing Agents",
    excerpt:
      "Small, deliberate design choices that can add measurable value before a single showing.",
    content:
      "Lighting, scent, and negative space are the most underrated levers in a listing's first impression. Our agents recommend decluttering by 40% beyond what feels comfortable, layering warm and cool light sources, and staging one 'hero room' with a striking design moment that anchors buyers' memory of the home.",
    category: "Selling Tips",
    image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=1600&auto=format&fit=crop",
    author: "Marcus Whitfield",
    date: "2025-11-02",
    readTime: "5 min read",
  },
  {
    id: "b3",
    slug: "financing-a-vacation-estate",
    title: "A Buyer's Guide to Financing a Vacation Estate",
    excerpt:
      "Jumbo loans, bridge financing, and the questions to ask before you make an offer.",
    content:
      "Vacation and second-home financing carries its own set of rules, from higher down payment requirements to rate premiums. We walk through jumbo loan thresholds, how bridge loans can help you buy before you sell, and the documentation lenders expect from self-employed and high-net-worth buyers.",
    category: "Buying Guide",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop",
    author: "Sofia Alvarado",
    date: "2025-09-18",
    readTime: "7 min read",
  },
  {
    id: "b4",
    slug: "waterfront-property-checklist",
    title: "The Waterfront Property Buyer's Checklist",
    excerpt:
      "Flood zones, dock rights, and resale considerations unique to homes on the water.",
    content:
      "Waterfront property carries unique diligence requirements: flood zone classification, seawall condition, dock and riparian rights, and insurance costs can all materially affect value. This checklist walks through the inspection points our advisors review with every waterfront buyer.",
    category: "Buying Guide",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1600&auto=format&fit=crop",
    author: "Daniel Reyes",
    date: "2025-08-05",
    readTime: "4 min read",
  },
  {
    id: "b5",
    slug: "architectural-styles-that-hold-value",
    title: "Architectural Styles That Hold Long-Term Value",
    excerpt:
      "Why mid-century, coastal contemporary, and timber-framed estates consistently outperform trends.",
    content:
      "While interior trends shift year to year, certain architectural styles have proven resilient across market cycles. We look at what makes mid-century modern, coastal contemporary, and timber-and-stone estate architecture consistently desirable to future buyers.",
    category: "Market Insights",
    image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=1600&auto=format&fit=crop",
    author: "Isabella Moreau",
    date: "2025-06-22",
    readTime: "5 min read",
  },
  {
    id: "b6",
    slug: "renting-vs-buying-luxury-2026",
    title: "Renting vs. Buying in the Luxury Segment: 2026 Edition",
    excerpt:
      "How rate trends and inventory are reshaping the rent-versus-buy calculation for high-end residences.",
    content:
      "The rent-versus-buy math has shifted meaningfully in luxury markets as rates stabilize and inventory improves. We break down the carrying-cost comparison, opportunity cost of capital, and lifestyle factors that should inform the decision beyond the spreadsheet.",
    category: "Market Insights",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1600&auto=format&fit=crop",
    author: "Marcus Whitfield",
    date: "2025-04-11",
    readTime: "6 min read",
  },
];

export const blogCategories = Array.from(new Set(blogPosts.map((p) => p.category)));

export function getPostBySlug(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}
