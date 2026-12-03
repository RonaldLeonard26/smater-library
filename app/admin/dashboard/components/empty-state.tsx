import { Library } from 'lucide-react';

export default function EmptyState({ text }: { text: string }) {
  return (
    <div className="flex flex-col items-center justify-center space-y-3 py-8 text-center">
      <div className="rounded-full bg-slate-50 p-4 text-slate-400">
        <Library className="h-6 w-6" />
      </div>
      <p className="max-w-sm text-xs text-muted-foreground">{text}</p>
    </div>
  );
}
