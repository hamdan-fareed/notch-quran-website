import { ChevronLeft } from 'lucide-react';
import { BRAND, type LegalDocument } from '../data/content';

interface DocumentPageProps {
  doc: LegalDocument;
  onBack: () => void;
  onOpenContact: () => void;
}

/**
 * Faithful recreation of lanternislam.com's <main class="document"> layout
 * used for Privacy, Terms, and Support pages.
 */
export function DocumentPage({ doc, onBack, onOpenContact }: DocumentPageProps) {
  const renderParagraphWithEmail = (text: string) => {
    const email = BRAND.contactEmail;
    if (!text.includes(email)) return text;

    const parts = text.split(email);
    return parts.map((part, idx) => (
      <span key={idx}>
        {part}
        {idx < parts.length - 1 && (
          <button
            type="button"
            onClick={onOpenContact}
            className="text-[#FFFFFF] underline underline-offset-4 decoration-[#2A2A2A] hover:decoration-[#FFFFFF] transition-colors cursor-pointer"
          >
            {email}
          </button>
        )}
      </span>
    ));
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
        {doc.title}
      </h1>

      <p className="mt-2.5 text-[14px] text-[#8E8E93]">
        {doc.updated}
      </p>

      {doc.sections.map((section) => (
        <section key={section.heading} className="mt-9">
          <h2 className="text-[18px] font-semibold tracking-[-0.01em] leading-[1.3] text-[#FFFFFF]">
            {section.heading}
          </h2>
          {section.paragraphs.map((paragraph, idx) => (
            <p
              key={idx}
              className="mt-2.5 text-[16px] leading-[1.65] text-[#8E8E93]"
            >
              {renderParagraphWithEmail(paragraph)}
            </p>
          ))}
        </section>
      ))}
    </main>
  );
}
