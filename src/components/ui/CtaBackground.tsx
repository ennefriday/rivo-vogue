import Image from 'next/image';
import BackgroundVideo from './BackgroundVideo';

/** Animated floral backdrop shared by the closing call-to-action sections. */
export default function CtaBackground() {
  return (
    <div className="absolute inset-0 opacity-80" aria-hidden="true">
      <Image src="/media/cta-mobile-poster.webp" alt="" fill sizes="100vw" className="md:hidden object-cover" />
      <Image src="/media/cta-desktop-poster.webp" alt="" fill sizes="100vw" className="hidden md:block object-cover" />
      <BackgroundVideo src="/media/cta-desktop.mp4" mobileSrc="/media/cta-mobile.mp4" />
    </div>
  );
}
