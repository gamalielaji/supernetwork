import { createContext, useContext, useRef, useCallback } from "react";

const SimCtx = createContext(null);

export function SimEventBusProvider({ children }) {
  const subs = useRef(new Set());

  const subscribe = useCallback((fn) => {
    subs.current.add(fn);
    return () => subs.current.delete(fn);
  }, []);

  const emit = useCallback((event) => {
    subs.current.forEach((fn) => fn(event));
  }, []);

  return <SimCtx.Provider value={{ subscribe, emit }}>{children}</SimCtx.Provider>;
}

export function useSimBus() {
  const ctx = useContext(SimCtx);
  if (!ctx) throw new Error("useSimBus must be inside SimEventBusProvider");
  return ctx;
}
