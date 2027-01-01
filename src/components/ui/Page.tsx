import { ViewTransition, type ReactNode } from 'react';

/** Wraps a page's content so moving between pages is animated. */
export default function Page({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      <main id="main-content" className={className}>{children}</main>
    </ViewTransition>
  );
}
