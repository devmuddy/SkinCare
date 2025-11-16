import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { BookingProvider } from "@/contexts/BookingContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "LuxeSkin - Premium Skincare & Spa Experience",
  description: "Transform your skincare routine with our premium collection of natural, organic products designed to nourish and rejuvenate your skin. Book your consultation today.",
  keywords: "skincare, spa, beauty, organic, natural, facial treatment, wellness",
  authors: [{ name: "LuxeSkin Team" }],
  openGraph: {
    title: "LuxeSkin - Premium Skincare & Spa Experience",
    description: "Transform your skincare routine with our premium collection of natural, organic products designed to nourish and rejuvenate your skin.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "LuxeSkin - Premium Skincare & Spa Experience",
    description: "Transform your skincare routine with our premium collection of natural, organic products designed to nourish and rejuvenate your skin.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">
        <BookingProvider>
          {children}
        </BookingProvider>
      </body>
    </html>
  );
}
