"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Star } from "lucide-react";
import { reviewSchema, ReviewFormValues } from "../schema";

interface MovieReviewFormProps {
  onSubmitReview: (data: ReviewFormValues) => void;
  isSubmitting?: boolean;
}

export function MovieReviewForm({ onSubmitReview, isSubmitting }: MovieReviewFormProps) {
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<ReviewFormValues>({
    resolver: zodResolver(reviewSchema),
    defaultValues: {
      rating: 5,
      comment: "",
    },
  });

  const handleFormSubmit = (data: ReviewFormValues) => {
    onSubmitReview(data);
    reset();
  };

  return (
    <div className="p-6 rounded-3xl bg-white dark:bg-[#12151f]/80 border border-slate-200 dark:border-slate-800/80 shadow-xs space-y-4">
      <h3 className="text-base font-bold text-slate-900 dark:text-white">Write a Review</h3>

      <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
        {/* Star Rating Selector */}
        <div>
          <label className="block text-xs text-slate-500 dark:text-slate-400 mb-2">
            Your Score
          </label>
          <Controller
            name="rating"
            control={control}
            render={({ field }) => (
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => field.onChange(star)}
                    className="p-1 text-amber-400 hover:scale-110 transition-transform cursor-pointer"
                  >
                    <Star
                      className={`w-5 h-5 ${
                        star <= field.value ? "fill-amber-400 text-amber-400" : "text-slate-300 dark:text-slate-700"
                      }`}
                    />
                  </button>
                ))}
              </div>
            )}
          />
          {errors.rating && (
            <p className="text-xs text-rose-500 mt-1">{errors.rating.message}</p>
          )}
        </div>

        {/* Comment Textarea */}
        <div>
          <textarea
            {...register("comment")}
            rows={4}
            placeholder="Share your thoughts about this film..."
            className="w-full rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 p-4 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-hidden focus:border-amber-500 transition-colors resize-none"
          />
          {errors.comment && (
            <p className="text-xs text-rose-500 mt-1">{errors.comment.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-slate-950 font-bold text-xs uppercase tracking-wider transition-colors shadow-md cursor-pointer"
        >
          {isSubmitting ? "Submitting..." : "Submit Review"}
        </button>
      </form>
    </div>
  );
}