import { ViewTransition, type ReactNode } from 'react';

/** Lets a photo travel from one page to the next. `name` must be unique on each page. */
export default function Morph({ name, children }: { name: string; children: ReactNode }) {
  return (
    <ViewTransition name={name} share="morph" default="none">
      {children}
    </ViewTransition>
  );
}
