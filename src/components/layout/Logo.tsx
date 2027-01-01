/** Wordmark. Uses deeper gold and rose on light backgrounds so it stays readable. */
export default function Logo({ tone = 'dark', className = '' }: { tone?: 'dark' | 'light'; className?: string }) {
  const light = tone === 'light';
  return (
    <span className={`inline-flex flex-col leading-none ${className}`}>
      <span className="font-serif font-[560] uppercase tracking-[0.04em] text-[1.5rem] sm:text-[1.7rem] whitespace-nowrap">
        <span className={`transition-colors duration-500 ${light ? 'text-gold' : 'text-gold-deep'}`}>Rivo</span>{' '}
        <span className={`transition-colors duration-500 ${light ? 'text-rose' : 'text-rose-deep'}`}>Vogue</span>
      </span>
      <span className={`mt-1 font-serif italic text-[0.84rem] transition-colors duration-500 ${light ? 'text-ivory/85' : 'text-ink/70'}`}>
        Bridals and Stitches
      </span>
    </span>
  );
}
