import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { PerformanceOptimizations } from "@/components/performance-optimizations";
import { AccessibilityEnhancements } from "@/components/accessibility-enhancements";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "JALE CONSULTANCY - Professional Business Consulting Services in Ethiopia",
    template: "%s | JALE CONSULTANCY"
  },
  description: "JALE Consultancy Service is a leading business, entrepreneurship, management, finance and social affairs consulting firm in Ethiopia. We provide training, consulting, and research services to private companies, government bodies, and NGOs, creating lasting impact since 2010.",
  keywords: [
    "business consulting Ethiopia",
    "entrepreneurship development",
    "financial consulting",
    "social development",
    "business training",
    "SME support",
    "startup consulting",
    "management consulting",
    "Ethiopia consulting firm",
    "JALE Consultancy"
  ],
  authors: [{ name: "JALE Consultancy Service" }],
  creator: "JALE Consultancy Service",
  publisher: "JALE Consultancy Service",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://jaleconsultancy.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "JALE CONSULTANCY - Professional Business Consulting Services in Ethiopia",
    description: "Leading consulting firm providing business, entrepreneurship, and social development services across Ethiopia. Empowering businesses since 2010.",
    url: 'https://jaleconsultancy.com',
    siteName: 'JALE CONSULTANCY',
    images: [
      {
        url: '/kml.png',
        width: 1200,
        height: 630,
        alt: 'JALE Consultancy - Professional Business Consulting Services',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "JALE CONSULTANCY - Professional Business Consulting Services in Ethiopia",
    description: "Leading consulting firm providing business, entrepreneurship, and social development services across Ethiopia. Empowering businesses since 2010.",
    images: ['/kml.png'],
    creator: '@jaleconsultancy',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/jale logoo.png',
    shortcut: '/jale logoo.png',
    apple: '/jale logoo.png',
  },
  manifest: '/manifest.json',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased overflow-x-hidden`}
      >
        <PerformanceOptimizations />
        <AccessibilityEnhancements />
        {children}
      </body>
    </html>
  );
}
