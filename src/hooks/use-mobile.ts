import { useSyncExternalStore } from 'react';

const MOBILE_BREAKPOINT_IN_PX = 768;
const MOBILE_QUERY = `(width < ${MOBILE_BREAKPOINT_IN_PX}px)`;

const subscribeToViewport = (notify: () => void) => {
  const mediaQuery = window.matchMedia(MOBILE_QUERY);
  mediaQuery.addEventListener('change', notify);

  return () => mediaQuery.removeEventListener('change', notify);
};

export function useIsMobile() {
  return useSyncExternalStore(
    subscribeToViewport,
    () => window.matchMedia(MOBILE_QUERY).matches,
    () => false,
  );
}
