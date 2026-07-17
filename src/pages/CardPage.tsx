import { useMemo, useState } from "react";
import { BrandHeader } from "../components/BrandHeader";
import { EmptyState } from "../components/EmptyState";
import { QuestionCard } from "../components/QuestionCard";
import {
  emptyQuestionResult,
  getCurrentQuestion,
  moveNext,
  movePrevious,
  skipCurrent
} from "../services/questionEngine";
import type { Question } from "../types/question";
import type { ActivitySession } from "../types/session";

interface CardPageProps {
  favorites: string[];
  onAdjust: () => void;
  onBackHome: () => void;
  onEnd: () => void;
  onToggleFavorite: (questionId: string) => void;
  questions: Question[];
  session: ActivitySession | null;
  updateSession: (session: ActivitySession) => void;
}

export function CardPage({
  favorites,
  onAdjust,
  onBackHome,
  onEnd,
  onToggleFavorite,
  questions,
  session,
  updateSession
}: CardPageProps) {
  const [showFollowUps, setShowFollowUps] = useState(false);
  const result = useMemo(
    () => (session ? getCurrentQuestion(session, questions) : emptyQuestionResult()),
    [questions, session]
  );

  if (!session || session.questionQueue.length === 0) {
    return (
      <main className="app-shell">
        <BrandHeader title="问题卡" onBack={onBackHome} />
        <EmptyState
          title="这组条件下暂时没有合适的问题"
          description="可以降低深度、放宽参与者关系，或调整活动时长后再试。"
          actionLabel="调整设置"
          onAction={onAdjust}
        />
      </main>
    );
  }

  if (result.status === "empty") {
    return (
      <main className="app-shell">
        <BrandHeader title="问题卡" onBack={onBackHome} />
        <section className="empty-state">
          <h2>没有找到这张问题卡</h2>
          <ul>
            {result.suggestions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <button className="primary-button" type="button" onClick={onAdjust}>
            调整设置
          </button>
        </section>
      </main>
    );
  }

  const { question } = result;
  const isFavorite = favorites.includes(question.id);
  const isFirst = session.currentIndex === 0;
  const isLast = session.currentIndex >= session.questionQueue.length - 1;

  function commit(nextSession: ActivitySession) {
    setShowFollowUps(false);
    updateSession(nextSession);
  }

  return (
    <main className="app-shell card-page">
      <BrandHeader title={`第 ${session.currentIndex + 1} 题`} onBack={onBackHome} />
      <div className="progress-line">
        <span>{session.currentIndex + 1}</span>
        <div>
          <i style={{ width: `${((session.currentIndex + 1) / session.questionQueue.length) * 100}%` }} />
        </div>
        <span>{session.questionQueue.length}</span>
      </div>
      <QuestionCard
        isFavorite={isFavorite}
        onToggleFavorite={() => onToggleFavorite(question.id)}
        onToggleFollowUps={() => setShowFollowUps((value) => !value)}
        question={question}
        showFollowUps={showFollowUps}
      />
      <div className="card-controls">
        <div className="split-actions">
          <button className="secondary-button" type="button" onClick={() => commit(movePrevious(session))} disabled={isFirst}>
            上一题
          </button>
          <button className="primary-button" type="button" onClick={() => commit(moveNext(session))} disabled={isLast}>
            下一题
          </button>
        </div>
        <div className="split-actions">
          <button className="secondary-button" type="button" onClick={() => commit(skipCurrent(session))} disabled={isLast}>
            跳过
          </button>
          <button className="secondary-button end-button" type="button" onClick={onEnd}>
            结束活动
          </button>
        </div>
        {isLast ? <p className="end-note">已经到本局最后一题。可以结束活动，或返回上一题继续聊。</p> : null}
      </div>
    </main>
  );
}
