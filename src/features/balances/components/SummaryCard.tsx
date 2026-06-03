type SummaryCardProps = {
  title: string
  value: string
  helperText: string
  tone?: 'primary' | 'reserve' | 'income' | 'expense'
}

export function SummaryCard({
  title,
  value,
  helperText,
  tone = 'primary',
}: SummaryCardProps) {
  return (
    <article className={`summary-card summary-card--${tone}`}>
      <p className="summary-card__title">{title}</p>
      <strong className="summary-card__value">{value}</strong>
      <span className="summary-card__helper">{helperText}</span>
    </article>
  )
}
