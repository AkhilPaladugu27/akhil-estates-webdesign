import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

import { ThemeProvider } from "@/components/providers/theme-provider";
import { WishlistProvider } from "@/components/providers/wishlist-provider";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ScrollProgressBar } from "@/components/motion/scroll-progress-bar";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://akhilestates.com"),
  title: {
    default: "AKHIL Estates — Premium Real Estate",
    template: "%s | AKHIL Estates",
  },
  description:
    "AKHIL Estates is a premium real estate studio representing distinctive villas, penthouses, and estates across the country's most desirable markets.",
  keywords: ["luxury real estate", "villas", "penthouses", "estates", "AKHIL Estates"],
  openGraph: {
    title: "AKHIL Estates — Premium Real Estate",
    description: "Discover distinctive villas, penthouses, and estates with AKHIL Estates.",
    url: "https://akhilestates.com",
    siteName: "AKHIL Estates",
    type: "website",
    images: [{ url: "https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=1200&auto=format&fit=crop" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AKHIL Estates — Premium Real Estate",
    description: "Discover distinctive villas, penthouses, and estates with AKHIL Estates.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} antialiased`} suppressHydrationWarning>
      <body className="min-h-screen bg-background text-foreground">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <WishlistProvider>
            <ScrollProgressBar />
            <Navbar />
            <main className="min-h-screen">{children}</main>
            <Footer />
          </WishlistProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
