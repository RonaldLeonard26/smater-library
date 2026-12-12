import StudentArea from './components/student-area';
import { STUDENT_TABS, StudentTab } from './tabs';
export const metadata = { title: 'Akun Saya' };

export default async function StudentPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const { tab } = await searchParams;
  const active = STUDENT_TABS.includes(tab as StudentTab)
    ? (tab as StudentTab)
    : 'profile';
  return <StudentArea tab={active} />;
}
