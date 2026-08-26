"use client";

import { Trophy, RotateCcw, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface Props {
  correct: number;
  total: number;
  onRetry: () => void;
  onHome: () => void;
}

export function QuizResult({ correct, total, onRetry, onHome }: Props) {
  const pct = Math.round((correct / total) * 100);
  const message =
    pct >= 90 ? "素晴らしい！" : pct >= 70 ? "よくできました" : pct >= 50 ? "まだ伸びしろあり" : "繰り返し学習が必要です";

  return (
    <Card className="max-w-md mx-auto text-center">
      <CardContent className="pt-8 pb-6 space-y-4">
        <Trophy className="w-12 h-12 text-yellow-500 mx-auto" />
        <h2 className="text-2xl font-bold">{message}</h2>
        <div className="text-5xl font-extrabold text-blue-600">
          {correct} <span className="text-2xl text-muted-foreground">/ {total}</span>
        </div>
        <p className="text-muted-foreground">正答率 {pct}%</p>
        <div className="flex gap-3 pt-2">
          <Button variant="outline" className="flex-1" onClick={onRetry}>
            <RotateCcw className="w-4 h-4 mr-2" />
            再挑戦
          </Button>
          <Button className="flex-1" onClick={onHome}>
            <Home className="w-4 h-4 mr-2" />
            ホームへ
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
