import React from 'react';
import { Search, MessageSquare, Image as ImageIcon, Scale, Truck, GitCommit } from 'lucide-react';

const INSTAGRAM_HANDLE = '@secondshelf.exe';

export function HowItWorks() {
  const steps = [
    {
      step: '01',
      title: 'Decide to buy, sell, or trade',
      desc: 'Whether you have books sitting idle or are looking for a title on your reading wishlist.',
      icon: Search,
      tag: 'First Step',
    },
    {
      step: '02',
      title: `DM ${INSTAGRAM_HANDLE}`,
      desc: 'Message us directly on Instagram. No account registrations or web forms needed.',
      icon: MessageSquare,
      tag: 'Direct Chat',
    },
    {
      step: '03',
      title: 'Share book details & photos',
      desc: 'Send the book title, edition, and clear photos of the cover, spine, and inner pages.',
      icon: ImageIcon,
      tag: 'Condition Check',
    },
    {
      step: '04',
      title: 'Agree on a fair price',
      desc: 'Using our public SecondShelf pricing methodology, we confirm an honest, benchmarked price.',
      icon: Scale,
      tag: 'Fair Valuation',
    },
    {
      step: '05',
      title: 'Coordinate doorstep delivery',
      desc: 'Packing verification, courier dispatch, and UPI payouts are handled directly via Instagram.',
      icon: Truck,
      tag: 'Complete',
    },
  ];

  return (
    <section id="how-it-works" className="py-20 sm:py-28 bg-[#FAF8F3] border-t border-[#E2DDD1]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#7E8D7E] mb-3">
              <GitCommit className="w-3.5 h-3.5 text-[#122416]" />
              <span>§ 02 · The Workflow</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#111612] leading-[1.15] font-sans">
              How <span className="font-serif italic font-normal text-[#122416]">It Works</span>
            </h2>
            <p className="text-sm sm:text-base text-[#556255] mt-3 max-w-xl leading-relaxed">
              SecondShelf operates as a transparent reference hub. All discussions, photo verifications, and exchanges happen directly through our official Instagram.
            </p>
          </div>

          <div className="self-start md:self-auto px-4 py-2.5 rounded-full bg-white border border-[#E2DDD1] text-xs text-[#556255] font-medium shadow-2xs">
            <span>Direct Instagram Channel: <strong className="text-[#122416] font-mono">{INSTAGRAM_HANDLE}</strong></span>
          </div>
        </div>

        {/* 5-Step Connected Timeline Cards */}
        <div className="relative">
          {/* Subtle horizontal connecting guideline on large screens */}
          <div className="hidden lg:block absolute top-12 left-10 right-10 h-0.5 bg-[#E2DDD1] -z-0" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 relative z-10">
            {steps.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="group p-6 rounded-3xl bg-[#F3EFE6] border border-[#E2DDD1] flex flex-col justify-between hover:border-[#122416] hover:bg-white transition-all duration-300 shadow-2xs hover:shadow-md"
                >
                  <div>
                    {/* Step Number & Icon */}
                    <div className="flex items-center justify-between mb-6">
                      <span className="font-mono text-xs font-bold text-[#122416] bg-white px-2.5 py-1 rounded-lg border border-[#E2DDD1] shadow-2xs">
                        {item.step}
                      </span>
                      <div className="w-10 h-10 rounded-2xl bg-white border border-[#E2DDD1] flex items-center justify-center text-[#122416] transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#122416] group-hover:text-[#FAF8F3]">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>

                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#7E8D7E] block mb-1">
                      {item.tag}
                    </span>
                    <h3 className="text-base font-bold text-[#111612] tracking-tight mb-2 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#556255] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-3 border-t border-[#E2DDD1]/70 flex items-center justify-between text-[10px] font-mono text-[#7E8D7E]">
                    <span>Step {idx + 1} of 5</span>
                    <span className="text-[#122416] font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                      Next →
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
