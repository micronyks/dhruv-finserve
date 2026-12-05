export function Legal({ title, label, children }: { title: string; label: string; children: React.ReactNode }) {
  return <main><section className="section legal-page"><article className="wrap content-reading"><span className="eyebrow">{label}</span><h1 className="legal-title">{title}</h1><div className="prose">{children}</div></article></section></main>;
}
