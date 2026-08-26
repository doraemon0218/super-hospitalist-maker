"use client";

import { AlertTriangle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Category } from "@/lib/types";
import { CATEGORY_LABELS, CATEGORY_COLORS, CATEGORY_ICONS } from "@/lib/types";

interface Props {
  undigestedByCategory: Record<Category, number>;
  totalByCategory: Record<Category, number>;
  onCategoryClick: (cat: Category) => void;
}

const CATEGORIES: Category[] = ["hospitalist", "intensivist", "infectious", "lab", "management"];

export function UndigestedHeatmap({ undigestedByCategory, totalByCategory, onCategoryClick }: Props) {
  const total = Object.values(undigestedByCategory).reduce((a, b) => a + b, 0);

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-500" />
          消化不良マップ
          {total > 0 && (
            <span className="ml-auto text-sm font-normal text-amber-600">
              合計 {total} 問
            </span>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {total === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-4">
            🎉 消化不良問題はありません！
          </p>
        ) : (
          CATEGORIES.map((cat) => {
            const count = undigestedByCategory[cat] ?? 0;
            const catTotal = totalByCategory[cat] ?? 1;
            const pct = Math.round((count / catTotal) * 100);
            const color = CATEGORY_COLORS[cat];

            const intensity =
              pct === 0
                ? "opacity-10"
                : pct < 30
                ? "opacity-40"
                : pct < 60
                ? "opacity-70"
                : "opacity-100";

            return (
              <button
                key={cat}
                onClick={() => count > 0 && onCategoryClick(cat)}
                disabled={count === 0}
                className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors disabled:cursor-default"
              >
                <span className="text-lg w-7 text-center">{CATEGORY_ICONS[cat]}</span>
                <div className="flex-1">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-medium">{CATEGORY_LABELS[cat]}</span>
                    <span className="text-muted-foreground">{count} / {catTotal} 問</span>
                  </div>
                  <div className="h-3 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${intensity}`}
                      style={{ width: `${pct}%`, backgroundColor: color }}
                    />
                  </div>
                </div>
                {count > 0 && (
                  <span
                    className="text-xs font-bold rounded-full w-7 h-7 flex items-center justify-center text-white shrink-0"
                    style={{ backgroundColor: color }}
                  >
                    {count}
                  </span>
                )}
              </button>
            );
          })
        )}
      </CardContent>
    </Card>
  );
}
