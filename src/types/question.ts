export type GroupSize = "2" | "3-4" | "5-8" | "9+";

export type Relationship = "new_friends" | "friends" | "team" | "close" | "mixed";

export type DepthLevel = 1 | 2 | 3;

export type DurationOption = "15" | "30" | "60" | "open";

export type SafetyLevel = "low" | "medium" | "high";

export interface Question {
  id: string;
  text: string;
  followUps: string[];
  depth: DepthLevel;
  relationships: Relationship[];
  groupSizes: GroupSize[];
  durationFit: DurationOption[];
  tags: string[];
  safetyLevel: SafetyLevel;
  safetyTip?: string;
}

export interface QuestionResultEmpty {
  status: "empty";
  suggestions: string[];
}

export interface QuestionResultReady {
  status: "ready";
  question: Question;
}

export type QuestionResult = QuestionResultReady | QuestionResultEmpty;
