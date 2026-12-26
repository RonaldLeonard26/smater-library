'use client';

import Link from 'next/link';
import DesktopNav from './dekstop-nav';
import MobileBottomNav from './mobile-bottom-nav';
import useNavbar from './useNavbar';
import Image from 'next/image';

export default function Navbar() {
  const { profile, isAuthenticated, isLoading } = useNavbar();

  return (
    <>
      {/* HP: bar atas hanya logo */}
      <div className="px-5 border-b shadow-sm pb-1 pt-2 md:hidden">
        <Link
          href="/"
          className="text-base flex gap-1 items-center font-semibold text-primary"
        >
          <Image
            src={'/images/design.svg'}
            alt="logo"
            width={40}
            height={40}
            loading="eager"
            className="object-cover"
          />
          SMATER
          <span className="font-serif font-medium text-black">-l𝓲brary.</span>
        </Link>
      </div>

      {/* Desktop: pill melayang */}
      <DesktopNav
        profile={profile}
        isAuthenticated={isAuthenticated}
        isLoading={isLoading}
      />

      {/* HP: bar bawah */}
      <MobileBottomNav
        profile={profile}
        isAuthenticated={isAuthenticated}
        isLoading={isLoading}
      />
    </>
  );
}
