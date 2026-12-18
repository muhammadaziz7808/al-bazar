export type ThemeMode = 'light' | 'dark';

export const THEME_CONFIG = {
  defaultLanguage: 'uz_lat' as const,
  defaultTheme: 'light' as ThemeMode,
  showOnboardingOnce: true,
  moveLanguageToSettingsAfterOnboarding: true,
  allowedModes: ['light', 'dark'] as const,
  removeSolarMode: true,
};

export const UI_ACCENTS = {
  notificationBadgeColor: '#ef4444',
  infoQuestionMarkColor: '#f97316',
  bookmarkActiveColor: '#eab308',
  infoSymbol: '?',
  searchViewLabels: {
    compact: 'Ixcham',
    medium: 'Standart',
    full: 'Batafsil',
  },
  openCatalogVisibleLimit: 2,
  leadersTickerDirection: 'vertical-one-by-one' as const,
  ad24x7OpenForAllRoles: true,
};

export const SWIPE_RULES = {
  accountTabs: ['prices', 'works', 'address', 'warranty'] as const,
  accountLoopOnEdges: true,
  accountManualButtonsDisabled: true,
  chatSwipeLeftAction: 'open_messages',
  chatSwipeRightAction: 'open_profile',
  compactCartMode: 'saved_and_inquiry',
};
