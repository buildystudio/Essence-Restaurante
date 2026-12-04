'use client';

import Image from 'next/image';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import eventsEveningImg from '@/src/assets/images/events_evening_wine_1796409577594.jpg';
import { Locale, LocaleContent, RESTAURANT_LINKS } from '@/lib/essence-content';
import { buildWhatsAppEventUrl } from '@/lib/essence-logic';
import {
  AnimatedStatNumber,
  EditorialReveal,
  ImageCurtain,
  ParallaxFrame,
} from './MotionPrimitives';

interface EventsAndReviewsProps {
  locale: Locale;
  content: LocaleContent;
}

export default function EventsAndReviews({
  locale,
  content,
}: EventsAndReviewsProps) {
  const eventWhatsAppUrl = buildWhatsAppEventUrl(locale);
  const reviewDelays = [0, 0.06, 0.1];

  return (
    <>
      {/* Private Events & Corporate Dining (Smoked Obsidian & Candlelight Stage) */}
      <section
        id="eventos"
        className="scroll-mt-20 relative isolate overflow-hidden bg-[#161311] text-[#FAF7F2] py-20 sm:py-24 lg:py-32"
      >
        {/* Subtle Candlelight Copper Ambient Radial Glow — zero blur cost */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-[520px] w-[520px] rounded-full opacity-25"
          style={{
            background:
              'radial-gradient(circle, rgba(184,99,62,0.38) 0%, rgba(22,19,17,0) 70%)',
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-10 lg:gap-16">
            {/* Left Content */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <EditorialReveal>
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="h-[1px] w-8 bg-[#D9916B]"
                  />
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#D9916B]">
                    {content.events.kicker}
                  </p>
                </div>

                <h2 className="mt-4 font-serif text-[clamp(2.1rem,3.6vw,3.15rem)] font-medium leading-[1.08] tracking-[-0.02em] text-[#FAF7F2] text-balance">
                  {content.events.title}
                </h2>

                <p className="mt-6 max-w-[56ch] text-base sm:text-[1.08rem] leading-[1.6] text-[#EAE0D2] text-pretty">
                  {content.events.lead}
                </p>

                <p className="mt-4 max-w-[56ch] text-[15px] sm:text-base leading-[1.68] text-[#B8AFA6] text-pretty">
                  {content.events.body}
                </p>
              </EditorialReveal>

              {/* Capacity Figures with Scroll-Triggered Count Settlement */}
              <EditorialReveal
                delay={0.08}
                className="mt-8 grid grid-cols-3 gap-4 border-y border-[#312A25] py-6"
              >
                <div>
                  <p className="font-serif text-4xl sm:text-5xl font-medium text-[#D9916B]">
                    <AnimatedStatNumber value={content.events.statInteriorValue} />
                  </p>
                  <p className="mt-1.5 font-mono text-[11px] text-[#C7BFB7] leading-snug">
                    {content.events.statInteriorLabel}
                  </p>
                </div>
                <div>
                  <p className="font-serif text-4xl sm:text-5xl font-medium text-[#D9916B]">
                    <AnimatedStatNumber value={content.events.statTerraceValue} />
                  </p>
                  <p className="mt-1.5 font-mono text-[11px] text-[#C7BFB7] leading-snug">
                    {content.events.statTerraceLabel}
                  </p>
                </div>
                <div>
                  <p className="font-serif text-4xl sm:text-5xl font-medium text-[#FAF7F2]">
                    <AnimatedStatNumber value={content.events.statTotalValue} />
                  </p>
                  <p className="mt-1.5 font-mono text-[11px] text-[#C7BFB7] leading-snug">
                    {content.events.statTotalLabel}
                  </p>
                </div>
              </EditorialReveal>

              <EditorialReveal delay={0.12} className="mt-8 flex flex-col items-start gap-3">
                <a
                  href={eventWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="press-feedback hover-lift inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-sm bg-[#9A4B2A] px-6 py-3 text-sm font-semibold text-[#FAF7F2] whitespace-nowrap hover:bg-[#B8633E] focus-visible:outline-2 focus-visible:outline-[#D9916B] focus-visible:outline-offset-2"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{content.events.ctaWhatsApp}</span>
                </a>
                <p className="font-mono text-[11px] text-[#A8A098]">
                  {content.events.secondaryNote}
                </p>
              </EditorialReveal>
            </div>

            {/* Right Evening Dining Photo */}
            <div className="lg:col-span-6 flex flex-col">
              <ImageCurtain className="relative flex-1 overflow-hidden rounded-sm border border-[#312A25] bg-[#211C19]">
                <ParallaxFrame
                  offset={16}
                  className="aspect-[4/3] lg:aspect-auto lg:h-full min-h-[360px] w-full"
                >
                  <Image
                    src={eventsEveningImg}
                    alt="Evening dinner group enjoying Portuguese red wine and sharing plates at Essence Restaurante"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    referrerPolicy="no-referrer"
                    className="object-cover object-center"
                  />
                </ParallaxFrame>
              </ImageCurtain>
              <p className="mt-3 font-mono text-[11px] text-[#A8A098]">
                {content.events.photoCaption}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Guest Testimonials & NiT Press Feature */}
      <section
        id="avaliacoes"
        className="scroll-mt-20 bg-[#F5EFE6] py-20 sm:py-24 lg:py-32"
      >
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <EditorialReveal className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-[1px] w-8 bg-[#9A4B2A]"
              />
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#9A4B2A]">
                {content.reviews.kicker}
              </p>
            </div>
            <h2 className="mt-4 font-serif text-[clamp(2.1rem,3.6vw,3.15rem)] font-medium leading-[1.08] tracking-[-0.02em] text-[#161311] text-balance">
              {content.reviews.title}
            </h2>
          </EditorialReveal>

          {/* NiT Editorial Press Highlight */}
          <EditorialReveal delay={0.05}>
            <div className="paper-grain mt-10 rounded-sm border border-[#DDD3C5] bg-[#FAF7F2] p-6 sm:p-9 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="max-w-3xl">
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#9A4B2A]">
                  {content.reviews.pressTag}
                </p>
                <p className="mt-3 font-serif text-2xl sm:text-[1.85rem] italic font-medium text-[#161311] leading-[1.24] text-balance">
                  {content.reviews.pressQuote}
                </p>
              </div>
              <a
                href={RESTAURANT_LINKS.nitArticle}
                target="_blank"
                rel="noopener noreferrer"
                className="press-feedback hover-lift inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-sm border border-[#161311] px-5 py-2.5 text-sm font-medium text-[#161311] whitespace-nowrap shrink-0 hover:bg-[#161311] hover:text-[#FAF7F2] focus-visible:outline-2 focus-visible:outline-[#9A4B2A]"
              >
                <span>{content.reviews.pressLinkLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </EditorialReveal>

          {/* 3 Authentic Guest Reviews */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.reviews.items.map((review, idx) => (
              <EditorialReveal
                key={review.id}
                delay={reviewDelays[idx]}
                className="h-full"
              >
                <figure className="hover-lift flex h-full flex-col justify-between rounded-sm border border-[#DDD3C5] bg-[#FAF7F2] p-6 sm:p-7 hover:border-[#9A4B2A]/45">
                  <blockquote className="m-0">
                    <span
                      aria-hidden="true"
                      className="block font-serif text-4xl leading-none text-[#9A4B2A]/55"
                    >
                      “
                    </span>
                    <p className="mt-1 text-[15px] leading-[1.65] text-[#2B2623] text-pretty">
                      {review.quote}
                    </p>
                  </blockquote>
                  <figcaption className="mt-6 pt-4 border-t border-[#DDD3C5] flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#161311]">
                      {review.author}
                    </span>
                    <span className="font-mono text-[11px] text-[#5C534B] tabular-nums">
                      {review.source} ·{' '}
                      <span className="font-medium text-[#9A4B2A]">
                        {review.rating}
                      </span>
                    </span>
                  </figcaption>
                </figure>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
