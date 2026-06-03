type AppPeriodSwitcherProps = {
  currentLabel: string;
  nextLabel: string;
  previousLabel: string;
  title: string;
  onNext: () => void;
  onPrevious: () => void;
};

export function AppPeriodSwitcher({
  currentLabel,
  nextLabel,
  previousLabel,
  title,
  onNext,
  onPrevious,
}: AppPeriodSwitcherProps) {
  return (
    <section className="period-switcher" aria-label={title}>
      <div className="period-switcher__copy">
        <p className="period-switcher__label">{title}</p>
        <strong className="period-switcher__value">{currentLabel}</strong>
      </div>

      <div className="period-switcher__actions">
        <button
          className="period-switcher__button"
          type="button"
          aria-label={previousLabel}
          onClick={onPrevious}
        >
          ‹
        </button>

        <button
          className="period-switcher__button"
          type="button"
          aria-label={nextLabel}
          onClick={onNext}
        >
          ›
        </button>
      </div>
    </section>
  );
}
