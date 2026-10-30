import React from 'react';
import { InstagramIcon } from '@/components/ui/InstagramIcon';
import { Sparkles, MessageCircle, Laptop, ShieldCheck, ArrowRight } from 'lucide-react';

const INSTAGRAM_HANDLE = '@secondshelf.exe';

export function InstagramHub() {
  return (
    <section id="instagram" className="py-20 sm:py-28 bg-[#FAF8F3] border-t border-[#E2DDD1]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#122416] text-[#FAF8F3] p-8 sm:p-14 border border-[#23432B] shadow-2xl text-center relative overflow-hidden">
          {/* Subtle glow accent */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#B5D0A4]/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#B5D0A4]/5 rounded-full blur-2xl pointer-events-none" />

          <div className="relative z-10 flex flex-col items-center">
            {/* Instagram Icon Badge */}
            <div className="w-16 h-16 rounded-3xl bg-[#1A3420] border border-[#23432B] flex items-center justify-center text-[#B5D0A4] mb-6 shadow-md">
              <InstagramIcon className="w-8 h-8 text-[#B5D0A4]" />
            </div>

            <span className="text-[11px] font-mono uppercase tracking-widest text-[#B5D0A4] font-semibold">
              § 06 · The Digital Ecosystem
            </span>

            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#FAF8F3] mt-2 mb-4 font-sans">
              Everything happens on{' '}
              <span className="font-serif italic font-normal text-[#B5D0A4]">Instagram.</span>
            </h2>

            {/* Clear Website vs Instagram Roles Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl w-full my-8 text-left">
              <div className="p-6 rounded-2xl bg-[#1A3420] border border-[#23432B] transition-transform duration-200 hover:scale-[1.01]">
                <div className="flex items-center gap-2 mb-2">
                  <Laptop className="w-4 h-4 text-[#B5D0A4]" />
                  <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#B5D0A4]">
                    Here on the Website
                  </p>
                </div>
                <p className="text-xs text-[#C8D6C8] leading-relaxed">
                  Understand SecondShelf, explore our public methodology, and use the Fair Price Calculator to establish an honest valuation baseline.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#1A3420] border border-[#23432B] transition-transform duration-200 hover:scale-[1.01]">
                <div className="flex items-center gap-2 mb-2">
                  <MessageCircle className="w-4 h-4 text-[#B5D0A4]" />
                  <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#B5D0A4]">
                    Over on Instagram
                  </p>
                </div>
                <p className="text-xs text-[#C8D6C8] leading-relaxed">
                  Real 1-on-1 conversations, book photo inspections, price agreement, courier logistics, and direct UPI settlements.
                </p>
              </div>
            </div>

            <p className="text-sm text-[#A6BFA6] max-w-lg mb-8 leading-relaxed">
              Drop us a DM anytime with the titles you'd love to sell or books you’re searching for. Our team is active every day.
            </p>

            {/* Official Handle Display Chip */}
            <div className="inline-flex items-center gap-3 px-6 py-3.5 rounded-full bg-[#1A3420] border border-[#23432B] text-sm text-[#FAF8F3] shadow-md">
              <InstagramIcon className="w-4 h-4 text-[#B5D0A4]" />
              <span className="text-xs text-[#C8D6C8]">Official Handle:</span>
              <strong className="font-mono text-[#B5D0A4] text-base tracking-tight">{INSTAGRAM_HANDLE}</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
