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
import { Profile } from '@/types/profiles';

export default function ProfileCard({ profile }: { profile: Profile }) {
  return (
    <Card className="w-full max-w-md gap-3 pt-4 shadow-sm">
      <CardHeader className="px-4 pb-0">
        <CardTitle className="flex text-lg items-center gap-2">
          <User className="h-5 w-5 text-blue-600" />
          Informasi Data Diri
        </CardTitle>
        <CardDescription className="text-sm md:text-sm">
          Lengkapi data diri dengan mengunggah foto profil.
        </CardDescription>
      </CardHeader>
      <CardContent className="px-4">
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
