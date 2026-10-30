import React from 'react';
import { BookOpen, Scale, Sparkles, RefreshCw, Feather } from 'lucide-react';

export function WhatIsSecondShelf() {
  const pillars = [
    {
      num: 'I',
      title: 'Second-hand books.',
      desc: 'Quality pre-loved books, academic textbooks, and modern classics passed directly from one thoughtful reader to another.',
      highlight: 'Direct provenance',
      icon: BookOpen,
    },
    {
      num: 'II',
      title: 'Fair pricing.',
      desc: 'Transparent estimations based on physical condition, original MRP, and demand — eliminating predatory retail markups.',
      highlight: 'Formula-backed',
      icon: Scale,
    },
    {
      num: 'III',
      title: 'Simple process.',
      desc: 'No confusing shopping carts, forced account signups, or payment fees. Clear, honest coordination directly on Instagram.',
      highlight: 'Zero friction',
      icon: Sparkles,
    },
    {
      num: 'IV',
      title: 'Giving books a second life.',
      desc: 'Keeping great ideas and stories circulating between readers rather than languishing on forgotten shelves or ending in paper scrap.',
      highlight: 'Circular lifespan',
      icon: RefreshCw,
    },
  ];

  return (
    <section id="about" className="py-20 sm:py-28 bg-[#F3EFE6] border-t border-[#E2DDD1] relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#7E8D7E] mb-3">
            <Feather className="w-3.5 h-3.5 text-[#122416]" />
            <span>§ 01 · The Philosophy</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#111612] leading-[1.15] font-sans">
            What is <span className="font-serif italic font-normal text-[#122416]">SecondShelf?</span>
          </h2>
          <p className="text-base sm:text-lg text-[#556255] mt-4 font-normal leading-relaxed">
            SecondShelf connects people through second-hand books. We remove the uncertainty of used book pricing with a clear, open standard — making the exchange of pre-owned reads simpler, transparent, and grounded in mutual respect.
          </p>
        </div>

        {/* 4 Pillars Editorial Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="group p-8 rounded-3xl bg-[#FAF8F3] border border-[#E2DDD1] flex flex-col justify-between hover:border-[#122416] hover:shadow-lg transition-all duration-300 relative overflow-hidden"
              >
                {/* Subtle top indicator */}
                <div className="flex items-center justify-between mb-8">
                  <span className="font-serif text-lg italic text-[#8CA97B] font-semibold">
                    {pillar.num}
                  </span>
                  <div className="w-10 h-10 rounded-2xl bg-[#F3EFE6] border border-[#E2DDD1] flex items-center justify-center text-[#122416] transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#122416] group-hover:text-[#FAF8F3]">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#7E8D7E] block mb-1">
                    {pillar.highlight}
                  </span>
                  <h3 className="text-lg font-bold text-[#111612] tracking-tight mb-2.5">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#556255] leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-[#E2DDD1]/60 flex items-center justify-between text-[11px] text-[#7E8D7E]">
                  <span className="font-mono">Pillar {pillar.num}</span>
                  <span className="text-[#122416] font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                    SecondShelf Standard
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
