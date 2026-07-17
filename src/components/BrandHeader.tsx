interface BrandHeaderProps {
  title?: string;
  onBack?: () => void;
}

export function BrandHeader({ title, onBack }: BrandHeaderProps) {
  return (
    <header className="brand-header">
      <div className="brand-mark-wrap">
        <img src="/icons/icon-192.png" alt="VITA松绑卡" className="brand-mark" />
        <div>
          <div className="brand-name">VITA松绑卡</div>
          {title ? <div className="brand-section">{title}</div> : null}
        </div>
      </div>
      {onBack ? (
        <button className="text-button" type="button" onClick={onBack}>
          返回
        </button>
      ) : null}
    </header>
  );
}
