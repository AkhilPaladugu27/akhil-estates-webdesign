export const mainNav = [
  { label: "Home", href: "/" },
  {
    label: "Properties",
    href: "/listings",
    megaMenu: {
      columns: [
        {
          heading: "Browse by Type",
          links: [
            { label: "Villas", href: "/listings?type=villa" },
            { label: "Penthouses", href: "/listings?type=penthouse" },
            { label: "Apartments", href: "/listings?type=apartment" },
            { label: "Estates", href: "/listings?type=estate" },
          ],
        },
        {
          heading: "Browse by Status",
          links: [
            { label: "For Sale", href: "/listings?status=for-sale" },
            { label: "For Rent", href: "/listings?status=for-rent" },
            { label: "Recently Sold", href: "/listings?status=sold" },
          ],
        },
        {
          heading: "Explore",
          links: [
            { label: "All Listings", href: "/listings" },
            { label: "Luxury Projects", href: "/#luxury-projects" },
            { label: "Featured Homes", href: "/#featured" },
          ],
        },
      ],
      feature: {
        title: "Azure Cliffside Villa",
        subtitle: "Malibu, California — $4.85M",
        image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=800&auto=format&fit=crop",
        href: "/listings/azure-cliffside-villa",
      },
    },
  },
  { label: "Agents", href: "/agents" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];
