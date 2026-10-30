import React from 'react';
import { HelpCircle, AlertTriangle, Trash2, CheckCircle2, ShieldCheck, Scale, Sparkles } from 'lucide-react';

export function WhyFairPricing() {
  const problems = [
    {
      num: '01',
      title: "Sellers don't know what their books are worth",
      desc: 'Without a clear benchmark, sellers either ask unrealistic prices or surrender valuable textbooks and novels for scrap paper value.',
      icon: HelpCircle,
      tag: 'Opaque Market',
    },
    {
      num: '02',
      title: 'Buyers overpay for damaged copies',
      desc: 'Commercial second-hand dealers often charge near-MRP prices for heavily worn, highlighted copies with zero quality guarantee.',
      icon: AlertTriangle,
      tag: 'Inflated Markups',
    },
    {
      num: '03',
      title: 'Great books are unnecessarily discarded',
      desc: 'Millions of readable books sit forgotten in cardboard boxes or get pulped simply because there was no easy, honest way to value and rehome them.',
      icon: Trash2,
      tag: 'Wasted Knowledge',
    },
  ];

  return (
    <section id="why-fair-pricing" className="py-20 sm:py-28 bg-[#FAF8F3] border-t border-[#E2DDD1]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#7E8D7E] mb-3">
            <Scale className="w-3.5 h-3.5 text-[#122416]" />
            <span>§ 04 · Transparency & Ethics</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#111612] leading-[1.15] font-sans">
            Why <span className="font-serif italic font-normal text-[#122416]">Fair Pricing?</span>
          </h2>
          <p className="text-base sm:text-lg text-[#556255] mt-4 font-normal leading-relaxed">
            The used book landscape has historically been murky. SecondShelf exists to establish a reasonable, formula-backed standard that respects both the reader letting a book go and the reader welcoming it into their life.
          </p>
        </div>

        {/* 3 Common Pitfalls Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {problems.map((prob) => {
            const Icon = prob.icon;
            return (
              <div
                key={prob.title}
                className="group p-8 rounded-3xl bg-[#F3EFE6] border border-[#E2DDD1] flex flex-col justify-between hover:border-[#122416] hover:bg-white transition-all duration-300 shadow-2xs hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-xs font-bold text-[#7E8D7E]">
                      Problem {prob.num}
                    </span>
                    <div className="w-10 h-10 rounded-2xl bg-white border border-[#E2DDD1] flex items-center justify-center text-[#556255] group-hover:text-[#122416] transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#7E8D7E] block mb-1">
                    {prob.tag}
                  </span>
                  <h3 className="text-lg font-bold text-[#111612] tracking-tight mb-2.5">
                    {prob.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#556255] leading-relaxed">
                    {prob.desc}
                  </p>
                </div>

                <div className="mt-8 pt-3 border-t border-[#E2DDD1]/70 flex items-center text-[11px] font-mono text-[#8CA97B]">
                  <span>Resolved by SecondShelf Standard</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* The SecondShelf Answer: Comparison Banner */}
        <div className="rounded-3xl bg-[#122416] text-[#FAF8F3] border border-[#23432B] p-8 sm:p-12 relative overflow-hidden shadow-xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#B5D0A4]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1A3420] border border-[#23432B] text-xs font-semibold text-[#B5D0A4] mb-4">
                <Sparkles className="w-3.5 h-3.5 text-[#B5D0A4]" />
                <span className="font-mono uppercase tracking-wider text-[11px]">The SecondShelf Standard</span>
              </div>
              <h3 className="text-2xl sm:text-4xl font-bold text-[#FAF8F3] tracking-tight font-sans">
                An honest benchmark that creates lasting trust.
              </h3>
              <p className="text-sm sm:text-base text-[#C8D6C8] mt-3 leading-relaxed">
                When sellers receive fair payouts and buyers get transparent, condition-backed prices, books continue their journey across thousands of hands. Zero hidden fees. Zero arbitrary markup.
              </p>
            </div>

            <div className="lg:col-span-5 bg-[#1A3420] border border-[#23432B] rounded-2xl p-6 space-y-3.5">
              <div className="flex items-center gap-3 text-xs sm:text-sm text-[#FAF8F3]">
                <CheckCircle2 className="w-4 h-4 text-[#B5D0A4] shrink-0" />
                <span>Condition-based formula accessible to everyone</span>
              </div>
              <div className="flex items-center gap-3 text-xs sm:text-sm text-[#FAF8F3]">
                <CheckCircle2 className="w-4 h-4 text-[#B5D0A4] shrink-0" />
                <span>Real physical photos verified before shipping</span>
              </div>
              <div className="flex items-center gap-3 text-xs sm:text-sm text-[#FAF8F3]">
                <CheckCircle2 className="w-4 h-4 text-[#B5D0A4] shrink-0" />
                <span>Zero middlemen commissions or listing charges</span>
              </div>
              <div className="flex items-center gap-3 text-xs sm:text-sm text-[#FAF8F3]">
                <CheckCircle2 className="w-4 h-4 text-[#B5D0A4] shrink-0" />
                <span>Direct, respectful communication via Instagram</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
