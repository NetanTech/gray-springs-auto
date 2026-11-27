import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Gray Springs Auto | Collision Repair & Auto Painting",
  description:
    "Gray Springs Auto provides professional collision repair, automotive paint and refinishing, and dent removal. Straight panels. Flawless finish. Coming soon.",
  applicationName: "Gray Springs Auto",
  openGraph: {
    title: "Gray Springs Auto | Collision Repair & Auto Painting",
    description:
      "Professional collision repair, paint and refinishing, and dent removal. Coming soon.",
    siteName: "Gray Springs Auto",
    type: "website",
    images: [
      {
        url: "/assets/repair.jpg",
        width: 1200,
        height: 630,
        alt: "Gray Springs Auto collision repair and paintwork",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gray Springs Auto",
    description:
      "Straight panels. Flawless finish. Collision repair and paint, done properly.",
    images: ["/assets/repair.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
