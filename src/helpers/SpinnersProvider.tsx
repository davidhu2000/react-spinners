"use client";

import { createContext, type ReactNode } from "react";

export const NonceContext = createContext<string | undefined>(undefined);

interface SpinnersProviderProps {
  nonce?: string;
  children?: ReactNode;
}

export function SpinnersProvider({ nonce, children }: SpinnersProviderProps) {
  return <NonceContext.Provider value={nonce}>{children}</NonceContext.Provider>;
}
