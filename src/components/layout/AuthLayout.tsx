export function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen w-full bg-slate-50 text-slate-900 dark:bg-[#07080e] dark:text-white flex flex-col items-center justify-center p-4 transition-colors duration-200 relative">
      <div className="w-full max-w-[420px] mx-auto">{children}</div>
    </div>
  );
}
