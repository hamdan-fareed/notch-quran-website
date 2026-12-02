import { useState } from 'react';
import { Download } from 'lucide-react';
import {
  BRAND,
  PRIVACY_DOCUMENT,
  SUPPORT_DOCUMENT,
  TERMS_DOCUMENT,
} from './data/content';
import { DownloadPage } from './components/DownloadPage';
import { DocumentPage } from './components/DocumentPage';
import { ContactPage } from './components/ContactPage';
import { NotchDemoStage } from './components/NotchDemoStage';
import { CustomRecitersVideoSection } from './components/CustomRecitersVideoSection';

type RouteView = 'home' | 'download' | 'privacy' | 'terms' | 'support' | 'contact';

export default function App() {
  const [route, setRoute] = useState<RouteView>('home');

  const navigate = (next: RouteView) => {
    setRoute(next);
    try {
      window.scrollTo(0, 0);
    } catch {
      // Ignore scroll errors in restricted frames
    }
  };

  return (
    <div className="min-h-[100svh] bg-[#000000] text-[#FFFFFF] flex flex-col">
      {route === 'home' && (
        <main id="main-content" className="flex-1 flex flex-col items-center">
          {/* Exact lanternislam.com centered Hero */}
          <section className="w-full max-w-[680px] mx-auto text-center flex flex-col items-center px-4 pt-16 pb-12 sm:pt-[72px] sm:pb-[52px]">
            <img
              src={BRAND.logoPath}
              alt={`${BRAND.name} icon`}
              width={72}
              height={72}
              referrerPolicy="no-referrer"
              className="w-[72px] h-[72px] rounded-[22%] object-cover border border-[#1A1A1A] animate-rise"
            />

            <h1 className="mt-6 text-[clamp(34px,5.4vw,54px)] font-semibold tracking-[-0.035em] leading-[1.05] text-[#FFFFFF] [text-wrap:balance] animate-rise-delay-1">
              The Quran, at the top of your Mac.
            </h1>

            <p className="mt-4 text-[17px] leading-[1.5] text-[#8E8E93] max-w-[440px] [text-wrap:balance] animate-rise-delay-1">
              A small Mac notch that plays the Quran, completely offline.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5 animate-rise-delay-2">
              <a
                href={BRAND.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-[44px] px-5 rounded-full bg-[#113333] hover:bg-[#184747] active:scale-[0.97] text-[#FFFFFF] text-[15px] font-semibold inline-flex items-center justify-center gap-2 transition-[background-color,transform] duration-150 cursor-pointer whitespace-nowrap"
              >
                <Download className="w-4 h-4" strokeWidth={2.2} aria-hidden="true" />
                <span>Download for Mac</span>
              </a>

              <a
                href="https://forms.gle/EeFViREziNaZ8dXs7"
                target="_blank"
                rel="noopener noreferrer"
                className="h-[44px] px-5 rounded-full bg-[#141414] hover:bg-[#1E1E1E] border border-[#242424] active:scale-[0.97] text-[#C7C7CC] hover:text-[#FFFFFF] text-[15px] font-medium inline-flex items-center justify-center transition-[background-color,color,transform] duration-150 whitespace-nowrap"
              >
                Join the Waitlist for Windows
              </a>
            </div>

            <p className="mt-3.5 text-[13px] text-[#8E8E93] animate-rise-delay-3">
              Free · {BRAND.minMacOS}
            </p>
          </section>

          {/* Interactive Full-Size Mac Notch Demonstration */}
          <NotchDemoStage />

          {/* Custom Reciters Embedded Walkthrough Video */}
          <CustomRecitersVideoSection />
        </main>
      )}

      {route === 'download' && (
        <DownloadPage onBack={() => navigate('home')} />
      )}

      {route === 'privacy' && (
        <DocumentPage
          doc={PRIVACY_DOCUMENT}
          onBack={() => navigate('home')}
          onOpenContact={() => navigate('contact')}
        />
      )}

      {route === 'terms' && (
        <DocumentPage
          doc={TERMS_DOCUMENT}
          onBack={() => navigate('home')}
          onOpenContact={() => navigate('contact')}
        />
      )}

      {route === 'support' && (
        <DocumentPage
          doc={SUPPORT_DOCUMENT}
          onBack={() => navigate('home')}
          onOpenContact={() => navigate('contact')}
        />
      )}

      {route === 'contact' && (
        <ContactPage onBack={() => navigate('home')} />
      )}

      {/* Exact lanternislam.com centered minimal footer */}
      <footer className="w-full max-w-[1200px] mx-auto px-4 pt-6 pb-8 flex flex-wrap items-center justify-center gap-3 text-[13px] text-[#8E8E93]">
        <nav
          aria-label="Legal and support"
          className="flex flex-wrap items-center justify-center gap-5"
        >
          <button
            type="button"
            onClick={() => navigate('privacy')}
            className={`transition-colors duration-150 cursor-pointer ${
              route === 'privacy' ? 'text-[#FFFFFF]' : 'hover:text-[#FFFFFF]'
            }`}
          >
            Privacy
          </button>
          <button
            type="button"
            onClick={() => navigate('terms')}
            className={`transition-colors duration-150 cursor-pointer ${
              route === 'terms' ? 'text-[#FFFFFF]' : 'hover:text-[#FFFFFF]'
            }`}
          >
            Terms
          </button>
          <button
            type="button"
            onClick={() => navigate('support')}
            className={`transition-colors duration-150 cursor-pointer ${
              route === 'support' ? 'text-[#FFFFFF]' : 'hover:text-[#FFFFFF]'
            }`}
          >
            Support
          </button>
          <button
            type="button"
            onClick={() => navigate('contact')}
            className={`transition-colors duration-150 cursor-pointer ${
              route === 'contact' ? 'text-[#FFFFFF]' : 'hover:text-[#FFFFFF]'
            }`}
          >
            Contact
          </button>
        </nav>
      </footer>
    </div>
  );
}
