import { BrandHeader } from "../components/BrandHeader";

export function RulesPage({ onBack }: { onBack: () => void }) {
  return (
    <main className="app-shell">
      <BrandHeader title="使用规则" onBack={onBack} />
      <section className="page-intro">
        <h1>让问题服务于关系，而不是逼迫关系。</h1>
        <p>这些规则适合在开始前读给大家听，也可以作为主持人的现场提醒。</p>
      </section>
      <section className="rules-list">
        <Rule title="任何人都可以跳过" text="跳过不需要解释。高深度问题尤其应该保留退路。" />
        <Rule title="不追问不想回答的部分" text="追问只在对方愿意继续时发生，不把好奇心放在对方边界之上。" />
        <Rule title="不评价、不纠正、不替别人总结" text="先听见对方的表达，再决定是否回应。" />
        <Rule title="不保存回答" text="VITA松绑卡只保存设置、收藏和本局进度，不记录任何人的回答。" />
        <Rule title="不是心理测试或咨询" text="它只是线下交流工具，不提供诊断、治疗或心理建议。" />
      </section>
    </main>
  );
}

function Rule({ text, title }: { text: string; title: string }) {
  return (
    <article className="rule-card">
      <h2>{title}</h2>
      <p>{text}</p>
    </article>
  );
}
