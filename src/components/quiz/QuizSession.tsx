"use client";

import { useState, useMemo } from "react";
import { CheckCircle2, XCircle, BookOpen, RefreshCw, ChevronRight, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import type { Question } from "@/lib/types";
import { CATEGORY_LABELS, CATEGORY_COLORS } from "@/lib/types";
import { useQuizStore } from "@/hooks/useQuizStore";
import { AnswerDistributionChart } from "./AnswerDistributionChart";

interface Props {
  questions: Question[];
  onFinish: (correct: number, total: number) => void;
}

type Phase = "question" | "result";

export function QuizSession({ questions, onFinish }: Props) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [phase, setPhase] = useState<Phase>("question");
  const [markedUndigested, setMarkedUndigested] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const { recordAnswer } = useQuizStore();

  const q = questions[index];

  const isCorrect = useMemo(() => {
    if (phase !== "result") return false;
    const sortedSelected = [...selected].sort().join(",");
    const sortedCorrect = [...q.correctIds].sort().join(",");
    return sortedSelected === sortedCorrect;
  }, [phase, selected, q]);

  function toggleOption(id: string) {
    if (phase === "result") return;
    setSelected((prev) => {
      const next = new Set(prev);
      if (q.type === "single") {
        next.clear();
        next.add(id);
      } else {
        if (next.has(id)) next.delete(id);
        else next.add(id);
      }
      return next;
    });
  }

  function submit() {
    if (selected.size === 0) return;
    const correct =
      [...selected].sort().join(",") === [...q.correctIds].sort().join(",");
    if (correct) setCorrectCount((c) => c + 1);
    setPhase("result");
  }

  function next() {
    recordAnswer({
      questionId: q.id,
      answeredAt: new Date().toISOString(),
      selectedIds: [...selected],
      correct: isCorrect,
      markedUndigested,
    });

    if (index + 1 >= questions.length) {
      onFinish(correctCount + (isCorrect ? 1 : 0), questions.length);
      return;
    }
    setIndex((i) => i + 1);
    setSelected(new Set());
    setPhase("question");
    setMarkedUndigested(false);
  }

  const progress = ((index + (phase === "result" ? 1 : 0)) / questions.length) * 100;
  const catColor = CATEGORY_COLORS[q.category];

  function optionStyle(id: string): string {
    if (phase === "question") {
      return selected.has(id)
        ? "border-blue-500 bg-blue-50 dark:bg-blue-950"
        : "border-gray-200 hover:border-blue-300 hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-800";
    }
    if (q.correctIds.includes(id)) return "border-green-500 bg-green-50 dark:bg-green-950";
    if (selected.has(id)) return "border-red-400 bg-red-50 dark:bg-red-950";
    return "border-gray-200 opacity-60 dark:border-gray-700";
  }

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Badge
            style={{ backgroundColor: catColor }}
            className="text-white text-xs"
          >
            {CATEGORY_LABELS[q.category]}
          </Badge>
          <Badge variant="outline" className="text-xs">
            {q.difficulty === "easy" ? "基本" : q.difficulty === "medium" ? "標準" : "発展"}
          </Badge>
          <Badge variant="outline" className="text-xs">
            {q.type === "single" ? "単一選択" : "複数選択"}
          </Badge>
        </div>
        <span className="text-sm text-muted-foreground">
          {index + 1} / {questions.length}
        </span>
      </div>

      <Progress value={progress} className="h-2" />

      {/* Question */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold leading-relaxed">
            {q.text}
          </CardTitle>
          {q.type === "multiple" && (
            <p className="text-xs text-amber-600 font-medium flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              複数選択問題 — {q.correctIds.length}つ選べ
            </p>
          )}
        </CardHeader>
        <CardContent className="space-y-2">
          {q.options.map((opt) => (
            <button
              key={opt.id}
              onClick={() => toggleOption(opt.id)}
              disabled={phase === "result"}
              className={`w-full text-left px-4 py-3 rounded-lg border-2 transition-all text-sm ${optionStyle(opt.id)}`}
            >
              <span className="font-bold mr-2">{opt.id.toUpperCase()}.</span>
              {opt.text}
              {phase === "result" && q.correctIds.includes(opt.id) && (
                <CheckCircle2 className="inline w-4 h-4 text-green-600 ml-2" />
              )}
              {phase === "result" && selected.has(opt.id) && !q.correctIds.includes(opt.id) && (
                <XCircle className="inline w-4 h-4 text-red-500 ml-2" />
              )}
            </button>
          ))}
        </CardContent>
      </Card>

      {phase === "question" && (
        <Button
          onClick={submit}
          disabled={selected.size === 0}
          className="w-full"
          size="lg"
        >
          回答する
        </Button>
      )}

      {/* Result Panel */}
      {phase === "result" && (
        <Card className={isCorrect ? "border-green-400" : "border-red-400"}>
          <CardContent className="pt-4 space-y-4">
            {/* Correct/Wrong Banner */}
            <div className={`flex items-center gap-2 font-bold text-lg ${isCorrect ? "text-green-600" : "text-red-600"}`}>
              {isCorrect ? (
                <><CheckCircle2 className="w-6 h-6" />正解！</>
              ) : (
                <><XCircle className="w-6 h-6" />不正解</>
              )}
            </div>

            {/* Undigested checkbox — visible for BOTH correct and incorrect */}
            <div className={`flex items-center gap-2 rounded-md px-3 py-2 border ${
              markedUndigested
                ? "border-amber-400 bg-amber-50 dark:bg-amber-950"
                : "border-dashed border-gray-300 dark:border-gray-600"
            }`}>
              <Checkbox
                id="undigested"
                checked={markedUndigested}
                onCheckedChange={(v) => setMarkedUndigested(!!v)}
              />
              <label htmlFor="undigested" className="text-sm cursor-pointer font-medium text-amber-700 dark:text-amber-300">
                消化不良として登録する（後で再挑戦）
              </label>
            </div>

            <Separator />

            {/* Answer Distribution */}
            <div>
              <p className="text-xs font-semibold text-muted-foreground mb-2">回答者全体の分布</p>
              <AnswerDistributionChart question={q} userSelected={[...selected]} />
            </div>

            <Separator />

            {/* Explanation */}
            <div>
              <p className="text-sm font-bold mb-1">解説</p>
              <p className="text-sm text-muted-foreground leading-relaxed">{q.explanation}</p>
            </div>

            {/* Key Points */}
            <div>
              <p className="text-sm font-bold mb-1">ポイント</p>
              <ul className="space-y-1">
                {q.keyPoints.map((pt, i) => (
                  <li key={i} className="text-sm flex gap-2">
                    <span className="text-blue-500 mt-0.5">▶</span>
                    <span className="text-muted-foreground">{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* References */}
            <div>
              <p className="text-sm font-bold mb-2 flex items-center gap-1">
                <BookOpen className="w-4 h-4" />
                参考文献
              </p>
              <div className="space-y-2">
                {q.references.map((ref, i) => {
                  const isGuideline = ref.source === "guideline";
                  const hasLink = !!ref.url;
                  const badge = isGuideline
                    ? <span className="text-[10px] bg-emerald-100 text-emerald-700 rounded px-1 py-0.5 font-medium">公開ガイドライン</span>
                    : <span className="text-[10px] bg-blue-100 text-blue-700 rounded px-1 py-0.5 font-medium">医書.jp All Access</span>;
                  const icon = isGuideline ? "📋" : "📚";
                  const colorClass = isGuideline
                    ? "text-emerald-700 hover:text-emerald-900"
                    : "text-blue-700 hover:text-blue-900";
                  const inner = (
                    <>
                      <span className="inline-flex items-center gap-1 flex-wrap">
                        {icon} {ref.title}
                        {ref.author && <span className="text-gray-400">（{ref.author}）</span>}
                        {badge}
                      </span>
                      {ref.chapter && (
                        <span className="block ml-4 text-gray-500 mt-0.5">└ {ref.chapter}</span>
                      )}
                    </>
                  );
                  return hasLink ? (
                    <a key={i} href={ref.url} target="_blank" rel="noopener noreferrer"
                      className={`block text-xs hover:underline ${colorClass}`}>
                      {inner}
                    </a>
                  ) : (
                    <div key={i} className="text-xs text-gray-600">{inner}</div>
                  );
                })}
              </div>
            </div>

            <Button onClick={next} className="w-full" size="lg">
              {index + 1 >= questions.length ? (
                <><RefreshCw className="w-4 h-4 mr-2" />結果を見る</>
              ) : (
                <>次の問題へ<ChevronRight className="w-4 h-4 ml-2" /></>
              )}
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
