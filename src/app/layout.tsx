import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#030307",
  colorScheme: "dark",
};

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Techlifa Technologies | High-End Website & Mobile App Development Agency",
  description:
    "We build unstoppable digital products. Premium website development, custom web apps, and native iOS & Android mobile applications engineered with speed, design, and code that scales.",
  keywords: [
    "Techlifa Technologies",
    "Website Development India",
    "Mobile App Development",
    "Next.js Development Agency",
    "Flutter App Agency",
    "Custom Web Applications",
    "UI UX Design Studio",
    "E-commerce Website Development",
    "Mumbai Tech Agency",
  ],
  authors: [{ name: "Techlifa Technologies" }],
  creator: "Techlifa Technologies",
  publisher: "Techlifa Technologies",
  metadataBase: new URL("https://techlifatech.in"),
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.png", sizes: "32x32", type: "image/png" },
      { url: "/logo.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    title: "Techlifa Technologies | Premium Website & App Development Agency",
    description:
      "We Build Digital Products That Make Brands Unstoppable. Next.js, React, Flutter, and Full-Stack Engineering for Ambitious Companies.",
    url: "https://techlifatech.in",
    siteName: "Techlifa Technologies",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 1200,
        alt: "Techlifa Technologies Logo",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Techlifa Technologies | High-End Digital Products",
    description: "Premium websites and mobile apps engineered with speed, design, and code that scales.",
    images: ["/logo.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.png" type="image/png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Syne:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} antialiased bg-[#030307] text-[#A4A6BA] min-h-screen selection:bg-[#7C5CFF] selection:text-white`}
      >
        {children}
      </body>
    </html>
  );
}
