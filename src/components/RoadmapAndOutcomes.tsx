import { useState } from 'react';
import {
  Award,
  CheckCircle2,
  Cpu,
  Crown,
  Github,
  Globe,
  Heart,
  Laptop,
  Leaf,
  MessageCircle,
  Phone,
  Presentation,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { ParticleField } from './ParticleField';
import { SafeImage } from './SafeImage';
import { SectionMarquee } from './SectionMarquee';

const ROADMAP_STEPS = [
  {
    number: '01',
    icon: Laptop,
    title: 'സ്മാർട്ട് ലാബ് സജ്ജീകരണം',
    description:
      'ഓർഫനേജിൽ നിലവിലുള്ള കമ്പ്യൂട്ടറുകളോ അല്ലെങ്കിൽ 5-10 ടാബ്‌ലെറ്റുകളോ ഉപയോഗിച്ച് ഒരു ചെറിയ "AI Learning Corner" തുടങ്ങുക.',
    accent: 'നിലവിലെ സൗകര്യങ്ങൾ പ്രയോജനപ്പെടുത്തി വേഗത്തിൽ തുടക്കം കുറിക്കാം.',
  },
  {
    number: '02',
    icon: Presentation,
    title: 'അധ്യാപകർക്കും വാർഡൻമാർക്കും പരിശീലനം',
    description:
      'കുട്ടികളെ നയിക്കാൻ അവിടുത്തെ ഉസ്താദുമാർക്കും അധ്യാപകർക്കും എ.ഐ ടൂളുകളിൽ ചെറിയ ശിൽപശാല (Workshop) നൽകുക.',
    accent: 'പ്രായോഗികവും ലളിതവുമായ പരിശീലനത്തിലൂടെ അധ്യാപകരെ സജ്ജരാക്കാം.',
  },
  {
    number: '03',
    icon: Users,
    title: 'സന്നദ്ധപ്രവർത്തകരുടെ സഹകരണം',
    description:
      'ഐ.ടി മേഖലയിൽ ജോലി ചെയ്യുന്ന പൂർവ്വ വിദ്യാർത്ഥികളുടെയോ നാട്ടുകാരുടെയോ (Tech Volunteers) മാസംതോറുമുള്ള ഓൺലൈൻ/ഓഫ്‌ലൈൻ മെൻ്റർഷിപ്പ് ഉറപ്പാക്കുക.',
    accent: 'സമൂഹത്തിന്റെയും പൂർവ്വ വിദ്യാർത്ഥികളുടെയും നേരിട്ടുള്ള പങ്കാളിത്തം.',
  },
];

const OUTCOMES = [
  {
    num: '01',
    icon: Cpu,
    text: 'എല്ലാ കുട്ടികൾക്കും അടിസ്ഥാന ഡിജിറ്റൽ-എ.ഐ സാക്ഷരത.',
  },
  {
    num: '02',
    icon: Globe,
    text: 'ആത്മവിശ്വാസത്തോടെ ഇംഗ്ലീഷും അറബിയും കൈകാര്യം ചെയ്യാനുള്ള കഴിവ്.',
  },
  {
    num: '03',
    icon: Award,
    text: 'ഉന്നത മത-ഭൗതിക ബിരുദങ്ങളോടൊപ്പം മികച്ച തൊഴിൽ യോഗ്യത.',
  },
  {
    num: '04',
    icon: Leaf,
    text: 'സമൂഹത്തിനും രാജ്യത്തിനും മാതൃകയായ, പ്രകൃതിസ്നേഹികളും സൽസ്വഭാവമുള്ളവരുമായ ഒരു തലമുറ.',
  },
];

export function RoadmapAndThankYou() {
  const [activeStep, setActiveStep] = useState(0);
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <>
      {/* SECTION 07 — 3. നടപ്പിലാക്കാനുള്ള എളുപ്പവഴികൾ (White + Yellow-Shirt VR Student) */}
      <section
        id="roadmap"
        data-slide-index="6"
        className="landmark-section flex min-h-screen flex-col justify-center bg-[#FFFFFF] px-5 py-20 text-[#0A1A3F] sm:px-8 sm:py-24"
      >
        <div className="mx-auto w-full max-w-6xl">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="reveal-block lg:col-span-8">
              <p className="font-en text-xs sm:text-sm font-extrabold tracking-wider text-[#0047CC]">
                3. നടപ്പിലാക്കാനുള്ള എളുപ്പവഴികൾ (Implementation Strategy)
              </p>
              <h2
                className="ml-heading mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.2] text-[#0A1A3F]"
                style={{ textWrap: 'balance' }}
              >
                ചെലവ് കുറഞ്ഞ 3 ഘട്ടങ്ങളിലൂടെയുള്ള തുടക്കം
              </h2>
            </div>

            {/* Distinct Student Cutout #4: Yellow shirt & white topi holding VR Headset */}
            <div className="reveal-block flex justify-center lg:col-span-4 lg:justify-end">
              <div
                data-parallax-y="-16"
                className="relative w-52 sm:w-60 lg:w-64 mix-blend-multiply"
              >
                <SafeImage
                  src="/src/assets/images/fajr_boy_yellow_vr_1798261140859.jpg"
                  alt="മഞ്ഞ ഷർട്ടും തൊപ്പിയും ധരിച്ച് വിആർ ഹെഡ്‌സെറ്റ് പിടിച്ച വിദ്യാർത്ഥി"
                  objectPosition="object-bottom"
                  fallbackTitle="VR Learning Student"
                  className="block h-auto w-full object-contain"
                />
              </div>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Implementation phases"
            className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3"
          >
            {ROADMAP_STEPS.map((step, index) => {
              const Icon = step.icon;
              const isSelected = activeStep === index;
              return (
                <button
                  key={step.number}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveStep(index)}
                  className={`reveal-block tv-card flex flex-col rounded-3xl border-2 p-7 text-left transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0047CC] ${
                    isSelected
                      ? 'border-[#0047CC] bg-[#0047CC] text-white shadow-xl'
                      : 'border-[#0A1A3F]/12 bg-[#F8FAFF] text-[#0A1A3F] hover:border-[#0047CC]/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span
                      className={`font-en text-3xl font-extrabold tabular-nums ${
                        isSelected ? 'text-[#FFD400]' : 'text-[#0047CC]'
                      }`}
                    >
                      {step.number}
                    </span>
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                        isSelected
                          ? 'bg-[#FFD400] text-[#0A1A3F]'
                          : 'bg-[#E8F1FF] text-[#0047CC]'
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="ml-sub mt-5 text-lg sm:text-xl font-extrabold leading-snug">
                    {step.title}
                  </h3>
                  <p
                    className={`ml-body mt-3 text-sm sm:text-base leading-[1.7] ${
                      isSelected ? 'text-blue-100' : 'text-[#334155]'
                    }`}
                  >
                    {step.description}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="mt-7 flex items-center gap-3 rounded-2xl border border-[#FFD400] bg-[#FFD400]/20 px-6 py-4 text-sm sm:text-base font-bold text-[#0A1A3F]">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-[#0047CC]" aria-hidden="true" />
            <span>
              സജീവ ഘട്ടം {ROADMAP_STEPS[activeStep].number}:{' '}
              {ROADMAP_STEPS[activeStep].accent}
            </span>
          </div>
        </div>
      </section>

      {/* DYNAMIC MOVING BANNER #6 */}
      <SectionMarquee
        theme="yellow"
        reverse
        iconSet="ai"
        items={[
          '4. പ്രതീക്ഷിക്കുന്ന ഫലം',
          '2030 VISION OUTCOME',
          'ഡിജിറ്റൽ-എ.ഐ സാക്ഷരത',
          'ഇംഗ്ലീഷ് & അറബിക് പ്രാവീണ്യം',
          'മാതൃകാ പൗരന്മാർ',
        ]}
      />

      {/* SECTION 08 — 4. പ്രതീക്ഷിക്കുന്ന ഫലം (Deep Navy + Seamless Striped-Shirt Boy) */}
      <section
        id="outcomes"
        data-slide-index="7"
        className="landmark-section flex min-h-screen flex-col justify-center bg-[#0A1A3F] px-5 py-20 text-white sm:px-8 sm:py-24"
      >
        <div className="mx-auto w-full max-w-6xl">
          <div className="reveal-block text-center lg:text-left">
            <p className="font-en text-xs sm:text-sm font-extrabold tracking-wider text-[#FFD400]">
              4. പ്രതീക്ഷിക്കുന്ന ഫലം (2030 Vision Outcome)
            </p>
            <h2
              className="ml-heading mt-3 max-w-3xl text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.2] text-white mx-auto lg:mx-0"
              style={{ textWrap: 'balance' }}
            >
              നാടിനും ലോകത്തിനും മാതൃകയായൊരു തലമുറ
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8">
              {OUTCOMES.map((outcome, idx) => {
                const Icon = outcome.icon;
                return (
                  <div
                    key={outcome.num}
                    data-parallax-y={idx % 2 === 0 ? '-10' : '12'}
                    className="reveal-block tv-card flex items-start gap-4 rounded-3xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-md"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FFD400] text-[#0A1A3F]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <span className="font-en text-xs font-extrabold tracking-wider text-[#FFD400]">
                        {outcome.num}
                      </span>
                      <p className="ml-sub mt-1.5 text-base sm:text-lg font-bold leading-snug text-white">
                        {outcome.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Distinct Student Cutout #5: TRUE transparent cutout directly on Deep Navy */}
            <div className="reveal-block flex justify-center lg:col-span-4 lg:justify-end">
              <div
                data-parallax-y="-18"
                className="relative w-[300px] sm:w-[360px] lg:w-[410px]"
              >
                <img
                  src="/assets/aistudio/image_2bac7a43.png"
                  alt="നീല-മഞ്ഞ വരയുള്ള ഷർട്ടും തൊപ്പിയും ധരിച്ച് ടാബ്‌ലെറ്റ് പിടിച്ച ആത്മവിശ്വാസമുള്ള വിദ്യാർത്ഥി"
                  className="mx-auto block h-auto w-full object-contain drop-shadow-[0_22px_38px_rgba(255,212,0,0.2)]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DYNAMIC MOVING BANNER #7 */}
      <SectionMarquee
        theme="royal"
        iconSet="future"
        items={[
          'SHUKRAN • നന്ദി • THANK YOU',
          'FAJR 2030',
          'കുറ്റിക്കാട്ടൂർ മുസ്ലിം ഓർഫനേജ്',
          'KOZHIKODE • KERALA',
          'വാർഷികം 2026',
        ]}
      />

      {/* SECTION 09 — SHOWSTOPPING RADIANT THANK YOU FINALE (Wrist thread removed!) */}
      <section
        id="thank-you"
        data-slide-index="8"
        className="landmark-section relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#FFFFFF] px-5 pt-14 pb-6 text-[#0A1A3F] sm:px-8 sm:pt-16 sm:pb-8"
      >
        <ParticleField theme="light" />

        <div className="relative z-10 mx-auto my-auto flex w-full max-w-6xl flex-col items-center text-center">
          {/* Radiant golden-sunlit aura placed INSIDE the same stacking context so mix-blend-multiply melts cleanly into it */}
          <div
            aria-hidden="true"
            className="radiant-aura pointer-events-none absolute left-1/2 top-[44%] -z-10 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full"
          />

          <p className="font-en inline-flex items-center gap-2 text-xs font-extrabold tracking-[0.35em] text-[#0047CC] uppercase">
            <Sparkles className="h-3.5 w-3.5 text-[#FFD400] animate-spin-slow" aria-hidden="true" />
            Shukran • നന്ദി • Thank You
            <Sparkles className="h-3.5 w-3.5 text-[#FFD400] animate-spin-slow" aria-hidden="true" />
          </p>

          {/* Layered Monumental Typography flanking the LARGE radiant shining student (NO wrist thread!) */}
          <div className="relative mt-2 grid w-full grid-cols-1 items-center md:grid-cols-12">
            {/* Left monumental THANK */}
            <div
              aria-hidden="true"
              className="hidden md:flex md:col-span-4 flex-col items-end pr-2 select-none leading-[0.86]"
            >
              <span
                className="font-en font-extrabold tracking-tight text-[#0047CC]"
                style={{ fontSize: 'clamp(3.8rem, 7.8vw, 7.2rem)' }}
              >
                THANK
              </span>
              <span
                className="font-en font-extrabold tracking-tight text-[#0047CC]/16 mt-1"
                style={{ fontSize: 'clamp(3.8rem, 7.8vw, 7.2rem)' }}
              >
                THANK
              </span>
            </div>

            {/* Mobile stacked THANK YOU */}
            <div aria-hidden="true" className="md:hidden select-none leading-[0.9] mb-1">
              <span className="font-en text-5xl font-extrabold tracking-tight text-[#0047CC]">
                THANK <span className="text-[#FFD400]">YOU</span>
              </span>
            </div>

            {/* Center Radiant Beaming Boy Cutout (CLEAN WRIST, zero thread, zero box seam!) */}
            <div className="relative md:col-span-4 mx-auto flex w-[285px] sm:w-[345px] lg:w-[405px] flex-col items-center mix-blend-multiply">
              <Crown
                aria-hidden="true"
                className="-mb-1 h-9 w-9 -rotate-12 text-[#FFD400] drop-shadow-sm animate-wiggle"
                strokeWidth={2.4}
              />
              <SafeImage
                src="/src/assets/images/fajr_thankyou_clean_wrist_1798262538195.jpg"
                alt="തിളങ്ങുന്ന പുഞ്ചിരിയോടെ ടാബ്‌ലെറ്റ് പിടിച്ച വിദ്യാർത്ഥി"
                objectPosition="object-bottom"
                fallbackTitle="Thank You — Fajr 2030"
                className="block h-auto w-full object-contain brightness-[1.03] contrast-[1.04]"
              />
            </div>

            {/* Right monumental YOU */}
            <div
              aria-hidden="true"
              className="hidden md:flex md:col-span-4 flex-col items-start pl-2 select-none leading-[0.86]"
            >
              <span
                className="font-en font-extrabold tracking-tight text-[#FFD400]"
                style={{ fontSize: 'clamp(3.8rem, 7.8vw, 7.2rem)' }}
              >
                YOU
              </span>
              <span
                className="font-en font-extrabold tracking-tight text-[#FFD400]/28 mt-1"
                style={{ fontSize: 'clamp(3.8rem, 7.8vw, 7.2rem)' }}
              >
                YOU
              </span>
            </div>
          </div>

          <p className="ml-body relative z-20 -mt-3 max-w-2xl rounded-2xl border border-[#FFD400]/60 bg-white/95 px-6 py-4 text-sm sm:text-base font-semibold leading-relaxed text-[#0A1A3F] shadow-[0_12px_30px_rgba(0,71,204,0.08)] backdrop-blur-sm">
            ഞങ്ങളുടെ മക്കളുടെ സ്വപ്നങ്ങൾക്ക് ചിറകുകൾ നൽകാൻ കൈകോർക്കുന്ന ഏവർക്കും ഹൃദയം നിറഞ്ഞ നന്ദി.
            നിങ്ങളുടെ പ്രാർത്ഥനയും സഹകരണവുമാണ് <strong className="text-[#0047CC]">ഫജ്ർ 2030</strong>-ന്റെ ഏറ്റവും വലിയ കരുത്ത്.
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-4 font-en text-xs font-extrabold tracking-wider text-[#0047CC]">
            <span>#FAJR2030</span>
            <span aria-hidden="true" className="text-[#FFD400]">•</span>
            <span>#നന്ദി</span>
            <span aria-hidden="true" className="text-[#FFD400]">•</span>
            <span>#SHUKRAN</span>
            <span aria-hidden="true" className="text-[#FFD400]">•</span>
            <span>#KOZHIKODE</span>
          </div>
        </div>

        <footer className="relative z-20 mx-auto mt-5 w-full max-w-6xl border-t border-[#0A1A3F]/12 pt-4 text-center">
          <p className="text-sm font-bold text-[#0A1A3F]">
            കുറ്റിക്കാട്ടൂർ മുസ്ലിം ഓർഫനേജ് • ഫജ്ർ 2030 • കോഴിക്കോട്, കേരളം
          </p>

          {/* Subtle single-line developer credit */}
          <div className="relative mt-2 inline-flex flex-wrap items-center justify-center gap-1.5 text-xs font-medium text-[#64748B]">
            <span>Made with</span>
            <Heart className="inline h-3.5 w-3.5 fill-rose-500 text-rose-500" aria-label="love" />
            <span>by</span>
            <a
              href="https://github.com/Fadilp5x"
              target="_blank"
              rel="noopener noreferrer"
              className="font-en font-bold text-[#0047CC] hover:underline"
            >
              Fadilp5x
            </a>
            <span aria-hidden="true" className="text-slate-300">•</span>
            <button
              type="button"
              onClick={() => setContactOpen((prev) => !prev)}
              data-testid="developer-contact-btn"
              className="font-en inline-flex items-center gap-1 text-[11px] font-semibold text-[#475569] hover:text-[#0047CC] cursor-pointer"
            >
              <MessageCircle className="h-3 w-3 text-[#059669]" aria-hidden="true" />
              <span>Contact</span>
            </button>

            {contactOpen && (
              <div
                role="dialog"
                aria-label="Contact Fadilp5x"
                className="absolute bottom-8 left-1/2 z-30 w-64 -translate-x-1/2 rounded-2xl border border-[#0A1A3F]/12 bg-white p-3.5 text-left shadow-xl"
              >
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <span className="font-en text-xs font-extrabold text-[#0A1A3F]">
                    Contact Fadilp5x
                  </span>
                  <button
                    type="button"
                    onClick={() => setContactOpen(false)}
                    aria-label="Close contact options"
                    className="text-slate-400 hover:text-[#0A1A3F] cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
                <div className="mt-2.5 flex flex-col gap-1.5 text-xs">
                  <a
                    href="https://wa.me/919645772260"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-xl bg-[#ECFDF5] px-3 py-2 font-bold text-[#047857] hover:bg-[#D1FAE5]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="font-en">WhatsApp: +91 96457 72260</span>
                  </a>
                  <a
                    href="tel:+919645772260"
                    className="flex items-center gap-2 rounded-xl bg-[#EFF6FF] px-3 py-2 font-bold text-[#0047CC] hover:bg-[#DBEAFE]"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="font-en">Call: 9645772260</span>
                  </a>
                  <a
                    href="https://github.com/Fadilp5x"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-xl bg-[#F1F5F9] px-3 py-2 font-bold text-[#0A1A3F] hover:bg-[#E2E8F0]"
                  >
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="font-en">github.com/Fadilp5x</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </footer>
      </section>
    </>
  );
}
