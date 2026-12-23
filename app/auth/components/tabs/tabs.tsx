import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import AnimatedAdminAuth from '../animated-auth/admin-animated';
import AnimatedStudentsAuth from '../animated-auth/student-animated';
import { GraduationCap, ShieldCheck } from 'lucide-react';

export default function Tab() {
  return (
    <div className="flex w-full flex-col items-center gap-4">
      {/* Header Judul Utama */}
      <div className="text-center">
        <p className="text-xs font-medium uppercase tracking-widest text-slate-500">
          Perpustakaan Digital
        </p>
        <h1 className="mt-0.5 text-xl font-extrabold tracking-tight text-teal-600 sm:text-2xl">
          SMATER MOF
        </h1>
      </div>

      <Tabs
        className="flex w-full flex-col items-center"
        defaultValue="student"
      >
        <TabsList className="mb-4 grid w-full max-w-xs grid-cols-2 bg-slate-200/70 p-1">
          <TabsTrigger
            value="admin"
            className="gap-2 text-xs data-[state=active]:bg-white data-[state=active]:text-teal-700 sm:text-sm"
          >
            <ShieldCheck className="h-4 w-4" />
            Admin
          </TabsTrigger>
          <TabsTrigger
            value="student"
            className="gap-2 text-xs data-[state=active]:bg-white data-[state=active]:text-teal-700 sm:text-sm"
          >
            <GraduationCap className="h-4 w-4" />
            Peserta Didik
          </TabsTrigger>
        </TabsList>

        <TabsContent value="admin" className="mt-0 w-full">
          <AnimatedAdminAuth />
        </TabsContent>

        <TabsContent value="student" className="mt-0 w-full">
          <AnimatedStudentsAuth />
        </TabsContent>
      </Tabs>
    </div>
  );
}
