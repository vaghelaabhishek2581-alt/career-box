"use client";
import Link from "next/link";
import Image from "next/image";
import React, { Suspense } from "react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-cyan-50 p-4 sm:p-8">
      <div className="grid w-full items-center gap-8 max-w-[1200px] lg:grid-cols-2">
        {/* Left side - Branding and Info */}
        <div className="hidden flex-col items-center justify-center p-8 text-center lg:flex">
          <div className="mb-8">
            <Link href="/">
              <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent">
                CareerBox Saft
              </h1>
            </Link>
          </div>
          <div className="relative w-full h-[400px] mb-8 rounded-2xl overflow-hidden">
            <Image
              src="/images/login.jpg"
              alt="Login illustration"
              fill
              className="object-cover"
              priority
            />
          </div>
          <h1 className="mb-4 text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent">
            Welcome to CareerBox
          </h1>
          <p className="max-w-md text-lg text-gray-600">
            Your gateway to professional success. Connect, grow, and achieve
            your career goals with us.
          </p>
        </div>

        {/* Right side - Auth Forms */}
        <div className="mx-auto w-full max-w-md">
          <div className="rounded-2xl border border-white/20 bg-white/70 p-6 shadow-xl backdrop-blur-lg sm:p-8">
            <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>
          </div>
        </div>
      </div>
    </div>
  );
}
