import {
  Bot,
  BookOpenCheck,
  Code2,
  Cpu,
  Glasses,
  HeartHandshake,
  Sparkles,
  Sprout,
  type LucideIcon,
} from 'lucide-react';

type MarqueeTheme = 'yellow' | 'navy' | 'royal' | 'white';

interface SectionMarqueeProps {
  items: string[];
  theme?: MarqueeTheme;
  reverse?: boolean;
  iconSet?: 'ai' | 'values' | 'skills' | 'eco' | 'future';
}

const ICON_MAP: Record<NonNullable<SectionMarqueeProps['iconSet']>, LucideIcon[]> = {
  ai: [Bot, Sparkles, Cpu, Glasses],
  values: [BookOpenCheck, HeartHandshake, Sparkles, Bot],
  skills: [Code2, Cpu, Bot, Glasses],
  eco: [Sprout, Sparkles, Cpu, Bot],
  future: [Glasses, Bot, Code2, Sparkles],
};

const THEME_CLASSES: Record<MarqueeTheme, { bar: string; text: string; iconBg: string; iconFg: string }> = {
  yellow: {
    bar: 'bg-[#FFD400] border-y-2 border-[#0A1A3F]/15',
    text: 'text-[#0A1A3F]',
    iconBg: 'bg-[#0A1A3F]',
    iconFg: 'text-[#FFD400]',
  },
  navy: {
    bar: 'bg-[#0A1A3F] border-y-2 border-[#FFD400]/45',
    text: 'text-white',
    iconBg: 'bg-[#FFD400]',
    iconFg: 'text-[#0A1A3F]',
  },
  royal: {
    bar: 'bg-[#0047CC] border-y-2 border-[#38BDF8]/40',
    text: 'text-[#FFD400]',
    iconBg: 'bg-white',
    iconFg: 'text-[#0047CC]',
  },
  white: {
    bar: 'bg-white border-y-2 border-[#0047CC]/15',
    text: 'text-[#0047CC]',
    iconBg: 'bg-[#FFD400]',
    iconFg: 'text-[#0A1A3F]',
  },
};

export function SectionMarquee({
  items,
  theme = 'yellow',
  reverse = false,
  iconSet = 'ai',
}: SectionMarqueeProps) {
  const styles = THEME_CLASSES[theme];
  const icons = ICON_MAP[iconSet];
  const track = [...items, ...items, ...items];

  return (
    <div
      aria-hidden="true"
      className={`relative z-20 w-full overflow-hidden py-3 sm:py-3.5 ${styles.bar}`}
    >
      <div
        className={`flex w-max items-center gap-7 sm:gap-9 whitespace-nowrap ${
          reverse ? 'animate-ticker-reverse' : 'animate-ticker'
        }`}
      >
        {track.map((item, idx) => {
          const Icon = icons[idx % icons.length];
          const motionClass =
            idx % 3 === 0
              ? 'animate-spin-slow'
              : idx % 3 === 1
                ? 'animate-bounce-gentle'
                : 'animate-wiggle';
          return (
            <span
              key={`${item}-${idx}`}
              className={`inline-flex items-center gap-7 sm:gap-9 text-sm sm:text-base font-extrabold tracking-wide uppercase ${styles.text}`}
            >
              <span>{item}</span>
              <span
                className={`inline-flex h-7 w-7 items-center justify-center rounded-full shadow-sm ${styles.iconBg} ${styles.iconFg} ${motionClass}`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </span>
          );
        })}
      </div>
    </div>
  );
}
