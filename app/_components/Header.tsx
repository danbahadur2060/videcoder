"use client";

import { Button } from "@/components/ui/button";
import { SignInButton } from "@clerk/nextjs";
import { ArrowRight, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";

const Header = () => {
  const [mobileMenu, setMobileMenu] = useState(false);

  const MenuItems = [
    { label: "Home", path: "/" },
    { label: "About", path: "/about" },
    { label: "Contact", path: "/contact" },
    { label: "Pricing", path: "/pricing" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3 lg:px-12">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Image src="/small-logo.svg" alt="Logo" width={35} height={35} />
          <span className="hidden text-2xl font-bold text-gray-900 sm:inline-block">
            VibeCode
          </span>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-6">
          {MenuItems.map((item) => (
            <Link
              key={item.label}
              href={item.path}
              className="text-gray-600 transition hover:text-gray-900 font-medium"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* CTA Button (Desktop) */}

        <div className="hidden md:block">
          <SignInButton mode="modal" forceRedirectUrl={"/workspace"}>
            <Button className="flex items-center gap-2 rounded-full px-5">
              Get Started <ArrowRight size={18} />
            </Button>
          </SignInButton>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenu(true)}
          className="md:hidden rounded-md p-2 text-gray-700 hover:bg-gray-100"
          aria-label="Open Menu"
        >
          <Menu size={28} />
        </button>
      </div>

      {/* Mobile Sidebar Menu */}
      {mobileMenu && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm">
          <div className="absolute right-0 top-0 h-full w-72 bg-white shadow-xl transition-transform duration-300">
            <div className="flex items-center justify-between border-b px-6 py-4">
              <span className="text-lg font-bold">Menu</span>
              <button
                onClick={() => setMobileMenu(false)}
                className="rounded-md p-2 text-gray-700 hover:bg-gray-100"
                aria-label="Close Menu"
              >
                <X size={28} />
              </button>
            </div>

            <nav className="flex flex-col p-6 gap-4">
              {MenuItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.path}
                  onClick={() => setMobileMenu(false)}
                  className="rounded-md px-3 py-2 text-gray-700 hover:bg-gray-100 transition font-medium"
                >
                  {item.label}
                </Link>
              ))}
              <SignInButton mode="modal" forceRedirectUrl={"/workspace"}>
                <Button className="mt-4 flex items-center gap-2 rounded-full px-5">
                  Get Started <ArrowRight size={18} />
                </Button>
              </SignInButton>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
