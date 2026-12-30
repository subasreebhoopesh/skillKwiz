"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
];

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const linkColor = (href: string) =>
    pathname === href ? "text-yellow-400 font-semibold" : "text-white";

  return (
    <div className="w-full fixed top-0 left-0 z-50">
      <nav className="w-full md:w-4/5 lg:w-3/5 mx-auto bg-[#335f92] rounded-b-3xl shadow-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
          <Link href="/" className="bg-white rounded-xl px-3 py-1" onClick={() => setIsMenuOpen(false)}>
            <Image
              src="/images/logo.svg"
              alt="SkillKwiz - How much do you know?"
              width={224}
              height={56}
              className="h-11 md:h-12 w-auto"
              priority
            />
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className={linkColor(link.href)}>
                {link.label}
              </Link>
            ))}
          </div>

          <button
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden flex flex-col items-center pb-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`py-3 text-lg ${linkColor(link.href)}`}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </nav>
    </div>
  );
}