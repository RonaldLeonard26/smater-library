// components/common/footer.tsx  (server component, tanpa 'use client')
import Link from 'next/link';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { navLinks } from '../navbar/nav.constants/nav-link';
import { LIBRARY_INFO as info } from '../common/library-info';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-teal-80 bg-linear-to-b from-white via-teal-50 to-teal-100">
      <div className="container mx-auto grid gap-10 px-6 py-12 md:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div className="space-y-3 lg:col-span-1">
          <p className="text-lg font-semibold text-teal-500">
            SMATER
            <span className="font-serif font-medium text-black">-l𝓲brary.</span>
          </p>
          <p className="text-sm leading-relaxed text-slate-600">
            {info.description}
          </p>
        </div>

        {/* Tautan */}
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-slate-800">Tautan</h3>
          <ul className="space-y-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.title}>
                <Link
                  href={l.href}
                  className="text-slate-500 transition-colors hover:text-primary"
                >
                  {l.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Kontak */}
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-slate-800">Kontak</h3>
          <ul className="space-y-2.5 text-sm text-slate-500">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
              <span>{info.address}</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="size-4 shrink-0 text-primary" />
              <span>{info.phone}</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="size-4 shrink-0 text-primary" />
              <a href={`mailto:${info.email}`} className="hover:text-primary">
                {info.email}
              </a>
            </li>
          </ul>
        </div>

        {/* Jam layanan */}
        <div className="space-y-3">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-800">
            <Clock className="size-4 text-primary" /> Jam Layanan
          </h3>
          <ul className="space-y-2 text-sm text-slate-500">
            {info.hours.map((h) => (
              <li key={h.days} className="flex justify-between gap-4">
                <span>{h.days}</span>
                <span className="font-medium text-slate-600">{h.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t">
        <p className="container mx-auto px-6 py-4 text-center text-xs text-slate-400">
          © {year} Perpustakaan {info.school}. Hak cipta dilindungi.
        </p>
      </div>
    </footer>
  );
}
