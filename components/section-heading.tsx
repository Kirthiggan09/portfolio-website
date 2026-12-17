type Props = { index: string; label: string; title: string; id?: string; children?: React.ReactNode };

export function SectionHeading({ index, label, title, children }: Props) {
  return (
    <header className="section-head">
      <p className="eyebrow">
        <span className="eyebrow-index">{index}</span>
        {label}
      </p>
      <h2 className="section-title">{title}</h2>
      {children ? <p className="lead">{children}</p> : null}
    </header>
  );
}
