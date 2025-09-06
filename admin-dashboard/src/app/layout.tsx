import { Poppins } from "next/font/google";
import type { Metadata } from 'next'
import "./globals.css";
import { Suspense } from "react";
import Loading from "@/components/loading/loading";

const poppins = Poppins(
  {
    display: "swap",
    style: "normal",
    weight: ['100', '200', '300', '400', '500', "600", "700", "800", "900"],
    variable: '--poppins',
    subsets: ['latin'],
  }
);
export const metadata: Metadata = {
  title: 'Welcome to CareerBox Admin',
}
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className='dark'>
      <meta name="description" content="Free Web tutorials"></meta>
      <body className={poppins.className} suppressHydrationWarning>
        <Suspense fallback={<Loading />}>
            <main>{children}</main>
        </Suspense>
      </body>
    </html>
  );
}
