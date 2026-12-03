"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Input } from "./Input";
import { Button } from "@/components/ui/Button";
import { useLogin } from "../hooks/useLogin";
import { DemoUserBanner } from "./DemoUserBanner";
import { useTranslations } from "@/i18n/navigation";

export function LoginForm() {
  const t = useTranslations("auth");
  const {
    form,
    onSubmit,
    isSubmitting,
    serverError,
    loginAsDemoUser,
    fillDemoAccount,
    demoAccounts,
  } = useLogin();
  const {
    register,
    formState: { errors },
  } = form;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white dark:bg-transparent"
    >
      <form onSubmit={onSubmit} className="space-y-4" noValidate>
        {serverError && (
          <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-xs text-red-600 dark:text-red-400 font-medium">
            {serverError}
          </div>
        )}

        <Input
          label={t("email")}
          type="email"
          placeholder="you@example.com"
          error={errors.email}
          {...register("email")}
        />

        <Input
          label={t("password")}
          type="password"
          placeholder="••••••••"
          error={errors.password}
          {...register("password")}
        />

        <div className="flex items-center justify-between text-xs pt-1">
          <label className="flex items-center gap-2 text-slate-700 dark:text-slate-300 font-medium cursor-pointer select-none">
            <input
              type="checkbox"
              className="w-4 h-4 rounded border-slate-300 bg-white text-amber-500 focus:ring-amber-400 focus:ring-offset-0 dark:border-slate-700 dark:bg-[#121422]"
              {...register("rememberMe")}
            />
            <span>{t("rememberMe")}</span>
          </label>

          <Link
            href="/forgot-password"
            className="text-amber-600 hover:text-amber-700 font-semibold hover:underline dark:text-[#facc15] dark:hover:text-amber-300 transition-colors"
          >
            {t("forgotPassword")}
          </Link>
        </div>

        <div className="pt-2">
          <Button type="submit" isLoading={isSubmitting}>
            {t("signIn")}
          </Button>
        </div>

        <p className="text-center text-xs text-slate-600 dark:text-slate-400 font-medium pt-3">
          {t("noAccount")}{" "}
          <Link
            href="/register"
            className="text-amber-600 hover:text-amber-700 font-bold hover:underline dark:text-[#facc15] dark:hover:text-amber-300 transition-colors"
          >
            {t("createOne")}
          </Link>
        </p>
      </form>

      <DemoUserBanner
        onDemoClick={loginAsDemoUser}
        onSelectAccount={fillDemoAccount}
        accounts={demoAccounts}
        disabled={isSubmitting}
      />
    </motion.div>
  );
}
