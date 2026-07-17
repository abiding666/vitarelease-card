import { useState } from "react";
import { BrandHeader } from "../components/BrandHeader";
import type { DepthLevel, DurationOption, GroupSize, Relationship } from "../types/question";
import type { ActivitySettings } from "../types/session";

interface SetupPageProps {
  initialSettings: ActivitySettings;
  onBack: () => void;
  onStart: (settings: ActivitySettings) => void;
}

const groupSizes: Array<{ value: GroupSize; label: string }> = [
  { value: "2", label: "2人" },
  { value: "3-4", label: "3-4人" },
  { value: "5-8", label: "5-8人" },
  { value: "9+", label: "9人以上" }
];

const relationships: Array<{ value: Relationship; label: string }> = [
  { value: "new_friends", label: "新朋友" },
  { value: "friends", label: "朋友/熟人" },
  { value: "team", label: "同事/团队" },
  { value: "close", label: "亲密关系" },
  { value: "mixed", label: "混合关系" }
];

const depths: Array<{ value: DepthLevel; label: string; hint: string }> = [
  { value: 1, label: "轻松破冰", hint: "适合刚开始" },
  { value: 2, label: "自然了解", hint: "有一点停留" },
  { value: 3, label: "深入一点", hint: "允许随时跳过" }
];

const durations: Array<{ value: DurationOption; label: string }> = [
  { value: "15", label: "15分钟" },
  { value: "30", label: "30分钟" },
  { value: "60", label: "60分钟" },
  { value: "open", label: "自由" }
];

export function SetupPage({ initialSettings, onBack, onStart }: SetupPageProps) {
  const [settings, setSettings] = useState<ActivitySettings>(initialSettings);

  return (
    <main className="app-shell">
      <BrandHeader title="活动设置" onBack={onBack} />
      <section className="page-intro">
        <h1>先让问题适合这场关系。</h1>
        <p>这些设置只保存在你的浏览器里，不会上传，也不会记录任何人的回答。</p>
      </section>
      <SettingGroup title="参与人数">
        {groupSizes.map((item) => (
          <ChoiceButton
            key={item.value}
            active={settings.groupSize === item.value}
            label={item.label}
            onClick={() => setSettings({ ...settings, groupSize: item.value })}
          />
        ))}
      </SettingGroup>
      <SettingGroup title="参与者关系">
        {relationships.map((item) => (
          <ChoiceButton
            key={item.value}
            active={settings.relationship === item.value}
            label={item.label}
            onClick={() => setSettings({ ...settings, relationship: item.value })}
          />
        ))}
      </SettingGroup>
      <SettingGroup title="对话深度">
        {depths.map((item) => (
          <ChoiceButton
            key={item.value}
            active={settings.maxDepth === item.value}
            label={item.label}
            subLabel={item.hint}
            onClick={() => setSettings({ ...settings, maxDepth: item.value })}
          />
        ))}
      </SettingGroup>
      <SettingGroup title="预计活动时长">
        {durations.map((item) => (
          <ChoiceButton
            key={item.value}
            active={settings.duration === item.value}
            label={item.label}
            onClick={() => setSettings({ ...settings, duration: item.value })}
          />
        ))}
      </SettingGroup>
      <div className="bottom-bar">
        <button className="primary-button" type="button" onClick={() => onStart(settings)}>
          开始抽题
        </button>
      </div>
    </main>
  );
}

function SettingGroup({ children, title }: { children: React.ReactNode; title: string }) {
  return (
    <section className="setting-group">
      <h2>{title}</h2>
      <div className="choice-grid">{children}</div>
    </section>
  );
}

function ChoiceButton({
  active,
  label,
  onClick,
  subLabel
}: {
  active: boolean;
  label: string;
  onClick: () => void;
  subLabel?: string;
}) {
  return (
    <button className={`choice-button ${active ? "active" : ""}`} type="button" onClick={onClick}>
      <span>{label}</span>
      {subLabel ? <small>{subLabel}</small> : null}
    </button>
  );
}
