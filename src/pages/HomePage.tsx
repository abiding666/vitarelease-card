import { BrandHeader } from "../components/BrandHeader";

interface HomePageProps {
  hasActiveSession: boolean;
  onContinue: () => void;
  onFavorites: () => void;
  onRules: () => void;
  onStart: () => void;
}

export function HomePage({ hasActiveSession, onContinue, onFavorites, onRules, onStart }: HomePageProps) {
  return (
    <main className="app-shell home-page">
      <BrandHeader />
      <section className="hero">
        <img src="/icons/icon-192.png" alt="" className="hero-logo" />
        <p className="eyebrow">线下对话卡工具</p>
        <h1>让朋友局和团队活动自然聊深一点。</h1>
        <p className="hero-copy">
          选择人数、关系、深度和时长，VITA松绑卡会从本地问题库里推荐一组适合现场的问题。
        </p>
      </section>
      <section className="home-actions">
        {hasActiveSession ? (
          <button className="primary-button" type="button" onClick={onContinue}>
            继续上一局
          </button>
        ) : null}
        <button className="primary-button" type="button" onClick={onStart}>
          开始一局
        </button>
        <div className="split-actions">
          <button className="secondary-button" type="button" onClick={onFavorites}>
            收藏
          </button>
          <button className="secondary-button" type="button" onClick={onRules}>
            使用规则
          </button>
        </div>
      </section>
    </main>
  );
}
