import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-serif" });

export const metadata: Metadata = {
  title: "The Dapper Scissor - Premium Barbershop",
  description: "Experience the finest grooming services in town.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "The Dapper Scissor",
    "image": "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=2074&auto=format&fit=crop",
    "description": "Premium barbershop offering expert haircuts, shaves, and grooming perfection.",
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "123 Main St",
      "addressLocality": "New York",
      "addressRegion": "NY",
      "postalCode": "10001",
      "addressCountry": "US"
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
      ],
      "opens": "09:00",
      "closes": "20:00"
    }
  };

  return (
    <html lang="en" className={cn(inter.variable, playfair.variable)}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased min-h-screen flex flex-col items-center bg-gray-50/50 text-gray-900 selection:bg-primary selection:text-white">
        <header className="w-full max-w-7xl px-4">
          <Navbar />
        </header>
        <main className="w-full max-w-7xl px-4 py-8 flex-grow">
          {children}
        </main>
        <footer className="footer footer-center p-10 bg-neutral text-neutral-content rounded-t-3xl mt-auto">
          <aside>
            <p className="font-serif text-2xl">The Dapper Scissor</p>
            <p className="font-bold">
              Providing reliable grooming since 2024
            </p>
            <p>Copyright © 2024 - All right reserved</p>
          </aside>
          <nav>
            <div className="grid grid-flow-col gap-4">
              {/* Social icons can go here */}
            </div>
          </nav>
        </footer>
      </body>
    </html>
  );
}
