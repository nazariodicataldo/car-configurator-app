import { useEffect, useState } from "react";

export function useHydration(store: { persist: any }) {
  const [hydrated, setHydrated] = useState(store.persist.hasHydrated());

  useEffect(() => {
    const unsub = store.persist.onFinishHydration(() => setHydrated(true));
    if (store.persist.hasHydrated()) setHydrated(true);
    return unsub;
  }, [store]);

  return hydrated;
}