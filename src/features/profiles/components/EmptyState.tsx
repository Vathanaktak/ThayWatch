import { Film } from "lucide-react";

interface EmptyStateProps {
  isDark: boolean;
  title: string;
  message: string;
}

export function EmptyState({ isDark, title, message }: EmptyStateProps) {
  return (
    <div
      className={`p-10 rounded-2xl text-center border border-dashed ${
        isDark
          ? "border-gray-800 bg-[#161622]/50"
          : "border-slate-300 bg-slate-50"
      }`}
    >
      <Film
        className={`w-10 h-10 mx-auto mb-3 opacity-40 ${isDark ? "text-gray-400" : "text-slate-500"}`}
      />
      <h4
        className={`text-base font-bold ${isDark ? "text-gray-200" : "text-slate-800"}`}
      >
        {title}
      </h4>
      <p
        className={`text-xs mt-1 max-w-sm mx-auto ${isDark ? "text-gray-400" : "text-slate-500"}`}
      >
        {message}
      </p>
    </div>
  );
}
