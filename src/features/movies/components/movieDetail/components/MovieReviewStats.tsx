"use client";

import { Star } from "lucide-react";
import { RatingBreakdown } from "../types";

interface MovieReviewStatsProps {
  overallRating: number;
  totalReviews: number;
  breakdown: RatingBreakdown[];
}

export function MovieReviewStats({
  overallRating,
  totalReviews,
  breakdown,
}: MovieReviewStatsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 rounded-3xl bg-white dark:bg-[#12151f]/80 border border-slate-200 dark:border-slate-800/80 shadow-xs">
      {/* Overall Score */}
      <div className="flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-slate-200 dark:border-slate-800 pb-6 md:pb-0">
        <span className="text-6xl font-serif font-extrabold text-amber-500">
          {overallRating}
        </span>
        <div className="flex items-center gap-1 my-2">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
          ))}
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          {totalReviews} reviews
        </p>
      </div>

      {/* Star Breakdown Bars */}
      <div className="md:col-span-2 flex flex-col justify-center space-y-2">
        {breakdown.map((item) => {
          const percentage = totalReviews > 0 ? (item.count / totalReviews) * 100 : 0;
          return (
            <div key={item.stars} className="flex items-center gap-3 text-xs">
              <span className="w-3 text-right font-medium text-slate-600 dark:text-slate-400">
                {item.stars}
              </span>
              <div className="flex-1 h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-amber-500 rounded-full transition-all duration-500"
                  style={{ width: `${percentage}%` }}
                />
              </div>
              <span className="w-6 text-slate-400 text-right">{item.count}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}