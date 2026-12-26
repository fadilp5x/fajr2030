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
        className={`relative z-10 flex w-full max-w-6xl flex-col items-center justify-center px-4 py-5 sm:px-6 text-center transition-all duration-500 ${
          splitting ? 'scale-105 opacity-0' : 'scale-100 opacity-100'
        }`}
      >
        {!ready ? (
          /* PRELOADER STATE WITH NEW 3D FAJR 2030 LOGO (Still tap-anywhere!) */
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-2 text-[#FFD400]">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
              <span className="font-en text-xs font-bold tracking-[0.25em] uppercase">
                Loading Experience
              </span>
            </div>

            <img
              src="/assets/aistudio/Fajr_2030_Futuristic_Tech_Logo_78e0819e.png"
              alt="Fajr 2030 Logo"
              className="mt-4 h-auto w-56 sm:w-80 drop-shadow-[0_14px_34px_rgba(56,189,248,0.45)]"
            />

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
            <p className="border-b border-[#FFD400]/55 pb-2 text-xs sm:text-sm font-bold tracking-wide text-[#FFD400]">
              കുറ്റിക്കാട്ടൂർ മുസ്ലിം യത്തീംഖാന വാർഷികം 2026 • കോഴിക്കോട്
            </p>

            {/* Logo Cluster with tightly attached Enlarged Student & AI Robot Teacher */}
            <div className="relative mt-3 sm:mt-5 flex w-full max-w-5xl items-center justify-center py-1 sm:py-4">
              {/* Subtle glowing cyan/yellow halo behind 3D logo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-52 w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#38BDF8]/22 blur-3xl"
              />

              {/* LEFT ATTACHED ELEMENT (Desktop): Enlarged Boy sitting on "B" with laptop */}
              <div className="hidden md:flex flex-col items-center absolute left-0 lg:-left-2 xl:left-4 bottom-2 lg:bottom-0 w-68 lg:w-76 xl:w-84 animate-float-a pointer-events-none z-20">
                <SafeImage
                  src="/src/assets/images/fajr_student_sitting_laptop_1798260216881.jpg"
                  alt="ലാപ്ടോപ്പുമായി പഠിക്കുന്ന വിദ്യാർത്ഥി"
                  className="cutout-blue-mask h-auto w-full object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.28)]"
                />
              </div>

              {/* CENTER: Uploaded 3D Fajr 2030 VR Logo */}
              <div className="relative z-10 flex flex-col items-center px-2">
                <img
                  src="/assets/aistudio/Fajr_2030_Futuristic_Tech_Logo_78e0819e.png"
                  alt="Fajr 2030 Futuristic VR Tech Logo"
                  className="h-auto w-[275px] sm:w-[440px] lg:w-[520px] xl:w-[560px] select-none drop-shadow-[0_18px_42px_rgba(56,189,248,0.42)]"
                />

                {/* Small interactive badges right below the VR logo */}
                <div className="-mt-2 sm:-mt-5 flex flex-wrap items-center justify-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#38BDF8]/50 bg-[#0A1A3F]/80 px-3 py-1 text-[11px] sm:text-xs font-bold text-[#38BDF8] backdrop-blur-md">
                    <Glasses className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="font-en">VR Learning Lab</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FFD400]/60 bg-[#0A1A3F]/80 px-3 py-1 text-[11px] sm:text-xs font-bold text-[#FFD400] backdrop-blur-md">
                    <Bot className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="font-en">Interactive AI Teacher</span>
                  </span>
                </div>
              </div>

              {/* RIGHT ATTACHED ELEMENT (Desktop): Cute Friendly Interactive AI Robot Teacher */}
              <div className="hidden md:flex flex-col items-center absolute right-0 lg:-right-2 xl:right-4 bottom-4 lg:bottom-2 w-60 lg:w-68 xl:w-76 animate-float-b pointer-events-none z-20">
                <SafeImage
                  src="/src/assets/images/fajr_ai_robot_teacher_1798261140451.jpg"
                  alt="കുട്ടികളെ പഠിപ്പിക്കുന്ന ഇന്ററാക്ടീവ് AI റോബോട്ട് ടീച്ചർ"
                  className="robot-blue-mask h-auto w-full object-contain drop-shadow-[0_14px_26px_rgba(56,189,248,0.32)]"
                />
              </div>
            </div>

            <p className="mt-2 max-w-xl text-xs sm:text-lg font-medium leading-relaxed text-blue-100">
              എ.ഐ &amp; വി.ആർ അധിഷ്ഠിത വിദ്യാഭ്യാസ-വ്യക്തിത്വ വികസന രൂപരേഖ
            </p>

            {/* Mobile paired preview: Fits cleanly inside 390x844 with NO clipping! */}
            <div className="mt-3 flex items-end justify-center gap-3 md:hidden">
              <div className="w-36 overflow-hidden">
                <SafeImage
                  src="/src/assets/images/fajr_student_sitting_laptop_1798260216881.jpg"
                  alt="ലാപ്ടോപ്പുമായി പഠിക്കുന്ന വിദ്യാർത്ഥി"
                  className="cutout-blue-mask h-auto w-full object-contain"
                />
              </div>
              <div className="w-32 overflow-hidden">
                <SafeImage
                  src="/src/assets/images/fajr_ai_robot_teacher_1798261140451.jpg"
                  alt="AI റോബോട്ട് ടീച്ചർ"
                  className="robot-blue-mask h-auto w-full object-contain"
                />
              </div>
            </div>

            {/* Subtle pulsing full-screen tap hint (no forced button needed!) */}
            <div className="mt-4 sm:mt-6 inline-flex items-center gap-2 rounded-full border border-[#FFD400]/45 bg-white/10 px-5 py-2.5 text-xs sm:text-sm font-bold text-[#FFD400] backdrop-blur-md animate-pulse">
              <TouchpadIcon className="h-4 w-4" aria-hidden="true" />
              <span>തുടരാൻ സ്ക്രീനിൽ എവിടെയെങ്കിലും തൊടുക • Tap anywhere</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
