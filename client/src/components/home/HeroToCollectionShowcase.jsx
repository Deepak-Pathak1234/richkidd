import { ArrowDown, ArrowUpRight, Plus } from 'lucide-react';
import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { FRAGRANCES } from '../../data/fragrances';
import { formatCurrency } from '../../utils/formatters';
import { gsap, ScrollTrigger } from '../../utils/gsapConfig';
import { LuxuryButton } from '../common/LuxuryButton';
import { SectionHeading } from '../common/SectionHeading';

export function HeroToCollectionShowcase() {
  const { addItem } = useCart();

  const rootRef = useRef(null);
  const stageRef = useRef(null);
  const heroIntroRef = useRef(null);
  const storyTextRef = useRef(null);
  const constellationCaptionRef = useRef(null);
  const gridRef = useRef(null);
  const gridHeaderRef = useRef(null);

  const anchorRefs = useRef([]);
  const bottleRefs = useRef([]);
  const heroFloatRef = useRef(null);
  const slotRefs = useRef([]);
  const cardMetaRefs = useRef([]);

  useLayoutEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    const grid = gridRef.current;
    if (!root || !stage || !grid) return undefined;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Compute exact document-invariant delta from each stage anchor to its final card pedestal
      const getSlotTarget = (index) => {
        const anchor = anchorRefs.current[index];
        const slot = slotRefs.current[index];
        if (!anchor || !slot) return { x: 0, y: 0, scale: 1 };

        const stageRect = stage.getBoundingClientRect();
        const gridRect = grid.getBoundingClientRect();
        const anchorRect = anchor.getBoundingClientRect();
        const slotRect = slot.getBoundingClientRect();

        const anchorCenterX = anchorRect.left + anchorRect.width / 2;
        const anchorCenterY = anchorRect.top + anchorRect.height / 2;
        const slotCenterX = slotRect.left + slotRect.width / 2;
        const slotCenterY = slotRect.top + slotRect.height / 2;

        const x = slotCenterX - anchorCenterX;
        const y = stageRect.bottom - anchorCenterY + (slotCenterY - gridRect.top);
        const scale = (slotRect.width * 0.86) / anchorRect.width;

        return { x, y, scale };
      };

      // Reduced motion fallback
      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set(heroIntroRef.current, { autoAlpha: 1, y: 0 });
        gsap.set(storyTextRef.current, { autoAlpha: 0 });
        gsap.set(constellationCaptionRef.current, { autoAlpha: 0 });
        gsap.set(gridHeaderRef.current, { autoAlpha: 1, y: 0 });
        gsap.set(cardMetaRefs.current, { autoAlpha: 1, y: 0 });

        FRAGRANCES.forEach((_, i) => {
          const target = getSlotTarget(i);
          gsap.set(bottleRefs.current[i], {
            x: target.x,
            y: target.y,
            scale: target.scale,
            rotation: 0,
            autoAlpha: 1,
          });
        });
      });

      // Single unified GSAP + ScrollTrigger choreography across Hero -> Story -> Constellation -> Card Docking
      mm.add(
        {
          isDesktop: '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
          isTablet: '(min-width: 640px) and (max-width: 1023px) and (prefers-reduced-motion: no-preference)',
          isMobile: '(max-width: 639px) and (prefers-reduced-motion: no-preference)',
        },
        (context) => {
          const { isDesktop, isTablet, isMobile } = context.conditions;

          const heroScale = isDesktop ? 1.16 : isTablet ? 1.04 : 0.94;
          const heroY = isDesktop ? '3vh' : isTablet ? '2vh' : '1vh';
          const b1RightX = isDesktop ? '22vw' : isTablet ? '23vw' : '10vw';
          const b1RightY = isMobile ? '17vh' : '0vh';
          const b1MidScale = isDesktop ? 0.94 : isTablet ? 0.8 : 0.72;

          // Subtle Stage 1 ambient float on inner bottle element (damped smoothly once scrolling starts)
          const floatTween = heroFloatRef.current
            ? gsap.to(heroFloatRef.current, {
                y: -10,
                duration: 2.5,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut',
              })
            : null;

          const constellationPoses = isDesktop
            ? [
                { x: '-26vw', y: '-3vh', scale: 0.84, rotation: -5, autoAlpha: 1 },
                { x: '-9vw', y: '4vh', scale: 0.86, rotation: 3, autoAlpha: 1 },
                { x: '9vw', y: '-4vh', scale: 0.84, rotation: -3, autoAlpha: 1 },
                { x: '26vw', y: '3vh', scale: 0.84, rotation: 5, autoAlpha: 1 },
              ]
            : [
                { x: '-24vw', y: '-16vh', scale: 0.64, rotation: -5, autoAlpha: 1 },
                { x: '24vw', y: '-14vh', scale: 0.64, rotation: 5, autoAlpha: 1 },
                { x: '-24vw', y: '15vh', scale: 0.64, rotation: 4, autoAlpha: 1 },
                { x: '24vw', y: '17vh', scale: 0.64, rotation: -5, autoAlpha: 1 },
              ];

          gsap.set(bottleRefs.current[0], {
            x: 0,
            y: heroY,
            scale: heroScale,
            rotation: 0,
            autoAlpha: 1,
          });
          // Bottle 2 enters from LEFT
          gsap.set(bottleRefs.current[1], {
            x: '-58vw',
            y: isMobile ? '-14vh' : '4vh',
            scale: isMobile ? 0.64 : 0.72,
            rotation: -14,
            autoAlpha: 0,
          });
          // Bottle 3 enters from BOTTOM
          gsap.set(bottleRefs.current[2], {
            x: isMobile ? '-24vw' : '9vw',
            y: '62vh',
            scale: isMobile ? 0.64 : 0.72,
            rotation: isMobile ? -10 : 10,
            autoAlpha: 0,
          });
          // Bottle 4 enters from RIGHT
          gsap.set(bottleRefs.current[3], {
            x: '58vw',
            y: isMobile ? '17vh' : '4vh',
            scale: isMobile ? 0.64 : 0.72,
            rotation: isMobile ? 12 : 14,
            autoAlpha: 0,
          });

          gsap.set(heroIntroRef.current, { autoAlpha: 1, y: 0 });
          gsap.set(storyTextRef.current, {
            autoAlpha: 0,
            x: isMobile ? 0 : -48,
            y: isMobile ? -24 : 0,
          });
          gsap.set(constellationCaptionRef.current, { autoAlpha: 0, y: 18 });
          gsap.set(gridHeaderRef.current, { autoAlpha: 0, y: 20 });
          gsap.set(cardMetaRefs.current, { autoAlpha: 0, y: 22 });

          const getPinDistance = () => Math.round(window.innerHeight * 2.15);
          const getDockDistance = () => Math.round(window.innerHeight * 0.78);

          ScrollTrigger.create({
            trigger: stage,
            start: 'top top',
            end: () => `+=${getPinDistance()}`,
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          });

          const tlMaster = gsap.timeline({
            scrollTrigger: {
              trigger: root,
              start: 'top top',
              end: () => `+=${getPinDistance() + getDockDistance()}`,
              scrub: 0.45,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                if (!floatTween || !heroFloatRef.current) return;
                if (self.progress > 0.06 && !floatTween.paused()) {
                  floatTween.pause();
                  gsap.to(heroFloatRef.current, { y: 0, duration: 0.35, overwrite: 'auto' });
                } else if (self.progress <= 0.04 && floatTween.paused()) {
                  floatTween.play();
                }
              },
            },
          });

          // Beat 1: Hero fades, Bottle 1 (Alpha) moves right, rotates, scales down, story text enters from left
          tlMaster
            .to(
              heroIntroRef.current,
              { autoAlpha: 0, y: -24, duration: 0.1, ease: 'power2.out' },
              0
            )
            .to(
              bottleRefs.current[0],
              {
                x: b1RightX,
                y: b1RightY,
                scale: b1MidScale,
                rotation: 8,
                duration: 0.22,
                ease: 'power2.inOut',
              },
              0.02
            )
            .to(
              storyTextRef.current,
              {
                x: 0,
                y: 0,
                autoAlpha: 1,
                duration: 0.15,
                ease: 'power3.out',
              },
              0.08
            );

          // Beat 2: Story clears, Bottle 2 (Main Character) enters from left
          tlMaster
            .to(
              storyTextRef.current,
              {
                autoAlpha: 0,
                x: isMobile ? 0 : -36,
                y: isMobile ? -18 : 0,
                duration: 0.09,
                ease: 'power2.in',
              },
              0.24
            )
            .to(
              bottleRefs.current[0],
              isMobile
                ? { x: '-24vw', y: '-16vh', scale: 0.64, rotation: -5, duration: 0.2, ease: 'power2.inOut' }
                : { x: '4vw', y: '-10vh', scale: 0.88, rotation: 2, duration: 0.18, ease: 'power1.inOut' },
              0.28
            )
            .to(
              bottleRefs.current[1],
              isMobile
                ? { ...constellationPoses[1], duration: 0.18, ease: 'power2.out' }
                : { x: '-11vw', y: '5vh', scale: 0.9, rotation: -5, autoAlpha: 1, duration: 0.18, ease: 'power2.out' },
              0.31
            );

          // Beat 3: Bottles 3 (Soft Petals) & 4 (Badass Diva) enter from different directions
          tlMaster
            .to(
              bottleRefs.current[2],
              { ...constellationPoses[2], duration: 0.2, ease: 'power2.out' },
              0.43
            )
            .to(
              bottleRefs.current[3],
              { ...constellationPoses[3], duration: 0.2, ease: 'power2.out' },
              0.46
            )
            .to(
              bottleRefs.current[0],
              { ...constellationPoses[0], duration: 0.2, ease: 'power2.inOut' },
              0.46
            )
            .to(
              bottleRefs.current[1],
              { ...constellationPoses[1], duration: 0.18, ease: 'power2.inOut' },
              0.48
            )
            .to(
              constellationCaptionRef.current,
              { autoAlpha: 1, y: 0, duration: 0.1, ease: 'power2.out' },
              0.55
            )
            .to(
              constellationCaptionRef.current,
              { autoAlpha: 0, y: -12, duration: 0.06, ease: 'power2.in' },
              0.67
            );

          // Phase 2: All 4 bottles dock smoothly into their Featured Collection product cards
          FRAGRANCES.forEach((_, i) => {
            tlMaster.to(
              bottleRefs.current[i],
              {
                x: () => getSlotTarget(i).x,
                y: () => getSlotTarget(i).y,
                scale: () => getSlotTarget(i).scale,
                rotation: 0,
                autoAlpha: 1,
                duration: 0.2,
                ease: 'power2.inOut',
              },
              0.73 + i * 0.006
            );
          });

          // Reveal heading & card details after bottles settle
          tlMaster
            .to(
              gridHeaderRef.current,
              { autoAlpha: 1, y: 0, duration: 0.09, ease: 'power2.out' },
              0.89
            )
            .to(
              cardMetaRefs.current,
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.08,
                stagger: 0.015,
                ease: 'power2.out',
              },
              0.91
            );
        }
      );

      const handleLoad = () => ScrollTrigger.refresh();
      window.addEventListener('load', handleLoad);

      return () => {
        window.removeEventListener('load', handleLoad);
        mm.revert();
      };
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} className="relative bg-[#080808]">
      {/* PART 1: Pinned Hero & Scroll Storytelling Stage */}
      <div
        ref={stageRef}
        className="pointer-events-none relative z-20 flex h-screen w-full items-center justify-center overflow-visible"
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute left-1/2 top-1/2 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C6A15B]/16 blur-[145px]" />
          <div className="absolute left-1/2 top-[48%] h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C6A15B]/12 blur-[80px]" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#080808] to-transparent" />
        </div>

        {/* Initial Hero Headline & CTAs */}
        <div
          ref={heroIntroRef}
          className="pointer-events-auto absolute inset-0 z-10 mx-auto flex max-w-7xl flex-col justify-between px-5 pt-22 pb-7 sm:px-6 sm:pt-24 sm:pb-10 lg:px-10"
        >
          <div className="flex flex-col items-center text-center">
            <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.28em] sm:tracking-[0.34em] text-[#C6A15B]">
              RICHKIDD Perfumes · Batch 001
            </span>
            <h1 className="mt-3 font-serif text-3xl sm:text-5xl lg:text-[3.5rem] font-light uppercase leading-[1.08] tracking-[0.06em] text-[#F2EBDD]">
              A Scent That{' '}
              <span className="italic text-[#C6A15B]">Defines You.</span>
            </h1>
          </div>

          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
              <LuxuryButton
                to="/collection"
                variant="gold"
                icon={ArrowUpRight}
                className="px-4 py-3 text-[10px] tracking-[0.16em] sm:px-7 sm:py-3.5 sm:text-[11px] sm:tracking-[0.24em] whitespace-nowrap"
              >
                Shop Collection
              </LuxuryButton>
              <LuxuryButton
                href="#brand-story"
                variant="outline"
                className="px-4 py-3 text-[10px] tracking-[0.16em] sm:px-7 sm:py-3.5 sm:text-[11px] sm:tracking-[0.24em] whitespace-nowrap"
              >
                Our Story
              </LuxuryButton>
            </div>

            <a
              href="#featured-collection"
              className="inline-flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.22em] sm:tracking-[0.26em] text-[#C6A15B] transition-colors hover:text-[#F2EBDD]"
            >
              <span>Scroll to see all 4 perfumes</span>
              <ArrowDown className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Storytelling Narrative */}
        <div
          ref={storyTextRef}
          className="pointer-events-none absolute left-5 right-5 top-[14%] z-10 sm:right-auto sm:top-1/2 sm:left-8 sm:max-w-[340px] sm:-translate-y-1/2 lg:left-16 lg:max-w-md"
        >
          <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.26em] sm:tracking-[0.3em] text-[#C6A15B]">
            Batch 001 · Alpha
          </span>
          <h2 className="mt-2.5 sm:mt-4 font-serif text-2xl sm:text-4xl lg:text-5xl font-light uppercase leading-[1.1] tracking-[0.03em] text-[#F2EBDD]">
            More Than a Fragrance.{' '}
            <span className="mt-1 block italic text-[#C6A15B]">
              It&apos;s Your Identity.
            </span>
          </h2>
          <p className="mt-2.5 sm:mt-5 text-xs sm:text-sm lg:text-base font-light leading-relaxed text-[#A89F91]">
            Crafted with warm vanilla, rich amber, and spicy woody notes so your
            perfume stays fresh from morning till late night.
          </p>
          <div className="mt-4 sm:mt-7 flex items-center gap-4 border-t border-[#F2EBDD]/15 pt-3.5 sm:pt-5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#C6A15B]">
            <span>20ML Eau De Parfum</span>
            <span className="h-1 w-1 rounded-full bg-[#C6A15B]/50" />
            <span>8–10 Hours Stay</span>
          </div>
        </div>

        {/* Constellation Caption */}
        <div
          ref={constellationCaptionRef}
          className="pointer-events-none absolute bottom-10 sm:bottom-14 left-1/2 z-10 w-full -translate-x-1/2 px-4 text-center"
        >
          <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.28em] sm:tracking-[0.32em] text-[#C6A15B]">
            Batch 001 · All 4 Signature Perfumes
          </span>
        </div>

        {/* 4 Persistent Transparent Bottle Elements */}
        {FRAGRANCES.map((fragrance, index) => (
          <div
            key={fragrance.id}
            ref={(el) => {
              anchorRefs.current[index] = el;
            }}
            className="pointer-events-none absolute left-1/2 top-1/2 h-auto w-[165px] -translate-x-1/2 -translate-y-1/2 aspect-[3/4] sm:w-[215px] lg:w-[245px]"
            style={{ zIndex: 40 - index }}
          >
            <div
              ref={(el) => {
                bottleRefs.current[index] = el;
              }}
              className="h-full w-full will-change-transform"
            >
              <div
                ref={index === 0 ? heroFloatRef : undefined}
                className="h-full w-full will-change-transform"
              >
                <img
                  src={fragrance.cutoutImage}
                  alt={`${fragrance.name} — RICHKIDD Perfumes 20ml Eau De Parfum bottle`}
                  decoding="async"
                  fetchPriority={index === 0 ? 'high' : 'auto'}
                  className="h-full w-full object-contain drop-shadow-[0_28px_45px_rgba(0,0,0,0.92)]"
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* PART 2: Final Featured Collection Grid (Bottles dock directly here) */}
      <div
        id="featured-collection"
        ref={gridRef}
        className="relative z-10 border-t border-[#F2EBDD]/10 bg-[#080808] pt-20 pb-24 sm:pt-24 sm:pb-28 lg:pt-28 lg:pb-32"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
          <div
            ref={gridHeaderRef}
            className="mb-12 sm:mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end"
          >
            <SectionHeading
              eyebrow="Featured Collection"
              title="Our First 4 Signature Perfumes"
              subtitle="Batch 001 is here—four long-lasting 20ml Eau De Parfum scents crafted to fit your pocket and your mood."
            />
            <LuxuryButton to="/collection" variant="outline" icon={ArrowUpRight}>
              View All 4 Perfumes
            </LuxuryButton>
          </div>

          <div className="grid grid-cols-2 gap-3.5 sm:gap-6 lg:grid-cols-4 lg:gap-7">
            {FRAGRANCES.map((fragrance, index) => {
              const defaultVariant = fragrance.variants[0];
              return (
                <article
                  key={fragrance.id}
                  className="group relative flex flex-col border border-[#F2EBDD]/10 bg-[#11100E] transition-colors duration-500 hover:border-[#C6A15B]/55"
                >
                  {/* Target Bottle Pedestal */}
                  <div
                    ref={(el) => {
                      slotRefs.current[index] = el;
                    }}
                    className="relative aspect-[3/4] w-full overflow-hidden bg-[#0D0C0A]"
                  >
                    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(198,161,91,0.14),transparent_72%)] opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
                    <Link
                      to={`/product/${fragrance.slug}`}
                      aria-label={`View ${fragrance.name}`}
                      className="relative z-10 block h-full w-full"
                    />
                  </div>

                  {/* Product Name, Price & Button */}
                  <div
                    ref={(el) => {
                      cardMetaRefs.current[index] = el;
                    }}
                    className="flex flex-1 flex-col justify-between gap-3 sm:gap-4 border-t border-[#F2EBDD]/10 p-3.5 sm:p-6"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-[#C6A15B]">
                          {fragrance.code}
                        </span>
                        <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#A89F91]">
                          20ML EDP
                        </span>
                      </div>
                      <Link to={`/product/${fragrance.slug}`}>
                        <h3 className="mt-1.5 font-serif text-lg sm:text-2xl font-light text-[#F2EBDD] transition-colors group-hover:text-[#C6A15B]">
                          {fragrance.name}
                        </h3>
                      </Link>
                      <p className="mt-1 text-[11px] sm:text-xs font-light text-[#A89F91] leading-snug">
                        <span className="sm:hidden">{fragrance.categoryKey} Scent</span>
                        <span className="hidden sm:inline">{fragrance.inspiredBy}</span>
                      </p>
                    </div>

                    <div className="flex flex-col gap-2.5 border-t border-[#F2EBDD]/10 pt-3 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <span className="block font-mono text-[9px] uppercase tracking-[0.18em] text-[#A89F91]">
                          {defaultVariant.size}
                        </span>
                        <span className="font-serif text-lg sm:text-xl text-[#F2EBDD]">
                          {formatCurrency(defaultVariant.price)}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => addItem(fragrance, defaultVariant, 1)}
                        className="inline-flex items-center justify-center gap-1.5 border border-[#C6A15B]/45 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#C6A15B] transition-all duration-300 hover:bg-[#C6A15B] hover:text-[#080808] cursor-pointer"
                      >
                        <Plus className="h-3 w-3" />
                        <span>Add to Bag</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
