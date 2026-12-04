'use client';

import { useRef } from 'react';
import Image from 'next/image';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { ArrowDownRight } from 'lucide-react';
import heroBistroImg from '@/src/assets/images/hero_bistro_table_1796409575316.jpg';
import { LocaleContent } from '@/lib/essence-content';
import { EditorialReveal } from './MotionPrimitives';

interface HeroAndTrustProps {
  content: LocaleContent;
  onOpenReserve: () => void;
}

export default function HeroAndTrust({
  content,
  onOpenReserve,
}: HeroAndTrustProps) {
  const heroRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgTranslateY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);

  const trustItems = [
    {
      index: '01',
      value: content.trust.googleScore,
      meta: content.trust.googleMeta,
    },
    {
      index: '02',
      value: content.trust.theForkScore,
      meta: content.trust.theForkMeta,
    },
    {
      index: '03',
      value: content.trust.pressLabel,
      meta: content.trust.pressMeta,
    },
    {
      index: '04',
      value: content.trust.capacityValue,
      meta: content.trust.capacityMeta,
    },
  ];

  // Vary entrance slightly by column importance instead of uniform metronome
  const trustDelays = [0, 0.05, 0.09, 0.12];

  return (
    <div id="topo">
      {/* Full-bleed Atmospheric Editorial Hero — LCP rendered without JS opacity block */}
      <section
        ref={heroRef}
        className="relative flex min-h-[84svh] lg:min-h-[88svh] max-h-[920px] w-full flex-col justify-between overflow-hidden bg-[#161311]"
      >
        <motion.div
          style={shouldReduceMotion ? undefined : { y: bgTranslateY, scale: 1.07 }}
          className="absolute inset-0 will-change-transform"
        >
          <Image
            src={heroBistroImg}
            alt="Essence Restaurante Lisbon — beef tartare, garlic prawns, and Portuguese wine on a warm oak bistro table"
            fill
            priority
            sizes="100vw"
            referrerPolicy="no-referrer"
            className="hero-photo-settle object-cover object-center"
          />
        </motion.div>

        {/* Measured Layered Editorial Scrim for WCAG AA Contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#161311]/95 via-[#161311]/55 to-[#161311]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#161311]/65 via-[#161311]/20 to-transparent"
        />

        {/* Top Architectural Metadata Bar */}
        <div className="relative z-10 mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
          <div className="hero-reveal-1 flex flex-wrap items-center justify-between gap-3 border-b border-[#FAF7F2]/18 pb-4">
            <p className="font-mono text-[11px] sm:text-xs font-medium tracking-[0.16em] uppercase text-[#EAE0D2]">
              {content.hero.locationLine}
            </p>
            <div className="hidden sm:inline-flex items-center gap-2 rounded-full border border-[#FAF7F2]/20 bg-[#161311]/45 px-3 py-1 backdrop-blur-sm">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#D9916B]"
              />
              <span className="font-mono text-[11px] tracking-[0.12em] uppercase text-[#EAE0D2] tabular-nums">
                {content.hero.hoursPill}
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Editorial Composition */}
        <div className="relative z-10 mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16 lg:pb-20 pt-16">
          <div className="max-w-4xl">
            <div className="hero-reveal-1 flex items-center gap-3">
              <span
                aria-hidden="true"
                className="hero-rule-anim h-[1px] w-10 bg-[#D9916B]"
              />
              <span className="font-serif text-base sm:text-lg italic tracking-[0.03em] text-[#E6BEA6]">
                Essence Restaurante · Parque das Nações
              </span>
            </div>

            <h1 className="hero-reveal-2 mt-4 font-serif text-[clamp(2.65rem,5.7vw,5.05rem)] font-medium leading-[0.98] tracking-[-0.025em] text-[#FAF7F2] text-balance">
              {content.hero.headline}
            </h1>

            <div className="hero-reveal-3 mt-6 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-7">
              <p className="max-w-[54ch] text-base sm:text-[1.08rem] leading-[1.6] text-[#EAE0D2] text-pretty">
                {content.hero.subheadline}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 shrink-0">
                <button
                  type="button"
                  onClick={onOpenReserve}
                  className="press-feedback inline-flex min-h-[48px] items-center justify-center rounded-sm bg-[#FAF7F2] px-7 py-3 text-sm font-semibold text-[#161311] whitespace-nowrap hover:bg-[#9A4B2A] hover:text-[#FAF7F2] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FAF7F2] focus-visible:outline-offset-2"
                >
                  {content.hero.ctaPrimary}
                </button>

                <a
                  href="#carta"
                  className="press-feedback group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm border border-[#FAF7F2]/50 bg-[#161311]/40 px-6 py-3 text-sm font-medium text-[#FAF7F2] whitespace-nowrap backdrop-blur-sm hover:border-[#FAF7F2] hover:bg-[#FAF7F2]/15 focus-visible:outline-2 focus-visible:outline-[#FAF7F2] focus-visible:outline-offset-2"
                >
                  <span>{content.hero.ctaSecondary}</span>
                  <ArrowDownRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Architectural Broadsheet Trust Strip */}
      <section
        aria-label="Highlights"
        className="border-b border-[#DDD3C5] bg-[#FAF7F2]"
      >
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 lg:gap-x-0 lg:divide-x divide-[#DDD3C5]">
            {trustItems.map((item, idx) => (
              <EditorialReveal
                key={item.index}
                delay={trustDelays[idx]}
                distance={10}
                className={`py-5 sm:py-6 lg:px-7 first:lg:pl-0 last:lg:pr-0 ${
                  idx >= 2 ? 'border-t border-[#DDD3C5] lg:border-t-0' : ''
                }`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <p className="font-serif text-[1.08rem] sm:text-[1.28rem] font-semibold leading-snug text-[#161311] tabular-nums">
                    {item.value}
                  </p>
                  <span
                    aria-hidden="true"
                    className="font-mono text-[10px] tracking-[0.14em] text-[#9A4B2A]"
                  >
                    {item.index}
                  </span>
                </div>
                <p className="mt-1 text-xs sm:text-[13px] leading-snug text-[#5C534B]">
                  {item.meta}
                </p>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
