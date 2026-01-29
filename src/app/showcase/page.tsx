"use client";

import { useState, useMemo, useRef } from "react";
import { VideoAnalyzerHero } from "@/components/ui/video-analyzer-hero";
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
  duration: string;
  mood: string;
  moodConfidence: number;
  contentType: string;
  contentTypeConfidence: number;
  genre: string;
  genreConfidence: number;
  attentionTime: string;
  viewability: string;
  engagementRate: string;
  scanLabels: [string, string, string];
  matchedAd: MatchedAd;
}

const videos: VideoContent[] = [
  {
    id: "1",
    title: "Waterfall Between Green Hills",
    url: "https://assets.mixkit.co/active_storage/video_items/100174/1721166924/100174-video-1080.mp4",
    duration: "0:14",
    mood: "Calm",
    moodConfidence: 94,
    contentType: "Short Film",
    contentTypeConfidence: 87,
    genre: "Nature",
    genreConfidence: 91,
    attentionTime: "4.02s",
    viewability: "54.99%",
    engagementRate: "9.2%",
    scanLabels: ["color: green", "motion: slow", "scene: landscape"],
    matchedAd: {
      brand: "Patagonia",
      headline: "Built for the Wild",
      matchScore: 96,
      matchReasons: ["Nature content", "Calm aesthetic"],
      videoUrl: "https://assets.mixkit.co/videos/51501/51501-1080.mp4",
      ctaText: "Shop Now",
    },
  },
  {
    id: "2",
    title: "River Passing Through a Forest",
    url: "https://assets.mixkit.co/videos/51447/51447-1080.mp4",
    duration: "0:12",
    mood: "Calm",
    moodConfidence: 92,
    contentType: "Short Film",
    contentTypeConfidence: 85,
    genre: "Nature",
    genreConfidence: 93,
    attentionTime: "3.87s",
    viewability: "61.20%",
    engagementRate: "8.4%",
    scanLabels: ["color: blue-green", "motion: flowing", "scene: forest"],
    matchedAd: {
      brand: "REI Co-op",
      headline: "Experience the Outdoors",
      matchScore: 94,
      matchReasons: ["Nature genre", "Adventure seekers"],
      videoUrl: "https://assets.mixkit.co/videos/41576/41576-1080.mp4",
      ctaText: "Explore",
    },
  },
  {
    id: "3",
    title: "Aerial Wave Crashing onto Shore",
    url: "https://assets.mixkit.co/videos/48525/48525-1080.mp4",
    duration: "0:15",
    mood: "Dramatic",
    moodConfidence: 89,
    contentType: "Short Film",
    contentTypeConfidence: 91,
    genre: "Nature",
    genreConfidence: 95,
    attentionTime: "5.12s",
    viewability: "72.10%",
    engagementRate: "11.8%",
    scanLabels: ["color: blue", "motion: dynamic", "scene: ocean"],
    matchedAd: {
      brand: "Corona",
      headline: "Find Your Beach",
      matchScore: 92,
      matchReasons: ["Ocean imagery", "Relaxation theme"],
      videoUrl: "https://assets.mixkit.co/videos/44392/44392-1080.mp4",
      ctaText: "Discover",
    },
  },
  {
    id: "4",
    title: "Corporate City at Night",
    url: "https://assets.mixkit.co/videos/49845/49845-1080.mp4",
    duration: "0:20",
    mood: "Intense",
    moodConfidence: 88,
    contentType: "Documentary",
    contentTypeConfidence: 84,
    genre: "Travel",
    genreConfidence: 86,
    attentionTime: "4.55s",
    viewability: "58.30%",
    engagementRate: "7.9%",
    scanLabels: ["color: neon", "motion: steady", "scene: urban"],
    matchedAd: {
      brand: "American Express",
      headline: "Don't Live Life Without It",
      matchScore: 91,
      matchReasons: ["Urban lifestyle", "Business travel"],
      videoUrl: "https://assets.mixkit.co/videos/34563/34563-1080.mp4",
      ctaText: "Apply Now",
    },
  },
  {
    id: "5",
    title: "Pedestrian Walk in Tokyo",
    url: "https://assets.mixkit.co/videos/4231/4231-1080.mp4",
    duration: "0:18",
    mood: "Energetic",
    moodConfidence: 93,
    contentType: "Vlog",
    contentTypeConfidence: 88,
    genre: "Travel",
    genreConfidence: 94,
    attentionTime: "3.21s",
    viewability: "49.80%",
    engagementRate: "12.1%",
    scanLabels: ["color: vibrant", "motion: busy", "scene: street"],
    matchedAd: {
      brand: "Japan Airlines",
      headline: "Fly Into Tomorrow",
      matchScore: 97,
      matchReasons: ["Japan content", "Travel intent"],
      videoUrl: "https://assets.mixkit.co/videos/42851/42851-1080.mp4",
      ctaText: "Book Now",
    },
  },
  {
    id: "6",
    title: "Street with People at Dusk",
    url: "https://assets.mixkit.co/videos/3428/3428-1080.mp4",
    duration: "0:10",
    mood: "Melancholic",
    moodConfidence: 86,
    contentType: "Short Film",
    contentTypeConfidence: 82,
    genre: "Travel",
    genreConfidence: 79,
    attentionTime: "2.98s",
    viewability: "44.50%",
    engagementRate: "6.3%",
    scanLabels: ["color: warm", "motion: slow", "scene: evening"],
    matchedAd: {
      brand: "Calm",
      headline: "Find Your Peace",
      matchScore: 89,
      matchReasons: ["Reflective mood", "Evening setting"],
      videoUrl: "https://assets.mixkit.co/videos/44392/44392-1080.mp4",
      ctaText: "Try Free",
    },
  },
  {
    id: "7",
    title: "DJ Turntable Session",
    url: "https://assets.mixkit.co/videos/830/830-1080.mp4",
    duration: "0:16",
    mood: "Energetic",
    moodConfidence: 96,
    contentType: "Music Video",
    contentTypeConfidence: 92,
    genre: "Music",
    genreConfidence: 94,
    attentionTime: "4.78s",
    viewability: "67.40%",
    engagementRate: "14.2%",
    scanLabels: ["audio: beats", "motion: fast", "scene: nightclub"],
    matchedAd: {
      brand: "Spotify",
      headline: "Music for Every Moment",
      matchScore: 98,
      matchReasons: ["Music content", "High energy"],
      videoUrl: "https://assets.mixkit.co/videos/44147/44147-1080.mp4",
      ctaText: "Listen Free",
    },
  },
  {
    id: "8",
    title: "Pianist on Blue Stage",
    url: "https://assets.mixkit.co/videos/44147/44147-1080.mp4",
    duration: "0:22",
    mood: "Uplifting",
    moodConfidence: 91,
    contentType: "Music Video",
    contentTypeConfidence: 94,
    genre: "Music",
    genreConfidence: 96,
    attentionTime: "5.44s",
    viewability: "71.20%",
    engagementRate: "10.5%",
    scanLabels: ["audio: piano", "motion: graceful", "scene: stage"],
    matchedAd: {
      brand: "Steinway & Sons",
      headline: "The Sound of Perfection",
      matchScore: 95,
      matchReasons: ["Piano content", "Premium audience"],
      videoUrl: "https://assets.mixkit.co/videos/51501/51501-1080.mp4",
      ctaText: "Experience",
    },
  },
];

