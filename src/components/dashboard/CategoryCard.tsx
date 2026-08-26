"use client";

import { AlertTriangle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import type { Category } from "@/lib/types";
import { CATEGORY_LABELS, CATEGORY_ICONS, CATEGORY_COLORS } from "@/lib/types";

interface Props {
  category: Category;
  total: number;
  answered: number;
  undigested: number;
  onClick: () => void;
}

export function CategoryCard({ category, total, answered, undigested, onClick }: Props) {
  const pct = total > 0 ? Math.round((answered / total) * 100) : 0;
  const color = CATEGORY_COLORS[category];

  return (
    <Card
      onClick={onClick}
      className="cursor-pointer hover:shadow-md transition-shadow border-l-4 select-none"
      style={{ borderLeftColor: color }}
    >
      <CardContent className="pt-4 pb-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl">{CATEGORY_ICONS[category]}</span>
            <span className="font-semibold text-sm">{CATEGORY_LABELS[category]}</span>
          </div>
          {undigested > 0 && (
            <Badge variant="destructive" className="text-xs flex items-center gap-1">
              <AlertTriangle className="w-3 h-3" />
              {undigested} 問
            </Badge>
          )}
        </div>
        <Progress value={pct} className="h-2" style={{ "--progress-color": color } as React.CSSProperties} />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>学習進捗 {pct}%</span>
          <span>{answered} / {total} 問</span>
        </div>
      </CardContent>
    </Card>
  );
}
