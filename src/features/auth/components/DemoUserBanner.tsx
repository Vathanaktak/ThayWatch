"use client";

import React from "react";
import type { DemoAccount } from "../hooks/useLogin";
import { useTranslations } from "@/i18n/navigation";

interface DemoUserBannerProps {
  onDemoClick: () => void;
  onSelectAccount: (account: DemoAccount) => void;
  accounts: DemoAccount[];
  disabled?: boolean;
}

export function DemoUserBanner({
  onDemoClick,
  onSelectAccount,
  accounts,
  disabled,
}: DemoUserBannerProps) {
  const t = useTranslations("auth");

  return (
    <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#171b2a]">
      <div className="flex items-center justify-between gap-2 mb-3">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
          {t("demoAccounts")}
        </p>
        <button
          type="button"
          onClick={onDemoClick}
          disabled={disabled}
          className="text-xs font-semibold text-amber-600 hover:text-amber-700 dark:text-[#facc15] dark:hover:text-amber-300 transition-colors disabled:opacity-50"
        >
          {t("quickLogin")}
        </button>
      </div>

      <div className="space-y-2">
        {accounts.map((account) => (
          <button
            key={account.email}
            type="button"
            onClick={() => onSelectAccount(account)}
            disabled={disabled}
            className="w-full flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3 py-2 text-left transition-colors hover:border-amber-400 hover:bg-amber-50 dark:border-slate-700 dark:bg-[#111827] dark:hover:border-amber-500 dark:hover:bg-[#1b2334] disabled:opacity-50"
          >
            <div className="flex items-center gap-3">
              <img
                src={account.avatar}
                alt={account.name}
                className="h-9 w-9 rounded-full object-cover"
              />
              <div>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                  {account.name}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {account.email}
                </p>
              </div>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">
              {account.password}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
