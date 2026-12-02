import { useSyncExternalStore } from 'react';

const useMedia = <T>(
  queries: string[],
  values: T[],
  defaultValue: T,
): T | null => {
  const subscribe = (onChange: () => void) => {
    const mediaQueryLists = queries.map((q) => window.matchMedia(q));
    mediaQueryLists.forEach((mql) => mql.addListener(onChange));
    return () => mediaQueryLists.forEach((mql) => mql.removeListener(onChange));
  };

  // Value of the first matching media query, or defaultValue if none match
  const getValue = (): T => {
    const index = queries.findIndex((q) => window.matchMedia(q).matches);
    return typeof values[index] !== 'undefined' ? values[index] : defaultValue;
  };

  // null on the server and while hydrating
  return useSyncExternalStore<T | null>(subscribe, getValue, () => null);
};

export default useMedia;
