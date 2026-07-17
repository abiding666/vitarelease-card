import type { Question } from "../types/question";

interface QuestionCardProps {
  question: Question;
  isFavorite: boolean;
  showFollowUps: boolean;
  onToggleFavorite: () => void;
  onToggleFollowUps: () => void;
}

const depthLabels = {
  1: "轻松破冰",
  2: "自然了解",
  3: "深入一点"
};

const safetyLabels = {
  low: "轻松",
  medium: "留意边界",
  high: "可跳过"
};

export function QuestionCard({
  isFavorite,
  onToggleFavorite,
  onToggleFollowUps,
  question,
  showFollowUps
}: QuestionCardProps) {
  return (
    <article className="question-card">
      <div className="tag-row">
        <span>{depthLabels[question.depth]}</span>
        <span>{safetyLabels[question.safetyLevel]}</span>
        {question.tags.slice(0, 2).map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
      <h1>{question.text}</h1>
      <div className="card-actions-inline">
        <button className="secondary-button compact" type="button" onClick={onToggleFollowUps}>
          {showFollowUps ? "收起追问" : "查看追问"}
        </button>
        <button
          className={`secondary-button compact ${isFavorite ? "is-favorite" : ""}`}
          type="button"
          onClick={onToggleFavorite}
        >
          {isFavorite ? "已收藏" : "收藏"}
        </button>
      </div>
      {showFollowUps ? (
        <div className="follow-ups">
          <div className="follow-title">可以继续问</div>
          {question.followUps.length > 0 ? (
            <ul>
              {question.followUps.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : (
            <p>这一题适合停留，不一定需要追问。</p>
          )}
        </div>
      ) : null}
      <p className="safety-tip">
        {question.safetyTip ?? "任何人都可以选择跳过。先照顾自己的边界，再继续对话。"}
      </p>
    </article>
  );
}
