import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AudioLines,
  BatteryCharging,
  Check,
  ChevronDown,
  Copy,
  Maximize2,
  Minimize2,
  Play,
  Settings,
  Wifi,
  X,
} from 'lucide-react';
import { DEMO_SURAH } from '../data/demoSurahs';
import WALLPAPER_URL from '../assets/images/macos_storm_wallpaper_1796128553594.jpg';

const BASE_NOTCH_WIDTH = 500;

const AUTO_OPEN_MS = 7000;
const AUTO_CLOSED_MS = 2000;
const POST_LEAVE_COOLDOWN_MS = 5000;
const HOVER_OPEN_DELAY_MS = 140;
const HOVER_LEAVE_GRACE_MS = 280;

type DemoMode = 'auto' | 'hover' | 'cooldown';

interface NotchDemoStageProps {
  onPlayClick: () => void;
}

/**
 * Full-size 16:10 MacBook screen demonstration scaled dynamically so the open
 * Notch Quran card occupies the exact ~35% width × ~37% height footprint shown
 * in the user's macOS screenshot.
 *
 * State machine:
 * - Default ('auto'): 7s open -> 2s closed -> 7s open loop when untouched.
 * - Hover ('hover'): hovering the notch opens and keeps it open while hovering.
 * - Cooldown ('cooldown'): when cursor leaves, closes promptly, waits 5s,
 *   then resumes the default 7s open / 2s closed loop.
 */
