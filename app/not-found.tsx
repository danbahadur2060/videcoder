"use client";

import { Button } from "@/components/ui/button";
import { ArrowLeft, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function NotFoundPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-gray-50 via-white to-gray-100 px-6">
      <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
        {/* Illustration */}
        <div className="relative h-72 w-full max-w-md">
          <Image
            src="/notfound.svg" // put your SVG/PNG in /public
            alt="Page Not Found Illustration"
            fill
            className="object-contain"
            priority
          />
        </div>

        {/* Title */}
        <h2 className="mt-4 text-2xl font-semibold text-gray-800 sm:text-3xl">
          Oops! Page not found
        </h2>

        {/* Description */}
        <p className="mt-4 max-w-xl text-base text-gray-600 sm:text-lg">
          The page you’re looking for doesn’t exist, was removed, or is
          temporarily unavailable. Let’s help you get back to a safe place.
        </p>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/" passHref>
            <Button className="flex items-center gap-2 rounded-full px-6 py-2 text-base shadow-md transition hover:shadow-lg">
              <ArrowLeft size={18} /> Back to Home
            </Button>
          </Link>

          <Link href="/search" passHref>
            <Button
              variant="outline"
              className="flex items-center gap-2 rounded-full px-6 py-2 text-base shadow-sm transition hover:bg-gray-50"
            >
              <Search size={18} /> Search
            </Button>
          </Link>
        </div>

        {/* Support Link */}
        <p className="mt-10 text-sm text-gray-500">
          Still lost?{" "}
          <Link
            href="/contact"
            className="font-medium text-gray-700 underline-offset-4 hover:underline"
          >
            Contact Support
          </Link>
        </p>
      </div>
    </main>
  );
}
