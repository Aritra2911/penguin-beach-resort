import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"]
});

export const metadata: Metadata = {
  title: {
    default: "Penguin Beach Resort | Mandarmani, West Bengal",
    template: "%s | Penguin Beach Resort"
  },
  description:
    "Sea-facing luxury resort in Mandarmani, West Bengal. Explore rooms, amenities, dining, gallery, and contact details for Penguin Beach Resort.",
  keywords: [
    "Penguin Beach Resort",
    "Mandarmani resort",
    "sea facing resort Mandarmani",
    "West Bengal resort",
    "beach resort India"
  ],
  openGraph: {
    title: "Penguin Beach Resort",
    description:
      "Experience serenity by the sea — luxury stay at Mandarmani’s finest sea-facing resort.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="[font-family:var(--font-inter)]">
        <span className="sr-only [font-family:var(--font-poppins)]">.</span>
        {children}
      </body>
    </html>
  );
}

