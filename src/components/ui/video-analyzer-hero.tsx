"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import clsx from "clsx";

interface MatchedAd {
  brand: string;
  headline: string;
  matchScore: number;
  matchReasons: string[];
  videoUrl: string;
  ctaText: string;
}

interface VideoContent {
  id: string;
  title: string;
  url: string;
  mood: string;
  moodConfidence: number;
  contentType: string;
  contentTypeConfidence: number;
  genre: string;
  genreConfidence: number;
  scanLabels: [string, string, string];
  matchedAd: MatchedAd;
}

interface VideoAnalyzerHeroProps {
  video: VideoContent;
}

const TAXONOMY_ICONS = {
  mood: "M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  contentType: "M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z",
  genre: "M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z",
};

type AdType = "in-pod" | "olv" | "pause";
type Phase = "playing" | "scanning" | "processing" | "results" | "ad-break" | "resuming" | "complete" | "paused";

const AD_TYPE_INFO: Record<AdType, { label: string; description: string; icon: string }> = {
  "in-pod": {
    label: "In-Pod Ads",
    description: "Mid-roll ads that play during content",
    icon: "M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  },
  "olv": {
    label: "OLV Ads",
    description: "Pre-roll ads before content starts",
    icon: "M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z",
  },
  "pause": {
    label: "Pause Ads",
    description: "Ads shown when viewer pauses",
    icon: "M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z",
  },
};

export function VideoAnalyzerHero({ video }: VideoAnalyzerHeroProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const adVideoRef = useRef<HTMLVideoElement>(null);
  const [adType, setAdType] = useState<AdType>("in-pod");

  // Build analysis results from video data
  const analysisResults = [
    { category: "Mood", value: video.mood, confidence: video.moodConfidence, icon: TAXONOMY_ICONS.mood },
    { category: "Content Type", value: video.contentType, confidence: video.contentTypeConfidence, icon: TAXONOMY_ICONS.contentType },
    { category: "Genre", value: video.genre, confidence: video.genreConfidence, icon: TAXONOMY_ICONS.genre },
  ];
  const [phase, setPhase] = useState<Phase>("playing");
  const [scanProgress, setScanProgress] = useState(0);
  const [visibleResults, setVisibleResults] = useState(0);
  const [adCountdown, setAdCountdown] = useState(5);
  const [flash, setFlash] = useState(false);
  const [dataPoints, setDataPoints] = useState<{ x: number; y: number; label: string }[]>([]);
  const [userPaused, setUserPaused] = useState(false);
  const animationRef = useRef<number | null>(null);
  const timeoutRefs = useRef<NodeJS.Timeout[]>([]);
  const countdownRef = useRef<NodeJS.Timeout | null>(null);

  const clearTimeouts = useCallback(() => {
    timeoutRefs.current.forEach(clearTimeout);
    timeoutRefs.current = [];
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
      animationRef.current = null;
    }
    if (countdownRef.current) {
      clearInterval(countdownRef.current);
      countdownRef.current = null;
    }
  }, []);

  const startAdCountdown = useCallback((duration: number, onComplete: () => void) => {
    setAdCountdown(duration);
    countdownRef.current = setInterval(() => {
      setAdCountdown((prev) => {
        if (prev <= 1) {
          if (countdownRef.current) clearInterval(countdownRef.current);
          onComplete();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, []);

  const startSequence = useCallback(() => {
    clearTimeouts();
    setPhase("playing");
    setScanProgress(0);
    setVisibleResults(0);
    setAdCountdown(5);
    setFlash(false);
    setDataPoints([]);
    setUserPaused(false);

    // OLV: Pre-roll ad first
    if (adType === "olv") {
      setPhase("ad-break");
      if (adVideoRef.current) {
        adVideoRef.current.currentTime = 0;
        adVideoRef.current.play().catch(() => {});
      }

      startAdCountdown(5, () => {
        setPhase("playing");
        if (adVideoRef.current) adVideoRef.current.pause();
        if (videoRef.current) {
          videoRef.current.currentTime = 0;
          videoRef.current.play().catch(() => {});
        }
      });

      // After ad, start content and scanning
      const t1 = setTimeout(() => {
        // Scanning starts
        setPhase("scanning");
        const startTime = Date.now();
        const duration = 2500;

        function animateScan() {
          const elapsed = Date.now() - startTime;
          const progress = Math.min(elapsed / duration, 1);
          setScanProgress(progress);

          if (progress > 0.2 && progress < 0.25) {
            setDataPoints((prev) => prev.length === 0 ? [{ x: 30, y: 35, label: video.scanLabels[0] }] : prev);
          }
          if (progress > 0.45 && progress < 0.5) {
            setDataPoints((prev) => prev.length === 1 ? [...prev, { x: 55, y: 60, label: video.scanLabels[1] }] : prev);
          }
          if (progress > 0.7 && progress < 0.75) {
            setDataPoints((prev) => prev.length === 2 ? [...prev, { x: 70, y: 40, label: video.scanLabels[2] }] : prev);
          }

          if (progress < 1) {
            animationRef.current = requestAnimationFrame(animateScan);
          } else {
            setFlash(true);
            setTimeout(() => setFlash(false), 400);
            setPhase("processing");
          }
        }
        animationRef.current = requestAnimationFrame(animateScan);
      }, 7500); // After 5s ad + 2.5s content
      timeoutRefs.current.push(t1);

      const t2 = setTimeout(() => setPhase("results"), 10500);
      const t3 = setTimeout(() => setVisibleResults(1), 10700);
      const t4 = setTimeout(() => setVisibleResults(2), 11400);
      const t5 = setTimeout(() => setVisibleResults(3), 12100);
      const t6 = setTimeout(() => setPhase("complete"), 13000);
      timeoutRefs.current.push(t2, t3, t4, t5, t6);

      return;
    }

    // In-Pod & Pause: Start with content
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }

    // After 2.5s of content, start scanning
    const t1 = setTimeout(() => {
      setPhase("scanning");
      const startTime = Date.now();
      const duration = 2500;

      function animateScan() {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        setScanProgress(progress);

        if (progress > 0.2 && progress < 0.25) {
          setDataPoints((prev) => prev.length === 0 ? [{ x: 30, y: 35, label: video.scanLabels[0] }] : prev);
        }
        if (progress > 0.45 && progress < 0.5) {
          setDataPoints((prev) => prev.length === 1 ? [...prev, { x: 55, y: 60, label: video.scanLabels[1] }] : prev);
        }
        if (progress > 0.7 && progress < 0.75) {
          setDataPoints((prev) => prev.length === 2 ? [...prev, { x: 70, y: 40, label: video.scanLabels[2] }] : prev);
        }

        if (progress < 1) {
          animationRef.current = requestAnimationFrame(animateScan);
        } else {
          setFlash(true);
          setTimeout(() => setFlash(false), 400);
          setPhase("processing");
        }
      }
      animationRef.current = requestAnimationFrame(animateScan);
    }, 2500);
    timeoutRefs.current.push(t1);

    // Processing phase → results
    const t2 = setTimeout(() => setPhase("results"), 5500);
    const t3 = setTimeout(() => setVisibleResults(1), 5700);
    const t4 = setTimeout(() => setVisibleResults(2), 6400);
    const t5 = setTimeout(() => setVisibleResults(3), 7100);
    timeoutRefs.current.push(t2, t3, t4, t5);

    // In-Pod: Mid-roll ad after results
    if (adType === "in-pod") {
      const t6 = setTimeout(() => {
        setPhase("ad-break");
        if (videoRef.current) videoRef.current.pause();
        if (adVideoRef.current) {
          adVideoRef.current.currentTime = 0;
          adVideoRef.current.play().catch(() => {});
        }
        startAdCountdown(5, () => {
          setPhase("resuming");
          if (adVideoRef.current) adVideoRef.current.pause();
          if (videoRef.current) videoRef.current.play().catch(() => {});
        });
      }, 8500);
      timeoutRefs.current.push(t6);

      const t7 = setTimeout(() => setPhase("complete"), 15500);
      timeoutRefs.current.push(t7);
    }

    // Pause: Auto-pause to demonstrate pause ad
    if (adType === "pause") {
      const t6 = setTimeout(() => {
        setPhase("paused");
        setUserPaused(true);
        if (videoRef.current) videoRef.current.pause();
      }, 8500);
      timeoutRefs.current.push(t6);
    }
  }, [adType, clearTimeouts, startAdCountdown]);

  // Handle ad type change
  const handleAdTypeChange = useCallback((newType: AdType) => {
    setAdType(newType);
    clearTimeouts();
    setPhase("playing");
    setScanProgress(0);
    setVisibleResults(0);
    setUserPaused(false);
  }, [clearTimeouts]);

  // Start sequence when ad type changes
  useEffect(() => {
    const timer = setTimeout(() => {
      startSequence();
    }, 300);
    return () => {
      clearTimeout(timer);
      clearTimeouts();
    };
  }, [adType, startSequence, clearTimeouts]);

  // Handle user clicking to pause/resume (for pause ads)
  const handleVideoClick = useCallback(() => {
    if (adType !== "pause") return;
    if (phase === "complete" || phase === "scanning" || phase === "processing") return;

    if (userPaused) {
      // Resume from pause
      setUserPaused(false);
      setPhase("resuming");
      if (videoRef.current) videoRef.current.play().catch(() => {});
      const t = setTimeout(() => setPhase("complete"), 2000);
      timeoutRefs.current.push(t);
    } else if (phase === "playing" || phase === "results" || phase === "resuming") {
      // User pauses
      setUserPaused(true);
      setPhase("paused");
      if (videoRef.current) videoRef.current.pause();
    }
  }, [adType, phase, userPaused]);

  const isAnalyzing = phase === "scanning" || phase === "processing";
  const isAdBreak = phase === "ad-break";
  const isPaused = phase === "paused";

  // Phases where main video should be playing
  const mainVideoShouldPlay = phase === "playing" || phase === "scanning" || phase === "processing" || phase === "results" || phase === "resuming";
  const adVideoShouldPlay = phase === "ad-break";

  // Prevent browser from pausing videos when scrolled out of view
  useEffect(() => {
    const mainVideo = videoRef.current;
    const adVideo = adVideoRef.current;

    const handleMainVideoPause = () => {
      // Only resume if we're in a phase where main video should be playing
      if (mainVideo && mainVideoShouldPlay) {
        mainVideo.play().catch(() => {});
      }
    };

    const handleAdVideoPause = () => {
      // Only resume if we're in ad-break phase
      if (adVideo && adVideoShouldPlay) {
        adVideo.play().catch(() => {});
      }
    };

    // Listen for unintended pause events (from browser visibility changes)
    mainVideo?.addEventListener("pause", handleMainVideoPause);
    adVideo?.addEventListener("pause", handleAdVideoPause);

    return () => {
      mainVideo?.removeEventListener("pause", handleMainVideoPause);
      adVideo?.removeEventListener("pause", handleAdVideoPause);
    };
  }, [mainVideoShouldPlay, adVideoShouldPlay]);

  return (
    <div className="relative flex flex-col items-center gap-8 py-8">
      {/* Ad Type Selector */}
      <div className="relative z-20 flex flex-col items-center gap-3">
        <h3 className="text-sm font-semibold text-muted uppercase tracking-wider">Select Ad Product</h3>
        <div className="flex gap-2 p-1 bg-input rounded-xl">
          {(Object.keys(AD_TYPE_INFO) as AdType[]).map((type) => (
            <button
              key={type}
              onClick={() => handleAdTypeChange(type)}
              className={clsx(
                "flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all",
                adType === type
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "text-muted hover:text-foreground hover:bg-white/50"
              )}
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={AD_TYPE_INFO[type].icon} />
              </svg>
              {AD_TYPE_INFO[type].label}
            </button>
          ))}
        </div>
        <p className="text-xs text-muted">{AD_TYPE_INFO[adType].description}</p>
      </div>

      {/* Ambient glow behind TV */}
      <div
        className={clsx(
          "absolute top-[20%] left-1/2 -translate-x-1/2 w-[80%] h-[40%] rounded-full blur-[100px] transition-opacity duration-1000 pointer-events-none",
          isAnalyzing ? "opacity-40 bg-primary" : "opacity-0 bg-transparent"
        )}
      />

      {/* TV Frame */}
      <div className="relative z-10">
        <div
          onClick={handleVideoClick}
          className={clsx(
            "relative rounded-2xl border-[8px] bg-black overflow-hidden transition-shadow duration-700",
            "w-[360px] h-[225px] sm:w-[600px] sm:h-[375px] md:w-[800px] md:h-[500px] lg:w-[960px] lg:h-[600px]",
            adType === "pause" && !isAnalyzing && "cursor-pointer",
            isAnalyzing
              ? "border-primary/70 shadow-[0_0_60px_10px_rgba(48,197,155,0.3)]"
              : "border-foreground/90 shadow-2xl"
          )}
        >
          {/* Main Content Video */}
          <video
            ref={videoRef}
            src={video.url}
            muted
            loop
            playsInline
            preload="auto"
            disablePictureInPicture
            className={clsx(
              "h-full w-full object-cover transition-opacity duration-500",
              isAdBreak ? "opacity-0" : "opacity-100"
            )}
            style={{ contentVisibility: "visible" }}
          />

          {/* Ad Video (full screen in TV during ad break) */}
          <video
            ref={adVideoRef}
            src={video.matchedAd.videoUrl}
            muted
            loop
            playsInline
            preload="auto"
            disablePictureInPicture
            className={clsx(
              "absolute inset-0 h-full w-full object-cover transition-opacity duration-500",
              isAdBreak ? "opacity-100" : "opacity-0 pointer-events-none"
            )}
            style={{ contentVisibility: "visible" }}
          />

          {/* Ad Break Overlay UI (In-Pod & OLV) */}
          {isAdBreak && (
            <>
              {/* "Ad" badge top-left */}
              <div className="absolute top-4 left-4 sm:top-6 sm:left-6 z-20 animate-[fadeIn_0.3s_ease-out]">
                <div className="flex items-center gap-2">
                  <div className="px-3 py-1.5 rounded-lg bg-yellow-500 text-black text-xs sm:text-sm font-bold uppercase tracking-wider shadow-lg">
                    {adType === "olv" ? "Pre-Roll Ad" : "Ad"}
                  </div>
                  <div className="px-3 py-1.5 rounded-lg bg-black/80 backdrop-blur-sm text-white text-xs sm:text-sm font-medium">
                    {adType === "olv" ? `Content starts in ${adCountdown}s` : `Video resumes in ${adCountdown}s`}
                  </div>
                </div>
              </div>

              {/* Match indicator top-right */}
              <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 animate-[fadeIn_0.3s_ease-out]">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary/90 backdrop-blur-sm shadow-lg">
                  <svg className="h-4 w-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-xs sm:text-sm font-bold text-white">{video.matchedAd.matchScore}% Content Match</span>
                </div>
              </div>

              {/* Brand CTA bottom */}
              <div className="absolute bottom-0 inset-x-0 z-20 animate-[fadeIn_0.3s_ease-out]">
                <div className="bg-gradient-to-t from-black/90 via-black/60 to-transparent px-6 py-6 sm:px-10 sm:py-8">
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <p className="text-lg sm:text-2xl font-bold text-white mb-1">{video.matchedAd.brand}</p>
                      <p className="text-sm sm:text-lg text-white/80">{video.matchedAd.headline}</p>
                      <div className="flex gap-2 mt-2">
                        {video.matchedAd.matchReasons.map((reason, i) => (
                          <span
                            key={i}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/10 text-[10px] sm:text-xs font-medium text-white/90"
                          >
                            <svg className="h-2.5 w-2.5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                            </svg>
                            {reason}
                          </span>
                        ))}
                      </div>
                    </div>
                    <button className="flex items-center gap-2 bg-primary hover:bg-primary-hover text-white font-semibold text-sm sm:text-base px-5 py-2.5 sm:px-6 sm:py-3 rounded-full transition-colors shadow-lg">
                      {video.matchedAd.ctaText}
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Pause Ad Overlay */}
          {isPaused && adType === "pause" && (
            <div className="absolute inset-0 z-20 animate-[fadeIn_0.3s_ease-out]">
              {/* Dimmed background */}
              <div className="absolute inset-0 bg-black/60" />

              {/* Pause indicator */}
              <div className="absolute top-4 left-4 sm:top-6 sm:left-6 z-20">
                <div className="flex items-center gap-2">
                  <div className="px-3 py-1.5 rounded-lg bg-white/90 text-black text-xs sm:text-sm font-bold uppercase tracking-wider shadow-lg flex items-center gap-2">
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
                    </svg>
                    Paused
                  </div>
                </div>
              </div>

              {/* Centered Ad Card */}
              <div className="absolute inset-0 flex items-center justify-center p-8">
                <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden animate-[fadeIn_0.4s_ease-out]">
                  {/* Ad Image/Video placeholder */}
                  <div className="relative aspect-video bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center">
                    <div className="text-center text-white">
                      <p className="text-4xl sm:text-5xl font-bold mb-2">{video.matchedAd.brand}</p>
                      <p className="text-lg sm:text-xl opacity-90">{video.matchedAd.headline}</p>
                    </div>
                    {/* Match badge */}
                    <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/30 backdrop-blur-sm">
                      <svg className="h-4 w-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-sm font-bold text-white">{video.matchedAd.matchScore}% Match</span>
                    </div>
                  </div>

                  {/* Ad Content */}
                  <div className="p-5">
                    <div className="flex gap-2 mb-4">
                      {video.matchedAd.matchReasons.map((reason, i) => (
                        <span
                          key={i}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary/10 text-xs font-medium text-primary"
                        >
                          <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                          </svg>
                          {reason}
                        </span>
                      ))}
                    </div>
                    <button className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white font-semibold text-sm px-5 py-3 rounded-full transition-colors">
                      {video.matchedAd.ctaText}
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                    <p className="text-center text-xs text-muted mt-3">Click anywhere to resume</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Grid overlay during scanning */}
          {phase === "scanning" && (
            <div
              className="absolute inset-0 pointer-events-none opacity-20"
              style={{
                backgroundImage: "linear-gradient(rgba(48,197,155,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(48,197,155,0.3) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />
          )}

          {/* Scan line */}
          {phase === "scanning" && (
            <div
              className="absolute left-0 right-0 h-[3px] transition-none pointer-events-none"
              style={{
                top: `${scanProgress * 100}%`,
                background: "linear-gradient(90deg, transparent, #30C59B, #30C59B, transparent)",
                boxShadow: "0 0 20px 6px rgba(48,197,155,0.6), 0 0 60px 15px rgba(48,197,155,0.2)",
              }}
            />
          )}

          {/* Scan tint */}
          {phase === "scanning" && (
            <div
              className="absolute inset-x-0 top-0 pointer-events-none"
              style={{
                height: `${scanProgress * 100}%`,
                background: "linear-gradient(180deg, rgba(48,197,155,0.08) 0%, rgba(48,197,155,0.04) 100%)",
              }}
            />
          )}

          {/* Data points detected during scan */}
          {(phase === "scanning" || phase === "processing") && dataPoints.map((point, i) => (
            <div
              key={i}
              className="absolute animate-[fadeIn_0.3s_ease-out] pointer-events-none"
              style={{ left: `${point.x}%`, top: `${point.y}%` }}
            >
              <div className="relative">
                <div className="h-3 w-3 rounded-full border-2 border-primary bg-primary/30 animate-ping" />
                <div className="absolute top-0 left-0 h-3 w-3 rounded-full border-2 border-primary bg-primary/50" />
                <div className="absolute left-5 top-1/2 -translate-y-1/2 whitespace-nowrap rounded bg-black/80 px-2 py-0.5 text-[10px] font-mono text-primary">
                  {point.label}
                </div>
              </div>
            </div>
          ))}

          {/* Flash effect */}
          {flash && (
            <div className="absolute inset-0 bg-primary/30 animate-[flashOut_0.4s_ease-out_forwards] pointer-events-none" />
          )}

          {/* Processing overlay */}
          {phase === "processing" && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[2px] pointer-events-none animate-[fadeIn_0.3s_ease-out]">
              <div className="flex flex-col items-center gap-3">
                <div className="relative h-12 w-12 sm:h-16 sm:w-16">
                  <div className="absolute inset-0 rounded-full border-2 border-primary/30" />
                  <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-primary animate-spin" />
                </div>
                <span className="text-sm font-medium text-white sm:text-base">Classifying content...</span>
              </div>
            </div>
          )}

          {/* Analysis HUD */}
          {(isAnalyzing || phase === "results" || phase === "resuming" || phase === "complete") && !isPaused && (
            <div className="absolute top-4 left-4 sm:top-6 sm:left-6">
              <div className="flex items-center gap-2.5 rounded-lg bg-black/80 backdrop-blur-sm px-4 py-2 shadow-lg">
                {phase === "scanning" ? (
                  <>
                    <span className="relative flex h-3 w-3">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                      <span className="relative inline-flex h-3 w-3 rounded-full bg-primary" />
                    </span>
                    <span className="text-sm font-semibold text-white sm:text-base">
                      Scanning... {Math.round(scanProgress * 100)}%
                    </span>
                  </>
                ) : phase === "processing" ? (
                  <>
                    <span className="relative flex h-3 w-3">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-chart-blue opacity-75" />
                      <span className="relative inline-flex h-3 w-3 rounded-full bg-chart-blue" />
                    </span>
                    <span className="text-sm font-semibold text-white sm:text-base">Processing...</span>
                  </>
                ) : (
                  <>
                    <svg className="h-4 w-4 text-primary sm:h-5 sm:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-sm font-semibold text-white sm:text-base">Analysis Complete</span>
                  </>
                )}
              </div>
            </div>
          )}

          {/* Corner brackets during scanning */}
          {phase === "scanning" && (
            <>
              <Corner position="top-left" />
              <Corner position="top-right" />
              <Corner position="bottom-left" />
              <Corner position="bottom-right" />
            </>
          )}

          {/* Side data readout */}
          {phase === "scanning" && (
            <div className="absolute top-4 right-4 sm:top-6 sm:right-6 flex flex-col gap-1 animate-[fadeIn_0.5s_ease-out]">
              {["frames", "colors", "motion", "audio", "objects"].map((metric, i) => (
                <div key={metric} className="flex items-center gap-2 rounded bg-black/70 px-2 py-0.5">
                  <span className="text-[9px] font-mono text-muted-foreground uppercase sm:text-[10px]">{metric}</span>
                  <div className="h-1 w-10 rounded-full bg-white/20 overflow-hidden sm:w-14">
                    <div
                      className="h-full rounded-full bg-primary transition-all duration-300 ease-out"
                      style={{ width: `${Math.min(scanProgress * 100 + i * 10, 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Click hint for pause ads */}
          {adType === "pause" && phase === "results" && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 animate-[fadeIn_0.5s_ease-out]">
              <div className="px-4 py-2 rounded-full bg-black/70 backdrop-blur-sm text-white text-xs font-medium flex items-center gap-2">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
                </svg>
                Click to pause and see Pause Ad
              </div>
            </div>
          )}

        </div>

        {/* Monitor stand */}
        <div className="mx-auto mt-0 h-6 w-24 rounded-b-lg bg-foreground/90 sm:h-8 sm:w-36 lg:w-44" />
        <div className="mx-auto h-2.5 w-36 rounded-b-md bg-foreground/70 sm:w-48 lg:w-56" />
      </div>

      {/* Taxonomy Results */}
      <div className="relative z-10 flex flex-wrap items-stretch justify-center gap-5 min-h-[100px] sm:gap-6">
        {analysisResults.map((result, i) => (
          <div
            key={result.category}
            className={clsx(
              "flex flex-col items-center gap-2 rounded-2xl border bg-card-bg px-6 py-5 transition-all duration-700 sm:px-8 sm:py-6",
              i < visibleResults
                ? "opacity-100 translate-y-0 scale-100 border-primary/30 shadow-[0_4px_20px_rgba(48,197,155,0.1)]"
                : "opacity-0 translate-y-8 scale-90 border-card-border shadow-none"
            )}
          >
            <div className={clsx(
              "flex items-center justify-center h-9 w-9 rounded-full bg-primary/10 transition-all duration-500 sm:h-10 sm:w-10",
              i < visibleResults ? "scale-100" : "scale-0"
            )}>
              <svg className="h-4 w-4 text-primary sm:h-5 sm:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={result.icon} />
              </svg>
            </div>
            <span className="text-xs font-semibold text-muted uppercase tracking-wider sm:text-sm">
              {result.category}
            </span>
            <span className="text-lg font-bold text-foreground sm:text-xl">{result.value}</span>
            <div className="flex items-center gap-2 mt-1">
              <div className="h-2 w-20 rounded-full bg-input overflow-hidden sm:w-24">
                <div
                  className="h-full rounded-full bg-primary transition-all duration-1000 ease-out"
                  style={{ width: i < visibleResults ? `${result.confidence}%` : "0%" }}
                />
              </div>
              <span className={clsx(
                "text-xs font-bold transition-all duration-500",
                i < visibleResults ? "text-primary opacity-100" : "opacity-0"
              )}>
                {result.confidence}%
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Replay button */}
      {(phase === "complete" || (adType === "pause" && phase === "paused")) && (
        <button
          onClick={startSequence}
          className="relative z-10 flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium text-muted hover:text-foreground hover:border-primary hover:shadow-[0_0_12px_rgba(48,197,155,0.15)] transition-all animate-[fadeIn_0.3s_ease-out]"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Replay Demo
        </button>
      )}
    </div>
  );
}

function Corner({ position }: { position: "top-left" | "top-right" | "bottom-left" | "bottom-right" }) {
  const positionClasses: Record<string, string> = {
    "top-left": "top-5 left-5 border-t-[3px] border-l-[3px] sm:top-8 sm:left-8",
    "top-right": "top-5 right-5 border-t-[3px] border-r-[3px] sm:top-8 sm:right-8",
    "bottom-left": "bottom-5 left-5 border-b-[3px] border-l-[3px] sm:bottom-8 sm:left-8",
    "bottom-right": "bottom-5 right-5 border-b-[3px] border-r-[3px] sm:bottom-8 sm:right-8",
  };

  return (
    <div
      className={clsx(
        "absolute h-8 w-8 border-primary animate-pulse sm:h-12 sm:w-12",
        positionClasses[position]
      )}
      style={{ filter: "drop-shadow(0 0 4px rgba(48,197,155,0.6))" }}
    />
  );
}
