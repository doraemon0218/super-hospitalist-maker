"use client";

import { useState, useMemo } from "react";
import {
  CheckCircle2,
  XCircle,
  BookOpen,
  ChevronRight,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import type { Question } from "@/lib/types";
import { useQuizStore } from "@/hooks/useQuizStore";
import { AnswerDistributionChart } from "./AnswerDistributionChart";

interface Props {
  questions: Question[];
  startId: string;
  onFinish: (correct: number, total: number, outcomeType: "happy" | "bad") => void;
}

type Phase = "question" | "result";

export function CaseQuizSession({ questions, startId, onFinish }: Props) {
  const allById = useMemo(
    () => new Map(questions.map((q) => [q.id, q])),
    [questions]
  );

  const totalSteps = useMemo(
    () => questions.filter((q) => !q.isOutcome).length,
    [questions]
  );

  const [currentId, setCurrentId] = useState(startId);
  const [outcomeId, setOutcomeId] = useState<string | null>(null);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [phase, setPhase] = useState<Phase>("question");
  const [markedUndigested, setMarkedUndigested] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [totalAnswered, setTotalAnswered] = useState(0);
  const { recordAnswer } = useQuizStore();

  const q = allById.get(currentId);
  const outcome = outcomeId ? allById.get(outcomeId) : null;

  const isCorrect = useMemo(() => {
    if (phase !== "result" || !q) return false;
    return [...selected].sort().join(",") === [...q.correctIds].sort().join(",");
  }, [phase, selected, q]);

  function toggleOption(id: string) {
    if (phase === "result" || !q) return;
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
    if (selected.size === 0 || !q) return;
    const correct =
      [...selected].sort().join(",") === [...q.correctIds].sort().join(",");
    if (correct) setCorrectCount((c) => c + 1);
    setTotalAnswered((t) => t + 1);
    setPhase("result");
  }

  function next() {
    if (!q) return;
    recordAnswer({
      questionId: q.id,
      answeredAt: new Date().toISOString(),
      selectedIds: [...selected],
      correct: isCorrect,
      markedUndigested,
    });

    const nextId = isCorrect ? q.nextIfCorrect : q.nextIfWrong;
    if (!nextId) {
      onFinish(correctCount + (isCorrect ? 1 : 0), totalAnswered, "happy");
      return;
    }

    const nextQ = allById.get(nextId);
    if (!nextQ) {
      onFinish(correctCount + (isCorrect ? 1 : 0), totalAnswered, "happy");
      return;
    }

    if (nextQ.isOutcome) {
      setOutcomeId(nextId);
      return;
    }

    setCurrentId(nextId);
    setSelected(new Set());
    setPhase("question");
    setMarkedUndigested(false);
  }

  // Outcome screen
  if (outcome) {
    const isHappy = outcome.outcomeType === "happy";
    const finalCorrect = correctCount;
    const finalTotal = totalAnswered;
    return (
      <div className="max-w-3xl mx-auto space-y-4">
        <Card className={`border-2 ${isHappy ? "border-green-400" : "border-red-400"}`}>
          <CardContent className="pt-6 space-y-4">
            <div className="text-center py-4">
              <div className="text-6xl mb-3">{isHappy ? "🎉" : "😔"}</div>
              <h2
                className={`text-2xl font-bold mb-2 ${
                  isHappy ? "text-green-600" : "text-red-600"
                }`}
              >
                {isHappy ? "ハッピーエンド" : "バッドエンド"}
              </h2>
              {outcome.outcomeSummary && (
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {outcome.outcomeSummary}
                </p>
              )}
            </div>

            <Separator />

            <div>
              <p className="text-sm font-bold mb-2">📖 振り返り</p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {outcome.explanation}
              </p>
            </div>

            {outcome.keyPoints.length > 0 && (
              <div>
                <p className="text-sm font-bold mb-1">学習ポイント</p>
                <ul className="space-y-1">
                  {outcome.keyPoints.map((pt, i) => (
                    <li key={i} className="text-sm flex gap-2">
                      <span className="text-blue-500 mt-0.5">▶</span>
                      <span className="text-muted-foreground">{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div
              className={`rounded-lg p-4 text-center ${
                isHappy
                  ? "bg-green-50 dark:bg-green-950"
                  : "bg-red-50 dark:bg-red-950"
              }`}
            >
              <p className="text-xs text-muted-foreground mb-1">あなたのスコア</p>
              <p
                className={`text-3xl font-bold ${
                  isHappy ? "text-green-600" : "text-red-600"
                }`}
              >
                {finalCorrect} / {finalTotal}
              </p>
              <p className="text-xs text-muted-foreground mt-1">正しい臨床判断</p>
            </div>

            <Button
              className="w-full"
              size="lg"
              onClick={() =>
                onFinish(finalCorrect, finalTotal, isHappy ? "happy" : "bad")
              }
            >
              結果を確認する
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!q) return null;

  const stepNum = q.caseStep ?? totalAnswered + 1;
  const progress = Math.max(0, ((stepNum - 1) / totalSteps) * 100);

  function optionStyle(id: string): string {
    if (phase === "question") {
      return selected.has(id)
        ? "border-blue-500 bg-blue-50 dark:bg-blue-950"
        : "border-gray-200 hover:border-blue-300 hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-800";
    }
    if (q!.correctIds.includes(id))
      return "border-green-500 bg-green-50 dark:bg-green-950";
    if (selected.has(id)) return "border-red-400 bg-red-50 dark:bg-red-950";
    return "border-gray-200 opacity-60 dark:border-gray-700";
  }

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      {/* Case header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 flex-wrap">
          <Badge className="bg-purple-600 text-white text-xs">ケース学習</Badge>
          <Badge variant="outline" className="text-xs">
            Step {stepNum} / {totalSteps}
          </Badge>
          <Badge variant="outline" className="text-xs">
            {q.difficulty === "easy"
              ? "基本"
              : q.difficulty === "medium"
              ? "標準"
              : "発展"}
          </Badge>
        </div>
        <span className="text-xs text-muted-foreground">
          ✅ {correctCount}/{totalAnswered}
        </span>
      </div>

      <Progress value={progress} className="h-2" />

      {/* Question */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold leading-relaxed whitespace-pre-wrap">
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
              {phase === "result" &&
                selected.has(opt.id) &&
                !q.correctIds.includes(opt.id) && (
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
          判断する
        </Button>
      )}

      {/* Result panel */}
      {phase === "result" && (
        <Card className={isCorrect ? "border-green-400" : "border-red-400"}>
          <CardContent className="pt-4 space-y-4">
            <div
              className={`flex items-center gap-2 font-bold text-lg ${
                isCorrect ? "text-green-600" : "text-red-600"
              }`}
            >
              {isCorrect ? (
                <>
                  <CheckCircle2 className="w-6 h-6" />
                  正しい判断！
                </>
              ) : (
                <>
                  <XCircle className="w-6 h-6" />
                  判断ミス — 経過が変わります
                </>
              )}
            </div>

            <div
              className={`flex items-center gap-2 rounded-md px-3 py-2 border ${
                markedUndigested
                  ? "border-amber-400 bg-amber-50 dark:bg-amber-950"
                  : "border-dashed border-gray-300 dark:border-gray-600"
              }`}
            >
              <Checkbox
                id="case-undigested"
                checked={markedUndigested}
                onCheckedChange={(v) => setMarkedUndigested(!!v)}
              />
              <label
                htmlFor="case-undigested"
                className="text-sm cursor-pointer font-medium text-amber-700 dark:text-amber-300"
              >
                消化不良として登録する（後で再挑戦）
              </label>
            </div>

            <Separator />

            {Object.keys(q.distribution).length > 0 && (
              <>
                <div>
                  <p className="text-xs font-semibold text-muted-foreground mb-2">
                    回答者全体の分布
                  </p>
                  <AnswerDistributionChart question={q} userSelected={[...selected]} />
                </div>
                <Separator />
              </>
            )}

            <div>
              <p className="text-sm font-bold mb-1">解説</p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {q.explanation}
              </p>
            </div>

            {q.keyPoints.length > 0 && (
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
            )}

            {q.references.length > 0 && (
              <div>
                <p className="text-sm font-bold mb-2 flex items-center gap-1">
                  <BookOpen className="w-4 h-4" />
                  参考文献
                </p>
                <div className="space-y-2">
                  {q.references.map((ref, i) => {
                    const isGuideline = ref.source === "guideline";
                    const hasLink = !!ref.url;
                    const badge = isGuideline ? (
                      <span className="text-[10px] bg-emerald-100 text-emerald-700 rounded px-1 py-0.5 font-medium">
                        公開ガイドライン
                      </span>
                    ) : (
                      <span className="text-[10px] bg-blue-100 text-blue-700 rounded px-1 py-0.5 font-medium">
                        医書.jp All Access
                      </span>
                    );
                    const icon = isGuideline ? "📋" : "📚";
                    const colorClass = isGuideline
                      ? "text-emerald-700 hover:text-emerald-900"
                      : "text-blue-700 hover:text-blue-900";
                    const inner = (
                      <>
                        <span className="inline-flex items-center gap-1 flex-wrap">
                          {icon} {ref.title}
                          {ref.author && (
                            <span className="text-gray-400">（{ref.author}）</span>
                          )}
                          {badge}
                        </span>
                        {ref.chapter && (
                          <span className="block ml-4 text-gray-500 mt-0.5">
                            └ {ref.chapter}
                          </span>
                        )}
                      </>
                    );
                    return hasLink ? (
                      <a
                        key={i}
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`block text-xs hover:underline ${colorClass}`}
                      >
                        {inner}
                      </a>
                    ) : (
                      <div key={i} className="text-xs text-gray-600">
                        {inner}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            <div
              className={`rounded-md px-3 py-2 text-xs font-medium ${
                isCorrect
                  ? "bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300"
                  : "bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300"
              }`}
            >
              {isCorrect
                ? "✅ 正しい判断！患者は回復へ向かっています…"
                : "⚠️ 判断ミス。患者の経過に影響が生じます…"}
            </div>

            <Button onClick={next} className="w-full" size="lg">
              次のステップへ <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
