'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowUp } from 'lucide-react';
import { InstagramIcon } from '@/components/ui/InstagramIcon';

const INSTAGRAM_HANDLE = '@secondshelf.exe';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#122416] text-[#FAF8F3] border-t border-[#1A3420] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-12 border-b border-[#23432B]">
          {/* Logo & Brand Statement */}
          <div className="max-w-md">
            <div className="relative h-12 w-44 rounded-xl overflow-hidden border border-[#23432B] mb-4 bg-white p-1">
              <Image
                src="/logo.png"
                alt="SecondShelf Logo"
                fill
                className="object-cover"
              />
            </div>
            <p className="text-sm text-[#B5D0A4] font-medium leading-relaxed font-serif italic text-base">
              Give Books a Second Life.
            </p>
            <p className="text-xs text-[#8FA28F] mt-2 leading-relaxed">
              SecondShelf is the official digital identity and fair-price reference for pre-owned books. All inquiries, buying, selling, and trades are coordinated directly via Instagram.
            </p>
          </div>

          {/* Instagram Handle Info & Scroll to Top */}
          <div className="flex flex-col items-start md:items-end gap-4">
            <div className="text-left md:text-right">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#8FA28F] block">
                Official Instagram Channel
              </span>
              <div className="inline-flex items-center gap-2 mt-1 px-4 py-2 rounded-full bg-[#1A3420] border border-[#23432B]">
                <InstagramIcon className="w-3.5 h-3.5 text-[#B5D0A4]" />
                <span className="text-sm font-semibold text-[#B5D0A4] font-mono">
                  {INSTAGRAM_HANDLE}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-xs text-[#8FA28F] hover:text-[#FAF8F3] transition-colors p-1"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#7A8E7A] gap-4">
          <p>© 2026 SecondShelf. All rights reserved.</p>
          <p className="italic font-serif text-[#B5D0A4]">
            Second-hand books. Fair pricing. Simple process.
          </p>
        </div>
      </div>
    </footer>
  );
}
