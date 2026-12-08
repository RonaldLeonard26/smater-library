'use client';

import Link from 'next/link';
import DesktopNav from './dekstop-nav';
import MobileBottomNav from './mobile-bottom-nav';
import useNavbar from './useNavbar';

export default function Navbar() {
  const { profile, isAuthenticated, isLoading } = useNavbar();

  return (
    <>
      {/* HP: bar atas hanya logo */}
      <div className="px-5 pb-1 pt-4 md:hidden">
        <Link href="/" className="text-lg font-semibold text-teal-500">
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
