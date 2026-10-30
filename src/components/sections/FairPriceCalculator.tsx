'use client';

import React, { useState, useMemo } from 'react';
import {
  calculateFairPrice,
  formatInstagramDMSummary,
  BookCondition,
  BookAge,
  BookMarkings,
  CoverCondition,
  DemandTier,
} from '@/lib/pricingMethodology';
import {
  Calculator,
  Copy,
  Check,
  Sparkles,
  Info,
  RotateCcw,
  BookOpen,
  Sliders,
  CheckCircle2,
  FileText,
  BadgePercent,
  Bookmark,
  TrendingUp,
} from 'lucide-react';

export function FairPriceCalculator() {
  const [title, setTitle] = useState('The Psychology of Money');
  const [originalPrice, setOriginalPrice] = useState<number | string>(599);
  const [condition, setCondition] = useState<BookCondition>('excellent');
  const [age, setAge] = useState<BookAge>('1-to-3-years');
  const [markings, setMarkings] = useState<BookMarkings>('none');
  const [coverCondition, setCoverCondition] = useState<CoverCondition>('minor-shelfwear');
  const [demandTier, setDemandTier] = useState<DemandTier>('bestseller');

  const [copied, setCopied] = useState(false);
  const [showDMSnippet, setShowDMSnippet] = useState(false);

  // Real-time pure frontend calculation
  const estimate = useMemo(() => {
    return calculateFairPrice({
      title,
      originalPrice: Number(originalPrice) || 0,
      condition,
      age,
      markings,
      coverCondition,
      demandTier,
    });
  }, [title, originalPrice, condition, age, markings, coverCondition, demandTier]);

  // Preset loaders for quick user experimentation
  const loadPreset = (type: 'bestseller' | 'academic' | 'classic') => {
    if (type === 'bestseller') {
      setTitle('Atomic Habits');
      setOriginalPrice(650);
      setCondition('excellent');
      setAge('under-1-year');
      setMarkings('none');
      setCoverCondition('minor-shelfwear');
      setDemandTier('bestseller');
    } else if (type === 'academic') {
      setTitle('Engineering Mathematics');
      setOriginalPrice(1250);
      setCondition('good');
      setAge('1-to-3-years');
      setMarkings('light-pencil');
      setCoverCondition('minor-shelfwear');
      setDemandTier('academic-competitive');
    } else if (type === 'classic') {
      setTitle('To Kill a Mockingbird');
      setOriginalPrice(499);
      setCondition('fair');
      setAge('3-to-5-years');
      setMarkings('none');
      setCoverCondition('creased-worn');
      setDemandTier('niche-classic');
    }
  };

  const handleCopySummary = async () => {
    const text = formatInstagramDMSummary(
      {
        title,
        originalPrice: Number(originalPrice) || 0,
        condition,
        age,
        markings,
        coverCondition,
        demandTier,
      },
      estimate,
      'selling'
    );

    if (navigator?.clipboard) {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setShowDMSnippet(true);

      // Gentle celebratory micro-particles
      try {
        const confetti = (await import('canvas-confetti')).default;
        confetti({
          particleCount: 35,
          spread: 55,
          origin: { y: 0.75 },
          colors: ['#B5D0A4', '#122416', '#8CA97B'],
          disableForReducedMotion: true,
        });
      } catch {
        // silent fallback
      }

      setTimeout(() => setCopied(false), 3000);
    }
  };

  const handleReset = () => {
    setTitle('');
    setOriginalPrice(399);
    setCondition('excellent');
    setAge('1-to-3-years');
    setMarkings('none');
    setCoverCondition('minor-shelfwear');
    setDemandTier('general');
    setShowDMSnippet(false);
  };

  const numericMRP = Number(originalPrice) || 0;
  const savingsAmount = numericMRP > estimate.fairPrice ? numericMRP - estimate.fairPrice : 0;

  return (
    <section id="calculator" className="py-20 sm:py-28 bg-[#F3EFE6] border-t border-[#E2DDD1] relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E2DDD1] text-xs font-semibold text-[#122416] mb-4 shadow-2xs">
            <Calculator className="w-3.5 h-3.5 text-[#122416]" />
            <span className="font-mono uppercase tracking-wider text-[11px]">§ 03 · Interactive Valuation Tool</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#111612] leading-[1.15] font-sans">
            Fair Price <span className="font-serif italic font-normal text-[#122416]">Calculator</span>
          </h2>
          <p className="text-sm sm:text-base text-[#556255] mt-3 leading-relaxed">
            Estimate a balanced, transparent second-hand price based on physical wear, age, and retail MRP. Computes instantly in your browser.
          </p>

          {/* Quick-Preset Pills */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#7E8D7E] mr-1">
              Try Presets:
            </span>
            <button
              type="button"
              onClick={() => loadPreset('bestseller')}
              className="text-xs px-3 py-1 rounded-full bg-white border border-[#E2DDD1] text-[#111612] hover:border-[#122416] transition-colors shadow-2xs"
            >
              Popular Bestseller (₹650)
            </button>
            <button
              type="button"
              onClick={() => loadPreset('academic')}
              className="text-xs px-3 py-1 rounded-full bg-white border border-[#E2DDD1] text-[#111612] hover:border-[#122416] transition-colors shadow-2xs"
            >
              Academic Textbook (₹1,250)
            </button>
            <button
              type="button"
              onClick={() => loadPreset('classic')}
              className="text-xs px-3 py-1 rounded-full bg-white border border-[#E2DDD1] text-[#111612] hover:border-[#122416] transition-colors shadow-2xs"
            >
              Classic Novel (₹499)
            </button>
          </div>
        </div>

        {/* Calculator Main Box */}
        <div className="bg-[#FAF8F3] rounded-3xl border border-[#E2DDD1] shadow-[0_12px_40px_-15px_rgba(18,36,22,0.12)] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Left Inputs Panel */}
            <div className="lg:col-span-7 p-6 sm:p-10 border-b lg:border-b-0 lg:border-r border-[#E2DDD1] space-y-7">
              <div className="flex items-center justify-between pb-3 border-b border-[#E2DDD1]/80">
                <div className="flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-[#122416]" />
                  <h3 className="text-sm font-bold text-[#111612] tracking-tight uppercase">
                    Physical Book Parameters
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="text-xs text-[#7E8D7E] hover:text-[#111612] flex items-center gap-1 transition-colors px-2 py-1 rounded-md hover:bg-[#F3EFE6]"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset</span>
                </button>
              </div>

              {/* Title & Original Price */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#111612] mb-1.5">
                    Book Title <span className="text-[11px] font-normal text-[#7E8D7E]">(Optional)</span>
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Sapiens, Atomic Habits"
                    className="w-full px-3.5 py-2.5 bg-white border border-[#E2DDD1] rounded-xl text-xs sm:text-sm text-[#111612] placeholder:text-[#A8A18F] focus:outline-none focus:border-[#122416] shadow-2xs transition-all"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs font-bold text-[#111612]">
                      Original Retail MRP (₹) <span className="text-rose-600">*</span>
                    </label>
                    <span className="font-mono text-xs font-semibold text-[#122416]">
                      ₹{originalPrice || 0}
                    </span>
                  </div>
                  <input
                    type="number"
                    min="10"
                    max="50000"
                    value={originalPrice}
                    onChange={(e) => setOriginalPrice(e.target.value)}
                    placeholder="e.g. 599"
                    className="w-full px-3.5 py-2.5 bg-white border border-[#E2DDD1] rounded-xl text-xs sm:text-sm text-[#111612] placeholder:text-[#A8A18F] focus:outline-none focus:border-[#122416] font-semibold font-mono shadow-2xs transition-all"
                  />
                  {/* Interactive Slider */}
                  <div className="mt-2.5 px-1">
                    <input
                      type="range"
                      min="100"
                      max="3000"
                      step="25"
                      value={Number(originalPrice) || 100}
                      onChange={(e) => setOriginalPrice(Number(e.target.value))}
                      className="w-full"
                    />
                    <div className="flex justify-between text-[10px] font-mono text-[#7E8D7E] mt-1">
                      <span>₹100</span>
                      <span>₹1,500</span>
                      <span>₹3,000+</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Condition Selector */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold text-[#111612]">
                    Overall Condition Tier
                  </label>
                  <span className="text-[11px] text-[#7E8D7E]">Select closest match</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {[
                    { id: 'like-new', label: 'Like New', desc: 'Unread · Pristine', badge: '~65%' },
                    { id: 'excellent', label: 'Excellent', desc: 'Read once · Crisp', badge: '~52%' },
                    { id: 'good', label: 'Good', desc: 'Gentle wear · Intact', badge: '~40%' },
                    { id: 'fair', label: 'Fair', desc: 'Noticeable wear', badge: '~26%' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setCondition(item.id as BookCondition)}
                      className={`p-3 rounded-2xl border text-left transition-all relative ${
                        condition === item.id
                          ? 'border-[#122416] bg-[#122416] text-[#FAF8F3] shadow-sm'
                          : 'border-[#E2DDD1] bg-white text-[#111612] hover:border-[#122416]/50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-bold tracking-tight">{item.label}</p>
                        <span
                          className={`text-[9px] font-mono px-1.5 py-0.5 rounded ${
                            condition === item.id ? 'bg-[#23432B] text-[#B5D0A4]' : 'bg-[#F3EFE6] text-[#556255]'
                          }`}
                        >
                          {item.badge}
                        </span>
                      </div>
                      <p className={`text-[10px] mt-1 ${condition === item.id ? 'text-[#B5D0A4]' : 'text-[#7E8D7E]'}`}>
                        {item.desc}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Age of the Book */}
              <div>
                <label className="block text-xs font-bold text-[#111612] mb-2">
                  Age of the Book / Edition
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { id: 'under-1-year', label: '< 1 Year', mod: '+4%' },
                    { id: '1-to-3-years', label: '1 – 3 Years', mod: '0%' },
                    { id: '3-to-5-years', label: '3 – 5 Years', mod: '-4%' },
                    { id: 'over-5-years', label: '5+ Years', mod: '-8%' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setAge(item.id as BookAge)}
                      className={`py-2 px-3 rounded-xl border text-center text-xs font-semibold transition-all flex items-center justify-between ${
                        age === item.id
                          ? 'border-[#122416] bg-[#122416] text-[#FAF8F3]'
                          : 'border-[#E2DDD1] bg-white text-[#556255] hover:text-[#111612] hover:border-[#122416]/40'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className={`text-[10px] font-mono ${age === item.id ? 'text-[#B5D0A4]' : 'text-[#7E8D7E]'}`}>
                        {item.mod}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Markings & Highlighting */}
              <div>
                <label className="block text-xs font-bold text-[#111612] mb-2">
                  Markings & Page Annotations
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {[
                    { id: 'none', label: 'Clean Pages', sub: 'Zero pen or pencil', mod: '0%' },
                    { id: 'light-pencil', label: 'Light Pencil', sub: 'Erasable notes', mod: '-3%' },
                    { id: 'pen-highlighter', label: 'Highlighter / Ink', sub: 'Permanent marks', mod: '-7%' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setMarkings(item.id as BookMarkings)}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        markings === item.id
                          ? 'border-[#122416] bg-[#122416] text-[#FAF8F3]'
                          : 'border-[#E2DDD1] bg-white text-[#111612] hover:border-[#122416]/40'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-bold">{item.label}</p>
                        <span className={`text-[10px] font-mono ${markings === item.id ? 'text-[#B5D0A4]' : 'text-[#7E8D7E]'}`}>
                          {item.mod}
                        </span>
                      </div>
                      <p className={`text-[10px] mt-0.5 ${markings === item.id ? 'text-[#B5D0A4]' : 'text-[#7E8D7E]'}`}>
                        {item.sub}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Cover & Spine Wear */}
              <div>
                <label className="block text-xs font-bold text-[#111612] mb-2">
                  Cover & Spine State
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {[
                    { id: 'pristine', label: 'Pristine Spine', sub: 'Unbent corners', mod: '+2%' },
                    { id: 'minor-shelfwear', label: 'Light Shelfwear', sub: 'Gentle handling', mod: '0%' },
                    { id: 'creased-worn', label: 'Creased / Worn', sub: 'Spine fold / creased', mod: '-5%' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setCoverCondition(item.id as CoverCondition)}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        coverCondition === item.id
                          ? 'border-[#122416] bg-[#122416] text-[#FAF8F3]'
                          : 'border-[#E2DDD1] bg-white text-[#111612] hover:border-[#122416]/40'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-bold">{item.label}</p>
                        <span className={`text-[10px] font-mono ${coverCondition === item.id ? 'text-[#B5D0A4]' : 'text-[#7E8D7E]'}`}>
                          {item.mod}
                        </span>
                      </div>
                      <p className={`text-[10px] mt-0.5 ${coverCondition === item.id ? 'text-[#B5D0A4]' : 'text-[#7E8D7E]'}`}>
                        {item.sub}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Category / Demand Tier */}
              <div>
                <label className="block text-xs font-bold text-[#111612] mb-2">
                  Category & Demand Tier
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { id: 'bestseller', label: 'Popular Bestseller', mod: '+3%' },
                    { id: 'academic-competitive', label: 'Academic / Exam', mod: '+5%' },
                    { id: 'general', label: 'General Read', mod: '0%' },
                    { id: 'niche-classic', label: 'Niche / Classic', mod: '-2%' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setDemandTier(item.id as DemandTier)}
                      className={`py-2 px-2.5 rounded-xl border text-center text-xs font-medium transition-all ${
                        demandTier === item.id
                          ? 'border-[#122416] bg-[#122416] text-[#FAF8F3]'
                          : 'border-[#E2DDD1] bg-white text-[#556255] hover:text-[#111612] hover:border-[#122416]/40'
                      }`}
                    >
                      <p className="font-semibold truncate">{item.label}</p>
                      <p className={`text-[10px] font-mono ${demandTier === item.id ? 'text-[#B5D0A4]' : 'text-[#7E8D7E]'}`}>
                        {item.mod}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Output: The Archival Valuation Ledger */}
            <div className="lg:col-span-5 p-6 sm:p-10 bg-[#122416] text-[#FAF8F3] flex flex-col justify-between relative overflow-hidden">
              {/* Subtle watermarked book motif in background */}
              <div className="absolute top-0 right-0 w-80 h-80 bg-[#B5D0A4]/5 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10">
                <div className="flex items-center justify-between pb-3 border-b border-[#23432B]">
                  <span className="text-[11px] font-mono tracking-widest uppercase text-[#B5D0A4] font-semibold flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5" />
                    Valuation Ledger
                  </span>
                  <span className="text-[10px] font-mono text-[#7E8D7E] bg-[#1A3420] px-2 py-0.5 rounded border border-[#23432B]">
                    Instant Frontend
                  </span>
                </div>

                <div className="mt-4">
                  <p className="text-xs text-[#A6BFA6] font-mono">
                    {title.trim() ? `Title: “${title.trim()}”` : 'Book Title: [Unspecified]'}
                  </p>
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#FAF8F3] mt-0.5 font-sans">
                    Estimated Fair Second-Hand Price
                  </h3>
                </div>

                {/* Big Price Display Banner */}
                <div className="mt-6 p-6 rounded-2xl bg-[#1A3420] border border-[#23432B] shadow-inner relative overflow-hidden">
                  <div className="flex items-baseline justify-between">
                    <div>
                      <span className="text-4xl sm:text-6xl font-extrabold tracking-tight text-[#FAF8F3] font-mono">
                        ₹{estimate.fairPrice}
                      </span>
                      <p className="text-xs text-[#B5D0A4] mt-1 font-mono">
                        Fair Range: ₹{estimate.rangeLow} – ₹{estimate.rangeHigh}
                      </p>
                    </div>

                    {estimate.originalPrice > 0 && (
                      <div className="text-right">
                        <span className="inline-block px-3 py-1 rounded-full bg-[#B5D0A4] text-[#122416] text-xs font-bold font-mono">
                          {estimate.discountFromMRP}% below MRP
                        </span>
                        {savingsAmount > 0 && (
                          <p className="text-[10px] text-[#A6BFA6] mt-1">
                            Saves ~₹{savingsAmount}
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Visual MRP vs Fair Price Ratio Bar */}
                  {numericMRP > 0 && (
                    <div className="mt-5 pt-4 border-t border-[#23432B]">
                      <div className="flex justify-between text-[11px] font-mono text-[#C8D6C8] mb-1.5">
                        <span>Fair Value: ₹{estimate.fairPrice}</span>
                        <span>Original MRP: ₹{numericMRP}</span>
                      </div>
                      <div className="w-full h-2.5 bg-[#122416] rounded-full overflow-hidden flex border border-[#23432B]">
                        <div
                          className="h-full bg-[#B5D0A4] transition-all duration-300"
                          style={{ width: `${Math.min(100, Math.round((estimate.fairPrice / numericMRP) * 100))}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Transparent Itemized Methodology Rationale */}
                <div className="mt-6 space-y-2.5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#B5D0A4] flex items-center gap-1.5 font-mono">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#B5D0A4]" />
                    Formula Breakdown:
                  </p>
                  <div className="bg-[#1A3420]/60 rounded-xl p-3.5 border border-[#23432B] space-y-1.5 text-xs text-[#C8D6C8]">
                    {estimate.explanation.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <span className="text-[#B5D0A4] mt-1 text-[10px]">•</span>
                        <span className="leading-relaxed">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action: Copy for Instagram DM */}
              <div className="mt-8 pt-6 border-t border-[#23432B] space-y-3 relative z-10">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  disabled={estimate.fairPrice <= 0}
                  className={`w-full py-4 px-4 rounded-full text-xs font-bold transition-all duration-300 flex items-center justify-center gap-2.5 shadow-md active:scale-98 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                    copied
                      ? 'bg-[#B5D0A4] text-[#122416]'
                      : 'bg-[#FAF8F3] hover:bg-white text-[#122416]'
                  }`}
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#122416] stroke-[3]" />
                      <span className="tracking-wide">Valuation Copied to Clipboard! ✓</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-[#122416]" />
                      <span className="tracking-wide">Copy Valuation for Instagram DM</span>
                    </>
                  )}
                </button>

                {/* Direct Instruction Hint */}
                <p className="text-center text-[11px] text-[#A6BFA6]">
                  Paste this copied appraisal directly in DM to{' '}
                  <strong className="text-[#FAF8F3] font-mono">@secondshelf.exe</strong>
                </p>

                {/* Expandable Copied Message Preview */}
                {showDMSnippet && (
                  <div className="p-3 bg-[#0A170E] rounded-xl border border-[#23432B] text-[11px] font-mono text-[#A6BFA6] space-y-1 animate-in fade-in duration-200">
                    <p className="text-[10px] font-bold uppercase text-[#B5D0A4]">Formatted DM Preview:</p>
                    <p className="text-white">“Hi SecondShelf! I calculated a fair price on your website: {title || 'My Book'} (MRP ₹{originalPrice}) → Fair Price ~₹{estimate.fairPrice}”</p>
                  </div>
                )}

                {/* Methodology Disclaimer */}
                <div className="flex items-start gap-2 pt-2 text-[10px] text-[#8FA28F] leading-relaxed">
                  <Info className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#B5D0A4]" />
                  <p>
                    Estimated fair price based on the SecondShelf transparent methodology. Final agreed price is confirmed after book photo inspection on Instagram.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
