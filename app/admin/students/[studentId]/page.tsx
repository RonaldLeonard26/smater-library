// app/admin/students/[studentId]/page.tsx  (server, tanpa 'use client')
import { notFound } from 'next/navigation';
import StudentDetailView from './student-detail-view';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export default async function Page({
  params,
}: {
  params: Promise<{ studentId: string }>;
}) {
  const { studentId } = await params;
  if (!UUID.test(studentId)) notFound();
  return <StudentDetailView studentId={studentId} />;
}
