import { useEffect, useState, type KeyboardEvent } from 'react';
import { Bot, Glasses, Sparkles, TouchpadIcon } from 'lucide-react';
import { ParticleField } from './ParticleField';
import { SafeImage } from './SafeImage';

interface OpeningCurtainProps {
  visible: boolean;
  onEnter: () => void;
}

export function OpeningCurtain({ visible, onEnter }: OpeningCurtainProps) {
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);
  const [splitting, setSplitting] = useState(false);
  const [unmounted, setUnmounted] = useState(!visible);

  useEffect(() => {
    if (visible) {
      setUnmounted(false);
      setSplitting(false);
      setReady(false);
      setProgress(0);
    } else if (!unmounted) {
      setSplitting(true);
      const timer = window.setTimeout(() => setUnmounted(true), 920);
      return () => window.clearTimeout(timer);
    }
  }, [visible, unmounted]);

  // Smooth fast preloader progress (0 -> 100%)
  useEffect(() => {
    if (!visible || ready) return;
    const interval = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          window.clearInterval(interval);
          setReady(true);
          return 100;
        }
        return Math.min(100, prev + 8);
      });
    }, 50);
    return () => window.clearInterval(interval);
  }, [visible, ready]);

  if (unmounted) return null;

  // Tap ANYWHERE on the opening screen opens immediately (even during preload!)
  const handleEnterAnywhere = () => {
    if (splitting) return;
    setSplitting(true);
    window.setTimeout(() => {
      onEnter();
    }, 220);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleEnterAnywhere();
    }
  };

  return (
    <div
      data-testid="opening-curtain"
      role="button"
      tabIndex={0}
      onClick={handleEnterAnywhere}
      onKeyDown={handleKeyDown}
      aria-label="Fajr 2030 — തുടരാൻ സ്ക്രീനിൽ തൊടുക (Tap anywhere to enter)"
      className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden cursor-pointer select-none focus:outline-none ${
        splitting ? 'pointer-events-none' : ''
      }`}
    >
      {/* Left split curtain panel */}
      <div
        aria-hidden="true"
        className={`curtain-panel absolute inset-y-0 left-0 w-1/2 bg-[#023285] ${
          splitting ? 'curtain-open-left' : ''
        }`}
      />
      {/* Right split curtain panel */}
      <div
        aria-hidden="true"
        className={`curtain-panel absolute inset-y-0 right-0 w-1/2 bg-[#023285] ${
          splitting ? 'curtain-open-right' : ''
        }`}
      />

      {/* Ambient Royal Blue radial light + live floating yellow particles */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(0,104,255,0.48),_rgba(2,28,74,0.88)_74%)] transition-opacity duration-500 ${
          splitting ? 'opacity-0' : 'opacity-100'
        }`}
      />
      {!splitting && <ParticleField theme="dark" />}

      {/* Center Stage Content */}
      <div
        className={`relative z-10 flex w-full max-w-7xl flex-col items-center justify-center px-3 py-3 sm:px-6 sm:py-5 text-center transition-all duration-500 ${
          splitting ? 'scale-105 opacity-0' : 'scale-100 opacity-100'
        }`}
      >
        {!ready ? (
          /* PRELOADER STATE WITH OPTIMIZED 3D FAJR 2030 LOGO (Still tap-anywhere!) */
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-2 text-[#FFD400]">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
              <span className="font-en text-xs font-bold tracking-[0.25em] uppercase">
                Loading Experience
              </span>
            </div>

            <picture>
              <source srcSet="/assets/fajr-2030-logo.webp" type="image/webp" />
              <img
                src="/assets/fajr-2030-logo-opt.png"
                alt="Fajr 2030 Logo"
                fetchPriority="high"
                decoding="async"
                className="mt-4 h-auto w-56 sm:w-80 drop-shadow-[0_14px_34px_rgba(56,189,248,0.45)]"
              />
            </picture>

            <div className="mt-6 h-2 w-56 sm:w-72 overflow-hidden rounded-full bg-white/15">
              <div
                className="h-full rounded-full bg-[#FFD400] transition-all duration-100"
                style={{ width: `${progress}%` }}
              />
            </div>

            <p className="font-en mt-3 text-xs font-bold tabular-nums tracking-widest text-blue-200">
              {progress}% • Tap anywhere to enter
            </p>
          </div>
        ) : (
          /* FULL-SCREEN TAP-TO-ENTER STAGE COVER */
          <div className="relative flex w-full flex-col items-center justify-between">
            <p className="border-b border-[#FFD400]/55 pb-1.5 sm:pb-2 text-xs sm:text-sm font-bold tracking-wide text-[#FFD400]">
              കുറ്റിക്കാട്ടൂർ മുസ്ലിം യത്തീംഖാന വാർഷികം 2026 • കോഴിക്കോട്
            </p>

            {/* HEROIC 3-PART STAGE: Large Kid on "B" + 3D Fajr 2030 VR Logo + AI Robot Teacher */}
            <div className="relative mt-2 sm:mt-4 flex w-full max-w-[1260px] flex-col md:flex-row items-center md:items-end justify-center gap-1 md:gap-4 lg:gap-8">
              {/* Subtle glowing cyan/yellow halo behind 3D logo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#38BDF8]/24 blur-3xl"
              />

              {/* LEFT MAIN SUPPORT (Desktop): BIG Prominent Boy sitting on "B" with laptop */}
              <div className="hidden md:flex shrink-0 flex-col items-center w-[250px] lg:w-[325px] xl:w-[365px] -mb-2 animate-float-a pointer-events-none z-20">
                <picture className="block w-full">
                  <source srcSet="/assets/fajr-student-on-b.webp" type="image/webp" />
                  <SafeImage
                    src="/assets/fajr-student-on-b.jpg"
                    alt="ലാപ്ടോപ്പുമായി പഠിക്കുന്ന വിദ്യാർത്ഥി"
                    className="cutout-blue-mask h-auto w-full object-contain drop-shadow-[0_18px_32px_rgba(0,0,0,0.34)]"
                  />
                </picture>
              </div>

              {/* CENTER: Uploaded 3D Fajr 2030 VR Logo */}
              <div className="relative z-10 flex flex-col items-center md:mb-10 lg:mb-14">
                <picture className="block">
                  <source srcSet="/assets/fajr-2030-logo.webp" type="image/webp" />
                  <img
                    src="/assets/fajr-2030-logo-opt.png"
                    alt="Fajr 2030 Futuristic VR Tech Logo"
                    fetchPriority="high"
                    decoding="async"
                    className="h-auto w-[255px] sm:w-[360px] md:w-[340px] lg:w-[440px] xl:w-[500px] select-none drop-shadow-[0_18px_42px_rgba(56,189,248,0.44)]"
                  />
                </picture>

                {/* Small interactive badges right below the VR logo */}
                <div className="-mt-2 sm:-mt-4 flex flex-wrap items-center justify-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#38BDF8]/50 bg-[#0A1A3F]/80 px-3 py-1 text-[11px] sm:text-xs font-bold text-[#38BDF8] backdrop-blur-md">
                    <Glasses className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="font-en">VR Learning Lab</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FFD400]/60 bg-[#0A1A3F]/80 px-3 py-1 text-[11px] sm:text-xs font-bold text-[#FFD400] backdrop-blur-md">
                    <Bot className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="font-en">Interactive AI Teacher</span>
                  </span>
                </div>

                <p className="mt-2.5 sm:mt-3.5 max-w-lg text-xs sm:text-base lg:text-lg font-medium leading-relaxed text-blue-100">
                  എ.ഐ &amp; വി.ആർ അധിഷ്ഠിത വിദ്യാഭ്യാസ-വ്യക്തിത്വ വികസന രൂപരേഖ
                </p>
              </div>

              {/* RIGHT SUPPORT (Desktop): Cute Friendly Interactive AI Robot Teacher */}
              <div className="hidden md:flex shrink-0 flex-col items-center w-[210px] lg:w-[270px] xl:w-[305px] md:mb-6 lg:mb-10 animate-float-b pointer-events-none z-20">
                <picture className="block w-full">
                  <source srcSet="/assets/fajr-ai-robot.webp" type="image/webp" />
                  <SafeImage
                    src="/assets/fajr-ai-robot.jpg"
                    alt="കുട്ടികളെ പഠിപ്പിക്കുന്ന ഇന്ററാക്ടീവ് AI റോബോട്ട് ടീച്ചർ"
                    className="robot-blue-mask h-auto w-full object-contain drop-shadow-[0_16px_28px_rgba(56,189,248,0.34)]"
                  />
                </picture>
              </div>
            </div>

            {/* Mobile paired preview: Kid on "B" MUCH bigger & prominent beside AI Robot Teacher! */}
            <div className="mt-2 flex items-end justify-center gap-2 md:hidden">
              <div className="w-[192px] sm:w-[220px] shrink-0 animate-float-a">
                <picture className="block w-full">
                  <source srcSet="/assets/fajr-student-on-b.webp" type="image/webp" />
                  <SafeImage
                    src="/assets/fajr-student-on-b.jpg"
                    alt="ലാപ്ടോപ്പുമായി പഠിക്കുന്ന വിദ്യാർത്ഥി"
                    className="cutout-blue-mask h-auto w-full object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.32)]"
                  />
                </picture>
              </div>
              <div className="w-[152px] sm:w-[175px] shrink-0 pb-4 animate-float-b">
                <picture className="block w-full">
                  <source srcSet="/assets/fajr-ai-robot.webp" type="image/webp" />
                  <SafeImage
                    src="/assets/fajr-ai-robot.jpg"
                    alt="AI റോബോട്ട് ടീച്ചർ"
                    className="robot-blue-mask h-auto w-full object-contain drop-shadow-[0_12px_22px_rgba(56,189,248,0.3)]"
                  />
                </picture>
              </div>
            </div>

            {/* Subtle pulsing full-screen tap hint (no forced button needed!) */}
            <div className="mt-3 sm:mt-5 inline-flex items-center gap-2 rounded-full border border-[#FFD400]/45 bg-white/10 px-5 py-2 text-xs sm:text-sm font-bold text-[#FFD400] backdrop-blur-md animate-pulse">
              <TouchpadIcon className="h-4 w-4" aria-hidden="true" />
              <span>തുടരാൻ സ്ക്രീനിൽ എവിടെയെങ്കിലും തൊടുക • Tap anywhere</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
