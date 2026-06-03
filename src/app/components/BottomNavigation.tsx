import type { ReactNode } from 'react';

export type AppSection =
  | 'home'
  | 'operations'
  | 'analytics'
  | 'reserve'
  | 'settings';

type NavigationItem = {
  label: string;
  icon: ReactNode;
  section: AppSection;
};

type BottomNavigationProps = {
  activeSection: AppSection;
  ariaLabel: string;
  labels: Record<AppSection, string>;
  onSelectSection: (section: AppSection) => void;
};

function NavigationIcon({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export function BottomNavigation({
  activeSection,
  ariaLabel,
  labels,
  onSelectSection,
}: BottomNavigationProps) {
  const navigationItems: NavigationItem[] = [
    {
      label: labels.home,
      section: 'home',
      icon: (
        <NavigationIcon>
          <rect x="4.5" y="4.5" width="6.5" height="6.5" rx="1.5" />
          <rect x="13" y="4.5" width="6.5" height="10.5" rx="1.5" />
          <rect x="4.5" y="13" width="6.5" height="6.5" rx="1.5" />
          <rect x="13" y="17" width="6.5" height="2.5" rx="1.25" />
        </NavigationIcon>
      ),
    },
    {
      label: labels.operations,
      section: 'operations',
      icon: (
        <NavigationIcon>
          <path d="M6 7.5h12" />
          <path d="M6 12h12" />
          <path d="M6 16.5h12" />
        </NavigationIcon>
      ),
    },
    {
      label: labels.analytics,
      section: 'analytics',
      icon: (
        <NavigationIcon>
          <path d="M5 18.5h14" />
          <path d="M8 15V10.5" />
          <path d="M12 15V7.5" />
          <path d="M16 15v-3" />
        </NavigationIcon>
      ),
    },
    {
      label: labels.reserve,
      section: 'reserve',
      icon: (
        <NavigationIcon>
          <path d="M12 4.5 18 8v8L12 19.5 6 16V8l6-3.5Z" />
          <path d="M12 4.5V12" />
          <path d="m18 8-6 4-6-4" />
        </NavigationIcon>
      ),
    },
    {
      label: labels.settings,
      section: 'settings',
      icon: (
        <NavigationIcon>
          <path d="M5 7.5h14" />
          <path d="M5 12h14" />
          <path d="M5 16.5h14" />
          <circle cx="9" cy="7.5" r="1.8" fill="currentColor" stroke="none" />
          <circle cx="15.5" cy="12" r="1.8" fill="currentColor" stroke="none" />
          <circle cx="11" cy="16.5" r="1.8" fill="currentColor" stroke="none" />
        </NavigationIcon>
      ),
    },
  ];

  return (
    <nav className="bottom-navigation" aria-label={ariaLabel}>
      {navigationItems.map((item) => (
        <button
          className={`bottom-navigation__item${
            item.section === activeSection ? ' bottom-navigation__item--active' : ''
          }`}
          type="button"
          key={item.section}
          onClick={() => onSelectSection(item.section)}
        >
          <span className="bottom-navigation__icon">{item.icon}</span>
          <span className="bottom-navigation__label">{item.label}</span>
        </button>
      ))}
    </nav>
  );
}
