"use client"
import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/books', label: 'Books' },
  { href: '/authors', label: 'Author' },
  { href: '/services', label: 'Services' },
  { href: '/book-to-video', label: 'Book to Video' },
  { href: '/yt-sharks', label: 'Youtube' },
  { href: '/news', label: 'Events' },
  { href: '/careers', label: 'Careers' },
];

const CONTACT_HREF = '/book-to-video#booking';

const Header = () => {
  const pathname = usePathname();
  const isHomePage = pathname === '/';
  const [isOpen, setIsOpen] = useState(false);

  return (
    // The home page header floats over the hero, below the top banner
    <header
      className={`z-50 bg-transparent pt-3 sm:pt-4 ${
        isHomePage ? 'absolute left-0 right-0 top-[40px] sm:top-[44px]' : 'sticky top-0'
      }`}
    >
      <div className="max-w-[1240px] mx-auto px-3 sm:px-5 lg:px-8">
        <div className="relative bg-white/70 backdrop-blur-md rounded-full shadow-[0_8px_26px_-12px_rgba(0,0,0,0.14)] pl-3 pr-3 sm:pl-4 sm:pr-2 py-1.5 sm:py-2 flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center shrink-0">
            <Image
              src="/images/duck-logo-final.png"
              alt="Duck Book Writers"
              width={159}
              height={159}
              className="object-contain w-[80px] h-[42px] sm:w-[100px] sm:h-[50px] lg:w-[116px] lg:h-[56px]"
              priority
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-3 xl:gap-6">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-[13px] xl:text-[14px] whitespace-nowrap text-neutral-800 font-medium hover:text-[#F1B300] transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              href={CONTACT_HREF}
              className="hidden sm:inline-flex items-center justify-center bg-[#F1B300] hover:bg-[#dba200] text-white text-[13px] xl:text-[14px] font-bold px-5 xl:px-6 py-2 xl:py-2.5 rounded-full transition-colors"
            >
              Contact
            </Link>
            <button
              type="button"
              onClick={() => setIsOpen((v) => !v)}
              className="lg:hidden p-2 text-neutral-900"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="lg:hidden mt-2 bg-white/95 backdrop-blur-md rounded-3xl shadow-xl px-5 py-4">
            <ul className="space-y-1">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} onClick={() => setIsOpen(false)} className="block py-2.5 text-base text-neutral-800">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link
                  href={CONTACT_HREF}
                  onClick={() => setIsOpen(false)}
                  className="inline-flex items-center justify-center bg-[#F1B300] text-white font-bold px-6 py-2.5 rounded-full"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
