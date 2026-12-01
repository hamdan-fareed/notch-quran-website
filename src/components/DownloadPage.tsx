import { ChevronLeft, Download } from 'lucide-react';
import { BRAND } from '../data/content';

interface DownloadPageProps {
  onBack: () => void;
}

/**
 * Faithful recreation of lanternislam.com/download (<main class="get">)
 * styled in strict flat pure-black (#000000) and Storm Green (#113333).
 */
export function DownloadPage({ onBack }: DownloadPageProps) {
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
          <a
            href={BRAND.downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="h-[46px] px-6 rounded-full bg-[#113333] hover:bg-[#184747] active:scale-[0.97] text-[#FFFFFF] text-[15px] font-semibold inline-flex items-center justify-center gap-2 transition-[background-color,transform] duration-150 cursor-pointer whitespace-nowrap"
          >
            <Download className="w-4 h-4" strokeWidth={2.2} aria-hidden="true" />
            <span>Download for Mac</span>
          </a>
        </div>

        <p className="mt-4 text-[13px] text-[#8E8E93] animate-rise-delay-2">
          Version {BRAND.version} · Free · {BRAND.minMacOS}
        </p>
      </div>
    </main>
  );
}
