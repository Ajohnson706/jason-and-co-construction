import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Jason & Co. Construction | Finish Carpentry & New Construction",
  description: "Meet the family behind Jason & Co. Construction. Caring craftsmanship, interior trim, built-ins, and custom woodwork for your home in Augusta and the CSRA.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48 64x64", type: "image/x-icon" },
      { url: "/favicon.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  alternates: { canonical: "https://jasonandcoconstruction.com/" },
  openGraph: {
    title: "Jason & Co. Construction | Finish Carpentry",
    description: "From our family to yours: finish carpentry and custom woodwork, built with care in Augusta and the CSRA.",
    url: "https://jasonandcoconstruction.com/",
    siteName: "Jason & Co. Construction",
    type: "website",
    images: [{ url: "https://jasonandcoconstruction.com/images/jason-and-co-family.webp", width: 1254, height: 1254, alt: "The Jason & Co. Construction family" }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${geistSans.variable} ${geistMono.variable}`}>{children}</body></html>;
}