export function NotchDemoStage({ onPlayClick }: NotchDemoStageProps) {
  const [mode, setMode] = useState<DemoMode>('auto');
  const [notchOpen, setNotchOpen] = useState(true);
  const [expandedWindow, setExpandedWindow] = useState(false);
  const [activeVerseNumber, setActiveVerseNumber] = useState(1);

  const [ayahMenuOpen, setAyahMenuOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [launchAtLogin, setLaunchAtLogin] = useState(true);
  const [subtleSounds, setSubtleSounds] = useState(true);
  const [copiedVerse, setCopiedVerse] = useState<number | null>(null);
  const [playPromptVisible, setPlayPromptVisible] = useState(false);
  const [notchScale, setNotchScale] = useState(0.82);
  const [isMobile, setIsMobile] = useState(false);

  const screenRef = useRef<HTMLDivElement | null>(null);
  const verseListRef = useRef<HTMLDivElement | null>(null);
  const verseRefs = useRef<Record<number, HTMLButtonElement | null>>({});

  const hoverOpenTimerRef = useRef<number | null>(null);
  const hoverLeaveTimerRef = useRef<number | null>(null);
  const playPromptTimerRef = useRef<number | null>(null);
  const isHoveringRef = useRef(false);

  const clearHoverTimers = useCallback(() => {
    if (hoverOpenTimerRef.current !== null) {
      window.clearTimeout(hoverOpenTimerRef.current);
      hoverOpenTimerRef.current = null;
    }
    if (hoverLeaveTimerRef.current !== null) {
      window.clearTimeout(hoverLeaveTimerRef.current);
      hoverLeaveTimerRef.current = null;
    }
  }, []);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      clearHoverTimers();
      if (playPromptTimerRef.current !== null) {
        window.clearTimeout(playPromptTimerRef.current);
      }
    };
  }, [clearHoverTimers]);

  const handlePlayButtonClick = () => {
    setPlayPromptVisible(true);
    if (playPromptTimerRef.current !== null) {
      window.clearTimeout(playPromptTimerRef.current);
    }
    playPromptTimerRef.current = window.setTimeout(() => {
      setPlayPromptVisible(false);
    }, 4000);
  };

  // Automatic open/close demo loop & 5-second post-leave cooldown
  useEffect(() => {
    if (expandedWindow || mode === 'hover') return;

    if (mode === 'cooldown') {
      const cooldownTimer = window.setTimeout(() => {
        if (!isHoveringRef.current) {
          setMode('auto');
          setNotchOpen(true);
        }
      }, POST_LEAVE_COOLDOWN_MS);
      return () => window.clearTimeout(cooldownTimer);
    }

    // mode === 'auto': 7 seconds open, then 2 seconds closed, repeating
    const delay = notchOpen ? AUTO_OPEN_MS : AUTO_CLOSED_MS;
    const autoTimer = window.setTimeout(() => {
      if (!isHoveringRef.current) {
        setNotchOpen((prev) => {
          const next = !prev;
          if (!next) {
            setAyahMenuOpen(false);
            setSettingsOpen(false);
          }
          return next;
        });
      }
    }, delay);

    return () => window.clearTimeout(autoTimer);
  }, [mode, notchOpen, expandedWindow]);

  // Measure the Mac desktop container and scale the notch assembly to match
  // the exact ~35% width ratio from the real macOS screenshot.
  useEffect(() => {
    const el = screenRef.current;
    if (!el) return;

    const updateScale = (width: number) => {
      if (width < 640) {
        setIsMobile(true);
        setNotchScale(Math.min(1, (width - 24) / BASE_NOTCH_WIDTH));
      } else {
        setIsMobile(false);
        const targetVisualWidth = width * 0.355;
        const computed = Math.min(1, Math.max(0.56, targetVisualWidth / BASE_NOTCH_WIDTH));
        setNotchScale(computed);
      }
    };

    updateScale(el.clientWidth);

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        updateScale(entry.contentRect.width);
      }
    });
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  // Keep active verse centered inside the inner verse container without scrolling the outer page
  useEffect(() => {
    if (!notchOpen && !expandedWindow) return;
    const container = verseListRef.current;
    const node = verseRefs.current[activeVerseNumber];
    if (container && node) {
      const targetTop =
        node.offsetTop - container.clientHeight / 2 + node.clientHeight / 2;
      container.scrollTo({
        top: Math.max(0, targetTop),
        behavior: 'smooth',
      });
    }
  }, [activeVerseNumber, notchOpen, expandedWindow]);

  const handleInteractiveEnter = () => {
    if (expandedWindow) return;
    isHoveringRef.current = true;
    clearHoverTimers();
    setMode('hover');

    if (!notchOpen) {
      hoverOpenTimerRef.current = window.setTimeout(() => {
        if (isHoveringRef.current) {
          setNotchOpen(true);
        }
      }, HOVER_OPEN_DELAY_MS);
    }
  };

  const handleInteractiveLeave = () => {
    if (expandedWindow) return;
    isHoveringRef.current = false;
    clearHoverTimers();

    hoverLeaveTimerRef.current = window.setTimeout(() => {
      if (!isHoveringRef.current) {
        setAyahMenuOpen(false);
        setSettingsOpen(false);
        setNotchOpen(false);
        setMode('cooldown');
      }
    }, HOVER_LEAVE_GRACE_MS);
  };

  const handleSelectVerse = (verseNum: number) => {
    setActiveVerseNumber(verseNum);
    setAyahMenuOpen(false);
  };

  const handleCopyVerse = (e: React.MouseEvent, verseNum: number, text: string) => {
    e.stopPropagation();
    const formatted = `"${text}" — ${DEMO_SURAH.name} ${DEMO_SURAH.number}:${verseNum}`;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(formatted).catch(() => {});
      }
    } catch {
      // Ignore clipboard permission errors in sandboxed iframes
    }
    setCopiedVerse(verseNum);
    window.setTimeout(() => setCopiedVerse(null), 1600);
  };

  const isDrawerVisible = notchOpen || expandedWindow;

  return (
    <section
      aria-label="Interactive Notch Quran desktop demonstration"
      className="w-full px-3 sm:px-6 pb-8 animate-rise-delay-3"
    >
      {/* True 16:10 Full-Size MacBook Display Frame */}
      <div
        ref={screenRef}
        onClick={() => {
          setAyahMenuOpen(false);
          if (notchOpen && !expandedWindow) {
            isHoveringRef.current = false;
            clearHoverTimers();
            setSettingsOpen(false);
            setNotchOpen(false);
            setMode('cooldown');
          }
        }}
        className="relative w-full max-w-[1440px] mx-auto aspect-[16/10] min-h-[520px] max-h-[880px] rounded-[18px] border border-[#1A1A1A] bg-[#0B1818] overflow-hidden select-none"
      >
        {/* Full-bleed serene macOS Storm Green wallpaper */}
        <img
          src={WALLPAPER_URL}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Authentic Frosted macOS Menu Bar */}
        <div
          onClick={(e) => e.stopPropagation()}
          className="relative z-10 h-[26px] sm:h-[28px] bg-white/45 backdrop-blur-xl border-b border-black/10 px-4 flex items-center justify-between text-[11.5px] sm:text-[12px] text-[#111111]"
        >
          <div className="flex items-center gap-4">
            <span className="font-semibold">Finder</span>
            <span className="hidden sm:inline opacity-85">File</span>
            <span className="hidden sm:inline opacity-85">Edit</span>
            <span className="hidden sm:inline opacity-85">View</span>
            <span className="hidden md:inline opacity-85">Window</span>
            <span className="hidden md:inline opacity-85">Help</span>
          </div>

          <div className="flex items-center gap-3 text-[11.5px] font-medium tabular-nums">
            <Wifi className="w-3.5 h-3.5 opacity-85 hidden sm:block" aria-hidden="true" />
            <BatteryCharging className="w-4 h-4 opacity-85 hidden sm:block" aria-hidden="true" />
            <span>Tue 1 Dec 5:58 PM</span>
          </div>
        </div>

        {/* Top-Center Anchored Notch Assembly — scaled to exact ~35% screen width */}
        <div
          style={{
            transform: `translateX(-50%) scale(${expandedWindow && !isMobile ? Math.min(1, notchScale * 1.12) : notchScale})`,
          }}
          className="pointer-events-none absolute top-0 left-1/2 origin-top z-20 flex flex-col items-center"
        >
          {/* Physical Hardware Notch Cutout (exact 30px height, zero bottom padding so drawer connects flush) */}
          <div
            onClick={(e) => e.stopPropagation()}
            onMouseEnter={handleInteractiveEnter}
            onMouseLeave={handleInteractiveLeave}
            className="pointer-events-auto relative flex flex-col items-center z-30"
          >
            <button
              type="button"
              onClick={() => {
                clearHoverTimers();
                if (expandedWindow) {
                  setExpandedWindow(false);
                  setNotchOpen(true);
                  setMode('hover');
                } else {
                  setSettingsOpen(false);
                  setAyahMenuOpen(false);
                  setNotchOpen((prev) => {
                    const next = !prev;
                    if (!next) {
                      isHoveringRef.current = false;
                      setMode('cooldown');
                    } else {
                      setMode('hover');
                    }
                    return next;
                  });
                }
              }}
              aria-expanded={notchOpen}
              aria-label={notchOpen ? 'Collapse Notch Quran' : 'Open Notch Quran'}
              className="relative flex items-start justify-center cursor-pointer"
            >
              {/* Pure flat SVG concave top-left ear */}
              <svg
                width="10"
                height="10"
                viewBox="0 0 10 10"
                aria-hidden="true"
                className="shrink-0 -mr-[0.5px]"
              >
                <path d="M0 0 H10 V10 A10 10 0 0 0 0 0 Z" fill="#000000" />
              </svg>

              {/* Hardware Notch Body */}
              <div
                className={`relative h-[30px] w-[156px] bg-[#000000] flex items-center justify-center transition-[border-radius] duration-200 ${
                  notchOpen && !expandedWindow ? 'rounded-none' : 'rounded-b-[11px]'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-[#151515]" />

                {/* Seamless bottom flare ears + border bridge connecting notch directly into open drawer */}
                {notchOpen && !expandedWindow && (
                  <>
                    <svg
                      width="10"
                      height="10"
                      viewBox="0 0 10 10"
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-0 -left-[9.5px]"
                    >
                      <path d="M10 0 V10 H0 A10 10 0 0 0 10 0 Z" fill="#000000" />
                    </svg>
                    <svg
                      width="10"
                      height="10"
                      viewBox="0 0 10 10"
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-0 -right-[9.5px]"
                    >
                      <path d="M0 0 V10 H10 A10 10 0 0 1 0 0 Z" fill="#000000" />
                    </svg>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-[2px] inset-x-[-2px] h-[3px] bg-[#000000]"
                    />
                  </>
                )}
              </div>

              {/* Pure flat SVG concave top-right ear */}
              <svg
                width="10"
                height="10"
                viewBox="0 0 10 10"
                aria-hidden="true"
                className="shrink-0 -ml-[0.5px]"
              >
                <path d="M0 0 H10 A10 10 0 0 0 0 10 Z" fill="#000000" />
              </svg>
            </button>

            {/* Collapsed Idle Pill positioned OUT of flow so it never pushes the drawer down */}
            {!isDrawerVisible && (
              <button
                type="button"
                onClick={() => {
                  clearHoverTimers();
                  setMode('hover');
                  setNotchOpen(true);
                }}
                aria-label="Open Notch Quran from idle pill"
                className="absolute top-[30px] left-1/2 -translate-x-1/2 px-4 pt-1.5 pb-2 cursor-pointer group"
              >
                <span className="block w-[54px] h-[5px] rounded-full bg-black/35 group-hover:bg-black/55 border border-white/25 transition-colors" />
              </button>
            )}
          </div>

          {/* Smoothly Animated Open Notch Drawer (flush mt-0 directly connected to notch stem) */}
          <div
            onClick={(e) => {
              e.stopPropagation();
              setAyahMenuOpen(false);
            }}
            onMouseEnter={isDrawerVisible ? handleInteractiveEnter : undefined}
            onMouseLeave={isDrawerVisible ? handleInteractiveLeave : undefined}
            aria-hidden={!isDrawerVisible}
            className={`relative z-20 origin-top bg-[#000000] text-[#FFFFFF] border border-[#1A1A1A] transition-[transform,opacity,width] duration-300 ease-[cubic-bezier(0.2,0.9,0.25,1)] overflow-visible ${
              expandedWindow
                ? 'mt-6 w-[680px] rounded-[18px] p-5'
                : 'mt-0 w-[500px] rounded-[22px] px-5 pt-3.5 pb-4'
            } ${
              isDrawerVisible
                ? 'pointer-events-auto opacity-100 scale-100 translate-y-0'
                : 'pointer-events-none opacity-0 scale-[0.94] -translate-y-2'
            }`}
          >
            {/* Top Header Row: Centered "Quran" Pill + Right Expand & Settings Icons */}
            <div className="relative flex items-center justify-center h-7 mb-3.5">
              {expandedWindow && (
                <div className="absolute left-0 flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      isHoveringRef.current = false;
                      clearHoverTimers();
                      setExpandedWindow(false);
                      setNotchOpen(false);
                      setMode('cooldown');
                    }}
                    aria-label="Close expanded window"
                    className="w-3 h-3 rounded-full bg-[#2A2A2A] hover:bg-[#113333] transition-colors cursor-pointer"
                  />
                  <span className="w-3 h-3 rounded-full bg-[#1A1A1A]" />
                  <span className="w-3 h-3 rounded-full bg-[#1A1A1A]" />
                </div>
              )}

              <span className="px-3.5 py-0.5 rounded-full bg-[#141414] border border-[#222222] text-[12.5px] font-medium text-[#FFFFFF]">
                Quran
              </span>

              <div className="absolute right-0 flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => {
                    setSettingsOpen(false);
                    setExpandedWindow((prev) => {
                      const next = !prev;
                      if (!next) {
                        setNotchOpen(true);
                        setMode('hover');
                      }
                      return next;
                    });
                  }}
                  aria-label={expandedWindow ? 'Return to notch view' : 'Expand into full window'}
                  title={expandedWindow ? 'Return to notch' : 'Expand window'}
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-[#8E8E93] hover:text-[#FFFFFF] hover:bg-[#141414] transition-colors cursor-pointer"
                >
                  {expandedWindow ? (
                    <Minimize2 className="w-3.5 h-3.5" />
                  ) : (
                    <Maximize2 className="w-3.5 h-3.5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setSettingsOpen((prev) => !prev)}
                  aria-label="Toggle settings preview"
                  title="Settings"
                  className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
                    settingsOpen
                      ? 'bg-[#113333] text-[#FFFFFF]'
                      : 'text-[#8E8E93] hover:text-[#FFFFFF] hover:bg-[#141414]'
                  }`}
                >
                  <Settings className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Settings View OR Exact 2-Column Notch Quran Layout */}
            {settingsOpen ? (
              <div className="min-h-[260px] flex flex-col justify-between py-1">
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between pb-2.5 border-b border-[#1A1A1A]">
                    <div>
                      <div className="text-[14px] font-semibold text-[#FFFFFF]">
                        Settings
                      </div>
                      <div className="text-[11.5px] text-[#8E8E93]">
                        100% offline · Saved locally on your Mac
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSettingsOpen(false)}
                      aria-label="Close settings"
                      className="w-7 h-7 rounded-lg border border-[#1A1A1A] flex items-center justify-center text-[#8E8E93] hover:text-[#FFFFFF] cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between py-0.5">
                    <div>
                      <div className="text-[13px] font-medium text-[#FFFFFF]">
                        Launch at Login
                      </div>
                      <div className="text-[11.5px] text-[#8E8E93]">
                        Start automatically when you sign in
                      </div>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={launchAtLogin}
                      onClick={() => setLaunchAtLogin((v) => !v)}
                      className={`w-9 h-5 rounded-full p-0.5 transition-colors cursor-pointer ${
                        launchAtLogin ? 'bg-[#113333]' : 'bg-[#1A1A1A]'
                      }`}
                    >
                      <span
                        className={`block w-4 h-4 rounded-full bg-[#FFFFFF] transition-transform duration-150 ${
                          launchAtLogin ? 'translate-x-4' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>

                  <div className="flex items-center justify-between py-0.5">
                    <div>
                      <div className="text-[13px] font-medium text-[#FFFFFF]">
                        Subtle Interface Sounds
                      </div>
                      <div className="text-[11.5px] text-[#8E8E93]">
                        Soft click feedback on controls
                      </div>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={subtleSounds}
                      onClick={() => setSubtleSounds((v) => !v)}
                      className={`w-9 h-5 rounded-full p-0.5 transition-colors cursor-pointer ${
                        subtleSounds ? 'bg-[#113333]' : 'bg-[#1A1A1A]'
                      }`}
                    >
                      <span
                        className={`block w-4 h-4 rounded-full bg-[#FFFFFF] transition-transform duration-150 ${
                          subtleSounds ? 'translate-x-4' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>

                  <div className="flex items-center justify-between py-0.5">
                    <div>
                      <div className="text-[13px] font-medium text-[#FFFFFF]">
                        Global Shortcut
                      </div>
                      <div className="text-[11.5px] text-[#8E8E93]">
                        Pin or dismiss the notch anywhere
                      </div>
                    </div>
                    <span className="font-mono text-[11.5px] text-[#FFFFFF] bg-[#141414] border border-[#242424] px-2 py-0.5 rounded-md">
                      ⌥ + Q
                    </span>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#1A1A1A] flex items-center justify-between text-[11.5px] text-[#8E8E93]">
                  <span>Hilali &amp; Khan (English)</span>
                  <button
                    type="button"
                    onClick={() => setSettingsOpen(false)}
                    className="text-[#FFFFFF] font-medium hover:underline cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-row gap-5 items-stretch">
                {/* LEFT COLUMN: Exact Screenshot Player Column (Surah Al-Fatihah Only) */}
                <div className="w-[172px] shrink-0 flex flex-col">
                  {/* Flat Storm Green Square Surah Cover Card */}
                  <div className="relative w-full h-[160px] rounded-[16px] bg-[#113333] flex flex-col items-center justify-center px-3 text-center overflow-hidden">
                    {/* Faint geometric octagon watermark matching the screenshot */}
                    <svg
                      viewBox="0 0 160 160"
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 w-full h-full p-4 text-[#FFFFFF]"
                    >
                      <rect
                        x="36"
                        y="36"
                        width="88"
                        height="88"
                        rx="4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.2"
                        strokeOpacity="0.09"
                      />
                      <rect
                        x="36"
                        y="36"
                        width="88"
                        height="88"
                        rx="4"
                        transform="rotate(45 80 80)"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.2"
                        strokeOpacity="0.09"
                      />
                    </svg>

                    <span className="relative text-[10px] font-semibold tracking-[0.18em] text-[#FFFFFF]/75 uppercase">
                      SURAH {DEMO_SURAH.number}
                    </span>

                    <span className="relative mt-1 text-[19px] font-semibold tracking-[-0.02em] text-[#FFFFFF]">
                      {DEMO_SURAH.name}
                    </span>

                    <span
                      aria-hidden="true"
                      className="relative w-5 h-[1px] bg-white/25 my-2"
                    />

                    <span className="relative text-[11.5px] text-[#FFFFFF]/70 tabular-nums">
                      {DEMO_SURAH.totalVerses} verses
                    </span>
                  </div>

                  {/* Reciter Label */}
                  <div className="mt-3 h-4 flex items-center justify-center gap-1.5 text-[11.5px] text-[#8E8E93]">
                    <AudioLines className="w-3 h-3 shrink-0" aria-hidden="true" />
                    <span className="truncate">{DEMO_SURAH.reciter}</span>
                  </div>

                  {/* Play Pill + Ayah Selector Pill (1–7) */}
                  <div className="mt-2.5 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePlayButtonClick}
                      className="flex-1 h-[34px] rounded-full bg-[#113333] hover:bg-[#184747] active:scale-[0.97] text-[#FFFFFF] text-[13px] font-semibold inline-flex items-center justify-center gap-1.5 transition-[background-color,transform] duration-150 cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                      <span>Play</span>
                    </button>

                    {/* Ayah Jump Selector right next to Play */}
                    <div className="relative">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setAyahMenuOpen((prev) => !prev);
                        }}
                        aria-expanded={ayahMenuOpen}
                        aria-label={`Select ayah, currently verse ${activeVerseNumber}`}
                        className="w-[48px] h-[34px] rounded-[10px] bg-[#121212] border border-[#1E1E1E] hover:border-[#2E2E2E] text-[#FFFFFF] text-[12.5px] font-medium tabular-nums inline-flex items-center justify-center gap-0.5 transition-colors cursor-pointer"
                      >
                        <span>{activeVerseNumber}</span>
                        <ChevronDown className="w-3 h-3 text-[#8E8E93]" aria-hidden="true" />
                      </button>

                      {ayahMenuOpen && (
                        <div
                          onClick={(e) => e.stopPropagation()}
                          className="absolute right-0 bottom-[calc(100%+6px)] z-30 w-24 bg-[#0A0A0A] border border-[#242424] rounded-xl p-1 space-y-0.5"
                        >
                          {DEMO_SURAH.verses.map((v) => (
                            <button
                              key={v.number}
                              type="button"
                              onClick={() => handleSelectVerse(v.number)}
                              className={`w-full px-2.5 py-1.5 rounded-lg text-left text-[12px] tabular-nums transition-colors cursor-pointer ${
                                v.number === activeVerseNumber
                                  ? 'bg-[#113333] text-[#FFFFFF] font-medium'
                                  : 'text-[#8E8E93] hover:text-[#FFFFFF] hover:bg-[#141414]'
                              }`}
                            >
                              Ayah {v.number}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Resting 0:00 Scrub Track matching reference screenshot */}
                  <div className="mt-3">
                    <div className="relative h-[3px] w-full rounded-full bg-[#1C1C1C]">
                      <span
                        aria-hidden="true"
                        className="absolute top-1/2 left-0 -translate-y-1/2 w-2 h-2 rounded-full bg-[#8E8E93]"
                      />
                    </div>
                    <div className="mt-1.5 flex items-center justify-between text-[10px] text-[#8E8E93] tabular-nums font-mono">
                      <span>0:00</span>
                      <span>0:00</span>
                    </div>
                  </div>
                </div>

                {/* RIGHT COLUMN: Complete 7 Verses of Surah Al-Fatihah */}
                <div className="flex-1 min-w-0">
                  <div
                    ref={verseListRef}
                    className={`relative overflow-y-auto no-scrollbar verses-fade py-3 space-y-1.5 ${
                      expandedWindow ? 'h-[310px]' : 'h-[260px]'
                    }`}
                  >
                    {DEMO_SURAH.verses.map((verse) => {
                      const isActive = verse.number === activeVerseNumber;

                      return (
                        <button
                          key={verse.number}
                          ref={(el) => {
                            verseRefs.current[verse.number] = el;
                          }}
                          type="button"
                          onClick={() => handleSelectVerse(verse.number)}
                          className={`group w-full text-left rounded-[10px] px-2 py-1.5 flex items-start gap-2.5 transition-colors duration-150 cursor-pointer ${
                            isActive
                              ? 'text-[#FFFFFF]'
                              : 'text-[#FFFFFF]/35 hover:text-[#FFFFFF]/70'
                          }`}
                        >
                          <span
                            className={`w-4 shrink-0 text-[11px] leading-[1.6] tabular-nums font-medium ${
                              isActive ? 'text-[#3A8C8C]' : 'text-[#8E8E93]/60'
                            }`}
                          >
                            {verse.number}
                          </span>

                          <span
                            className={`flex-1 text-[13px] leading-[1.5] ${
                              isActive ? 'font-medium text-[#FFFFFF]' : 'font-normal'
                            }`}
                          >
                            {verse.text}
                          </span>

                          <span
                            role="button"
                            tabIndex={0}
                            onClick={(e) => handleCopyVerse(e, verse.number, verse.text)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                handleCopyVerse(
                                  e as unknown as React.MouseEvent,
                                  verse.number,
                                  verse.text,
                                );
                              }
                            }}
                            aria-label={`Copy verse ${verse.number}`}
                            title="Copy verse"
                            className={`pt-0.5 shrink-0 transition-opacity ${
                              copiedVerse === verse.number
                                ? 'opacity-100 text-[#3A8C8C]'
                                : 'opacity-0 group-hover:opacity-100 text-[#8E8E93] hover:text-[#FFFFFF]'
                            }`}
                          >
                            {copiedVerse === verse.number ? (
                              <Check className="w-3.5 h-3.5" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Subtle tiny text notice right beneath the notch when Play is clicked */}
          {playPromptVisible && isDrawerVisible && (
            <div
              role="status"
              aria-live="polite"
              onClick={(e) => e.stopPropagation()}
              onMouseEnter={handleInteractiveEnter}
              onMouseLeave={handleInteractiveLeave}
              className="pointer-events-auto mt-2.5 px-3.5 py-1.5 rounded-full bg-[#000000] border border-[#1A1A1A] text-[12px] text-[#FFFFFF] inline-flex items-center gap-2 animate-rise"
            >
              <span className="text-[#8E8E93]">Download to try it out yourself.</span>
              <button
                type="button"
                onClick={onPlayClick}
                className="text-[#FFFFFF] font-medium underline underline-offset-2 decoration-[#3A8C8C] hover:decoration-[#FFFFFF] transition-colors cursor-pointer"
              >
                Download
              </button>
            </div>
          )}
        </div>

        {/* Quiet Interactive Hint tucked at bottom of the desktop wallpaper */}
        <div
          onClick={(e) => e.stopPropagation()}
          className="absolute bottom-4 inset-x-0 flex items-center justify-center px-4 pointer-events-none"
        >
          <p className="px-3.5 py-1.5 rounded-full bg-black/50 backdrop-blur-md text-[12px] text-[#FFFFFF]/80 text-center">
            {!isDrawerVisible
              ? 'Hover over the notch to open Notch Quran'
              : 'Move your cursor away to close · Click any verse to read'}
          </p>
        </div>
      </div>
    </section>
  );
}
