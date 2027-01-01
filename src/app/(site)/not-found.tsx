import type { CSSProperties } from 'react';
import Link from 'next/link';
import Lines from '@/components/ui/Lines';

export default function NotFound() {
  return (
    <main id="main-content" className="gutter min-h-[90svh] flex flex-col justify-end pt-40 pb-20">
      <Lines as="h1" onLoad lines={['This page has', <em key="s">come unstitched</em>]} className="display-1" />
      <p className="enter-fade lead mt-6 max-w-[40ch] text-ink/75">The address may have changed. Everything we make is a tap away.</p>
      <div className="enter-fade mt-8 flex flex-wrap gap-3" style={{ '--i': 1 } as CSSProperties}>
        <Link href="/" className="btn btn-ink">Back to the home page</Link>
        <Link href="/store" className="btn btn-line">Visit the store</Link>
      </div>
    </main>
  );
}
