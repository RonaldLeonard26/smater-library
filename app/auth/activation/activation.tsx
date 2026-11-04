import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { MailCheck, Reply } from 'lucide-react';

export default function Activation() {
  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <Card className="shadow-sm">
        <CardContent className="flex flex-col items-center gap-5 p-8 text-center ">
          <div className="rounded-full bg-emerald-100 p-4 text-primary dark:bg-red-500/15 dark:text-red-400">
            <MailCheck />
          </div>
          <div className="space-y-1">
            <h1 className="text-xl font-semibold"> Email</h1>
            <p className="text-sm text-muted-foreground">
              Periksa email untuk melakukan konfirmasi.
            </p>
          </div>
          <Button className="w-full">
            <Reply className="size-4" />
            Kembali ke Beranda
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}
