import { useCallback, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BackgroundMusic } from './components/BackgroundMusic';
import { ControlBar } from './components/ControlBar';
import { FajrHero } from './components/FajrHero';
import { FajrPillars } from './components/FajrPillars';
import { OpeningCurtain } from './components/OpeningCurtain';
import { RoadmapAndThankYou } from './components/RoadmapAndOutcomes';
import {
  LANDMARK_SECTIONS,
  clampSlideIndex,
  findMostVisibleSectionIndex,
  getNextSlideIndexFromKey,
} from './utils/presentation';

gsap.registerPlugin(ScrollTrigger);

function shouldSkipCurtainInitially(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return params.get('autostart') === '1';
}

export default function App() {
  const [curtainVisible, setCurtainVisible] = useState(() => !shouldSkipCurtainInitially());
  const [tvMode, setTvMode] = useState(false);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [musicTrigger, setMusicTrigger] = useState(0);

  // Sync TV mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (tvMode) {
      root.classList.add('tv-mode');
    } else {
      root.classList.remove('tv-mode');
    }
    return () => root.classList.remove('tv-mode');
  }, [tvMode]);

  // Prevent background scrolling while curtain is locked closed
  useEffect(() => {
    document.body.style.overflow = curtainVisible ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [curtainVisible]);

  const scrollToSlide = useCallback((targetIndex: number) => {
    const clamped = clampSlideIndex(targetIndex, LANDMARK_SECTIONS.length);
    const meta = LANDMARK_SECTIONS[clamped];
    const el = document.getElementById(meta.id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSlideIndex(clamped);
    }
  }, []);

  const handleEnterExperience = useCallback(() => {
    setMusicTrigger((n) => n + 1);
    setCurtainVisible(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    window.setTimeout(() => ScrollTrigger.refresh(), 960);
  }, []);

  const handleReplayCurtain = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setActiveSlideIndex(0);
    setCurtainVisible(true);
  }, []);

  // Track active slide on scroll
  useEffect(() => {
    let rafId = 0;
    const updateActive = () => {
      const rects = LANDMARK_SECTIONS.map((meta) => {
        const node = document.getElementById(meta.id);
        if (!node) return { top: 99999, bottom: 99999 };
        const rect = node.getBoundingClientRect();
        return { top: rect.top, bottom: rect.bottom };
      });
      setActiveSlideIndex(findMostVisibleSectionIndex(rects, window.innerHeight));
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateActive);
    };

    updateActive();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Keyboard navigation in TV / Stage Presentation Mode
  useEffect(() => {
    if (!tvMode || curtainVisible) return;
    const onKeyDown = (event: KeyboardEvent) => {
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || tag === 'BUTTON') {
        if (event.key === ' ') return;
      }
      const next = getNextSlideIndexFromKey(
        event.key,
        activeSlideIndex,
        event.shiftKey,
        LANDMARK_SECTIONS.length
      );
      if (next !== null) {
        event.preventDefault();
        scrollToSlide(next);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [tvMode, curtainVisible, activeSlideIndex, scrollToSlide]);

  // GSAP + ScrollTrigger multi-directional parallax and reveal animations
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-parallax-y]').forEach((el) => {
        const shiftY = Number(el.getAttribute('data-parallax-y') || -18);
        gsap.to(el, {
          y: shiftY,
          ease: 'none',
          scrollTrigger: {
            trigger: el.closest('section') || el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.65,
          },
        });
      });

      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        gsap.utils.toArray<HTMLElement>('[data-parallax-x]').forEach((el) => {
          const shiftX = Number(el.getAttribute('data-parallax-x') || 0);
          gsap.fromTo(
            el,
            { x: shiftX * 0.55 },
            {
              x: shiftX * -0.45,
              ease: 'none',
              scrollTrigger: {
                trigger: el.closest('section') || el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.7,
              },
            }
          );
        });
      });

      gsap.utils.toArray<HTMLElement>('.reveal-block').forEach((el, idx) => {
        gsap.fromTo(
          el,
          { y: 34, opacity: 0.15, scale: 0.965 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.72,
            delay: (idx % 3) * 0.05,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 92%',
              toggleActions: 'play none none none',
            },
          }
        );
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-white">
      <OpeningCurtain visible={curtainVisible} onEnter={handleEnterExperience} />

      {!curtainVisible && (
        <ControlBar
          tvMode={tvMode}
          activeSlideIndex={activeSlideIndex}
          onToggleTvMode={() => setTvMode((prev) => !prev)}
          onNavigateSlide={scrollToSlide}
          onReplayCurtain={handleReplayCurtain}
        />
      )}

      <main>
        <FajrHero
          onExplore={() => scrollToSlide(1)}
          onReplayCurtain={handleReplayCurtain}
        />
        <FajrPillars />
        <RoadmapAndThankYou />
      </main>

      <BackgroundMusic playTrigger={musicTrigger} />
    </div>
  );
}
