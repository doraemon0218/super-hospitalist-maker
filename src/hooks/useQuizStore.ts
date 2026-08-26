"use client";

import { useState, useEffect, useCallback } from "react";
import type { StoredUserState, UserAnswerRecord } from "@/lib/types";

const STORAGE_KEY = "super_hospitalist_state";

const defaultState: StoredUserState = {
  answers: {},
  undigested: [],
  lastStudied: null,
  streak: 0,
};

function load(): StoredUserState {
  if (typeof window === "undefined") return defaultState;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    return { ...defaultState, ...JSON.parse(raw) };
  } catch {
    return defaultState;
  }
}

function save(state: StoredUserState) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function useQuizStore() {
  const [state, setState] = useState<StoredUserState>(defaultState);

  useEffect(() => {
    setState(load());
  }, []);

  const persist = useCallback((next: StoredUserState) => {
    setState(next);
    save(next);
  }, []);

  const recordAnswer = useCallback(
    (record: UserAnswerRecord) => {
      const current = load();
      const prev = current.answers[record.questionId] ?? [];
      const answers = { ...current.answers, [record.questionId]: [...prev, record] };

      let undigested = [...current.undigested];
      if (record.markedUndigested || !record.correct) {
        if (!undigested.includes(record.questionId)) {
          undigested.push(record.questionId);
        }
      } else if (record.correct && !record.markedUndigested) {
        undigested = undigested.filter((id) => id !== record.questionId);
      }

      const today = new Date().toISOString().split("T")[0];
      const streak =
        current.lastStudied === today
          ? current.streak
          : current.lastStudied === getPrevDay(today)
          ? current.streak + 1
          : 1;

      persist({ answers, undigested, lastStudied: today, streak });
    },
    [persist]
  );

  const markUndigested = useCallback(
    (questionId: string) => {
      const current = load();
      const undigested = current.undigested.includes(questionId)
        ? current.undigested
        : [...current.undigested, questionId];
      persist({ ...current, undigested });
    },
    [persist]
  );

  const clearUndigested = useCallback(
    (questionId: string) => {
      const current = load();
      persist({ ...current, undigested: current.undigested.filter((id) => id !== questionId) });
    },
    [persist]
  );

  const resetAll = useCallback(() => {
    persist(defaultState);
  }, [persist]);

  return { state, recordAnswer, markUndigested, clearUndigested, resetAll };
}

function getPrevDay(dateStr: string) {
  const d = new Date(dateStr);
  d.setDate(d.getDate() - 1);
  return d.toISOString().split("T")[0];
}
