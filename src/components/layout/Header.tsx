'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'The Concept', href: '#about' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Price Calculator', href: '#calculator' },
    { label: 'Why Fair Pricing', href: '#why-fair-pricing' },
    { label: 'Buy & Sell Guide', href: '#buy-sell' },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#FAF8F3]/90 backdrop-blur-md border-b border-[#E2DDD1] shadow-[0_4px_20px_-4px_rgba(18,36,22,0.06)]'
          : 'bg-[#FAF8F3] border-b border-[#E2DDD1]/60'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Official Brand Logo */}
        <Link href="/" className="flex items-center gap-3 group focus:outline-none">
          <div className="relative h-11 w-36 sm:h-12 sm:w-44 rounded-xl overflow-hidden border border-[#122416]/15 bg-white shadow-xs transition-all duration-300 group-hover:border-[#122416]/40 group-hover:shadow-sm">
            <Image
              src="/logo.png"
              alt="SecondShelf"
              fill
              priority
              className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-1 p-1 bg-[#F3EFE6]/70 rounded-full border border-[#E2DDD1]/80">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide text-[#556255] hover:text-[#111612] hover:bg-white/80 transition-all duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Info: Official Live Handle Badge */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E2DDD1] shadow-xs text-xs">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#B5D0A4] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#122416]" />
            </span>
            <span className="text-[11px] font-medium text-[#7E8D7E]">Instagram Desk</span>
            <span className="text-gray-300">|</span>
            <span className="font-mono font-semibold text-[#122416] tracking-tight">
              @secondshelf.exe
            </span>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2.5 rounded-xl border border-[#E2DDD1] bg-white text-[#111612] hover:bg-[#F3EFE6] transition-colors focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FAF8F3]/98 backdrop-blur-xl border-b border-[#E2DDD1] px-6 py-6 animate-in slide-in-from-top-3 duration-200 shadow-xl">
          <nav className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-semibold text-[#111612] py-2 px-3 rounded-lg hover:bg-[#F3EFE6] transition-colors flex items-center justify-between"
              >
                <span>{link.label}</span>
                <span className="text-xs text-[#7E8D7E] font-mono">→</span>
              </a>
            ))}
            <div className="pt-4 mt-2 border-t border-[#E2DDD1]/80 flex items-center justify-between text-xs text-[#556255] px-2">
              <span>Official Channel</span>
              <span className="font-mono font-bold text-[#122416] bg-white px-2.5 py-1 rounded-md border border-[#E2DDD1]">
                @secondshelf.exe
              </span>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
