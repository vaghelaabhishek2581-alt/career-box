import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { Toaster } from "@/components/ui/toast";
import { Suspense } from "react";
import "@ant-design/v5-patch-for-react-19";
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
  fallback: ["sans-serif"],
  preload: true,
  style: "normal",
  adjustFontFallback: true,
});

export const metadata: Metadata = {
  title: "Careerbox",
  description: "Careerbox - Your Career Growth Platform",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
    other: [
      {
        rel: "icon",
        url: "/favicon-32x32.png",
        type: "image/png",
        sizes: "32x32",
      },
      {
        rel: "icon",
        url: "/favicon-16x16.png",
        type: "image/png",
        sizes: "16x16",
      },
    ],
  },
  manifest: "/site.webmanifest",
  openGraph: {
    title: "Careerbox",
    description: "Careerbox - Your Career Growth Platform",
    url: "https://careerbox.in", // Replace with your actual domain
    siteName: "Careerbox",
    images: [
      {
        url: "/assets/android-chrome-512x512.png", // You can rename and place the uploaded image here
        width: 1200,
        height: 630,
        alt: "Careerbox - Career Growth Platform",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Careerbox",
    description: "Careerbox - Your Career Growth Platform",
    images: ["/assets/android-chrome-512x512.png"],
    creator: "@yourhandle", // Optional
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${poppins.variable} ${poppins.variable} antialiased bg-gray-50`}
        suppressHydrationWarning
      >
        <AuthProvider>
          <Suspense>
            {children}
            <Toaster />
          </Suspense>
        </AuthProvider>
      </body>
    </html>
  );
}
