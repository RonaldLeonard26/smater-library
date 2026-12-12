'use client';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LockKeyhole, User } from 'lucide-react';
import ProfileCard from './profile-card';
import PasswordCard from '../../../../components/shared/password-card';
import PublicVisibilityToogle from '@/components/common/public-visibility';
import useMyProfile from '../hooks/useMyProfile';
import SkeletonProfile from '@/components/skeleton/skeleton-profile';

export default function Settings() {
  const { data: profile, isLoading } = useMyProfile();
  if (isLoading) return <SkeletonProfile />;
  return (
    <div className="flex h-full  min-h-0 flex-col">
      <Tabs
        defaultValue="my-profile"
        className="flex min-h-0 w-full flex-1 flex-col"
      >
        <TabsList className="mb-3 w-full max-w-xs shrink-0">
          <TabsTrigger value="my-profile">
            <User className="h-4 w-4" />
            Informasi
          </TabsTrigger>
          <TabsTrigger value="security">
            <LockKeyhole className="h-4 w-4" />
            Kata Sandi
          </TabsTrigger>
        </TabsList>
        <TabsContent
          value="my-profile"
          className="min-h-0 flex-1 overflow-y-auto pb-4 scrollbar-thin"
        >
          {profile && (
            <div className="grid items-start gap-2 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)]">
              <ProfileCard profile={profile} />
              <PublicVisibilityToogle
                kind="staff"
                userId={profile.id}
                name={profile.full_name}
                checked={
                  profile?.show_on_public_page ?? profile.show_on_public_page
                }
              />
            </div>
          )}
        </TabsContent>
        <TabsContent value="security">
          <PasswordCard />
        </TabsContent>
      </Tabs>
    </div>
  );
}
