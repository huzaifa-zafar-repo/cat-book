"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, User, ShoppingCart, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "/xintral" },
  { label: "Categories", href: "/xintral" },
  { label: "Best Sellers", href: "/xintral" },
  { label: "New Arrivals", href: "/xintral" },
  { label: "About Us", href: "/xintral" },
  { label: "Contact", href: "/xintral" },
];

export default function Header() {
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const activeHref = "/";
  const cartCount = 0;

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="relative w-full bg-white">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:h-[72px] sm:px-6 lg:h-20 lg:px-10">
        {/* Logo */}
        <Link href="/xintral" className="flex shrink-0 items-center" aria-label="YBJ Home">
          <Image
            src="/assets/logo.png"
            alt="YBJ"
            width={160}
            height={64}
            priority
            className="h-[46px] w-auto sm:h-[52px] lg:h-[58px] max-h-[82%] object-contain"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex lg:items-center lg:gap-9"
        >
          {NAV_LINKS.map((link) => {
            const isActive = link.href === activeHref;
            return (
              <Link
                key={link.label}
                href="/xintral"
                className={`relative pb-2 text-[15px] font-medium tracking-wide text-neutral-900 transition-colors hover:text-neutral-600 ${
                  isActive ? "" : ""
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute -bottom-0.5 left-0 h-[2px] w-6 rounded-full bg-[#9C7A4F]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Side Icons */}
        <div className="flex items-center gap-4 sm:gap-5 lg:gap-6">
          <Link
            href="/xintral"
            aria-label="Search"
            className="hidden text-neutral-900 transition-colors hover:text-neutral-600 sm:inline-flex"
          >
            <Search size={20} strokeWidth={1.75} />
          </Link>

          <Link
            href="/xintral"
            aria-label="Account"
            className="hidden text-neutral-900 transition-colors hover:text-neutral-600 sm:inline-flex"
          >
            <User size={20} strokeWidth={1.75} />
          </Link>

          <Link
            href="/xintral"
            aria-label="Cart"
            className="relative inline-flex text-neutral-900 transition-colors hover:text-neutral-600"
          >
            <ShoppingCart size={20} strokeWidth={1.75} />
            <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-black text-[10px] font-medium leading-none text-white">
              {cartCount}
            </span>
          </Link>

          {/* Mobile Hamburger */}
          <button
            type="button"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            onClick={toggleMenu}
            className="inline-flex text-neutral-900 transition-colors hover:text-neutral-600 lg:hidden"
          >
            {isMenuOpen ? (
              <X size={22} strokeWidth={1.75} />
            ) : (
              <Menu size={22} strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <div
        className={`overflow-hidden bg-white transition-[max-height,opacity] duration-300 ease-in-out lg:hidden ${
          isMenuOpen ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav aria-label="Mobile Primary" className="flex flex-col px-4 pb-4 pt-1 sm:px-6">
          {NAV_LINKS.map((link) => {
            const isActive = link.href === activeHref;
            return (
              <Link
                key={link.label}
                href="/xintral"
                onClick={closeMenu}
                className={`border-b border-neutral-100 py-3 text-[15px] font-medium tracking-wide text-neutral-900 transition-colors last:border-b-0 hover:text-neutral-600 ${
                  isActive ? "text-neutral-900" : ""
                }`}
              >
                {link.label}
              </Link>
            );
          })}

          <div className="mt-3 flex items-center gap-6 pt-1 sm:hidden">
            <Link
              href="/xintral"
              onClick={closeMenu}
              aria-label="Search"
              className="inline-flex items-center gap-2 text-sm font-medium text-neutral-900"
            >
              <Search size={18} strokeWidth={1.75} />
              Search
            </Link>
            <Link
              href="/xintral"
              onClick={closeMenu}
              aria-label="Account"
              className="inline-flex items-center gap-2 text-sm font-medium text-neutral-900"
            >
              <User size={18} strokeWidth={1.75} />
              Account
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}