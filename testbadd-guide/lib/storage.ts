"use client";

import { useCallback, useEffect, useState } from "react";
import type { AnswersState, ChecksState, DoneState, TrackId } from "./types";

function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // localStorage otillgänglig – svaren sparas endast i minnet denna session
  }
}

export function answersKey(track: TrackId) {
  return `tbg_${track}_answers`;
}
export function checksKey(track: TrackId) {
  return `tbg_${track}_checks`;
}
export function doneKey(track: TrackId) {
  return `tbg_${track}_done`;
}

export function useAnswers(track: TrackId) {
  const key = answersKey(track);
  const [answers, setAnswers] = useState<AnswersState>({});

  useEffect(() => {
    setAnswers(readStorage<AnswersState>(key, {}));
  }, [key]);

  const setAnswer = useCallback(
    (stepId: string, questionId: string, value: string) => {
      setAnswers((prev) => {
        const next: AnswersState = {
          ...prev,
          [stepId]: { ...prev[stepId], [questionId]: value },
        };
        writeStorage(key, next);
        return next;
      });
    },
    [key]
  );

  return { answers, setAnswer };
}

export function useChecks(track: TrackId) {
  const key = checksKey(track);
  const [checks, setChecks] = useState<ChecksState>({});

  useEffect(() => {
    setChecks(readStorage<ChecksState>(key, {}));
  }, [key]);

  const toggleCheck = useCallback(
    (stepId: string, index: number) => {
      setChecks((prev) => {
        const stepChecks = { ...prev[stepId] };
        stepChecks[index] = !stepChecks[index];
        const next: ChecksState = { ...prev, [stepId]: stepChecks };
        writeStorage(key, next);
        return next;
      });
    },
    [key]
  );

  return { checks, toggleCheck };
}

export function useDoneSteps(track: TrackId) {
  const key = doneKey(track);
  const [done, setDone] = useState<DoneState>({});

  useEffect(() => {
    setDone(readStorage<DoneState>(key, {}));
  }, [key]);

  const setStepDone = useCallback(
    (stepId: string, value: boolean) => {
      setDone((prev) => {
        const next: DoneState = { ...prev, [stepId]: value };
        writeStorage(key, next);
        return next;
      });
    },
    [key]
  );

  return { done, setStepDone };
}
