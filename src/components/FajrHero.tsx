import {
  ArrowDown,
  Bot,
  BookOpenCheck,
  BrainCircuit,
  Code2,
  Glasses,
  GraduationCap,
  HeartHandshake,
  Languages,
  Layers,
  Mic,
  Palette,
  Play,
  Sparkles,
} from 'lucide-react';
import { SafeImage } from './SafeImage';

interface FajrHeroProps {
  onExplore: () => void;
  onReplayCurtain: () => void;
}

const TICKER_ITEMS = [
  'ഫജ്ർ 2030',
  'VR & AI LEARNING CORNER',
  'സൽസ്വഭാവവും മൂല്യബോധവും',
  'SMART MADRASA',
  'AI ROBOT TEACHER',
  'ഭാവിയിലെ തൊഴിൽ നൈപുണ്യം',
  'ECO-FRIENDLY CAMPUS',
  'കുറ്റിക്കാട്ടൂർ മുസ്ലിം ഓർഫനേജ്',
];

export function FajrHero({ onExplore, onReplayCurtain }: FajrHeroProps) {
  return (
    <section
      id="hero"
      data-slide-index="0"
      className="landmark-section relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#FFFFFF] text-[#0A1A3F] pt-[4.5rem] sm:pt-14"
    >
      {/* Subtle luminous radial glow behind the Mindly-inspired AI cloud */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_62%,_rgba(219,234,254,0.72),_rgba(255,248,204,0.28)_34%,_transparent_68%)]"
      />

      {/* Main Centered Mindly-Inspired Composition */}
      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col items-center justify-between px-4 text-center sm:px-6 lg:px-8">
        {/* Compact sharp top editorial block so the portrait & AI cloud own the viewport */}
        <div className="relative z-30 flex flex-col items-center pt-1">
          <p className="font-en inline-flex items-center gap-2 rounded-full border border-[#0047CC]/20 bg-[#E8F1FF] px-3.5 py-1 text-[11px] sm:text-xs font-bold text-[#0047CC]">
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#0047CC]" aria-hidden="true" />
            കുറ്റിക്കാട്ടൂർ മുസ്ലിം യത്തീംഖാന വാർഷികം 2026
          </p>

          <h1
            className="ml-display mt-2.5 max-w-4xl font-extrabold tracking-tight text-[#0A1A3F]"
            style={{ fontSize: 'clamp(2.15rem, 4.4vw, 3.85rem)', lineHeight: 1.08, textWrap: 'balance' }}
          >
            ഉയർന്ന ചിന്ത,{' '}
            <span className="relative inline-block text-[#0047CC]">
              തിളങ്ങുന്ന ഭാവി.
              <span
                aria-hidden="true"
                className="absolute left-0 right-0 -bottom-1 h-[5px] rounded-full bg-[#FFD400]"
              />
            </span>
          </h1>

          <p className="ml-body mt-2.5 max-w-2xl text-xs sm:text-sm md:text-[15px] font-medium leading-[1.6] text-[#334155]">
            നിർമ്മിത ബുദ്ധി (AI), വി.ആർ (VR) പഠനം, സൽസ്വഭാവം എന്നിവയിലൂടെ വളരുന്ന കുറ്റിക്കാട്ടൂർ
            മുസ്ലിം ഓർഫനേജ് തലമുറയുടെ <strong className="font-bold text-[#0047CC]">ഫജ്ർ 2030</strong>{' '}
            രൂപരേഖ.
          </p>

          <div className="mt-3.5 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onExplore}
              className="inline-flex items-center gap-2 rounded-full bg-[#0047CC] px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-[0_10px_24px_rgba(0,71,204,0.28)] hover:bg-[#003B95] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>പദ്ധതി രൂപരേഖ കാണുക</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onReplayCurtain}
              className="inline-flex items-center gap-2 rounded-full border border-[#0A1A3F]/15 bg-white/90 px-4 py-2.5 text-xs sm:text-sm font-bold text-[#0A1A3F] hover:border-[#0047CC] hover:text-[#0047CC] transition-colors cursor-pointer whitespace-nowrap backdrop-blur-sm"
            >
              <Play className="h-3.5 w-3.5 fill-current text-[#FFD400]" aria-hidden="true" />
              <span>ഓപ്പണിംഗ് കർട്ടൻ</span>
            </button>
          </div>
        </div>

        {/* LARGE CENTERED BOY PORTRAIT + DENSE ORBITING GLASSMORPHIC AI CLOUD (Both Desktop & Mobile!) */}
        <div className="relative mt-5 md:mt-2 flex w-full flex-1 flex-col items-center justify-end pt-20 md:pt-4 md:flex-row md:items-end md:justify-center">
          {/* Mobile dashed orbital arc ABOVE the boy's head */}
          <svg
            aria-hidden="true"
            viewBox="0 0 360 220"
            fill="none"
            className="pointer-events-none md:hidden absolute left-1/2 top-4 h-52 w-[350px] -translate-x-1/2 opacity-60"
          >
            <path
              d="M 22 195 A 158 148 0 0 1 338 195"
              stroke="#0047CC"
              strokeWidth="1.4"
              strokeDasharray="5 7"
            />
            <path
              d="M 55 205 A 125 118 0 0 1 305 205"
              stroke="#FFD400"
              strokeWidth="1.6"
              strokeDasharray="5 6"
            />
          </svg>

          {/* Desktop rotating dashed orbital rings behind the student's head */}
          <svg
            aria-hidden="true"
            viewBox="0 0 800 800"
            fill="none"
            className="pointer-events-none hidden md:block absolute left-1/2 bottom-[-195px] h-[660px] w-[660px] lg:h-[750px] lg:w-[750px] -translate-x-1/2 opacity-55"
          >
            <circle
              cx="400"
              cy="400"
              r="250"
              stroke="#0047CC"
              strokeWidth="1.4"
              strokeDasharray="6 10"
              className="origin-center animate-orbit-ring"
            />
            <circle
              cx="400"
              cy="400"
              r="345"
              stroke="#FFD400"
              strokeWidth="1.8"
              strokeDasharray="9 12"
              className="origin-center animate-orbit-ring-reverse"
            />
            <circle
              cx="400"
              cy="400"
              r="390"
              stroke="#38BDF8"
              strokeWidth="1"
              strokeDasharray="3 9"
              opacity="0.7"
            />
          </svg>

          {/* ================= MOBILE FLOATING AI CARDS ABOVE THE BOY'S HEAD ================= */}
          <div className="md:hidden pointer-events-none absolute inset-x-0 top-3 h-56 z-20">
            {/* Top Center-Left: ChatGPT */}
            <div className="animate-float-a absolute left-[6%] top-4 flex items-center gap-1.5 rounded-xl border border-[#0047CC]/20 bg-white/90 px-2.5 py-1.5 shadow-md backdrop-blur-md">
              <Bot className="h-3.5 w-3.5 text-[#0047CC]" aria-hidden="true" />
              <span className="font-en text-[10px] font-extrabold text-[#0A1A3F]">ChatGPT</span>
            </div>

            {/* Top Center: AI Robot */}
            <div className="animate-float-b absolute left-1/2 top-0 -translate-x-1/2 flex items-center gap-1.5 rounded-xl border border-[#FFD400] bg-[#FFD400]/95 px-2.5 py-1.5 shadow-md backdrop-blur-md">
              <BrainCircuit className="h-3.5 w-3.5 text-[#0A1A3F]" aria-hidden="true" />
              <span className="font-en text-[10px] font-extrabold text-[#0A1A3F]">AI Robot</span>
            </div>

            {/* Top Center-Right: Gemini */}
            <div className="animate-float-c absolute right-[6%] top-4 flex items-center gap-1.5 rounded-xl border border-[#0047CC]/20 bg-white/90 px-2.5 py-1.5 shadow-md backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-[#0047CC]" aria-hidden="true" />
              <span className="font-en text-[10px] font-extrabold text-[#0A1A3F]">Gemini</span>
            </div>

            {/* Mid-Left: VR Class */}
            <div className="animate-orbit-left absolute left-[0%] top-[62px] flex items-center gap-1.5 rounded-xl border border-[#38BDF8]/50 bg-[#0A1A3F]/92 px-2.5 py-1.5 shadow-md backdrop-blur-md">
              <Glasses className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
              <span className="font-en text-[10px] font-extrabold text-white">VR Class</span>
            </div>

            {/* Mid-Right: സൽസ്വഭാവം */}
            <div className="animate-orbit-right absolute right-[0%] top-[62px] flex items-center gap-1.5 rounded-xl border border-[#0047CC]/20 bg-[#E8F1FF]/95 px-2.5 py-1.5 shadow-md backdrop-blur-md">
              <HeartHandshake className="h-3.5 w-3.5 text-[#0047CC]" aria-hidden="true" />
              <span className="text-[10px] font-extrabold text-[#0A1A3F]">സൽസ്വഭാവം</span>
            </div>

            {/* Lower-Left near shoulder: Duolingo */}
            <div className="animate-float-c absolute left-[2%] top-[122px] flex items-center gap-1 rounded-full border border-[#0047CC]/20 bg-white/90 px-2.5 py-1 shadow-sm backdrop-blur-md">
              <Languages className="h-3 w-3 text-[#0047CC]" aria-hidden="true" />
              <span className="font-en text-[10px] font-extrabold text-[#0A1A3F]">Duolingo</span>
            </div>

            {/* Lower-Right near shoulder: Canva AI */}
            <div className="animate-float-a absolute right-[2%] top-[122px] flex items-center gap-1 rounded-full border border-[#0047CC]/20 bg-white/90 px-2.5 py-1 shadow-sm backdrop-blur-md">
              <Palette className="h-3 w-3 text-[#0047CC]" aria-hidden="true" />
              <span className="font-en text-[10px] font-extrabold text-[#0A1A3F]">Canva AI</span>
            </div>
          </div>

          {/* LARGE upward-looking smiling boy portrait (seamless white blend!) */}
          <div className="relative z-10 w-[330px] sm:w-[395px] lg:w-[495px] xl:w-[530px] mix-blend-multiply -mb-1">
            <SafeImage
              src="/src/assets/images/fajr_hero_boy_cap_1798260214808.jpg"
              alt="വെള്ളത്തൊപ്പി ധരിച്ച് ഭാവിയിലേക്ക് പുഞ്ചിരിച്ചു നോക്കുന്ന വിദ്യാർത്ഥി"
              objectPosition="object-bottom"
              fallbackTitle="Fajr 2030 Student"
              className="cutout-white-mask block h-auto w-full object-contain brightness-[1.03] contrast-[1.03]"
            />
          </div>

          {/* ================= DESKTOP LEFT ORBITING CLOUD (6 Moving Glassmorphic Cards) ================= */}
          <div className="animate-orbit-left hidden md:flex items-center gap-2.5 absolute left-[1%] lg:left-[2%] top-[2%] z-20 rounded-2xl border border-[#0047CC]/20 bg-white/82 px-3.5 py-2.5 text-left shadow-[0_14px_30px_rgba(0,71,204,0.14)] backdrop-blur-lg">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0047CC] text-white">
              <Bot className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="font-en text-xs font-extrabold text-[#0A1A3F]">ChatGPT</p>
              <p className="text-[11px] font-semibold text-[#475569]">Voice Mode Tutor</p>
            </div>
          </div>

          <div className="animate-float-b hidden lg:flex items-center gap-2 absolute left-[16%] xl:left-[18%] top-[14%] z-20 rounded-2xl border border-white/80 bg-white/75 px-3 py-2 text-left shadow-[0_10px_24px_rgba(10,26,63,0.12)] backdrop-blur-lg">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E8F1FF] text-[#0047CC]">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="font-en text-[11px] font-extrabold text-[#0A1A3F]">Khanmigo</p>
              <p className="text-[10px] font-semibold text-[#475569]">Math &amp; Science</p>
            </div>
          </div>

          <div className="animate-float-c hidden md:flex items-center gap-2.5 absolute left-[3%] lg:left-[6%] top-[34%] z-20 rounded-2xl border border-[#FFD400] bg-[#FFD400]/92 px-3.5 py-2.5 text-left shadow-[0_12px_26px_rgba(255,212,0,0.3)] backdrop-blur-md">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0A1A3F] text-[#FFD400]">
              <HeartHandshake className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-extrabold text-[#0A1A3F]">സൽസ്വഭാവം</p>
              <p className="font-en text-[10px] font-bold text-[#0A1A3F]/80">Good Character</p>
            </div>
          </div>

          <div className="animate-float-a hidden lg:flex items-center gap-2 absolute left-[18%] xl:left-[20%] top-[52%] z-20 rounded-2xl border border-[#38BDF8]/40 bg-[#E8F1FF]/85 px-3 py-2 text-left shadow-[0_10px_22px_rgba(0,71,204,0.12)] backdrop-blur-md">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#0047CC] text-white">
              <Languages className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <p className="font-en text-[11px] font-extrabold text-[#0A1A3F]">Duolingo</p>
          </div>

          <div className="animate-float-b hidden md:flex items-center gap-2.5 absolute left-[2%] lg:left-[5%] bottom-[12%] z-20 rounded-2xl border border-[#0047CC]/15 bg-white/85 px-3.5 py-2.5 text-left shadow-[0_12px_26px_rgba(10,26,63,0.12)] backdrop-blur-lg">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E8F1FF] text-[#0047CC]">
              <BookOpenCheck className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-extrabold text-[#0A1A3F]">സ്മാർട്ട് മദ്രസ</p>
              <p className="font-en text-[10px] font-semibold text-[#475569]">Visual Stories</p>
            </div>
          </div>

          <div className="animate-orbit-right hidden lg:flex items-center gap-2 absolute left-[17%] xl:left-[21%] bottom-[6%] z-20 rounded-full border border-[#0047CC]/20 bg-white/88 px-3 py-1.5 shadow-md backdrop-blur-md">
            <Palette className="h-3.5 w-3.5 text-[#0047CC]" aria-hidden="true" />
            <span className="font-en text-[11px] font-extrabold text-[#0A1A3F]">Canva AI</span>
          </div>

          {/* ================= DESKTOP RIGHT ORBITING CLOUD (6 Moving Glassmorphic Cards) ================= */}
          <div className="animate-orbit-right hidden md:flex items-center gap-2.5 absolute right-[1%] lg:right-[2%] top-[2%] z-20 rounded-2xl border border-[#0047CC]/20 bg-white/82 px-3.5 py-2.5 text-left shadow-[0_14px_30px_rgba(0,71,204,0.14)] backdrop-blur-lg">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0047CC] to-[#38BDF8] text-white">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="font-en text-xs font-extrabold text-[#0A1A3F]">Gemini</p>
              <p className="text-[11px] font-semibold text-[#475569]">Smart Study AI</p>
            </div>
          </div>

          <div className="animate-float-a hidden lg:flex items-center gap-2 absolute right-[16%] xl:right-[18%] top-[14%] z-20 rounded-2xl border border-[#38BDF8]/50 bg-[#0A1A3F]/92 px-3 py-2 text-left shadow-[0_12px_26px_rgba(10,26,63,0.28)] backdrop-blur-lg">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#38BDF8]/20 text-[#38BDF8]">
              <Glasses className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="font-en text-[11px] font-extrabold text-white">VR Class</p>
              <p className="text-[10px] font-semibold text-blue-200">3D Immersion</p>
            </div>
          </div>

          <div className="animate-float-b hidden md:flex items-center gap-2.5 absolute right-[3%] lg:right-[6%] top-[34%] z-20 rounded-2xl border border-[#0A1A3F]/15 bg-[#0A1A3F] px-3.5 py-2.5 text-left shadow-[0_12px_28px_rgba(10,26,63,0.3)]">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FFD400] text-[#0A1A3F]">
              <Mic className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="font-en text-xs font-extrabold text-white">Live AI Tutor</p>
              <p className="text-[10px] font-semibold text-blue-200">24/7 പഠന സഹായി</p>
            </div>
          </div>

          <div className="animate-float-c hidden lg:flex items-center gap-2 absolute right-[17%] xl:right-[19%] top-[52%] z-20 rounded-2xl border border-[#FFD400]/70 bg-[#FFD400]/92 px-3 py-2 text-left shadow-[0_10px_22px_rgba(255,212,0,0.28)] backdrop-blur-md">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#0A1A3F] text-[#FFD400]">
              <BrainCircuit className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <p className="font-en text-[11px] font-extrabold text-[#0A1A3F]">AI Robot</p>
          </div>

          <div className="animate-float-a hidden md:flex items-center gap-2.5 absolute right-[2%] lg:right-[5%] bottom-[12%] z-20 rounded-2xl border border-[#0047CC]/15 bg-white/85 px-3.5 py-2.5 text-left shadow-[0_12px_26px_rgba(10,26,63,0.12)] backdrop-blur-lg">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E8F1FF] text-[#0047CC]">
              <Code2 className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="font-en text-xs font-extrabold text-[#0A1A3F]">Coding &amp; AI</p>
              <p className="font-en text-[10px] font-semibold text-[#475569]">Future Careers</p>
            </div>
          </div>

          <div className="animate-orbit-left hidden lg:flex items-center gap-2 absolute right-[17%] xl:right-[21%] bottom-[6%] z-20 rounded-full border border-[#0047CC]/20 bg-white/88 px-3 py-1.5 shadow-md backdrop-blur-md">
            <Layers className="h-3.5 w-3.5 text-[#0047CC]" aria-hidden="true" />
            <span className="font-en text-[11px] font-extrabold text-[#0A1A3F]">Gamma</span>
          </div>
        </div>
      </div>

      {/* Energetic Royal-Blue & Yellow Education Ribbon Ticker */}
      <div className="relative z-20 w-full overflow-hidden border-y border-[#0A1A3F]/10 bg-[#FFD400] py-3 text-[#0A1A3F]">
        <div className="flex w-max items-center gap-8 animate-ticker whitespace-nowrap">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-8 text-sm font-extrabold tracking-wide"
            >
              <span>{item}</span>
              <Sparkles className="h-3.5 w-3.5 text-[#0047CC]" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
