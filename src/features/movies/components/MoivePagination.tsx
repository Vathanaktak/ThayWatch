import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface MoviePaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  isDark: boolean;
}

export function MoviePagination({
  currentPage,
  totalPages,
  onPageChange,
  isDark
}: MoviePaginationProps) {
  return (
    <div className="flex items-center justify-center space-x-2 pt-8">
      <button
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        className={`p-2.5 rounded-xl border transition disabled:opacity-30 disabled:cursor-not-allowed ${
          isDark 
            ? 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800' 
            : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
        }`}
      >
        <ChevronLeft className="w-4 h-4" />
      </button>

      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`w-10 h-10 text-xs font-bold rounded-xl transition ${
            currentPage === page
              ? "bg-amber-500 text-slate-950 font-extrabold shadow-lg shadow-amber-500/20"
              : isDark
              ? "bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800"
              : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-100"
          }`}
        >
          {page}
        </button>
      ))}

      <button
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        className={`p-2.5 rounded-xl border transition disabled:opacity-30 disabled:cursor-not-allowed ${
          isDark 
            ? 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800' 
            : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
        }`}
      >
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
}