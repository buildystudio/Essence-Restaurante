'use client';

import { KeyboardEvent, useRef, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, FileText } from 'lucide-react';
import tartareImg from '@/src/assets/images/dish_beef_tartare_1796409576456.jpg';
import steakImg from '@/src/assets/images/dish_grilled_steak_1796409576907.jpg';
import {
  LOCALES,
  Locale,
  LocaleContent,
  MenuTabId,
} from '@/lib/essence-content';
import {
  ESSENCE_EASE_OUT,
  ESSENCE_SPRING_TABS,
  EditorialReveal,
  ImageCurtain,
} from './MotionPrimitives';

interface MenuSectionProps {
  locale: Locale;
  content: LocaleContent;
  onLocaleChange: (locale: Locale) => void;
  onOpenReserve: (presetGuests?: number) => void;
}

const TAB_ORDER: MenuTabId[] = ['starters', 'share', 'mains', 'groups', 'desserts'];

export default function MenuSection({
  locale,
  content,
  onLocaleChange,
  onOpenReserve,
}: MenuSectionProps) {
  const [activeTab, setActiveTab] = useState<MenuTabId>('share');
  const [direction, setDirection] = useState<number>(1);
  const tabRefs = useRef<Partial<Record<MenuTabId, HTMLButtonElement | null>>>({});
  const shouldReduceMotion = useReducedMotion();

  const dishes = content.menu.items[activeTab];

  const selectTab = (nextTab: MenuTabId) => {
    if (nextTab === activeTab) return;
    const prevIdx = TAB_ORDER.indexOf(activeTab);
    const nextIdx = TAB_ORDER.indexOf(nextTab);
    setDirection(nextIdx >= prevIdx ? 1 : -1);
    setActiveTab(nextTab);
    tabRefs.current[nextTab]?.scrollIntoView({
      block: 'nearest',
      inline: 'nearest',
    });
  };

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let targetIdx: number | null = null;
    if (e.key === 'ArrowRight') {
      targetIdx = (idx + 1) % TAB_ORDER.length;
    } else if (e.key === 'ArrowLeft') {
      targetIdx = (idx - 1 + TAB_ORDER.length) % TAB_ORDER.length;
    } else if (e.key === 'Home') {
      targetIdx = 0;
    } else if (e.key === 'End') {
      targetIdx = TAB_ORDER.length - 1;
    }

    if (targetIdx !== null) {
      e.preventDefault();
      const targetId = TAB_ORDER[targetIdx];
      selectTab(targetId);
      tabRefs.current[targetId]?.focus();
    }
  };

  return (
    <section
      id="carta"
      className="scroll-mt-20 border-t border-[#DDD3C5] bg-[#F5EFE6] py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <EditorialReveal className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-[1px] w-8 bg-[#9A4B2A]"
              />
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#9A4B2A]">
                {content.menu.kicker}
              </p>
            </div>
            <h2 className="mt-4 font-serif text-[clamp(2.1rem,3.8vw,3.3rem)] font-medium leading-[1.06] tracking-[-0.02em] text-[#161311] text-balance">
              {content.menu.title}
            </h2>
            <p className="mt-3 max-w-[54ch] text-base leading-[1.6] text-[#413B36] text-pretty">
              {content.menu.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex min-h-[38px] items-center rounded-sm border border-[#DDD3C5] bg-[#FAF7F2] px-3.5 py-1.5 font-mono text-xs font-medium text-[#5C534B] tabular-nums whitespace-nowrap">
              {content.menu.avgPriceNote}
            </span>

            <a
              href="/downloads/essence-carta-editorial.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="press-feedback hover-lift inline-flex min-h-[38px] items-center gap-2 rounded-sm border border-[#161311]/25 bg-[#FAF7F2] px-3.5 py-1.5 text-xs font-semibold text-[#161311] hover:border-[#9A4B2A] hover:text-[#9A4B2A] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#9A4B2A]"
            >
              <FileText className="h-3.5 w-3.5 text-[#9A4B2A]" aria-hidden="true" />
              <span>{content.menu.downloadPdfCta}</span>
            </a>

            {/* Mobile 1-tap QR table-menu language selector */}
            <div
              role="group"
              aria-label="Menu Language"
              className="flex md:hidden items-center gap-1"
            >
              {LOCALES.map((loc) => {
                const isActive = loc.code === locale;
                return (
                  <button
                    key={loc.code}
                    type="button"
                    onClick={() => onLocaleChange(loc.code)}
                    aria-pressed={isActive}
                    aria-label={loc.nativeName}
                    className={`press-feedback min-h-[36px] min-w-[36px] px-2 font-mono text-xs font-medium rounded-sm cursor-pointer ${
                      isActive
                        ? 'bg-[#161311] text-[#FAF7F2]'
                        : 'bg-[#FAF7F2] text-[#5C534B] border border-[#DDD3C5]'
                    }`}
                  >
                    {loc.label}
                  </button>
                );
              })}
            </div>
          </div>
        </EditorialReveal>

        {/* Interactive Cotton-Paper Menu Folio */}
        <div className="paper-grain mt-10 rounded-sm border border-[#DDD3C5] bg-[#FAF7F2] shadow-[0_18px_48px_-32px_rgba(22,19,17,0.18)]">
          {/* Tab Strip with Arrow-Key Navigation & Critically-Damped Spring Underline */}
          <div
            role="tablist"
            aria-label={content.menu.kicker}
            className="flex overflow-x-auto border-b border-[#DDD3C5] px-4 sm:px-8 pt-2 gap-1 sm:gap-2 scroll-pl-4 sm:scroll-pl-8"
          >
            {TAB_ORDER.map((tabId, idx) => {
              const isSelected = activeTab === tabId;
              return (
                <button
                  key={tabId}
                  ref={(el) => {
                    tabRefs.current[tabId] = el;
                  }}
                  id={`menu-tab-${tabId}`}
                  type="button"
                  role="tab"
                  tabIndex={isSelected ? 0 : -1}
                  aria-selected={isSelected}
                  onClick={() => selectTab(tabId)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`relative min-h-[48px] px-2.5 sm:px-4 py-3 text-[13px] sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#9A4B2A] ${
                    isSelected
                      ? 'text-[#161311]'
                      : 'text-[#5C534B] hover:text-[#161311]'
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className={`font-mono text-[10px] ${
                        isSelected ? 'text-[#9A4B2A]' : 'text-[#8C8278]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span>{content.menu.tabs[tabId]}</span>
                  </span>
                  {isSelected && (
                    <motion.span
                      layoutId="essence-menu-tab-indicator"
                      transition={ESSENCE_SPRING_TABS}
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 border-b-[2.5px] border-[#9A4B2A]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Tab Panel Content — Simultaneous Arrival, Directional Crossfade */}
          <div className="p-6 sm:p-8 lg:p-11 overflow-hidden">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={activeTab}
                custom={direction}
                id={`menu-panel-${activeTab}`}
                role="tabpanel"
                aria-labelledby={`menu-tab-${activeTab}`}
                tabIndex={0}
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: direction * 14 }
                }
                animate={{ opacity: 1, x: 0 }}
                exit={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: direction * -10 }
                }
                transition={{ duration: 0.2, ease: ESSENCE_EASE_OUT }}
                className="rounded-sm focus-visible:outline-2 focus-visible:outline-[#9A4B2A] focus-visible:outline-offset-4"
              >
                <div className="mb-6 sm:mb-8 flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="text-[#9A4B2A] text-[10px]"
                  >
                    ◆
                  </span>
                  <p className="font-serif text-lg italic text-[#5C534B]">
                    {content.menu.tabDescriptions[activeTab]}
                  </p>
                </div>

                {activeTab === 'groups' ? (
                  <div className="rounded-sm border border-[#DDD3C5] bg-[#F5EFE6] p-6 sm:p-8 lg:p-10">
                    {dishes.map((dish) => (
                      <div
                        key={dish.id}
                        className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6"
                      >
                        <div className="max-w-2xl">
                          <div className="flex flex-wrap items-baseline justify-between gap-4">
                            <h3 className="font-serif text-3xl sm:text-4xl font-medium text-[#161311]">
                              {dish.name}
                            </h3>
                            <span className="font-mono text-2xl font-medium text-[#9A4B2A] tabular-nums whitespace-nowrap lg:hidden">
                              {dish.price}
                            </span>
                          </div>
                          <p className="mt-3 text-base leading-relaxed text-[#413B36]">
                            {dish.description}
                          </p>
                          {dish.highlightNote && (
                            <p className="mt-3.5 font-mono text-xs font-medium tracking-[0.04em] text-[#5C534B]">
                              {dish.highlightNote}
                            </p>
                          )}
                        </div>

                        <div className="flex flex-col items-start lg:items-end gap-4 shrink-0">
                          <span className="hidden lg:block font-mono text-3xl font-medium text-[#9A4B2A] tabular-nums whitespace-nowrap">
                            {dish.price}
                          </span>
                          <button
                            type="button"
                            onClick={() => onOpenReserve(4)}
                            className="press-feedback inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-[#161311] px-5 py-2.5 text-sm font-medium text-[#FAF7F2] whitespace-nowrap hover:bg-[#9A4B2A] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#9A4B2A]"
                          >
                            <span>{content.menu.groupCta}</span>
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    ))}
                    <p className="mt-6 pt-5 border-t border-[#DDD3C5] text-xs sm:text-sm text-[#5C534B]">
                      {content.menu.groupNote}
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-0">
                    {dishes.map((dish, idx) => (
                      <article
                        key={dish.id}
                        className="group flex items-start justify-between gap-5 py-5 border-b border-[#DDD3C5] transition-colors duration-150 md:px-2 md:-mx-2 md:rounded-sm [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#F5EFE6]/70"
                      >
                        <div className="min-w-0">
                          <div className="flex items-baseline gap-2.5">
                            <span
                              aria-hidden="true"
                              className="font-mono text-[10.5px] text-[#8C8278] transition-colors [@media(hover:hover)_and_(pointer:fine)]:group-hover:text-[#9A4B2A]"
                            >
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <h3 className="font-serif text-[1.35rem] sm:text-[1.45rem] font-semibold text-[#161311] leading-snug">
                              {dish.name}
                            </h3>
                          </div>
                          <p className="mt-1.5 pl-6 text-sm leading-relaxed text-[#413B36] max-w-[46ch]">
                            {dish.description}
                          </p>
                        </div>

                        <div className="shrink-0 text-right pt-1">
                          <span className="font-mono text-[15px] sm:text-base font-medium text-[#9A4B2A] tabular-nums whitespace-nowrap">
                            {dish.price}
                          </span>
                          {dish.unit && (
                            <span className="block font-mono text-[11px] text-[#5C534B] whitespace-nowrap">
                              {dish.unit}
                            </span>
                          )}
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            <p className="mt-7 font-mono text-[11.5px] text-[#5C534B]">
              {content.menu.dietaryNote}
            </p>
          </div>
        </div>

        {/* Asymmetric Culinary Photography Diptych */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-start">
          <figure className="group md:col-span-7 flex flex-col">
            <ImageCurtain className="relative aspect-[16/11] w-full overflow-hidden rounded-sm border border-[#DDD3C5] bg-[#EAE0D2]">
              <Image
                src={tartareImg}
                alt="Tártaro sem cerimónias — hand-cut beef tartare with parmesan and toasted brioche"
                fill
                sizes="(max-width: 768px) 100vw, 58vw"
                referrerPolicy="no-referrer"
                className="hover-zoom-img object-cover object-center"
              />
            </ImageCurtain>
            <figcaption className="mt-3 flex items-center justify-between gap-2 font-mono text-xs text-[#5C534B]">
              <span>{content.menu.photoTartareCaption}</span>
              <span aria-hidden="true" className="text-[#9A4B2A]">
                01
              </span>
            </figcaption>
          </figure>

          <figure className="group md:col-span-5 md:mt-10 flex flex-col">
            <ImageCurtain
              delay={0.08}
              className="relative aspect-[4/3] w-full overflow-hidden rounded-sm border border-[#DDD3C5] bg-[#EAE0D2]"
            >
              <Image
                src={steakImg}
                alt="Fraldinha na brasa — grilled flank steak with roasted-garlic chimichurri and blistered cherry tomatoes"
                fill
                sizes="(max-width: 768px) 100vw, 42vw"
                referrerPolicy="no-referrer"
                className="hover-zoom-img object-cover object-center"
              />
            </ImageCurtain>
            <figcaption className="mt-3 flex items-center justify-between gap-2 font-mono text-xs text-[#5C534B]">
              <span>{content.menu.photoSteakCaption}</span>
              <span aria-hidden="true" className="text-[#9A4B2A]">
                02
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
