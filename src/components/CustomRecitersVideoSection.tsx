import { BRAND, CUSTOM_RECITERS_VIDEO } from '../data/content';

const YOUTUBE_ID_PATTERN = /^[a-zA-Z0-9_-]{11}$/;

/**
 * Extracts and validates an 11-character YouTube video ID from standard
 * YouTube share URLs (youtu.be, watch?v=, embed/, shorts/) or a raw ID.
 */
function extractYouTubeVideoId(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;

  if (YOUTUBE_ID_PATTERN.test(trimmed)) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./, '').toLowerCase();

    if (host === 'youtu.be') {
      const candidate = parsed.pathname.split('/').filter(Boolean)[0] ?? '';
      return YOUTUBE_ID_PATTERN.test(candidate) ? candidate : null;
    }

    if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
      const watchParam = parsed.searchParams.get('v');
      if (watchParam && YOUTUBE_ID_PATTERN.test(watchParam)) {
        return watchParam;
      }

      const segments = parsed.pathname.split('/').filter(Boolean);
      if (
        segments.length >= 2 &&
        (segments[0] === 'embed' || segments[0] === 'shorts' || segments[0] === 'live') &&
        YOUTUBE_ID_PATTERN.test(segments[1])
      ) {
        return segments[1];
      }
    }
  } catch {
    return null;
  }

  return null;
}

export function CustomRecitersVideoSection() {
  const videoId = extractYouTubeVideoId(CUSTOM_RECITERS_VIDEO.youtubeUrl);
  const embedUrl = videoId
    ? `https://www.youtube-nocookie.com/embed/${videoId}?rel=0`
    : null;

  return (
    <section
      aria-labelledby="custom-reciters-heading"
      className="w-full px-3 sm:px-6 pt-14 sm:pt-20 pb-8"
    >
      <div className="max-w-[680px] mx-auto text-center px-1 mb-7 sm:mb-9">
        <h2
          id="custom-reciters-heading"
          className="text-[clamp(24px,3.2vw,34px)] font-semibold tracking-[-0.03em] leading-[1.12] text-[#FFFFFF] [text-wrap:balance]"
        >
          {CUSTOM_RECITERS_VIDEO.title}
        </h2>
        <p className="mt-3 text-[16px] sm:text-[17px] leading-[1.5] text-[#8E8E93] max-w-[520px] mx-auto [text-wrap:balance]">
          {CUSTOM_RECITERS_VIDEO.subtitle}
        </p>
      </div>

      <div className="relative w-full max-w-[1440px] mx-auto aspect-video rounded-[18px] border border-[#1A1A1A] bg-[#0A0A0A] overflow-hidden">
        {embedUrl ? (
          <iframe
            src={embedUrl}
            title={`${CUSTOM_RECITERS_VIDEO.title} — ${BRAND.name} walkthrough`}
            className="w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            loading="lazy"
            allowFullScreen
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center px-6 text-center bg-[#0A0A0A]">
            <p className="text-[15px] font-medium text-[#FFFFFF]">
              Walkthrough video unavailable
            </p>
            <p className="mt-1.5 text-[13px] text-[#8E8E93]">
              Add a valid YouTube link to display the custom reciters guide here.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
