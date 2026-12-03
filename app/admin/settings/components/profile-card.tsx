'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import ProfileForm from './profile-form';
import { User } from 'lucide-react';
import useMyProfile from '../hooks/useMyProfile';

import SkeletonProfile from '@/components/skeleton/skeleton-profile';

export default function ProfileCard() {
  const { data: profile, isLoading } = useMyProfile();
  if (isLoading || !profile) {
    return <SkeletonProfile />;
  }

  return (
    <Card className="max-w-sm shadow-sm">
      <CardHeader>
        <CardTitle className="flex text-lg items-center gap-2">
          <User className="h-5 w-5 text-blue-600" />
          Informasi Data Diri
        </CardTitle>
        <CardDescription className="text-sm md:text-sm">
          Lengkapi data diri dengan mengunggah foto profil.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {profile && (
          <ProfileForm
            key={profile.profile_picture + profile.full_name + profile.position}
            profile={profile}
          />
        )}
      </CardContent>
    </Card>
  );
}
