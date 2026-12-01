import { useState } from 'react';
import { Check, ChevronLeft, Copy, Mail } from 'lucide-react';
import { BRAND } from '../data/content';

interface ContactPageProps {
  onBack: () => void;
}

export function ContactPage({ onBack }: ContactPageProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(BRAND.contactEmail).catch(() => {});
      }
    } catch {
      // Ignore clipboard permission errors in restricted iframes
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <main
      id="main-content"
      className="w-full max-w-[680px] mx-auto px-4 pt-14 pb-16 flex-1"
    >
      <button
        type="button"
        onClick={onBack}
        className="h-10 pl-3.5 pr-[18px] rounded-full bg-[#0D0D0D] border border-[#262626] hover:bg-[#113333] hover:border-[#113333] active:scale-[0.97] text-[#FFFFFF] text-[14px] font-semibold inline-flex items-center gap-1.5 transition-[background-color,border-color,transform] duration-150 cursor-pointer"
      >
        <ChevronLeft className="w-[17px] h-[17px]" strokeWidth={2.4} aria-hidden="true" />
        <span>Back</span>
      </button>

      <h1 className="mt-10 text-[clamp(30px,4vw,40px)] font-semibold tracking-[-0.03em] leading-[1.1] text-[#FFFFFF]">
        Contact
      </h1>

      <p className="mt-3 text-[16px] leading-[1.65] text-[#8E8E93]">
        For questions, bug reports, or privacy requests, email us directly:
      </p>

      <div className="mt-6 w-full max-w-[520px] bg-[#000000] border border-[#1A1A1A] rounded-[14px] py-1.5 pr-1.5 pl-4 flex items-center gap-2">
        <code className="flex-1 min-w-0 text-left font-mono text-[14px] text-[#FFFFFF] whitespace-nowrap overflow-x-auto">
          {BRAND.contactEmail}
        </code>
        <button
          type="button"
          onClick={handleCopy}
          className="h-9 px-3.5 rounded-[10px] bg-[#113333] hover:bg-[#184747] active:scale-[0.97] text-[#FFFFFF] text-[13.5px] font-semibold inline-flex items-center gap-1.5 transition-[background-color,transform] duration-150 cursor-pointer shrink-0"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      <div className="mt-5">
        <a
          href={`mailto:${BRAND.contactEmail}`}
          className="h-10 px-4 rounded-full bg-[#0D0D0D] border border-[#262626] hover:bg-[#113333] hover:border-[#113333] text-[#FFFFFF] text-[14px] font-semibold inline-flex items-center gap-2 transition-[background-color,border-color] duration-150"
        >
          <Mail className="w-4 h-4" aria-hidden="true" />
          <span>Open Mail App</span>
        </a>
      </div>
    </main>
  );
}
