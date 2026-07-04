import {
  Baby,
  BookOpen,
  Brain,
  Heart,
  HeartPulse,
  Network,
  Sparkles,
  Target,
  Users,
} from 'lucide-react';

export type AbstractVisualVariant =
  | 'baby-room'
  | 'family-garden'
  | 'healthcare'
  | 'leia-signal'
  | 'knowledge-library'
  | 'audience'
  | 'ecosystem-map'
  | 'community';

const visualStyles = {
  'baby-room': { icon: Baby, gradient: 'from-[#FFF0F5] via-[#FFF9F4] to-[#E9F8F4]', accent: 'bg-primary/25' },
  'family-garden': { icon: Heart, gradient: 'from-[#FFE5EF] via-[#FFF7ED] to-[#E8F7F2]', accent: 'bg-gold/25' },
  healthcare: { icon: HeartPulse, gradient: 'from-[#E1F6F1] via-[#F7FBFA] to-[#FCE6F0]', accent: 'bg-accent/35' },
  'leia-signal': { icon: Brain, gradient: 'from-[#F0E7FF] via-[#FFF1F7] to-[#E9F8F4]', accent: 'bg-leia/25' },
  'knowledge-library': { icon: BookOpen, gradient: 'from-[#FFF3E1] via-[#FFF9F7] to-[#F0E8FF]', accent: 'bg-gold/25' },
  audience: { icon: Target, gradient: 'from-[#FFF0F5] via-[#FFF8E8] to-[#E8F7F2]', accent: 'bg-primary/25' },
  'ecosystem-map': { icon: Network, gradient: 'from-[#EEE7FF] via-[#FFF5F8] to-[#E4F7F1]', accent: 'bg-leia/25' },
  community: { icon: Users, gradient: 'from-[#FFE8F1] via-[#FFF6EA] to-[#E5F7F1]', accent: 'bg-primary/25' },
} satisfies Record<AbstractVisualVariant, { icon: typeof Sparkles; gradient: string; accent: string }>;

type AbstractVisualProps = {
  variant: AbstractVisualVariant;
  title?: string;
  className?: string;
};

export default function AbstractVisual({ variant, title, className = '' }: AbstractVisualProps) {
  const { icon: Icon, gradient, accent } = visualStyles[variant];
  return (
    <div
      className={`relative isolate overflow-hidden bg-gradient-to-br ${gradient} ${className}`}
      data-motion-card
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <div className="absolute -top-12 -right-10 w-40 h-40 rounded-full bg-white/70 blur-2xl" />
      <div className={`absolute -bottom-10 -left-8 w-44 h-44 rounded-full ${accent} blur-2xl`} />
      <div className="absolute inset-x-[12%] top-1/2 h-px bg-gradient-to-r from-transparent via-primary/25 to-transparent" />
      <div className="absolute inset-y-[12%] left-1/2 w-px bg-gradient-to-b from-transparent via-leia/20 to-transparent" />
      <div className="absolute left-[18%] top-[24%] w-3 h-3 rounded-full bg-primary/45 shadow-glow" />
      <div className="absolute right-[20%] top-[30%] w-2 h-2 rounded-full bg-leia/45" />
      <div className="absolute right-[28%] bottom-[20%] w-4 h-4 rounded-full bg-accent/50" />
      <div className="absolute inset-[18%] rounded-full border border-white/55 animate-[spin_28s_linear_infinite]" aria-hidden="true" />
      <div className="absolute inset-[28%] rounded-full border border-primary/15 animate-[spin_20s_linear_infinite_reverse]" aria-hidden="true" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative w-20 h-20 rounded-[1.75rem] bg-white/75 backdrop-blur-sm border border-white shadow-float flex items-center justify-center">
          <Icon size={32} className="text-primary" strokeWidth={1.6} />
          <Sparkles size={14} className="absolute -top-2 -right-1 text-leia animate-pulse-soft" />
        </div>
      </div>
    </div>
  );
}
