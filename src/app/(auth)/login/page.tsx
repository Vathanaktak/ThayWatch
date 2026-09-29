import { AuthLayout } from "@/components/layout/AuthLayout";
import { BrandHeader } from "@/features/auth/components/BrandHeader";
import { LoginForm } from "@/features/auth/components/login";

export const metadata = {
  title: "Sign In | ThayWatch",
  description: "Sign in to your ThayWatch account",
};

export default function LoginPage() {
  return (
    <AuthLayout>
      <BrandHeader />
      <main className="w-full bg-white border border-slate-200 shadow-2xl rounded-2xl p-6 sm:p-8 backdrop-blur-md dark:bg-[#0d0e17]/90 dark:border-slate-800/60">
        <LoginForm />
      </main>
    </AuthLayout>
  );
}
