import { BrandHeader } from "../components/BrandHeader";
import { EmptyState } from "../components/EmptyState";
import type { Question } from "../types/question";

interface FavoritesPageProps {
  favorites: Question[];
  onBack: () => void;
  onRemove: (id: string) => void;
}

export function FavoritesPage({ favorites, onBack, onRemove }: FavoritesPageProps) {
  return (
    <main className="app-shell">
      <BrandHeader title="收藏" onBack={onBack} />
      <section className="page-intro">
        <h1>适合下次再聊的问题。</h1>
        <p>收藏只保存在本机浏览器里，不会同步到任何服务器。</p>
      </section>
      {favorites.length === 0 ? (
        <EmptyState
          title="还没有收藏的问题"
          description="遇到适合下次再聊的题，可以在问题卡里收藏。"
          actionLabel="返回首页"
          onAction={onBack}
        />
      ) : (
        <div className="favorite-list">
          {favorites.map((question) => (
            <article className="favorite-item" key={question.id}>
              <div className="tag-row">
                <span>深度 {question.depth}</span>
                {question.tags.slice(0, 2).map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <p>{question.text}</p>
              <button className="secondary-button compact" type="button" onClick={() => onRemove(question.id)}>
                取消收藏
              </button>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
