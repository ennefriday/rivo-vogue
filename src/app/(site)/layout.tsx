import type { Metadata } from "next";
import { Fraunces, Public_Sans } from "next/font/google";
import "../globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import MobileActionBar from "@/components/layout/MobileActionBar";
import Intro from "@/components/layout/Intro";
import RevealObserver from "@/components/ui/RevealObserver";

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-fraunces",
  display: "swap",
});

const publicSans = Public_Sans({
  subsets: ["latin"],
  variable: "--font-public-sans",
  display: "swap",
});

// Runs before first paint: turns scroll reveals on, and plays the logo opening once per visit.
// The opening is always cleared after 4.5s, so it can never cover the page if a browser skips animations.
// If the page's own script never loads, reveals are switched off again so nothing stays hidden.
const BOOT = `(function(d){d.dataset.js='';try{if(!sessionStorage.rvIntro&&window.CSS&&CSS.supports('translate','0 1px')&&CSS.supports('clip-path','inset(0)')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){d.dataset.intro='on';sessionStorage.rvIntro='1'}}catch(e){}setTimeout(function(){delete d.dataset.intro},4500);setTimeout(function(){window.__revealReady||delete d.dataset.js},6000)})(document.documentElement)`;

export const metadata: Metadata = {
  title: {
    template: "%s | Rivo Vogue",
    default: "Rivo Vogue | Elegant Bridal & Stitches in Ughelli, Delta State",
  },
  description: "Exquisite bridal wear, bespoke tailoring, and asoebi styling in Ughelli, Delta State, Nigeria.",
  openGraph: {
    title: "Rivo Vogue — Bridal & Stitches",
    description: "Exquisite bridal wear and bespoke tailoring in Ughelli, Delta State.",
    url: 'https://rivovogue.com',
    siteName: 'Rivo Vogue',
    locale: 'en_NG',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${fraunces.variable} ${publicSans.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased overflow-x-clip min-h-screen flex flex-col">
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] btn btn-ink"
        >
          Skip to main content
        </a>
        <Intro />
        <Navbar />
        <div className="flex-1 w-full">{children}</div>
        <WhatsAppButton />
        <MobileActionBar />
        <Footer />
        <RevealObserver />
      </body>
    </html>
  );
}
