export type TrackId = "etablera" | "driva" | "testa";

export interface Question {
  id: string;
  text: string;
  placeholder: string;
}

export interface Step {
  id: string;
  title: string;
  intro: string;
  why: string;
  questions: Question[];
  checklist: string[];
  doneWhen: string;
  tips?: string[];
}

export interface TrackMeta {
  id: TrackId;
  letter: "A" | "B" | "C";
  name: string;
  shortName: string;
  color: string;
  light: string;
  border: string;
  description: string;
  outputs: string[];
  stepCount: number;
  estimate: string;
}

export interface Track {
  meta: TrackMeta;
  steps: Step[];
}

export type AiButtonType = "formulera" | "granska" | "nastasteg";

export type AnswersState = Record<string, Record<string, string>>;
export type ChecksState = Record<string, Record<number, boolean>>;
export type DoneState = Record<string, boolean>;
