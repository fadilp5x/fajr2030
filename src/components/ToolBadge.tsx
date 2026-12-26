import {
  Bot,
  Cpu,
  GraduationCap,
  Languages,
  Layers,
  Mic,
  Palette,
} from 'lucide-react';

export type ToolVariant = 'navy' | 'yellow';

interface ToolBadgeProps {
  name: string;
  icon: 'tutor' | 'ai' | 'voice' | 'language' | 'chatbot' | 'design' | 'slides';
  variant?: ToolVariant;
}

export function ToolBadge({ name, icon, variant = 'navy' }: ToolBadgeProps) {
  const IconComponent = {
    tutor: GraduationCap,
    ai: Cpu,
    voice: Mic,
    language: Languages,
    chatbot: Bot,
    design: Palette,
    slides: Layers,
  }[icon];

  const variantClasses =
    variant === 'yellow'
      ? 'border border-[#0A1A3F]/20 bg-[#0A1A3F] text-[#FFD400]'
      : 'border border-[#FFD400]/45 bg-white/12 text-white';

  return (
    <span className={`tool-badge ${variantClasses}`}>
      <IconComponent className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{name}</span>
    </span>
  );
}
