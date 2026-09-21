"use client";

import * as React from "react";
import { FieldError } from "react-hook-form";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: FieldError;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = "", id, ...props }, ref) => {
    const inputId = id || props.name;

    return (
      <div className="w-full space-y-1.5 text-left">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200"
          >
            {label}
          </label>
        )}
        <div className="relative">
          <input
            id={inputId}
            ref={ref}
            className={`w-full px-4 py-3 rounded-xl text-sm transition-all outline-none 
              bg-slate-50/80 hover:bg-white focus:bg-white text-slate-900 placeholder:text-slate-400
              border border-slate-300 hover:border-slate-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 shadow-xs
              dark:bg-[#121422] dark:hover:bg-[#121422] dark:focus:bg-[#121422] dark:text-white dark:placeholder:text-slate-500 dark:border-slate-800/80 dark:focus:border-[#eab308] dark:focus:ring-[#eab308] dark:shadow-none
              ${error ? "border-red-500 focus:border-red-500 focus:ring-red-500 dark:border-red-500 dark:focus:border-red-500" : ""}
              ${className}`}
            aria-invalid={error ? "true" : "false"}
            aria-describedby={error ? `${inputId}-error` : undefined}
            {...props}
          />
        </div>
        {error && (
          <p id={`${inputId}-error`} className="text-xs text-red-600 dark:text-red-400 font-medium mt-1">
            {error.message}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";