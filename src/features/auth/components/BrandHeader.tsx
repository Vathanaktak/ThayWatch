"use client";

import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useTranslations } from "@/i18n/navigation";

export function BrandHeader() {
  const pathname = usePathname();
  const t = useTranslations("auth");
  const isLogin = pathname === "/login";

  return (
    <div className="flex flex-col items-center justify-center space-y-2 mb-6 text-center">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="w-10 h-10 rounded-2xl bg-[#facc15] flex items-center justify-center text-slate-950 font-bold text-lg shadow-lg shadow-amber-500/20"
      >
        T
      </motion.div>

      <motion.h1
        initial={{ y: -5, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1, duration: 0.3 }}
        className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white"
      >
        ThayWatch
      </motion.h1>

      <motion.p
        initial={{ y: -5, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.15, duration: 0.3 }}
        className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-medium"
      >
        {isLogin ? t("signInSubtitle") : t("createAccountSubtitle")}
      </motion.p>
    </div>
  );
}
