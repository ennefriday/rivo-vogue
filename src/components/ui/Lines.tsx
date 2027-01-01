import type { CSSProperties, ElementType, ReactNode } from 'react';

interface LinesProps {
  as?: ElementType;
  lines: ReactNode[];
  className?: string;
  /** Play on page load (after the logo opening) instead of on scroll. */
  onLoad?: boolean;
  id?: string;
}

/** Headline whose lines rise into place one after another. */
export default function Lines({ as: Tag = 'h2', lines, className = 'display-2', onLoad = false, id }: LinesProps) {
  return (
    <Tag id={id} className={className} data-reveal={onLoad ? undefined : 'lines'}>
      {lines.map((line, i) => (
        <span key={i} className={onLoad ? 'line enter-line' : 'line'}>
          <span style={{ '--i': i } as CSSProperties}>{line} </span>
        </span>
      ))}
    </Tag>
  );
}
