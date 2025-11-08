import type { Metadata } from "next";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import Provider from "./provider";
import { Toaster } from "@/components/ui/sonner";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
  title: {
    default: "VibeCoder – AI Website & UI Generator",
    template: "%s | VibeCoder",
  },
  description:
    "Generate responsive, production-ready UI and website sections from natural language. Edit, preview, and export clean code.",
  keywords: [
    "AI website builder",
    "UI generator",
    "Tailwind CSS",
    "Next.js",
    "code export",
  ],
  openGraph: {
    type: "website",
    url: "/",
    title: "VibeCoder – AI Website & UI Generator",
    description:
      "Generate responsive, production-ready UI and website sections from natural language.",
    siteName: "VibeCoder",
  },
  twitter: {
    card: "summary_large_image",
    title: "VibeCoder – AI Website & UI Generator",
    description:
      "Generate responsive, production-ready UI and website sections from natural language.",
    creator: "@vibecoder",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <ClerkProvider>
      <html lang="en" suppressHydrationWarning>
        <body className="min-h-screen bg-white text-gray-900 antialiased">
          <Provider>
            {children}
            <Toaster />
          </Provider>
        </body>
      </html>
    </ClerkProvider>
  );
}
