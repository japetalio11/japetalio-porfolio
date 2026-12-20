import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MusicNotes, Pause, Play, SpeakerHigh } from "@phosphor-icons/react";
import { useTheme, type Theme } from "@/components/theme-provider";

interface SpotifyTrack {
  id: string;
  uri: string;
  title: string;
  subtitle: string;
}

const THEME_TRACKS: Record<Theme, SpotifyTrack[]> = {
  marple: [
    {
      id: "teeth",
      uri: "spotify:track:7q0nYf8OYd9TXeA4LTY4nZ",
      title: "teeth",
      subtitle: "Spotify · Marple",
    },
  ],
  forest: [
    {
      id: "torture-me",
      uri: "spotify:track:3ne63mn2I1EXKi6kwpqq5X",
      title: "Torture Me (feat. Skrillex)",
      subtitle: "Spotify · Forest",
    },
  ],
};

interface SpotifyEmbedController {
  togglePlay: () => void;
  play?: () => void;
  loadUri: (uri: string) => void;
  addListener: (event: string, cb: (e: { data?: { isPaused?: boolean } }) => void) => void;
  destroy?: () => void;
}

interface SpotifyIframeApi {
  createController: (
    element: HTMLElement,
    options: { uri: string; width: string | number; height: number; theme?: string },
    callback: (controller: SpotifyEmbedController) => void
  ) => void;
}

declare global {
  interface Window {
    onSpotifyIframeApiReady?: (IFrameAPI: SpotifyIframeApi) => void;
    __spotifyIframeApi?: SpotifyIframeApi;
  }
}

