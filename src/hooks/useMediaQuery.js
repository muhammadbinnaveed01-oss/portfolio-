import { useCallback, useSyncExternalStore } from "react";

/**
 * Subscribe to a CSS media query so components can be mounted only when needed.
 * Returns false during server rendering / when matchMedia is unavailable.
 */
export function useMediaQuery(query) {
  const subscribe = useCallback(
    (onStoreChange) => {
      const mql = window.matchMedia(query);
      const handleChange = () => onStoreChange();
      mql.addEventListener("change", handleChange);
      return () => mql.removeEventListener("change", handleChange);
    },
    [query]
  );

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false
  );
}
