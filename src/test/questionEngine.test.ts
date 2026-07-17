import { describe, expect, it } from "vitest";
import {
  buildQuestionQueue,
  createSession,
  filterQuestions,
  targetDepthForProgress
} from "../services/questionEngine";
import type { Question } from "../types/question";
import type { ActivitySettings } from "../types/session";

const questions: Question[] = [
  {
    id: "a",
    text: "轻问题",
    followUps: [],
    depth: 1,
    relationships: ["friends", "mixed"],
    groupSizes: ["3-4"],
    durationFit: ["30"],
    tags: [],
    safetyLevel: "low"
  },
  {
    id: "b",
    text: "中问题",
    followUps: [],
    depth: 2,
    relationships: ["friends"],
    groupSizes: ["3-4"],
    durationFit: ["30"],
    tags: [],
    safetyLevel: "medium"
  },
  {
    id: "c",
    text: "深问题",
    followUps: [],
    depth: 3,
    relationships: ["friends"],
    groupSizes: ["3-4"],
    durationFit: ["30"],
    tags: [],
    safetyLevel: "high"
  },
  {
    id: "d",
    text: "团队问题",
    followUps: [],
    depth: 1,
    relationships: ["team"],
    groupSizes: ["5-8"],
    durationFit: ["60"],
    tags: [],
    safetyLevel: "low"
  }
];

const settings: ActivitySettings = {
  groupSize: "3-4",
  relationship: "friends",
  maxDepth: 2,
  duration: "30"
};

describe("questionEngine", () => {
  it("filters questions by relationship, group size, duration and max depth", () => {
    const result = filterQuestions(questions, settings);
    expect(result.map((item) => item.id)).toEqual(["a", "b"]);
  });

  it("does not exceed selected max depth", () => {
    const queue = buildQuestionQueue(questions, settings);
    expect(queue).not.toContain("c");
  });

  it("avoids duplicate question ids in one queue", () => {
    const queue = buildQuestionQueue([...questions, questions[0]], settings);
    expect(new Set(queue).size).toBe(queue.length);
  });

  it("raises target depth gradually", () => {
    expect(targetDepthForProgress(0, 10, 3)).toBe(1);
    expect(targetDepthForProgress(4, 10, 3)).toBe(2);
    expect(targetDepthForProgress(9, 10, 3)).toBe(3);
  });

  it("creates a session without saving answers", () => {
    const session = createSession(questions, settings);
    expect(session.questionQueue.length).toBeGreaterThan(0);
    expect("answers" in session).toBe(false);
  });
});
