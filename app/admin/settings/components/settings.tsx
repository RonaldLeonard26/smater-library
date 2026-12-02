import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LockKeyhole, User } from 'lucide-react';
import ProfileCard from './profile-card';
import PasswordCard from './password-card';

export default function Settings() {
  return (
    <div className="flex h-full min-h-0 flex-col">
      <Tabs defaultValue="my-profile" className="w-full">
        <TabsList className="w-full max-w-xs mb-4">
          <TabsTrigger value="my-profile">
            <User className="h-4 w-4" />
            Informasi
          </TabsTrigger>
          <TabsTrigger value="security">
            <LockKeyhole className="h-4 w-4" />
            Kata Sandi
          </TabsTrigger>
        </TabsList>
        <TabsContent value="my-profile">
          <ProfileCard />
        </TabsContent>
        <TabsContent value="security">
          <PasswordCard />
        </TabsContent>
      </Tabs>
    </div>
  );
}
