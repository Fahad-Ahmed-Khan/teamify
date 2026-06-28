"use client";

import React, { memo } from "react";
import Link from "next/link";
import { SiGoogledataproc } from "react-icons/si";
import { cn } from "@/lib/utils";

const navLinks = [
  // { href: "/startups", label: "Startups" },
  // { href: "/skillers", label: "Skillers" },
  // { href: "/investors", label: "Investors" },
  // { href: "/about", label: "About" },
];

const Header = memo(() => {
  return (
    <header className="sticky top-0 z-50 bg-white py-6 ">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ">
        <div className="flex h-10 items-center justify-between">
          {/* Logo - Optimized with prefetch */}
          <Link
            href="/"
            prefetch={false}
            className="flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-md "
            aria-label="Talent Bridge Home"
          >
            <div className="rounded-xl bg-gradient-to-r from-rose-500 to-rose-600 p-2 flex-shrink-0">
              <SiGoogledataproc size={20} className="text-white" />
            </div>
            <span className="bg-gradient-to-r from-rose-500 to-rose-600 bg-clip-text text-transparent text-2xl font-extrabold">
              Talent Bridge
            </span>
          </Link>

          {/* Navigation - Optimized with memoized links */}
          <nav className="hidden md:flex items-center gap-1 ">
            {navLinks.map((link) => (
              <NavLink key={link.href} href={link.href}>
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Auth Buttons - Optimized hover states */}
          <div className="flex items-center gap-2">
            <Link
              href="/login"
              className={cn(
                "px-4 py-2 rounded-md text-sm font-medium",
                "text-primary border border-primary",
                "hover:bg-primary hover:text-white",
                "transition-colors duration-200",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              )}
              prefetch={false}
            >
              Login
            </Link>
            <Link
              href="/signup"
              className={cn(
                "px-4 py-2 rounded-md text-sm font-medium",
                "bg-primary text-white",
                "hover:bg-rose-600",
                "transition-colors duration-200",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              )}
              prefetch={false}
            >
              Signup
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
});

const NavLink = memo(({ href, children }: { href: string; children: React.ReactNode }) => (
  <Link
    href={href}
    className={cn(
      "px-3 py-2 rounded-md text-[16px] font-medium",
      "text-gray-700 hover:text-primary",
      "transition-colors duration-150",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    )}
    prefetch={false}
  >
    {children}
  </Link>
));

Header.displayName = "Header";
NavLink.displayName = "NavLink";

export default Header;