interface SidebarItem {
  id: string;
  label: string;
}

export default function ShowcasePage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeInsight, setActiveInsight] = useState("video-analysis");
  const [insights, setInsights] = useState<SidebarItem[]>([
    { id: "video-analysis", label: "Video Analysis" },
    { id: "mood-breakdown", label: "Mood Breakdown" },
    { id: "genre-insights", label: "Genre Insights" },
  ]);

  const [brand, setBrand] = useState("");
  const [vertical, setVertical] = useState("");
  const [region, setRegion] = useState("");
  const [outcome, setOutcome] = useState("");

  const [search, setSearch] = useState("");
  const [selectedVideo, setSelectedVideo] = useState<VideoContent>(videos[6]); // Default to DJ video

  const filteredVideos = useMemo(() => {
    return videos.filter((video) => {
      if (search && !video.title.toLowerCase().includes(search.toLowerCase())) {
        return false;
      }
      return true;
    });
  }, [search]);

  function removeInsight(id: string) {
    setInsights((prev) => prev.filter((i) => i.id !== id));
    if (activeInsight === id && insights.length > 1) {
      setActiveInsight(insights.find((i) => i.id !== id)?.id || "");
    }
  }

  function handleSelectVideo(video: VideoContent) {
    setSelectedVideo(video);
    // Scroll to top to see the hero
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between border-b border-border px-4 py-3 bg-white">
        <div className="flex items-center gap-3">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center">
              <svg className="h-5 w-5 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2" />
                <line x1="12" y1="22" x2="12" y2="15.5" />
                <polyline points="22 8.5 12 15.5 2 8.5" />
              </svg>
            </div>
            <span className="text-lg font-semibold text-foreground">
              video<span className="text-primary">showcase</span>
            </span>
          </div>
          <span className="text-muted-foreground">›</span>
          <span className="text-sm text-foreground font-medium">Content Analysis Demo</span>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-xs text-muted">
            <span className="font-medium text-foreground">Data period</span> Jan 1, 2026 to Jan 30, 2026
          </span>
          <div className="h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-semibold">
            JD
          </div>
        </div>
      </header>

      {/* Filter Bar */}
      <div className="flex items-center gap-3 border-b border-border px-4 py-3 bg-white">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 text-muted hover:text-foreground transition-colors"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        {/* Brand */}
        <div className="flex items-center gap-2 border border-border rounded-lg px-3 py-1.5 bg-white min-w-[140px]">
          <svg className="h-4 w-4 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Brand"
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            className="text-sm bg-transparent outline-none w-full text-foreground placeholder:text-muted-foreground"
          />
        </div>

        {/* Vertical */}
        <SelectField value={vertical} onChange={setVertical} placeholder="Vertical" options={["Retail", "Tech", "Media", "Finance"]} />

        {/* Outcome */}
        <SelectField value={outcome} onChange={setOutcome} placeholder="Outcome" options={["Awareness", "Consideration", "Conversion"]} />

        {/* Region */}
        <div className="flex items-center gap-2 border border-border rounded-lg px-3 py-1.5 bg-white min-w-[160px]">
          <svg className="h-4 w-4 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <circle cx="12" cy="12" r="10" />
            <path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
          </svg>
          <select
            value={region}
            onChange={(e) => setRegion(e.target.value)}
            className="text-sm bg-transparent outline-none flex-1 text-foreground appearance-none cursor-pointer"
          >
            <option value="">North America</option>
            <option value="eu">Europe</option>
            <option value="apac">APAC</option>
          </select>
          <svg className="h-4 w-4 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>

        <div className="flex-1" />

        <button className="px-4 py-1.5 text-sm font-medium border border-border rounded-full hover:bg-input transition-colors">
          Deck
        </button>
        <button className="px-4 py-1.5 text-sm font-medium bg-primary text-primary-foreground rounded-full hover:bg-primary-hover transition-colors">
          Microsite
        </button>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside
          className={clsx(
            "border-r border-border bg-white transition-all duration-200 flex flex-col",
            sidebarOpen ? "w-56" : "w-0 overflow-hidden"
          )}
        >
          <div className="p-3 flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-medium text-foreground">
              <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
              My Insights
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="p-1 rounded hover:bg-input transition-colors"
            >
              <svg className="h-4 w-4 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          </div>

          <div className="px-3 pb-3">
            <button className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground text-sm font-medium rounded-lg px-3 py-2 hover:bg-primary-hover transition-colors">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add New Insight
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-2 space-y-1">
            {insights.map((insight) => (
              <div
                key={insight.id}
                className={clsx(
                  "flex items-center justify-between rounded-lg px-3 py-2 text-sm cursor-pointer transition-colors group",
                  activeInsight === insight.id
                    ? "bg-white border-l-2 border-l-primary text-foreground font-medium shadow-sm"
                    : "text-muted hover:bg-input hover:text-foreground"
                )}
                onClick={() => setActiveInsight(insight.id)}
              >
                <span className="truncate">{insight.label}</span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    removeInsight(insight.id);
                  }}
                  className="opacity-0 group-hover:opacity-100 p-0.5 hover:bg-input rounded transition-all"
                >
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-6 bg-gray-50/50">
          {/* Match Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <MatchCard label="Mood Match" value={selectedVideo.moodConfidence} icon="mood" color="green" />
            <MatchCard label="Content Type Match" value={selectedVideo.contentTypeConfidence} icon="content" color="blue" />
            <MatchCard label="Genre Match" value={selectedVideo.genreConfidence} icon="genre" color="green" />
          </div>

          {/* Hero */}
          <div className="bg-white rounded-xl border border-border p-6 mb-6">
            <VideoAnalyzerHero
              key={selectedVideo.id}
              video={selectedVideo}
            />
          </div>

          {/* Search */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-foreground mb-3">Select Content to Analyze</h3>
            <div className="flex items-center gap-2 border border-border rounded-lg px-3 py-2 bg-white max-w-md">
              <svg className="h-4 w-4 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search videos..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="text-sm bg-transparent outline-none w-full text-foreground placeholder:text-muted-foreground"
              />
            </div>
          </div>

          {/* Results */}
          <p className="text-sm text-muted mb-4">
            {filteredVideos.length} {filteredVideos.length === 1 ? "video" : "videos"} available
          </p>

          {/* Video Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredVideos.map((video) => (
              <VideoCard
                key={video.id}
                video={video}
                isSelected={selectedVideo.id === video.id}
                onSelect={() => handleSelectVideo(video)}
              />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

function SelectField({
  value,
  onChange,
  placeholder,
  options,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  options: string[];
}) {
  return (
    <div className="flex items-center gap-2 border border-border rounded-lg px-3 py-1.5 bg-white min-w-[120px]">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="text-sm bg-transparent outline-none flex-1 text-foreground appearance-none cursor-pointer"
      >
        <option value="">{placeholder}</option>
        {options.map((opt) => (
          <option key={opt} value={opt}>{opt}</option>
        ))}
      </select>
      <svg className="h-4 w-4 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </svg>
    </div>
  );
}

function MatchCard({
  label,
  value,
  icon,
  color,
}: {
  label: string;
  value: number;
  icon: "mood" | "content" | "genre";
  color: "green" | "blue";
}) {
  const iconPaths: Record<string, string> = {
    mood: "M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z",
    content: "M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10",
    genre: "M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z",
  };

  return (
    <div className="bg-white rounded-xl border border-border p-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-muted">{label}</span>
        <svg
          className={clsx("h-5 w-5", color === "green" ? "text-primary" : "text-chart-blue")}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={iconPaths[icon]} />
        </svg>
      </div>
      <div className="text-2xl font-bold text-foreground mb-2">{value}%</div>
      <div className="h-1.5 rounded-full bg-input overflow-hidden">
        <div
          className={clsx(
            "h-full rounded-full transition-all",
            color === "green" ? "bg-primary" : "bg-chart-blue"
          )}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

function VideoCard({
  video,
  isSelected,
  onSelect,
}: {
  video: VideoContent;
  isSelected: boolean;
  onSelect: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  function handleMouseEnter() {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
      setPlaying(true);
    }
  }

  function handleMouseLeave() {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
      setPlaying(false);
    }
  }

  return (
    <div
      className={clsx(
        "bg-white rounded-xl border p-5 transition-all cursor-pointer",
        isSelected
          ? "border-primary ring-2 ring-primary/20 shadow-lg"
          : "border-border hover:border-primary/50 hover:shadow-md"
      )}
      onClick={onSelect}
    >
      {/* Selected indicator */}
      {isSelected && (
        <div className="flex items-center gap-2 mb-3 text-primary">
          <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="text-xs font-semibold uppercase tracking-wider">Currently Analyzing</span>
        </div>
      )}

      {/* TV mockup */}
      <div className="relative mx-auto mb-4">
        <div
          className={clsx(
            "relative rounded-lg border-[6px] bg-black overflow-hidden shadow-xl transition-all",
            isSelected ? "border-primary/70" : "border-foreground/90"
          )}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {/* Screen */}
          <div className="relative aspect-video bg-black overflow-hidden">
            <video
              ref={videoRef}
              src={video.url}
              muted
              loop
              playsInline
              preload="metadata"
              className="h-full w-full object-cover"
            />
            {!playing && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                <div className="h-12 w-12 rounded-full bg-white/90 flex items-center justify-center">
                  <svg className="h-5 w-5 text-foreground ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
            )}
            <span className="absolute bottom-2 right-2 rounded bg-black/70 px-1.5 py-0.5 text-[10px] text-white font-medium">
              {video.duration}
            </span>
          </div>
        </div>
        {/* TV Stand */}
        <div className={clsx(
          "mx-auto mt-0 h-4 w-16 rounded-b-lg transition-colors",
          isSelected ? "bg-primary/70" : "bg-foreground/90"
        )} />
        <div className={clsx(
          "mx-auto h-1.5 w-24 rounded-b-md transition-colors",
          isSelected ? "bg-primary/50" : "bg-foreground/70"
        )} />
      </div>

      {/* Title */}
      <h3 className="text-sm font-semibold text-foreground mb-3 text-center">{video.title}</h3>

      {/* Format Benchmarks */}
      <div className="mb-4">
        <h4 className="text-sm font-semibold text-foreground mb-2">Format Benchmarks</h4>
        <div className="flex flex-wrap gap-2">
          <MetricChip icon="star" label="Attention Time" value={video.attentionTime} />
          <MetricChip icon="eye" label="Viewability" value={video.viewability} />
          <MetricChip icon="chart" label="Engagement" value={video.engagementRate} />
        </div>
      </div>

      {/* Taxonomy */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        <span className="inline-flex items-center rounded-full border border-primary text-primary px-2 py-0.5 text-xs font-medium">
          {video.mood}
        </span>
        <span className="inline-flex items-center rounded bg-primary text-primary-foreground px-2 py-0.5 text-xs font-medium">
          {video.contentType}
        </span>
        <span className="inline-flex items-center rounded bg-success-light text-primary px-2 py-0.5 text-xs font-medium">
          {video.genre}
        </span>
      </div>

      {/* Matched Ad Preview */}
      <div className="border-t border-border pt-3 mt-3">
        <p className="text-xs text-muted mb-1">Matched Ad Partner</p>
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-foreground">{video.matchedAd.brand}</span>
          <span className="text-xs font-bold text-primary">{video.matchedAd.matchScore}% match</span>
        </div>
      </div>

      {/* CTA */}
      <button
        className={clsx(
          "w-full flex items-center justify-center gap-2 text-sm font-medium rounded-full px-4 py-2 mt-4 transition-colors",
          isSelected
            ? "bg-primary/10 text-primary border border-primary"
            : "bg-primary text-primary-foreground hover:bg-primary-hover"
        )}
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isSelected ? "M5 13l4 4L19 7" : "M9 5l7 7-7 7"} />
        </svg>
        {isSelected ? "Selected" : "Analyze This Video"}
      </button>
    </div>
  );
}

function MetricChip({ icon, label, value }: { icon: "star" | "eye" | "chart"; label: string; value: string }) {
  const icons: Record<string, string> = {
    star: "M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z",
    eye: "M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z",
    chart: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6",
  };

  return (
    <div className="inline-flex items-center gap-1.5 border border-border rounded-full px-2.5 py-1 text-xs">
      <svg className="h-3.5 w-3.5 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={icons[icon]} />
      </svg>
      <span className="text-muted">{label}</span>
      <span className="font-medium text-foreground">{value}</span>
    </div>
  );
}
