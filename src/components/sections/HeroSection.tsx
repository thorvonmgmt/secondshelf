import React from 'react';
import Image from 'next/image';
import { ArrowRight, Calculator, ShieldCheck, Sparkles, BookOpen, Scale, ArrowDown } from 'lucide-react';
import { InstagramIcon } from '@/components/ui/InstagramIcon';

const INSTAGRAM_URL = 'https://instagram.com/secondshelf.exe';
const INSTAGRAM_HANDLE = '@secondshelf.exe';

export function HeroSection() {
  return (
    <section className="relative pt-12 pb-20 md:pt-24 md:pb-32 overflow-hidden bg-[#FAF8F3]">
      {/* Background organic gradients for editorial atmosphere */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[650px] sm:w-[900px] h-[450px] bg-gradient-to-b from-[#B5D0A4]/25 via-[#F3EFE6]/60 to-transparent blur-3xl -z-10 rounded-full pointer-events-none" />
      <div className="absolute -top-24 right-1/4 w-[350px] h-[350px] bg-[#122416]/5 blur-3xl -z-10 rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          {/* Subtle Tag Pill */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/90 border border-[#E2DDD1] shadow-xs text-xs font-semibold text-[#122416] mb-8 backdrop-blur-xs">
            <span className="flex h-2 w-2 rounded-full bg-[#122416]" />
            <span className="tracking-widest uppercase text-[11px] font-bold">CIRCULAR BOOK CURATION</span>
            <span className="text-[#D1CAB9]">•</span>
            <span className="text-[#556255] font-medium">Fair Used Book Valuation</span>
          </div>

          {/* Majestic Editorial Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#111612] leading-[1.08] max-w-4xl font-sans">
            Great books deserve <br />
            <span className="italic font-serif font-normal text-[#122416] tracking-normal">
              a second life — at fair prices.
            </span>
          </h1>

          {/* Subheading */}
          <p className="mt-6 text-base sm:text-xl text-[#556255] max-w-2xl font-normal leading-relaxed">
            SecondShelf is the official digital identity and transparent valuation hub for pre-owned books. Value your copies with our interactive calculator, then coordinate buying, selling, and exchanges directly on Instagram.
          </p>

          {/* Primary Action Button (The SINGLE Official Connect Button) */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group w-full sm:w-auto px-8 py-4 rounded-full bg-[#122416] text-[#FAF8F3] text-sm font-semibold hover:bg-[#1A3420] transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-[0_8px_25px_-6px_rgba(18,36,22,0.35)] flex items-center justify-center gap-3 border border-[#23432B]"
            >
              <InstagramIcon className="w-4 h-4 text-[#B5D0A4] transition-transform duration-300 group-hover:scale-110" />
              <span>Connect on Instagram ({INSTAGRAM_HANDLE})</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <a
              href="#calculator"
              className="w-full sm:w-auto px-7 py-4 rounded-full bg-white border border-[#E2DDD1] hover:border-[#122416] text-[#111612] text-sm font-semibold hover:bg-[#F3EFE6] transition-all duration-200 flex items-center justify-center gap-2 shadow-2xs"
            >
              <Calculator className="w-4 h-4 text-[#556255]" />
              <span>Try Fair Price Calculator</span>
              <ArrowDown className="w-3.5 h-3.5 text-[#7E8D7E]" />
            </a>
          </div>

          {/* Official Brand Badge & Provenance Card */}
          <div className="mt-14 sm:mt-18 w-full max-w-lg mx-auto p-5 sm:p-7 rounded-3xl bg-[#122416] text-[#FAF8F3] shadow-2xl border border-[#23432B] relative overflow-hidden">
            {/* Ambient inner glow */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#B5D0A4]/10 rounded-full blur-2xl pointer-events-none" />

            <div className="relative z-10 flex flex-col items-center">
              <span className="text-[10px] font-mono tracking-widest uppercase text-[#B5D0A4] font-semibold mb-3">
                Official Digital Identity
              </span>

              {/* Official Brand Mark Showcase */}
              <div className="relative h-16 w-56 sm:h-20 sm:w-64 rounded-2xl overflow-hidden my-1 bg-white p-2 border border-white/10 shadow-lg">
                <Image
                  src="/logo.png"
                  alt="SecondShelf Official Brand Mark"
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              <p className="text-xs text-[#C8D6C8] mt-3 font-serif italic text-center">
                “Giving books a second life through transparent, shared value.”
              </p>

              {/* 3 Pillar Micro Badges */}
              <div className="mt-5 pt-4 border-t border-[#23432B] w-full grid grid-cols-3 gap-2 text-center text-[11px] text-[#B5D0A4]">
                <div className="flex flex-col items-center">
                  <span className="font-bold text-[#FAF8F3]">30–70%</span>
                  <span className="text-[10px] text-[#A6BFA6]">Under Retail</span>
                </div>
                <div className="flex flex-col items-center border-x border-[#23432B]">
                  <span className="font-bold text-[#FAF8F3]">100% Pure</span>
                  <span className="text-[10px] text-[#A6BFA6]">Browser Math</span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="font-bold text-[#FAF8F3]">1-on-1 DM</span>
                  <span className="text-[10px] text-[#A6BFA6]">Direct Human</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
