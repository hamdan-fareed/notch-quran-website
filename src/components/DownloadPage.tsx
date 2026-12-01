import { useState } from 'react';
import { ChevronLeft, Download, X } from 'lucide-react';
import { BRAND } from '../data/content';

interface DownloadPageProps {
  onBack: () => void;
  showTryPrompt?: boolean;
  onDismissTryPrompt?: () => void;
}

/**
 * Faithful recreation of lanternislam.com/download (<main class="get">)
 * styled in strict flat pure-black (#000000) and Storm Green (#113333).
 */
export function DownloadPage({
  onBack,
  showTryPrompt = false,
  onDismissTryPrompt,
}: DownloadPageProps) {
  const [downloaded, setDownloaded] = useState(false);

  return (
    <main
      id="main-content"
      className="w-full max-w-[680px] mx-auto px-4 pt-14 pb-8 flex-1 relative"
    >
      <button
        type="button"
        onClick={onBack}
        className="h-10 pl-3.5 pr-[18px] rounded-full bg-[#0D0D0D] border border-[#262626] hover:bg-[#113333] hover:border-[#113333] active:scale-[0.97] text-[#FFFFFF] text-[14px] font-semibold inline-flex items-center gap-1.5 transition-[background-color,border-color,transform] duration-150 cursor-pointer"
      >
        <ChevronLeft className="w-[17px] h-[17px]" strokeWidth={2.4} aria-hidden="true" />
        <span>Back</span>
      </button>

      {/* Small pop-up toast when arriving from clicking Play on the demo */}
      {showTryPrompt && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 max-w-[calc(100vw-32px)] px-4 py-2.5 rounded-full bg-[#113333] border border-[#1F5454] text-[#FFFFFF] text-[13.5px] font-medium inline-flex items-center gap-3 animate-rise"
        >
          <span className="whitespace-nowrap">Download it to try it for yourself.</span>
          {onDismissTryPrompt && (
            <button
              type="button"
              onClick={onDismissTryPrompt}
              aria-label="Dismiss notice"
              className="w-5 h-5 rounded-full hover:bg-white/15 inline-flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      )}

      <div className="max-w-[440px] mx-auto mt-[9svh] text-center flex flex-col items-center">
        <img
          src={BRAND.logoPath}
          alt=""
          width={88}
          height={88}
          referrerPolicy="no-referrer"
          className="w-[88px] h-[88px] rounded-[22%] object-cover border border-[#1A1A1A] animate-rise"
        />

        <h1 className="mt-6 text-[clamp(30px,4vw,40px)] font-semibold tracking-[-0.03em] leading-[1.1] text-[#FFFFFF] animate-rise-delay-1">
          Download {BRAND.name}.
        </h1>

        <p className="mt-3.5 text-[16px] leading-[1.6] text-[#8E8E93] animate-rise-delay-1">
          The Quran, at the top of your Mac. Completely offline.
        </p>

        <div className="mt-7 animate-rise-delay-2">
          <button
            type="button"
            onClick={() => setDownloaded(true)}
            className="h-[46px] px-6 rounded-full bg-[#113333] hover:bg-[#184747] active:scale-[0.97] text-[#FFFFFF] text-[15px] font-semibold inline-flex items-center justify-center gap-2 transition-[background-color,transform] duration-150 cursor-pointer whitespace-nowrap"
          >
            <Download className="w-4 h-4" strokeWidth={2.2} aria-hidden="true" />
            <span>Download for Mac</span>
          </button>
        </div>

        <p className="mt-4 text-[13px] text-[#8E8E93] animate-rise-delay-2">
          Version {BRAND.version} · Free · {BRAND.minMacOS}
        </p>

        {downloaded && (
          <p className="mt-5 px-4 py-3 rounded-[14px] bg-[#113333] text-[13.5px] leading-[1.55] text-[#FFFFFF] w-full animate-rise">
            Download link placeholder — ready to point to your <span className="font-mono">{BRAND.dmgFilename}</span> release.
          </p>
        )}
      </div>
    </main>
  );
}
