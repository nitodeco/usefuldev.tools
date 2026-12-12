'use client';

import * as React from 'react';

import type { CookieConsentState } from '@/lib/cookies';
import {
  canUseCookies,
  getCookieConsent,
  getDefaultConsentState,
  hasValidConsent,
  saveCookieConsent,
  updatePostHogConsent,
} from '@/lib/cookies';

interface CookieContextValue {
  consent: CookieConsentState;
  updateConsent: (newConsent: CookieConsentState) => void;
  canUseCookies: (type: 'necessary' | 'preferences' | 'analytics') => boolean;
  showConsentDialog: boolean;
  hasValidConsent: boolean;
}

const CookieContext = React.createContext<CookieContextValue | undefined>(undefined);

export const useCookieConsent = (): CookieContextValue => {
  const context = React.useContext(CookieContext);

  if (context === undefined) {
    throw new Error('useCookieConsent must be used within a CookieProvider');
  }

  return context;
};

interface CookieProviderProps {
  children: React.ReactNode;
}

const subscribeToHydration = () => () => {};

export const CookieProvider: React.FC<CookieProviderProps> = ({ children }) => {
  const isHydrated = React.useSyncExternalStore(
    subscribeToHydration,
    () => true,
    () => false,
  );
  const [consent, setConsent] = React.useState(() => {
    const maybeConsent = getCookieConsent();

    return maybeConsent && hasValidConsent(maybeConsent) ? maybeConsent : getDefaultConsentState();
  });
  const showConsentDialog = consent.status === 'pending';

  const updateConsent = React.useCallback((newConsent: CookieConsentState) => {
    setConsent(newConsent);
    saveCookieConsent(newConsent);
  }, []);

  const checkCanUseCookies = React.useCallback(
    (type: 'necessary' | 'preferences' | 'analytics') => {
      return canUseCookies(consent, type);
    },
    [consent],
  );

  React.useEffect(() => {
    if (hasValidConsent(consent)) {
      updatePostHogConsent(consent);
    }
  }, [consent]);

  const contextValue: CookieContextValue = React.useMemo(
    () => ({
      consent,
      updateConsent,
      canUseCookies: checkCanUseCookies,
      showConsentDialog,
      hasValidConsent: hasValidConsent(consent),
    }),
    [consent, updateConsent, checkCanUseCookies, showConsentDialog],
  );

  if (!isHydrated) {
    return null;
  }

  return <CookieContext.Provider value={contextValue}>{children}</CookieContext.Provider>;
};
