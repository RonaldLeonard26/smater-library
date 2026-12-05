import { cn } from '@/lib/utils';
import { CheckCircle2, Info, XCircle } from 'lucide-react';
import { Feedback } from '../hooks/useAttendance';

const FEEDBACK_UI = {
  success: {
    icon: CheckCircle2,
    cls: 'border-teal-200 bg-teal-50 text-teal-800',
  },
  info: { icon: Info, cls: 'border-amber-200 bg-amber-50 text-amber-800' },
  error: { icon: XCircle, cls: 'border-red-200 bg-red-50 text-red-800' },
} as const;

export default function FeedbackPanel({
  feedback,
}: {
  feedback: Feedback | null;
}) {
  return (
    <div className="min-h-20" aria-live="polite">
      {feedback &&
        (() => {
          const { icon: Icon, cls } = FEEDBACK_UI[feedback.type];
          return (
            <div
              className={cn(
                'flex items-center gap-3 rounded-lg border p-4',
                cls,
              )}
            >
              <Icon className="size-8 shrink-0" />
              <div className="min-w-0">
                {'name' in feedback && (
                  <p className="truncate text-lg font-semibold">
                    {feedback.name}
                  </p>
                )}
                <p className="text-sm">{feedback.message}</p>
              </div>
            </div>
          );
        })()}
    </div>
  );
}
