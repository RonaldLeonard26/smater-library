'use client';

import { useRouter } from 'next/navigation';
import { Heart, History, LockKeyhole, User } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import useMyProfile from '@/app/admin/settings/hooks/useMyProfile'; // sesuaikan path hook-mu
import StudentHistory from '@/components/shared/student-history'; // lihat catatan
import PasswordCard from '@/components/shared/password-card'; // sesuaikan path
import { StudentTab } from '../tabs';
import ProfileTab from './profile-tab';
import WishlistTab from './wishlist-tab';

export default function StudentArea({ tab }: { tab: StudentTab }) {
  const router = useRouter();
  const { data: profile, isLoading, isError, refetch } = useMyProfile();

  if (isLoading) {
    return (
      <div className="container mx-auto px-6 py-10">
        <div className="h-64 animate-pulse rounded-2xl bg-slate-100" />
      </div>
    );
  }
  if (isError || !profile) {
    return (
      <div className="container mx-auto flex flex-col items-center gap-3 px-6 py-16 text-center">
        <p className="text-sm text-destructive">Gagal memuat akunmu.</p>
        <Button variant="outline" size="sm" onClick={() => refetch()}>
          Coba lagi
        </Button>
      </div>
    );
  }

  return (
    <section className="bg-linear-to-b from-teal-50 via-white to-white pb-14 pt-6">
      <div className="container mx-auto space-y-4 px-6">
        <div className="space-y-1">
          <h2 className="text-lg font-semibold text-slate-800 sm:text-3xl">
            Halo, {profile.full_name}
          </h2>
          <p className="text-sm text-slate-500">
            Kelola foto, wishlist, riwayat peminjaman, dan kata sandimu.
          </p>
        </div>

        <Tabs
          value={tab}
          onValueChange={(v) =>
            router.replace(`/student?tab=${v}`, { scroll: false })
          }
        >
          <TabsList className="w-full max-w-xl">
            <TabsTrigger value="profile" className="gap-2">
              <User className="size-4" />
              <span className="hidden sm:inline">Profil</span>
            </TabsTrigger>
            <TabsTrigger value="wishlist" className="gap-2">
              <Heart className="size-4" />
              <span className="hidden sm:inline">Wishlist</span>
            </TabsTrigger>
            <TabsTrigger value="history" className="gap-2">
              <History className="size-4" />
              <span className="hidden sm:inline">Riwayat</span>
            </TabsTrigger>
            <TabsTrigger value="security" className="gap-2">
              <LockKeyhole className="size-4" />
              <span className="hidden sm:inline">Kata Sandi</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="mt-4">
            <ProfileTab profile={profile} />
          </TabsContent>
          <TabsContent value="wishlist" className="mt-4">
            <WishlistTab />
          </TabsContent>
          <TabsContent value="history" className="mt-4">
            <div className="md:h-[70vh] md:min-h-0">
              <StudentHistory studentId={profile.id} />
            </div>
          </TabsContent>
          <TabsContent value="security" className="mt-4">
            <PasswordCard />
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
