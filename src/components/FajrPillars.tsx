import {
  BookOpen,
  BookOpenCheck,
  Bot,
  Briefcase,
  Compass,
  Cpu,
  Languages,
  Leaf,
  Sprout,
} from 'lucide-react';
import { SafeImage } from './SafeImage';
import { SectionMarquee } from './SectionMarquee';
import { ToolBadge } from './ToolBadge';

const CORE_HIGHLIGHTS = [
  {
    icon: BookOpenCheck,
    title: 'ഉന്നത മത-ഭൗതിക വിദ്യാഭ്യാസം',
    subtitle: 'ഖുർആനിക മൂല്യങ്ങളും ആധുനിക ശാസ്ത്രീയ പഠനവും ഒരുമിച്ച്.',
  },
  {
    icon: Leaf,
    title: 'പ്രകൃതി സൗഹൃദ ശാസ്ത്രീയ വളർച്ച',
    subtitle: 'സാങ്കേതികവിദ്യയും പരിസ്ഥിതി ബോധവും കൈകോർക്കുന്ന ക്യാമ്പസ്.',
  },
  {
    icon: Briefcase,
    title: 'ആഗോള തൊഴിൽ നൈപുണ്യം',
    subtitle: '2030-ലെ ലോകോത്തര കരിയർ സാധ്യതകൾക്ക് സജ്ജമായ തലമുറ.',
  },
];

const FUTURE_SKILLS = [
  'കോഡിംഗ്',
  'ഗ്രാഫിക് ഡിസൈനിംഗ്',
  'കണ്ടൻ്റ് ക്രിയേഷൻ',
  'ഡാറ്റാ അനാലിസിസ്',
  'AI ലിറ്ററസി',
];

