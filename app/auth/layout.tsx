export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="relative flex min-h-dvh w-full flex-col items-center justify-center bg-slate-50 p-4 sm:px-6">
      {/* Aksen latar belakang halus */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] bg-size-[20px_20px] opacity-40" />
      <div className="relative z-10 w-full max-w-4xl">{children}</div>
    </main>
  );
}
