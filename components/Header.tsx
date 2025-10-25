"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/assets/logo.png"
              alt="Easy Pay"
              width={32}
              height={32}
              className="w-8 h-8"
            />
            <span className="text-xl font-bold text-gray-900">Easy Pay</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="#features"
              className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
            >
              Features
            </Link>
            <Link
              href="#pricing"
              className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
            >
              Pricing
            </Link>
            <Link
              href="#security"
              className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
            >
              Security
            </Link>
            <Link
              href="#benefits"
              className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
            >
              Benefits
            </Link>
          </nav>

          {/* CTA Button */}
          <Button className="bg-blue-600 hover:bg-blue-700 text-white px-6 rounded-full">
            Contact
          </Button>
        </div>
      </div>
    </header>
  );
}
