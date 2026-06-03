type AppHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
  profileLabel: string;
};

export function AppHeader({
  eyebrow,
  title,
  description,
  profileLabel,
}: AppHeaderProps) {
  return (
    <header className="app-header">
      <div className="app-header__content">
        <div className="app-header__badge">
          <span className="app-header__badge-dot" aria-hidden="true" />
          <span>Finanzen 1.2</span>
        </div>

        <div className="app-header__copy">
          <p className="app-header__eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="app-header__description">{description}</p>
        </div>
      </div>

      <button className="profile-button" type="button" aria-label={profileLabel}>
        <span className="profile-button__status" aria-hidden="true" />
        <span className="profile-button__label">F</span>
      </button>
    </header>
  );
}
