import { AuthLayout } from "@/components/layout/AuthLayout";
import { RegisterForm } from "@/features/auth/components/RegisterForm";
import { BrandHeader } from "@/features/auth/components/BrandHeader";
export const metadata = {
  title: "Create Account | CineVerse",
  description: "Sign up for a CineVerse account",
};

export default function RegisterPage() {
  return (
    <AuthLayout>
      <BrandHeader />
      <main className="w-full bg-white border border-slate-200 shadow-2xl rounded-2xl p-6 sm:p-8 backdrop-blur-md dark:bg-[#0d0e17]/90 dark:border-slate-800/60">
        <RegisterForm />
      </main>
    </AuthLayout>
  );
}
