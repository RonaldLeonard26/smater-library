'use client';
import Link from 'next/link';
import useNavbar from './useNavbar';
import SkeletonNav from './components/skeleton-nav';
import MobileNav from './components/mobile-nav';
import DesktopNav from './components/dekstop-nav';
import Image from 'next/image';

export default function Navbar() {
  const { profile, isAuthenticated, isLoading } = useNavbar();

  if (isLoading) return <SkeletonNav />;

  return (
    <header className="sticky  top-0 z-50 bg-background/80 backdrop-blur py-4">
      <div className="container mx-auto flex h-12 items-center justify-between px-6">
        <Link href="/">
          <Image
            src="/images/new-logo.jpg"
            alt="logo"
            width={150}
            height={80}
          />
        </Link>

        {/* Desktop */}
        <DesktopNav profile={profile} isAuthenticated={isAuthenticated} />

        {/* Mobile */}
        <div className="flex items-center gap-2 md:hidden">
          <MobileNav profile={profile} isAuthenticated={isAuthenticated} />
        </div>
      </div>
    </header>
  );
}