export function MusicPlayer() {
  const { theme } = useTheme();
  const tracks = THEME_TRACKS[theme];

  const [playing, setPlaying] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [ready, setReady] = useState(false);
  const [activeTrack, setActiveTrack] = useState<SpotifyTrack>(tracks[0]);
  const [toast, setToast] = useState<string | null>(null);

  const embedContainerRef = useRef<HTMLDivElement>(null);
  const controllerRef = useRef<SpotifyEmbedController | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const prevThemeRef = useRef<Theme>(theme);
  const playingRef = useRef(playing);
  playingRef.current = playing;

  const openPopover = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setHovered(true);
  };

  const scheduleClosePopover = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => {
      setHovered(false);
    }, 140);
  };

  useEffect(() => {
    let mounted = true;

    const initController = (IFrameAPI: SpotifyIframeApi) => {
      if (!mounted || !embedContainerRef.current || controllerRef.current) return;
      IFrameAPI.createController(
        embedContainerRef.current,
        {
          uri: THEME_TRACKS[theme][0].uri,
          width: "100%",
          height: 80,
          theme: "0",
        },
        (controller) => {
          if (!mounted) return;
          controllerRef.current = controller;
          setReady(true);
          controller.addListener("playback_update", (e) => {
            if (typeof e?.data?.isPaused === "boolean") {
              setPlaying(!e.data.isPaused);
            }
          });
        }
      );
    };

    if (window.__spotifyIframeApi) {
      initController(window.__spotifyIframeApi);
    } else {
      window.onSpotifyIframeApiReady = (IFrameAPI) => {
        window.__spotifyIframeApi = IFrameAPI;
        initController(IFrameAPI);
      };

      if (!document.querySelector('script[src="https://open.spotify.com/embed/iframe-api/v1"]')) {
        const script = document.createElement("script");
        script.src = "https://open.spotify.com/embed/iframe-api/v1";
        script.async = true;
        document.body.appendChild(script);
      }
    }

    return () => {
      mounted = false;
      controllerRef.current?.destroy?.();
      controllerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // React to theme switch: swap playlist & show notification toast
  useEffect(() => {
    if (prevThemeRef.current === theme) return;
    prevThemeRef.current = theme;

    const nextTrack = THEME_TRACKS[theme][0];
    setActiveTrack(nextTrack);

    if (controllerRef.current) {
      controllerRef.current.loadUri(nextTrack.uri);
      if (playingRef.current && controllerRef.current.play) {
        controllerRef.current.play();
      }
    }

    setToast(`${theme} theme · music switched to "${nextTrack.title}"`);
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [theme]);

  const handleTogglePlay = () => {
    if (controllerRef.current) {
      controllerRef.current.togglePlay();
      const nextPlaying = !playing;
      setPlaying(nextPlaying);
      if (nextPlaying) {
        setHovered(true);
      }
    }
  };

  // On mobile/scroll: automatically close the pop-up when the user scrolls
  useEffect(() => {
    if (!hovered) return;
    let startY = window.scrollY;
    const onScroll = () => {
      if (Math.abs(window.scrollY - startY) > 12) {
        setHovered(false);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [hovered]);

  const handleSelectTrack = (track: SpotifyTrack) => {
    setActiveTrack(track);
    if (controllerRef.current) {
      controllerRef.current.loadUri(track.uri);
      if (controllerRef.current.play) {
        controllerRef.current.play();
      } else {
        controllerRef.current.togglePlay();
      }
      setPlaying(true);
    }
  };

  const shadowAccent = theme === "forest" ? "#6B9071" : "#CA2851";
  const activeShadow = theme === "forest" ? "#AEC3B0" : "#FFB173";

  return (
    <>
      {/* Theme + Music change notification toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            style={{ boxShadow: `3px 3px 0px ${shadowAccent}` }}
            className="fixed top-5 left-1/2 z-[70] flex -translate-x-1/2 items-center gap-2 rounded-none border-[1.5px] border-foreground bg-card/95 px-4 py-2 font-mono text-micro text-foreground backdrop-blur-md"
          >
            <MusicNotes size={14} weight="duotone" className="text-[var(--accent-3)]" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="pointer-events-none fixed right-5 bottom-5 z-50 flex flex-col items-end">
        {/* Keep Spotify iframe mounted so audio continues playing when not hovered */}
        <div
          onMouseEnter={openPopover}
          onMouseLeave={scheduleClosePopover}
          style={{ boxShadow: `3px 3px 0px ${shadowAccent}` }}
          className={[
            "mb-2.5 w-72 rounded-none border-[1.5px] border-foreground bg-card/95 p-2.5 backdrop-blur-md transition-all duration-200",
            hovered
              ? "pointer-events-auto translate-y-0 opacity-100"
              : "pointer-events-none translate-y-2 opacity-0",
          ].join(" ")}
        >
          <div className="mb-2 flex items-center justify-between border-b border-border px-1 pb-1.5 font-mono text-micro text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <MusicNotes size={12} weight="duotone" className="text-[var(--accent-3)]" />
              <span>listen to what i like</span>
            </span>
            <span>0{tracks.length}</span>
          </div>

          <div className="mb-2 overflow-hidden border border-border bg-[#0B0A0A]">
            <div ref={embedContainerRef} />
          </div>

          <div className="space-y-1">
            {tracks.map((track, idx) => {
              const isCurrent = activeTrack.id === track.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  data-cursor="pointer"
                  onClick={() => handleSelectTrack(track)}
                  className={[
                    "flex w-full items-center justify-between px-2 py-1.5 text-left font-mono text-micro transition-colors",
                    isCurrent
                      ? "bg-[var(--accent-4)] text-[#0B0A0A]"
                      : "text-foreground hover:bg-secondary",
                  ].join(" ")}
                >
                  <div className="min-w-0">
                    <div className="truncate font-medium">
                      0{idx + 1} · {track.title}
                    </div>
                    <div
                      className={[
                        "truncate text-[10px]",
                        isCurrent ? "text-[#0B0A0A]/70" : "text-muted-foreground",
                      ].join(" ")}
                    >
                      {track.subtitle}
                    </div>
                  </div>
                  {isCurrent && playing && <SpeakerHigh size={13} weight="fill" className="shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Sticky Main Trigger Button — directly toggles Spotify playback */}
        <button
          type="button"
          data-cursor="pointer"
          onMouseEnter={openPopover}
          onMouseLeave={scheduleClosePopover}
          onClick={handleTogglePlay}
          disabled={!ready}
          aria-pressed={playing}
          aria-label={playing ? "Pause music" : "Listen to what i like"}
          style={{ boxShadow: playing ? `3px 3px 0px ${activeShadow}` : `3px 3px 0px ${shadowAccent}` }}
          className="pointer-events-auto inline-flex items-center gap-2.5 rounded-none border-[1.5px] border-foreground bg-card/95 px-3.5 py-2 font-mono text-micro text-foreground backdrop-blur-md transition-transform duration-150 hover:-translate-y-0.5 disabled:opacity-70"
        >
          <span className="flex h-5 w-5 items-center justify-center bg-[var(--accent-4)] text-[#0B0A0A]">
            {playing ? <Pause size={11} weight="fill" /> : <Play size={11} weight="fill" />}
          </span>

          <span>{playing ? activeTrack.title : "Listen to what i like"}</span>

          {/* Live 3-bar equalizer */}
          <span className="flex h-3 items-end gap-[2px]" aria-hidden="true">
            <span
              className={[
                "w-[2px] bg-[var(--accent-2)] transition-all",
                playing ? "h-3 animate-pulse" : "h-1 opacity-40",
              ].join(" ")}
            />
            <span
              className={[
                "w-[2px] bg-[var(--accent-3)] transition-all",
                playing ? "h-2 animate-pulse [animation-delay:150ms]" : "h-1.5 opacity-40",
              ].join(" ")}
            />
            <span
              className={[
                "w-[2px] bg-[var(--accent-4)] transition-all",
                playing ? "h-2.5 animate-pulse [animation-delay:300ms]" : "h-1 opacity-40",
              ].join(" ")}
            />
          </span>
        </button>
      </div>
    </>
  );
}
