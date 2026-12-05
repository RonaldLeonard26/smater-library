import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { navLinks } from '../nav.constants/nav-link';
import UserDropdown from './user-dropdown';
import { Profile } from '@/types/profiles';

interface Props {
  isAuthenticated: boolean;
  profile: Profile;
}
export default function DesktopNav({ profile, isAuthenticated }: Props) {
  return (
    <nav className="hidden md:flex items-center gap-6">
      {navLinks.map((item) => (
        <Link
          key={item.title}
          href={item.href}
          className="hover:bg-primary border rounded-full hover:rounded-full hover:text-white p-2 hover:px-2 text-sm px-2 text-slate-700 font-medium transition-all"
        >
          {item.title}
        </Link>
      ))}

      {isAuthenticated ? (
        <UserDropdown profile={profile} />
      ) : (
        <Link href="/auth">
          <Button
            variant="ghost"
            className="text-white bg-primary h-9 rounded-full hover:bg-accent hover:text-primary hover:rounded-full"
          >
            Masuk
          </Button>
        </Link>
      )}
    </nav>
  );
}
