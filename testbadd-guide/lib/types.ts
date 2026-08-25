export type TrackId = "etablera" | "driva" | "testa";

export interface Question {
  id: string;
  text: string;
  placeholder: string;
}

export interface MeasurementArea {
  id: string;
  title: string;
  description: string;
  points: string[];
}

export const ASSESSMENT_QUESTION_ID = "__assessment";

export interface Step {
  id: string;
  title: string;
  intro: string;
  why: string;
  questions: Question[];
  checklist: string[];
  /**
   * Strukturerade mätområden (rubrik + beskrivning + konkreta mätpunkter).
   * När satt ersätter dessa `checklist` i UI:t — mätpunkterna slås ihop
   * till en platt, indexerad lista för avbockning/lagring.
   */
  measurementAreas?: MeasurementArea[];
  /**
   * Fråga för en egen kvalitativ bedömning som visas när hela
   * frågebatteriet (dialogfrågor + mätpunkter) är besvarat.
   */
  assessmentPrompt?: string;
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