export function FajrPillars() {
  return (
    <>
      {/* SECTION 02 — 1. പദ്ധതിയുടെ ലക്ഷ്യം (Royal Blue #0047CC + Seamless White-Shirt Laptop Boy) */}
      <section
        id="core-vision"
        data-slide-index="1"
        className="landmark-section flex min-h-screen flex-col justify-center bg-[#0047CC] px-5 py-20 text-white sm:px-8 sm:py-24"
      >
        <div className="mx-auto w-full max-w-6xl">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="reveal-block lg:col-span-7">
              <p className="font-en inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold tracking-wider text-[#FFD400]">
                <Bot className="h-4 w-4 animate-bounce-gentle" aria-hidden="true" />
                1. പദ്ധതിയുടെ ലക്ഷ്യം • വിഷൻ 2030
              </p>
              <h2
                className="ml-heading mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.2] text-white"
                style={{ textWrap: 'balance' }}
              >
                പരമ്പരാഗത പഠനത്തിനപ്പുറം, ഭാവിയിലേക്കൊരു കുതിപ്പ്
              </h2>
              <p className="ml-body mt-5 max-w-2xl text-base sm:text-lg leading-[1.82] text-blue-50">
                അനാഥരും അഗതികളുമായ കുട്ടികളെ കേവലം പരമ്പരാഗത വിദ്യാഭ്യാസത്തിൽ ഒതുക്കാതെ, നിർമ്മിത
                ബുദ്ധി (AI) യുടെ സഹായത്തോടെ ശാസ്ത്രീയമായും പ്രകൃതിക്കിണങ്ങുന്ന രീതിയിലും, ഉന്നതമായ
                മത-ഭൗതിക വിദ്യാഭ്യാസവും സൽസ്വഭാവവും തൊഴിൽ നൈപുണ്യവുമുള്ള ലോകോത്തര പൗരന്മാരായി{' '}
                <span className="font-en font-extrabold text-[#FFD400]">2030</span>-ഓടെ
                വളർത്തിയെടുക്കുക.
              </p>
            </div>

            {/* Distinct Student Cutout #2: TRUE transparent cutout placed directly on Royal Blue */}
            <div className="reveal-block flex justify-center lg:col-span-5 lg:justify-end">
              <div
                data-parallax-y="-18"
                className="relative w-[330px] sm:w-[400px] lg:w-[470px] -mb-6 lg:-mb-10"
              >
                <img
                  src="/assets/aistudio/image_8db8d8ac.png"
                  alt="വെള്ള ഷർട്ടും തൊപ്പിയും ധരിച്ച് ലാപ്ടോപ്പുമായി പുഞ്ചിരിക്കുന്ന വിദ്യാർത്ഥി"
                  className="mx-auto block h-auto w-full object-contain drop-shadow-[0_22px_38px_rgba(2,24,68,0.42)]"
                />
              </div>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CORE_HIGHLIGHTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  data-parallax-y={idx === 1 ? '-14' : '10'}
                  className="reveal-block tv-card flex flex-col rounded-3xl bg-white p-7 text-[#0A1A3F] shadow-xl hover:-translate-y-1 transition-transform"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFD400] text-[#0A1A3F]">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="ml-sub mt-5 text-xl font-extrabold leading-snug text-[#0A1A3F]">
                    {item.title}
                  </h3>
                  <p className="ml-body mt-2.5 text-sm sm:text-base leading-relaxed text-[#334155]">
                    {item.subtitle}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* DYNAMIC MOVING BANNER #1 */}
      <SectionMarquee
        theme="yellow"
        iconSet="ai"
        items={[
          '2. ചെലവ് കുറഞ്ഞ എ.ഐ ഇടപെടലുകൾ',
          'PERSONALIZED LEARNING',
          'KHANMIGO • GEMINI • CHATGPT',
          '24/7 വ്യക്തിഗത ട്യൂട്ടർ',
          'AI ROBOT TEACHER',
        ]}
      />

      {/* SECTION 03 — 2(അ) & 2(ആ): ACADEMIC & LANGUAGE (Deep Navy #0A1A3F + Two Boys Cutout) */}
      <section
        id="academic-language"
        data-slide-index="2"
        className="landmark-section flex min-h-screen flex-col justify-center bg-[#0A1A3F] px-5 py-20 text-white sm:px-8 sm:py-24"
      >
        <div className="mx-auto w-full max-w-6xl">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="reveal-block lg:col-span-7">
              <p className="font-en text-xs sm:text-sm font-extrabold tracking-wider text-[#FFD400]">
                2. ചെലവ് കുറഞ്ഞതും പ്രായോഗികവുമായ എ.ഐ (AI) ഇടപെടലുകൾ
              </p>
              <h2
                className="ml-heading mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.2] text-white"
                style={{ textWrap: 'balance' }}
              >
                വ്യക്തിഗത പഠനവും ആഗോള ഭാഷാ പ്രാവീണ്യവും
              </h2>
              <p className="ml-body mt-3.5 max-w-xl text-sm sm:text-base leading-[1.75] text-blue-200">
                നിലവിൽ സൗജന്യമായും വളരെ ചെലവ് കുറഞ്ഞും ലഭ്യമായ എ.ഐ ടൂളുകൾ ഉപയോഗിച്ച് ഓർഫനേജിൽ
                5 പ്രധാന മേഖലകളിൽ മാറ്റങ്ങൾ കൊണ്ടുവരാം.
              </p>
            </div>

            {/* Distinct Student Cutout #3: TRUE transparent cutout of two boys collaborating */}
            <div className="reveal-block flex justify-center lg:col-span-5 lg:justify-end">
              <div
                data-parallax-y="-14"
                className="relative w-[340px] sm:w-[420px] lg:w-[480px] -mb-4 lg:-mb-8"
              >
                <img
                  src="/assets/aistudio/image_48c0fd42.png"
                  alt="ടാബ്‌ലെറ്റിൽ ഒരുമിച്ച് പഠിക്കുന്ന രണ്ട് വിദ്യാർത്ഥികൾ"
                  className="mx-auto block h-auto w-full object-contain drop-shadow-[0_20px_36px_rgba(56,189,248,0.22)]"
                />
              </div>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-7 lg:grid-cols-2">
            {/* Card അ */}
            <article
              data-parallax-x="-18"
              className="reveal-block tv-card flex flex-col justify-between rounded-3xl border border-[#38BDF8]/30 bg-white/[0.06] p-7 sm:p-8 backdrop-blur-md"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0047CC] text-[#FFD400]">
                    <BookOpen className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="font-en text-xs font-bold tracking-wider text-[#38BDF8]">
                    അ • Personalized Learning
                  </span>
                </div>

                <h3 className="ml-sub mt-5 text-2xl font-extrabold text-white">
                  വ്യക്തിഗത അക്കാദമിക് പരിശീലനം
                </h3>

                <div className="mt-5 space-y-4 border-t border-white/15 pt-5">
                  <div>
                    <p className="text-xs font-bold text-[#FFD400]">പ്രവർത്തനം</p>
                    <p className="ml-body mt-1.5 text-base leading-[1.72] text-blue-100">
                      ഗവൺമെൻ്റ് സ്കൂളുകളിൽ പഠിക്കുന്ന കുട്ടികൾക്ക് കണക്ക്, സയൻസ്, ഇംഗ്ലീഷ്
                      എന്നിവയിൽ ഓരോരുത്തരുടെയും പഠനവേഗതയ്ക്കനുസരിച്ച് (Learning Pace) വീട്ടിൽ നിന്ന്
                      തന്നെ സഹായം നൽകുക.
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#FFD400]">ടൂളുകൾ</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <ToolBadge name="Khanmigo (ഖാൻ അക്കാദമി)" icon="tutor" variant="navy" />
                      <ToolBadge name="Gemini" icon="ai" variant="navy" />
                      <ToolBadge name="ChatGPT (വോയ്‌സ് മോഡ്)" icon="voice" variant="navy" />
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#38BDF8]">നേട്ടം</p>
                    <p className="ml-body mt-1 text-base font-medium leading-[1.72] text-white">
                      പ്രത്യേക ട്യൂഷൻ ഫീസില്ലാതെ, 24 മണിക്കൂറും പ്രവർത്തിക്കുന്ന ഒരു വ്യക്തിഗത
                      ട്യൂട്ടറെ ഓരോ കുട്ടിക്കും ലഭിക്കുന്നു.
                    </p>
                  </div>
                </div>
              </div>
            </article>

            {/* Card ആ */}
            <article
              data-parallax-x="18"
              className="reveal-block tv-card flex flex-col justify-between rounded-3xl border border-[#FFD400]/35 bg-white/[0.06] p-7 sm:p-8 backdrop-blur-md"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFD400] text-[#0A1A3F]">
                    <Languages className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="font-en text-xs font-bold tracking-wider text-[#FFD400]">
                    ആ • Language &amp; Communication
                  </span>
                </div>

                <h3 className="ml-sub mt-5 text-2xl font-extrabold text-white">
                  ഭാഷാ നൈപുണ്യവും ആശയവിനിമയവും
                </h3>

                <div className="mt-5 space-y-4 border-t border-white/15 pt-5">
                  <div>
                    <p className="text-xs font-bold text-[#FFD400]">പ്രവർത്തനം</p>
                    <p className="ml-body mt-1.5 text-base leading-[1.72] text-blue-100">
                      മലയാളം മീഡിയം പശ്ചാത്തലമുള്ള കുട്ടികൾക്ക് ഇംഗ്ലീഷ്, അറബിക് ഭാഷകൾ അനായാസമായി
                      സംസാരിക്കാനും എഴുതാനും പരിശീലനം നൽകുക.
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#FFD400]">ടൂളുകൾ</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <ToolBadge name="Duolingo" icon="language" variant="navy" />
                      <ToolBadge name="എ.ഐ വോയ്‌സ് ചാറ്റ്ബോട്ടുകൾ" icon="chatbot" variant="navy" />
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#38BDF8]">നേട്ടം</p>
                    <p className="ml-body mt-1 text-base font-medium leading-[1.72] text-white">
                      അന്താരാഷ്ട്ര തലത്തിലുള്ള ഉന്നത വിദ്യാഭ്യാസത്തിനും തൊഴിൽ അവസരങ്ങൾക്കും
                      കുട്ടികളെ പ്രാപ്തരാക്കുന്നു.
                    </p>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* DYNAMIC MOVING BANNER #2 */}
      <SectionMarquee
        theme="royal"
        reverse
        iconSet="values"
        items={[
          'SMART MADRASA & CHARACTER',
          'മതപഠനവും മൂല്യാധിഷ്ഠിത വിദ്യാഭ്യാസവും',
          'CANVA AI • GAMMA STORIES',
          'സൽസ്വഭാവം • പ്രകൃതി സ്നേഹം',
          'സാമൂഹിക ഉത്തരവാദിത്തം',
        ]}
      />

      {/* SECTION 04 — 2(ഇ): SMART MADRASA & CHARACTER (Sunshine Yellow #FFD400) */}
      <section
        id="smart-madrasa"
        data-slide-index="3"
        className="landmark-section flex min-h-screen flex-col justify-center bg-[#FFD400] px-5 py-20 text-[#0A1A3F] sm:px-8 sm:py-24"
      >
        <div className="mx-auto w-full max-w-6xl">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="reveal-block lg:col-span-6">
              <p className="font-en text-xs sm:text-sm font-extrabold tracking-wider text-[#0047CC]">
                ഇ • സ്മാർട്ട് മദ്രസ &amp; മൂല്യബോധം
              </p>
              <h2
                className="ml-heading mt-3 text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold leading-[1.18] text-[#0A1A3F]"
                style={{ textWrap: 'balance' }}
              >
                മതപഠനവും മൂല്യാധിഷ്ഠിത വിദ്യാഭ്യാസവും
              </h2>

              <div className="mt-6 space-y-5">
                <div>
                  <p className="text-xs font-extrabold tracking-wide text-[#0047CC]">പ്രവർത്തനം</p>
                  <p className="ml-body mt-1.5 text-base sm:text-lg font-medium leading-[1.75] text-[#0A1A3F]/90">
                    മദ്രസ പാഠ്യപദ്ധതിയിലെ ചരിത്രങ്ങളും ഖുർആനിക തത്വങ്ങളും കുട്ടികൾക്ക് എളുപ്പത്തിൽ
                    മനസ്സിലാകുന്ന തരത്തിൽ കഥകളായും ചിത്രങ്ങളായും അവതരിപ്പിക്കുക.
                  </p>
                </div>

                <div>
                  <p className="text-xs font-extrabold tracking-wide text-[#0047CC]">
                    ടൂളുകൾ (എ.ഐ സ്റ്റോറി ടെല്ലിംഗ് &amp; വിഷ്വൽ ടൂളുകൾ)
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    <ToolBadge name="Canva AI" icon="design" variant="yellow" />
                    <ToolBadge name="Gamma" icon="slides" variant="yellow" />
                  </div>
                </div>

                <div className="rounded-2xl bg-[#0A1A3F] p-5 text-white shadow-lg">
                  <p className="text-xs font-bold tracking-wide text-[#FFD400]">നേട്ടം</p>
                  <p className="ml-body mt-1.5 text-base leading-[1.72] text-blue-50">
                    മതപഠനം കൂടുതൽ ആസ്വാദ്യകരമാകുകയും സൽസ്വഭാവം, പ്രകൃതി സ്നേഹം, സാമൂഹിക
                    ഉത്തരവാദിത്തം എന്നിവ കുട്ടികളിൽ ആഴത്തിൽ പതിയുകയും ചെയ്യുന്നു.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div
                data-parallax-y="-22"
                className="overflow-hidden rounded-3xl border-4 border-[#0A1A3F] bg-[#0A1A3F] shadow-2xl"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <SafeImage
                    src="/src/assets/images/vision_smart_madrasa_1798256883427.jpg"
                    alt="സ്മാർട്ട് മദ്രസ ക്ലാസ് മുറിയിൽ ഉസ്താദും വിദ്യാർത്ഥികളും"
                    objectPosition="object-[50%_26%]"
                    fallbackTitle="Smart Madrasa Classroom"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DYNAMIC MOVING BANNER #3 */}
      <SectionMarquee
        theme="navy"
        iconSet="skills"
        items={[
          'FUTURE-READY SKILLS',
          'കോഡിംഗ് & ഗ്രാഫിക് ഡിസൈനിംഗ്',
          'CONTENT CREATION • DATA ANALYSIS',
          'ഹൈസ്കൂൾ / ഹയർ സെക്കൻഡറി',
          'CAREER GUIDANCE',
        ]}
      />

      {/* SECTION 05 — 2(ഈ): FUTURE-READY SKILLS & CAREER (Cobalt Blue #003B95) */}
      <section
        id="future-skills"
        data-slide-index="4"
        className="landmark-section flex min-h-screen flex-col justify-center bg-[#003B95] px-5 py-20 text-white sm:px-8 sm:py-24"
      >
        <div className="mx-auto w-full max-w-6xl">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="order-2 lg:order-1 lg:col-span-6">
              <div
                data-parallax-y="-20"
                className="overflow-hidden rounded-3xl border-4 border-[#FFD400] bg-[#0A1A3F] shadow-2xl"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <SafeImage
                    src="/src/assets/images/vision_coding_lab_1798256882840.jpg"
                    alt="ഡിജിറ്റൽ സ്കിൽസ് ആന്റ് കോഡിംഗ് ലാബിൽ പഠിക്കുന്ന വിദ്യാർത്ഥികൾ"
                    objectPosition="object-center"
                    fallbackTitle="Digital Skills & Coding Lab"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="reveal-block order-1 lg:order-2 lg:col-span-6">
              <div className="flex items-center gap-2.5 text-[#FFD400]">
                <Compass className="h-5 w-5 shrink-0 animate-spin-slow" aria-hidden="true" />
                <p className="font-en text-xs sm:text-sm font-extrabold tracking-wider">
                  ഈ • തൊഴിൽ നൈപുണ്യവും കരിയർ ഗൈഡൻസും
                </p>
              </div>
              <h2
                className="ml-heading mt-3 text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold leading-[1.18] text-white"
                style={{ textWrap: 'balance' }}
              >
                പഠനത്തോടൊപ്പം ഭാവിയിലെ തൊഴിൽ വഴികളും
              </h2>

              <p className="ml-body mt-5 text-base sm:text-lg leading-[1.78] text-blue-50">
                ഓരോ കുട്ടിയുടെയും അഭിരുചിയും താൽപ്പര്യവും (Aptitude) തിരിച്ചറിഞ്ഞ്, ഭാവിയിൽ
                ഏറ്റവും കൂടുതൽ ഡിമാൻഡുള്ള തൊഴിൽ മേഖലകളിലേക്ക് അവരെ വഴിതിരിച്ചുവിടുക.
              </p>

              <div className="mt-7">
                <p className="text-xs font-extrabold tracking-wide text-[#FFD400]">
                  പരിശീലനം (ഹൈസ്കൂൾ / ഹയർ സെക്കൻഡറി കുട്ടികൾക്ക്)
                </p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {FUTURE_SKILLS.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-2 rounded-full bg-[#FFD400] px-4 py-2 text-sm font-extrabold text-[#0A1A3F]"
                    >
                      <Cpu className="h-3.5 w-3.5 text-[#0047CC]" aria-hidden="true" />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DYNAMIC MOVING BANNER #4 */}
      <SectionMarquee
        theme="yellow"
        reverse
        iconSet="eco"
        items={[
          'ECO-FRIENDLY SMART CAMPUS',
          'പ്രകൃതി സൗഹൃദ ശാസ്ത്രീയ കൃഷി',
          'പരിസ്ഥിതി ബോധം & മാലിന്യ സംസ്കരണം',
          'AI PLANT HEALTH APPS',
          'GREEN FUTURE 2030',
        ]}
      />

      {/* SECTION 06 — 2(ഉ): ECO-FRIENDLY SMART INITIATIVES (Sky Porcelain #EFF6FF) */}
      <section
        id="eco-agriculture"
        data-slide-index="5"
        className="landmark-section flex min-h-screen flex-col justify-center bg-[#EFF6FF] px-5 py-20 text-[#0A1A3F] sm:px-8 sm:py-24"
      >
        <div className="mx-auto w-full max-w-6xl">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="reveal-block lg:col-span-6">
              <div className="flex items-center gap-2.5 text-[#0047CC]">
                <Sprout className="h-5 w-5 shrink-0 animate-bounce-gentle" aria-hidden="true" />
                <p className="font-en text-xs sm:text-sm font-extrabold tracking-wider">
                  ഉ • പ്രകൃതി സൗഹൃദ ശാസ്ത്രീയ കൃഷിയും പരിസ്ഥിതി ബോധവും
                </p>
              </div>
              <h2
                className="ml-heading mt-3 text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold leading-[1.18] text-[#0A1A3F]"
                style={{ textWrap: 'balance' }}
              >
                പ്രകൃതിയോട് ചേർന്ന് വളരുന്ന ശാസ്ത്രബോധം
              </h2>

              <div className="mt-6 space-y-5">
                <p className="ml-body text-base sm:text-lg leading-[1.78] text-[#1E293B]">
                  ഓർഫനേജ് വളപ്പിലെ കൃഷി, മാലിന്യ സംസ്കരണം എന്നിവ ശാസ്ത്രീയമാക്കാൻ എ.ഐ
                  ആപ്പുകളുടെ സഹായം തേടുക (സസ്യങ്ങളിലെ രോഗങ്ങൾ തിരിച്ചറിയാൻ ക്യാമറ അധിഷ്ഠിത
                  ആപ്പുകൾ).
                </p>

                <div className="rounded-2xl border border-[#0047CC]/15 bg-white p-5 shadow-sm">
                  <div className="flex items-center gap-2 text-[#059669]">
                    <Leaf className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <p className="text-xs font-extrabold tracking-wide">നേട്ടം</p>
                  </div>
                  <p className="ml-body mt-2 text-base font-medium leading-[1.75] text-[#0A1A3F]">
                    ഇത് കുട്ടികളിൽ പ്രകൃതിയോടുള്ള സ്നേഹവും ശാസ്ത്രബോധവും സ്വയംപര്യാപ്തതയും വളർത്തും.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div
                data-parallax-y="-22"
                className="overflow-hidden rounded-3xl border border-[#0047CC]/20 bg-white shadow-2xl"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <SafeImage
                    src="/src/assets/images/vision_eco_agriculture_1798256884391.jpg"
                    alt="പ്രകൃതി സൗഹൃദ ശാസ്ത്രീയ കൃഷിയിൽ ഏർപ്പെട്ടിരിക്കുന്ന വിദ്യാർത്ഥികളും അധ്യാപകനും"
                    objectPosition="object-center"
                    fallbackTitle="Eco-Friendly Smart Agriculture"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DYNAMIC MOVING BANNER #5 */}
      <SectionMarquee
        theme="royal"
        iconSet="future"
        items={[
          '3. നടപ്പിലാക്കാനുള്ള എളുപ്പവഴികൾ',
          'AI LEARNING CORNER',
          'അധ്യാപക ശിൽപശാല (WORKSHOP)',
          'TECH VOLUNTEERS MENTORSHIP',
          'IMPLEMENTATION 2026',
        ]}
      />
    </>
  );
}
