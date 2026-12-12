import { Staff } from '@/types/home';
import Image from 'next/image';
export const initial = (n: string) => n.charAt(0).toUpperCase();

export default function StaffCard({ s }: { s: Staff }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-slate-200/70 bg-white p-5 text-center shadow-sm">
      <div className="relative size-32 overflow-hidden rounded-full bg-slate-100 ring-4 ring-primary">
        {s.photo ? (
          <Image
            src={s.photo}
            alt={s.name}
            fill
            sizes="112px"
            className="object-cover
            "
          />
        ) : (
          <span className="flex h-full items-center justify-center text-3xl font-semibold text-slate-400">
            {initial(s.name)}
          </span>
        )}
      </div>
      <div>
        <p className="font-semibold text-slate-800">{s.name}</p>
        <p className="text-xs text-primary">{s.position}</p>
      </div>
    </div>
  );
}
