import React from 'react';
import { BookPlus, Search, CheckCircle2, ArrowRight, ShieldCheck, Camera, CreditCard, PackageCheck } from 'lucide-react';

const INSTAGRAM_HANDLE = '@secondshelf.exe';

export function BuyAndSellCards() {
  return (
    <section id="buy-sell" className="py-20 sm:py-28 bg-[#F3EFE6] border-t border-[#E2DDD1]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E2DDD1] text-xs font-semibold text-[#122416] mb-3 shadow-2xs">
            <span className="font-mono uppercase tracking-wider text-[11px]">§ 05 · Practical Guide</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#111612] leading-[1.15] font-sans">
            Ready to <span className="font-serif italic font-normal text-[#122416]">Sell or Find</span> a Book?
          </h2>
          <p className="text-sm sm:text-base text-[#556255] mt-3 leading-relaxed">
            Direct human communication. No endless forms, zero buyer accounts, and zero marketplace friction.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 1: Sell Your Book */}
          <div className="p-8 sm:p-12 rounded-3xl bg-[#FAF8F3] border border-[#E2DDD1] flex flex-col justify-between hover:border-[#122416] transition-all duration-300 shadow-xs hover:shadow-lg relative overflow-hidden">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-2xl bg-[#F3EFE6] border border-[#E2DDD1] flex items-center justify-center text-[#122416]">
                  <BookPlus className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-mono uppercase tracking-wider px-3 py-1 rounded-full bg-[#122416]/5 text-[#122416] font-semibold border border-[#122416]/10">
                  Seller Guide
                </span>
              </div>

              <span className="text-[11px] font-mono uppercase tracking-widest text-[#7E8D7E]">
                Clear Your Shelves
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#111612] tracking-tight mt-1 mb-4 font-sans">
                Sell Your Used Books
              </h3>

              <p className="text-sm text-[#556255] leading-relaxed mb-6">
                Have pre-loved books, university textbooks, or literary titles sitting idle? Rehome them with fellow readers at fair valuation.
              </p>

              {/* Action Checklist */}
              <div className="space-y-3.5 mb-8 bg-[#F3EFE6]/70 p-5 rounded-2xl border border-[#E2DDD1]/80">
                <p className="text-xs font-bold uppercase tracking-wider text-[#122416] font-mono">
                  4-Step Seller Checklist:
                </p>
                <div className="flex items-start gap-2.5 text-xs text-[#556255]">
                  <span className="font-mono font-bold text-[#122416] text-[11px] bg-white px-1.5 py-0.5 rounded border border-[#E2DDD1]">1</span>
                  <span>Estimate price using the calculator above.</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-[#556255]">
                  <span className="font-mono font-bold text-[#122416] text-[11px] bg-white px-1.5 py-0.5 rounded border border-[#E2DDD1]">2</span>
                  <span>Snap 3 photos: front cover, spine, and sample page.</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-[#556255]">
                  <span className="font-mono font-bold text-[#122416] text-[11px] bg-white px-1.5 py-0.5 rounded border border-[#E2DDD1]">3</span>
                  <span>Send details to our Instagram DM.</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-[#556255]">
                  <span className="font-mono font-bold text-[#122416] text-[11px] bg-white px-1.5 py-0.5 rounded border border-[#E2DDD1]">4</span>
                  <span>Direct UPI payout upon condition confirmation.</span>
                </div>
              </div>
            </div>

            {/* Instruction Banner */}
            <div className="pt-4 border-t border-[#E2DDD1] flex flex-col sm:flex-row items-start sm:items-center justify-between text-xs text-[#556255] gap-3">
              <span className="font-medium">Direct Inquiries:</span>
              <span className="font-mono font-bold text-[#122416] bg-white px-4 py-2 rounded-full border border-[#E2DDD1] shadow-2xs">
                Message {INSTAGRAM_HANDLE}
              </span>
            </div>
          </div>

          {/* Card 2: Find Books */}
          <div className="p-8 sm:p-12 rounded-3xl bg-[#FAF8F3] border border-[#E2DDD1] flex flex-col justify-between hover:border-[#122416] transition-all duration-300 shadow-xs hover:shadow-lg relative overflow-hidden">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-2xl bg-[#F3EFE6] border border-[#E2DDD1] flex items-center justify-center text-[#122416]">
                  <Search className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-mono uppercase tracking-wider px-3 py-1 rounded-full bg-[#122416]/5 text-[#122416] font-semibold border border-[#122416]/10">
                  Buyer Guide
                </span>
              </div>

              <span className="text-[11px] font-mono uppercase tracking-widest text-[#7E8D7E]">
                Discover Your Next Read
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#111612] tracking-tight mt-1 mb-4 font-sans">
                Find a Book on Wishlist
              </h3>

              <p className="text-sm text-[#556255] leading-relaxed mb-6">
                Looking for an academic textbook, competitive exam syllabus book, or literary novel? Inquire with our desk on Instagram.
              </p>

              {/* Action Checklist */}
              <div className="space-y-3.5 mb-8 bg-[#F3EFE6]/70 p-5 rounded-2xl border border-[#E2DDD1]/80">
                <p className="text-xs font-bold uppercase tracking-wider text-[#122416] font-mono">
                  4-Step Buyer Checklist:
                </p>
                <div className="flex items-start gap-2.5 text-xs text-[#556255]">
                  <span className="font-mono font-bold text-[#122416] text-[11px] bg-white px-1.5 py-0.5 rounded border border-[#E2DDD1]">1</span>
                  <span>DM us the book title, author, or edition needed.</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-[#556255]">
                  <span className="font-mono font-bold text-[#122416] text-[11px] bg-white px-1.5 py-0.5 rounded border border-[#E2DDD1]">2</span>
                  <span>We verify our inventory and inspect physical copies.</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-[#556255]">
                  <span className="font-mono font-bold text-[#122416] text-[11px] bg-white px-1.5 py-0.5 rounded border border-[#E2DDD1]">3</span>
                  <span>Receive high-res photos & exact condition details.</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-[#556255]">
                  <span className="font-mono font-bold text-[#122416] text-[11px] bg-white px-1.5 py-0.5 rounded border border-[#E2DDD1]">4</span>
                  <span>Doorstep delivery coordinated right in the chat.</span>
                </div>
              </div>
            </div>

            {/* Instruction Banner */}
            <div className="pt-4 border-t border-[#E2DDD1] flex flex-col sm:flex-row items-start sm:items-center justify-between text-xs text-[#556255] gap-3">
              <span className="font-medium">Wishlist Requests:</span>
              <span className="font-mono font-bold text-[#122416] bg-white px-4 py-2 rounded-full border border-[#E2DDD1] shadow-2xs">
                Message {INSTAGRAM_HANDLE}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
