import type { DepthLevel, DurationOption, GroupSize, Relationship } from "./question";

export interface ActivitySettings {
  groupSize: GroupSize;
  relationship: Relationship;
  maxDepth: DepthLevel;
  duration: DurationOption;
}

export interface ActivitySession {
  id: string;
  settings: ActivitySettings;
  questionQueue: string[];
  currentIndex: number;
  skippedQuestionIds: string[];
  shownQuestionIds: string[];
  startedAt: number;
  updatedAt: number;
  isEnded: boolean;
}

export const defaultSettings: ActivitySettings = {
  groupSize: "3-4",
  relationship: "friends",
  maxDepth: 2,
  duration: "30"
};
