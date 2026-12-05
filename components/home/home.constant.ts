import { Flame, Sparkles } from 'lucide-react';

export const TONES = {
  mint: {
    bg: 'bg-linear-to-b from-teal-50 via-white to-white',
    blob: 'bg-teal-200/40',
    pill: 'bg-teal-100 text-teal-700',
    icon: Sparkles,
  },
  warm: {
    bg: 'bg-linear-to-b from-white via-amber-50/70 to-teal-50',
    blob: 'bg-amber-200/40',
    pill: 'bg-amber-100 text-amber-700',
    icon: Flame,
  },
} as const;
