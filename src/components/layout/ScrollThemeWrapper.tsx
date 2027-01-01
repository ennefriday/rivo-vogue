import type { ReactNode } from 'react';

/** Base canvas for inner pages. Each page supplies its own <main>. */
export default function ScrollThemeWrapper({ children }: { children: ReactNode }) {
  return <div className="w-full relative z-10 bg-brand-charcoal text-brand-ivory">{children}</div>;
}
