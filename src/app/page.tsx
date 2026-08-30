"use client";

import { useState, useMemo } from "react";
import { Flame, BookOpen, RotateCcw, Shuffle, Trophy, Zap, BookMarked } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { CategoryCard } from "@/components/dashboard/CategoryCard";
import { UndigestedHeatmap } from "@/components/dashboard/UndigestedHeatmap";
import { QuizSession } from "@/components/quiz/QuizSession";
import { CaseQuizSession } from "@/components/quiz/CaseQuizSession";
import { QuizResult } from "@/components/quiz/QuizResult";
import { questions } from "@/data/questions";
import { useQuizStore } from "@/hooks/useQuizStore";
import type { Category } from "@/lib/types";
import { CATEGORY_LABELS } from "@/lib/types";

type Screen = "home" | "quiz" | "case" | "result";

// Outcome nodes must not appear in regular quiz flows
const regularQuestions = questions.filter((q) => !q.isOutcome);

const CATEGORIES: Category[] = ["hospitalist", "intensivist", "infectious", "lab", "management"];

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function Home() {
  const { state } = useQuizStore();
  const [screen, setScreen] = useState<Screen>("home");
  const [activeQuestions, setActiveQuestions] = useState(regularQuestions);
  const [quizResult, setQuizResult] = useState({ correct: 0, total: 0 });
  const [quizLabel, setQuizLabel] = useState("");
  const [activeCaseId, setActiveCaseId] = useState("");
  const [activeCaseStartId, setActiveCaseStartId] = useState("");
  const [activeCaseTitle, setActiveCaseTitle] = useState("");

  const answeredIds = useMemo(() => new Set(Object.keys(state.answers)), [state.answers]);
  const undigestedSet = useMemo(() => new Set(state.undigested), [state.undigested]);

  const statsByCategory = useMemo(() => {
    const map: Record<string, { total: number; answered: number; undigested: number }> = {};
    for (const cat of CATEGORIES) {
      const catQs = regularQuestions.filter((q) => q.category === cat);
      map[cat] = {
        total: catQs.length,
        answered: catQs.filter((q) => answeredIds.has(q.id)).length,
        undigested: catQs.filter((q) => undigestedSet.has(q.id)).length,
      };
    }
    return map;
  }, [answeredIds, undigestedSet]);

  // Derive available cases from questions
  const availableCases = useMemo(() => {
    const caseMap = new Map<string, { id: string; title: string; steps: number; startId: string }>();
    for (const q of questions) {
      if (q.caseId && q.caseStep === 1 && !q.isOutcome) {
        const caseQs = questions.filter((cq) => cq.caseId === q.caseId && !cq.isOutcome);
        caseMap.set(q.caseId, {
          id: q.caseId,
          title: q.caseTitle ?? q.caseId,
          steps: caseQs.length,
          startId: q.id,
        });
      }
    }
    return [...caseMap.values()];
  }, []);

  const undigestedByCategory = useMemo(
    () => Object.fromEntries(CATEGORIES.map((c) => [c, statsByCategory[c].undigested])) as Record<Category, number>,
    [statsByCategory]
  );
  const totalByCategory = useMemo(
    () => Object.fromEntries(CATEGORIES.map((c) => [c, statsByCategory[c].total])) as Record<Category, number>,
    [statsByCategory]
  );

  function startQuiz(qs: typeof regularQuestions, label: string) {
    if (qs.length === 0) return;
    setActiveQuestions(shuffle(qs));
    setQuizLabel(label);
    setScreen("quiz");
  }

  function startCase(caseId: string) {
    const meta = availableCases.find((c) => c.id === caseId);
    if (!meta) return;
    setActiveCaseId(caseId);
    setActiveCaseStartId(meta.startId);
    setActiveCaseTitle(meta.title);
    setScreen("case");
  }

  function handleFinish(correct: number, total: number) {
    setQuizResult({ correct, total });
    setScreen("result");
  }

  function handleCaseFinish(correct: number, total: number) {
    setQuizResult({ correct, total });
    setScreen("result");
  }

  if (screen === "quiz") {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 p-4">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-2 mb-4">
            <Button variant="ghost" size="sm" onClick={() => setScreen("home")}>
              ← ホームへ
            </Button>
            <span className="text-sm text-muted-foreground">{quizLabel}</span>
          </div>
          <QuizSession questions={activeQuestions} onFinish={handleFinish} />
        </div>
      </div>
    );
  }

  if (screen === "case") {
    const caseQuestions = questions.filter((q) => q.caseId === activeCaseId);
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 p-4">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-2 mb-4">
            <Button variant="ghost" size="sm" onClick={() => setScreen("home")}>
              ← ホームへ
            </Button>
            <span className="text-sm text-muted-foreground font-medium">{activeCaseTitle}</span>
          </div>
          <CaseQuizSession
            questions={caseQuestions}
            startId={activeCaseStartId}
            onFinish={handleCaseFinish}
          />
        </div>
      </div>
    );
  }

  if (screen === "result") {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 p-4 flex items-center justify-center">
        <QuizResult
          correct={quizResult.correct}
          total={quizResult.total}
          onRetry={() => startQuiz(activeQuestions, quizLabel)}
          onHome={() => setScreen("home")}
        />
      </div>
    );
  }

  const unanswered = regularQuestions.filter((q) => !answeredIds.has(q.id));
  const hardQuestions = regularQuestions.filter((q) => q.difficulty === "hard");

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {/* Header */}
        <div className="text-center space-y-1">
          <h1 className="text-2xl font-extrabold tracking-tight">
            🏥 Super Hospitalist Maker
          </h1>
          <p className="text-sm text-muted-foreground">
            ホスピタリスト × 集中治療 × 感染症 × 臨床検査 × 病院経営
          </p>
          <div className="flex justify-center gap-3 pt-1 flex-wrap">
            {state.streak > 0 && (
              <Badge variant="outline" className="flex items-center gap-1 text-orange-600 border-orange-300">
                <Flame className="w-3 h-3" />
                {state.streak}日連続
              </Badge>
            )}
            <Badge variant="outline" className="flex items-center gap-1 text-blue-600 border-blue-300">
              <Trophy className="w-3 h-3" />
              {answeredIds.size} / {regularQuestions.length} 問回答済み
            </Badge>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-3">
          <Button size="lg" className="h-16 flex-col gap-1" onClick={() => startQuiz(regularQuestions, "全カテゴリ ランダム")}>
            <Shuffle className="w-5 h-5" />
            <span className="text-sm">ランダム出題</span>
          </Button>
          <Button
            size="lg"
            variant={undigestedSet.size === 0 ? "outline" : "destructive"}
            className="h-16 flex-col gap-1"
            onClick={() => startQuiz(regularQuestions.filter((q) => undigestedSet.has(q.id)), "消化不良問題")}
            disabled={undigestedSet.size === 0}
          >
            <RotateCcw className="w-5 h-5" />
            <span className="text-sm">消化不良 ({undigestedSet.size}問)</span>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="h-16 flex-col gap-1"
            onClick={() => startQuiz(unanswered, "未回答問題")}
            disabled={unanswered.length === 0}
          >
            <BookOpen className="w-5 h-5" />
            <span className="text-sm">未回答({unanswered.length}問)</span>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="h-16 flex-col gap-1"
            onClick={() => startQuiz(hardQuestions, "発展問題")}
          >
            <Zap className="w-5 h-5" />
            <span className="text-sm">発展問題({hardQuestions.length}問)</span>
          </Button>
        </div>

        <Separator />

        {/* Category Cards */}
        <div>
          <h2 className="text-xs font-bold mb-3 text-muted-foreground uppercase tracking-wide">
            カテゴリ別に挑戦
          </h2>
          <div className="space-y-3">
            {CATEGORIES.map((cat) => (
              <CategoryCard
                key={cat}
                category={cat}
                total={statsByCategory[cat].total}
                answered={statsByCategory[cat].answered}
                undigested={statsByCategory[cat].undigested}
                onClick={() =>
                  startQuiz(regularQuestions.filter((q) => q.category === cat), CATEGORY_LABELS[cat])
                }
              />
            ))}
          </div>
        </div>

        {/* Undigested Heatmap */}
        <UndigestedHeatmap
          undigestedByCategory={undigestedByCategory}
          totalByCategory={totalByCategory}
          onCategoryClick={(cat) =>
            startQuiz(
              regularQuestions.filter((q) => q.category === cat && undigestedSet.has(q.id)),
              `消化不良：${CATEGORY_LABELS[cat]}`
            )
          }
        />

        {/* Case Learning */}
        {availableCases.length > 0 && (
          <>
            <Separator />
            <div>
              <h2 className="text-xs font-bold mb-1 text-muted-foreground uppercase tracking-wide flex items-center gap-1">
                <BookMarked className="w-3 h-3" />
                ケース学習 — 症例で判断を磨く
              </h2>
              <p className="text-xs text-muted-foreground mb-3">
                臨床判断の分岐を体験。正しい選択でハッピーエンドへ。
              </p>
              <div className="space-y-2">
                {availableCases.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => startCase(c.id)}
                    className="w-full text-left p-4 rounded-xl border-2 border-gray-200 hover:border-purple-400 hover:bg-purple-50 dark:border-gray-700 dark:hover:bg-purple-950 dark:hover:border-purple-700 transition-all"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <Badge className="bg-purple-600 text-white text-[10px] px-1.5 py-0.5">
                        ケース学習
                      </Badge>
                      <span className="text-xs text-muted-foreground">{c.steps} 分岐点</span>
                    </div>
                    <p className="font-semibold text-sm leading-snug">{c.title}</p>
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

        <p className="text-center text-xs text-muted-foreground pb-4">
          問題は随時追加予定 · 医書.jp All Access 連携
        </p>
      </div>
    </div>
  );
}
