"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Input } from "./Input";
import { Button } from "@/components/ui/Button";
import { useRegister } from "../useRegister";
import { useTranslations } from "@/i18n/navigation";

export function RegisterForm() {
  const t = useTranslations("auth");
  const { form, onSubmit, isSubmitting, serverError, isSuccess } =
    useRegister();
  const {
    register,
    formState: { errors },
  } = form;

  if (isSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-8 space-y-4 bg-white dark:bg-transparent"
      >
        <div className="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 mx-auto flex items-center justify-center text-xl font-bold">
          ✓
        </div>
        <h3 className="text-xl font-bold text-slate-900 dark:text-white">
          {t("accountCreated")}
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          {t("welcomeMessage")}
        </p>
        <Link
          href="/login"
          className="inline-block mt-2 text-sm text-amber-600 hover:text-amber-700 hover:underline font-bold dark:text-[#facc15] dark:hover:text-amber-300 transition-colors"
        >
          {t("signIn")}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      onSubmit={onSubmit}
      className="space-y-4 bg-white dark:bg-transparent"
      noValidate
    >
      {serverError && (
        <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-xs text-red-600 dark:text-red-400 font-medium">
          {serverError}
        </div>
      )}

      <Input
        label={t("username")}
        type="text"
        placeholder="johndoe"
        error={errors.username}
        {...register("username")}
      />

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

      <Input
        label={t("confirmPassword")}
        type="password"
        placeholder="••••••••"
        error={errors.confirmPassword}
        {...register("confirmPassword")}
      />

      <div className="pt-2">
        <Button type="submit" isLoading={isSubmitting}>
          {t("createAccount")}
        </Button>
      </div>

      <p className="text-center text-xs text-slate-600 dark:text-slate-400 font-medium pt-3">
        {t("haveAccount")}{" "}
        <Link
          href="/login"
          className="text-amber-600 hover:text-amber-700 hover:underline font-bold dark:text-[#facc15] dark:hover:text-amber-300 transition-colors"
        >
          {t("signIn")}
        </Link>
      </p>
    </motion.form>
  );
}
