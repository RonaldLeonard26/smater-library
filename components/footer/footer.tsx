import Link from 'next/link';
import { Mail, MapPin } from 'lucide-react';
import { LIBRARY_INFO as info, SOCIAL_ITEMS } from '../common/library-info';
import { MAIN_NAV } from '../navbar/nav-config';
import Image from 'next/image';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-teal-80 bg-linear-to-b from-white via-teal-50 to-teal-100">
      <div className="container mx-auto grid gap-10 px-6 py-10 md:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div className="space-y-3 lg:col-span-1">
          <div className="flex items-center gap-1.5">
            <Image
              src={'/images/design.svg'}
              alt="logo"
              width={38}
              height={38}
              loading="eager"
              className="object-cover"
            />
            <p className="text-lg font-semibold text-teal-500">
              SMATER
              <span className="font-serif font-medium text-black">
                -l𝓲brary.
              </span>
            </p>
          </div>

          <p className="text-sm leading-relaxed text-slate-600">
            {info.description}
          </p>
        </div>
        {/* =========1 ROW DI MOBILE=============== */}
        <div className="grid grid-cols-2 gap-6 md:contents">
          {/* Tautan */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-slate-800">Tautan</h3>
            <ul className="space-y-2 text-sm">
              {MAIN_NAV.map((l) => (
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

          {/* media */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-slate-800">Media</h3>
            <ul className="space-y-2.5  text-sm">
              {SOCIAL_ITEMS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-slate-500 flex items-center gap-1.5 transition-colors hover:text-primary"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {item.icon} <span className="truncate">{item.info}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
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
              <Mail className="size-4 shrink-0 text-primary" />
              <a href={`mailto:${info.email}`} className="hover:text-primary">
                {info.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t">
        <p className="container mx-auto px-6 py-4 text-center text-sm text-slate-400">
          © {year} Perpustakaan {info.school}. Hak cipta dilindungi.
        </p>
      </div>
    </footer>
  );
}
