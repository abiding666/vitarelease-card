import type { ActivitySession, ActivitySettings } from "../types/session";
import type { DepthLevel, Question, QuestionResult } from "../types/question";

const EMPTY_SUGGESTIONS = [
  "降低对话深度，先从更轻松的问题开始。",
  "放宽参与者关系，选择“混合关系”再试。",
  "调整活动时长，短时长会优先推荐更轻的问题。",
  "如果现场刚开始，可以选择更少限制的人数范围。"
];

export function validateQuestions(questions: Question[]): Question[] {
  const seen = new Set<string>();
  return questions.filter((question) => {
    if (!question.id || seen.has(question.id)) return false;
    if (!question.text.trim()) return false;
    if (![1, 2, 3].includes(question.depth)) return false;
    seen.add(question.id);
    return true;
  });
}

export function filterQuestions(questions: Question[], settings: ActivitySettings): Question[] {
  return validateQuestions(questions).filter((question) => {
    const relationshipMatches =
      question.relationships.includes(settings.relationship) ||
      (settings.relationship === "mixed" && question.relationships.includes("mixed"));
    return (
      relationshipMatches &&
      question.groupSizes.includes(settings.groupSize) &&
      question.durationFit.includes(settings.duration) &&
      question.depth <= settings.maxDepth
    );
  });
}

export function targetDepthForProgress(index: number, total: number, maxDepth: DepthLevel): DepthLevel {
  if (maxDepth === 1) return 1;
  const progress = total <= 1 ? 1 : index / Math.max(total - 1, 1);
  if (progress < 0.3) return 1;
  if (progress < 0.7) return Math.min(2, maxDepth) as DepthLevel;
  return maxDepth;
}

export function estimateQuestionCount(duration: ActivitySettings["duration"]): number {
  if (duration === "15") return 5;
  if (duration === "30") return 9;
  if (duration === "60") return 16;
  return 12;
}

export function buildQuestionQueue(questions: Question[], settings: ActivitySettings): string[] {
  const pool = filterQuestions(questions, settings);
  const total = Math.min(pool.length, estimateQuestionCount(settings.duration));
  const used = new Set<string>();
  const queue: string[] = [];

  for (let index = 0; index < total; index += 1) {
    const targetDepth = targetDepthForProgress(index, total, settings.maxDepth);
    const exact = pool.find((question) => question.depth === targetDepth && !used.has(question.id));
    const fallback = pool.find((question) => question.depth <= targetDepth && !used.has(question.id));
    const next = exact ?? fallback;
    if (!next) break;
    used.add(next.id);
    queue.push(next.id);
  }

  return queue;
}

export function createSession(questions: Question[], settings: ActivitySettings): ActivitySession {
  const now = Date.now();
  const questionQueue = buildQuestionQueue(questions, settings);
  return {
    id: `session_${now}`,
    settings,
    questionQueue,
    currentIndex: 0,
    skippedQuestionIds: [],
    shownQuestionIds: questionQueue.slice(0, 1),
    startedAt: now,
    updatedAt: now,
    isEnded: false
  };
}

export function getCurrentQuestion(session: ActivitySession, questions: Question[]): QuestionResult {
  const id = session.questionQueue[session.currentIndex];
  const question = questions.find((item) => item.id === id);
  if (!question) {
    return { status: "empty", suggestions: EMPTY_SUGGESTIONS };
  }
  return { status: "ready", question };
}

export function moveNext(session: ActivitySession): ActivitySession {
  const nextIndex = Math.min(session.currentIndex + 1, Math.max(session.questionQueue.length - 1, 0));
  const nextId = session.questionQueue[nextIndex];
  return {
    ...session,
    currentIndex: nextIndex,
    shownQuestionIds: nextId
      ? Array.from(new Set([...session.shownQuestionIds, nextId]))
      : session.shownQuestionIds,
    updatedAt: Date.now()
  };
}

export function movePrevious(session: ActivitySession): ActivitySession {
  return {
    ...session,
    currentIndex: Math.max(session.currentIndex - 1, 0),
    updatedAt: Date.now()
  };
}

export function skipCurrent(session: ActivitySession): ActivitySession {
  const currentId = session.questionQueue[session.currentIndex];
  const skippedQuestionIds = currentId
    ? Array.from(new Set([...session.skippedQuestionIds, currentId]))
    : session.skippedQuestionIds;
  return moveNext({ ...session, skippedQuestionIds });
}

export function emptyQuestionResult(): QuestionResult {
  return { status: "empty", suggestions: EMPTY_SUGGESTIONS };
}
