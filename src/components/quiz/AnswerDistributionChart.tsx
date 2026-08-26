"use client";

import type { Question } from "@/lib/types";

interface Props {
  question: Question;
  userSelected: string[];
}

export function AnswerDistributionChart({ question, userSelected }: Props) {
  const total = Object.values(question.distribution).reduce((a, b) => a + b, 0);

  return (
    <div className="space-y-1.5">
      {question.options.map((opt) => {
        const pct = question.distribution[opt.id] ?? 0;
        const isCorrect = question.correctIds.includes(opt.id);
        const userPicked = userSelected.includes(opt.id);

        const barColor = isCorrect
          ? "bg-green-500"
          : userPicked
          ? "bg-red-400"
          : "bg-gray-200 dark:bg-gray-700";

        return (
          <div key={opt.id} className="flex items-center gap-2 text-xs">
            <span className="w-5 font-bold shrink-0 text-right">{opt.id.toUpperCase()}</span>
            <div className="flex-1 bg-gray-100 dark:bg-gray-800 rounded-full h-5 overflow-hidden relative">
              <div
                className={`h-full rounded-full transition-all duration-500 ${barColor}`}
                style={{ width: `${pct}%` }}
              />
              <span className="absolute right-2 top-0 bottom-0 flex items-center text-[10px] font-semibold text-gray-600 dark:text-gray-300">
                {pct}%
              </span>
            </div>
            {isCorrect && (
              <span className="text-green-600 font-bold text-[10px] shrink-0">正解</span>
            )}
          </div>
        );
      })}
      <p className="text-[10px] text-muted-foreground pt-1">
        ※ 分布データはシステム集計値に基づきます
      </p>
    </div>
  );
}
