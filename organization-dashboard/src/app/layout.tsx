import type { Metadata } from "next";
import { Quicksand } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
const quicksand = Quicksand({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-quicksand",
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
    url: "https://org.careerbox.in", // Replace with your actual domain
    siteName: "Careerbox",
    images: [
      {
        url: "/assets/images/og-image.png", // You can rename and place the uploaded image here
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
    images: ["/assets/images/og-image.png"],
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
      <body className={quicksand.className} suppressHydrationWarning>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
