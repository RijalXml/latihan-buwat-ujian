import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  ExternalLink,
  Link2,
  ListMusic,
  Music,
  Pause,
  Play,
  Plus,
  Repeat,
  Repeat1,
  SkipBack,
  SkipForward,
  Trash2,
  Volume2,
  X,
} from 'lucide-react';

export type RepeatMode = 'off' | 'all' | 'one';
export type MediaProvider = 'youtube' | 'spotify';

export interface SavedMediaItem {
  id: string;
  title: string;
  url: string;
  provider: MediaProvider;
  kind: 'track' | 'playlist' | 'album';
  youtubeVideoId?: string;
  youtubePlaylistId?: string;
  spotifyEmbedUrl?: string;
}

interface MusicPlayerProps {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  onPlayingChange: (playing: boolean, trackTitle?: string, hasTrack?: boolean) => void;
}

interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  stopVideo: () => void;
  nextVideo: () => void;
  previousVideo: () => void;
  setVolume: (vol: number) => void;
  setLoop: (loop: boolean) => void;
  loadVideoById: (id: string) => void;
  loadPlaylist: (opts: { list: string; listType: 'playlist'; index?: number }) => void;
  getPlayerState: () => number;
  getVideoData?: () => { title?: string };
  destroy: () => void;
}

declare global {
  interface Window {
    YT?: {
      Player: new (
        element: HTMLElement | string,
        config: {
          height?: string | number;
          width?: string | number;
          videoId?: string;
          playerVars?: Record<string, string | number>;
          events?: {
            onReady?: (event: { target: YTPlayerInstance }) => void;
            onStateChange?: (event: { data: number; target: YTPlayerInstance }) => void;
            onError?: () => void;
          };
        }
      ) => YTPlayerInstance;
      PlayerState?: {
        ENDED: number;
        PLAYING: number;
        PAUSED: number;
      };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

const MEDIA_STORAGE_KEY = 'asas7_embed_music_v1';

interface StoredMusicState {
  queue: SavedMediaItem[];
  activeId: string | null;
  volume: number;
  repeatMode: RepeatMode;
}

const DEFAULT_STORED_STATE: StoredMusicState = {
  queue: [
    {
      id: 'preset_yt_lofi',
      title: 'Lofi Hip Hop Radio — Beats to Study (YouTube)',
      url: 'https://www.youtube.com/watch?v=jfKfPfyJRdk',
      provider: 'youtube',
      kind: 'track',
      youtubeVideoId: 'jfKfPfyJRdk',
    },
  ],
  activeId: null,
  volume: 80,
  repeatMode: 'all',
};

function loadStoredMusic(): StoredMusicState {
  try {
    const raw = localStorage.getItem(MEDIA_STORAGE_KEY);
    if (!raw) return DEFAULT_STORED_STATE;
    const parsed = JSON.parse(raw);
    return {
      queue: Array.isArray(parsed.queue) && parsed.queue.length > 0 ? parsed.queue : DEFAULT_STORED_STATE.queue,
      activeId: typeof parsed.activeId === 'string' ? parsed.activeId : null,
      volume:
        typeof parsed.volume === 'number' ? Math.max(0, Math.min(100, parsed.volume)) : 80,
      repeatMode:
        parsed.repeatMode === 'off' || parsed.repeatMode === 'all' || parsed.repeatMode === 'one'
          ? parsed.repeatMode
          : 'all',
    };
  } catch {
    return DEFAULT_STORED_STATE;
  }
}

function saveStoredMusic(state: StoredMusicState): void {
  try {
    localStorage.setItem(MEDIA_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage error
  }
}

export function parseMusicUrl(rawUrl: string, customTitle?: string): SavedMediaItem | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  let parsed: URL;
  try {
    parsed = new URL(trimmed.startsWith('http') ? trimmed : `https://${trimmed}`);
  } catch {
    return null;
  }

  const host = parsed.hostname.toLowerCase();

  // YouTube & YouTube Music
  if (
    host === 'youtu.be' ||
    host.endsWith('youtube.com')
  ) {
    const listId = parsed.searchParams.get('list') || undefined;
    let videoId = parsed.searchParams.get('v') || undefined;

    if (!videoId && host === 'youtu.be') {
      const seg = parsed.pathname.split('/').filter(Boolean)[0];
      if (seg) videoId = seg;
    }

    if (!videoId && parsed.pathname.includes('/shorts/')) {
      const parts = parsed.pathname.split('/shorts/')[1];
      videoId = parts?.split('/')[0];
    }

    if (!videoId && parsed.pathname.includes('/embed/')) {
      const parts = parsed.pathname.split('/embed/')[1];
      videoId = parts?.split('/')[0];
    }

    if (!videoId && parsed.pathname.includes('/live/')) {
      const parts = parsed.pathname.split('/live/')[1];
      videoId = parts?.split('/')[0];
    }

    if (!videoId && !listId) return null;

    const kind = listId && !videoId ? 'playlist' : 'track';
    const defaultLabel =
      kind === 'playlist'
        ? `Playlist YouTube (${listId?.slice(0, 10)}...)`
        : `Video YouTube (${videoId})`;

    return {
      id: `yt_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      title: customTitle?.trim() || defaultLabel,
      url: trimmed,
      provider: 'youtube',
      kind,
      youtubeVideoId: videoId,
      youtubePlaylistId: listId,
    };
  }

  // Spotify
  if (host === 'open.spotify.com') {
    const segments = parsed.pathname.split('/').filter(Boolean);
    // Support optional locale prefix like /intl-id/track/...
    const typeIdx = segments.findIndex((s) =>
      ['track', 'playlist', 'album', 'episode'].includes(s)
    );
    if (typeIdx === -1 || !segments[typeIdx + 1]) return null;

    const spotifyType = segments[typeIdx];
    const spotifyId = segments[typeIdx + 1];
    const kind =
      spotifyType === 'playlist' ? 'playlist' : spotifyType === 'album' ? 'album' : 'track';

    return {
      id: `sp_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      title: customTitle?.trim() || `Spotify ${spotifyType} (${spotifyId.slice(0, 8)}...)`,
      url: trimmed,
      provider: 'spotify',
      kind,
      spotifyEmbedUrl: `https://open.spotify.com/embed/${spotifyType}/${encodeURIComponent(
        spotifyId
      )}?utm_source=generator&theme=0`,
    };
  }

  return null;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({
  isOpen,
  onOpen,
  onClose,
  onPlayingChange,
}) => {
  const initialRef = useRef<StoredMusicState | null>(null);
  if (!initialRef.current) {
    initialRef.current = loadStoredMusic();
  }

  const [queue, setQueue] = useState<SavedMediaItem[]>(initialRef.current.queue);
  const [activeId, setActiveId] = useState<string | null>(initialRef.current.activeId);
  const [volume, setVolume] = useState<number>(initialRef.current.volume);
  const [repeatMode, setRepeatMode] = useState<RepeatMode>(initialRef.current.repeatMode);

  const [urlInput, setUrlInput] = useState('');
  const [titleInput, setTitleInput] = useState('');
  const [urlError, setUrlError] = useState('');
  const [isPlaying, setIsPlaying] = useState(false);
  const [ytReady, setYtReady] = useState(false);
  const [statusNotice, setStatusNotice] = useState('');

  const ytMountRef = useRef<HTMLDivElement | null>(null);
  const ytPlayerRef = useRef<YTPlayerInstance | null>(null);
  const repeatModeRef = useRef<RepeatMode>(repeatMode);
  const queueRef = useRef<SavedMediaItem[]>(queue);
  const activeIdRef = useRef<string | null>(activeId);
  const volumeRef = useRef<number>(volume);
  const playAttemptRef = useRef<boolean>(false);

  repeatModeRef.current = repeatMode;
  queueRef.current = queue;
  activeIdRef.current = activeId;
  volumeRef.current = volume;

  const activeItem = queue.find((item) => item.id === activeId) ?? null;
  const activeIndex = activeItem ? queue.findIndex((i) => i.id === activeItem.id) : -1;

  // Persist to localStorage
  useEffect(() => {
    saveStoredMusic({ queue, activeId, volume, repeatMode });
  }, [queue, activeId, volume, repeatMode]);

  useEffect(() => {
    onPlayingChange(
      isPlaying,
      activeItem?.title,
      Boolean(activeItem)
    );
  }, [activeItem, isPlaying, onPlayingChange]);

  const handleNext = useCallback(() => {
    const list = queueRef.current;
    if (list.length === 0) return;

    const currentItem = list.find((i) => i.id === activeIdRef.current);
    if (
      currentItem?.provider === 'youtube' &&
      currentItem.youtubePlaylistId &&
      ytPlayerRef.current &&
      list.length === 1
    ) {
      ytPlayerRef.current.nextVideo();
      return;
    }

    const idx = list.findIndex((i) => i.id === activeIdRef.current);
    const nextIdx = idx < 0 || idx + 1 >= list.length ? 0 : idx + 1;
    setActiveId(list[nextIdx].id);
    playAttemptRef.current = true;
    setStatusNotice('');
  }, []);

  const handlePrev = useCallback(() => {
    const list = queueRef.current;
    if (list.length === 0) return;
    const idx = list.findIndex((i) => i.id === activeIdRef.current);
    const prevIdx = idx <= 0 ? list.length - 1 : idx - 1;
    setActiveId(list[prevIdx].id);
    playAttemptRef.current = true;
    setStatusNotice('');
  }, []);

  // Load YouTube IFrame API script once
  useEffect(() => {
    if (window.YT?.Player) {
      setYtReady(true);
      return;
    }

    const existing = document.querySelector('script[src="https://www.youtube.com/iframe_api"]');
    const prevCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (prevCallback) prevCallback();
      setYtReady(true);
    };

    if (!existing) {
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      document.head.appendChild(script);
    }
  }, []);

  // Initialize / update YouTube player ONLY when activeItem is YouTube (never unmount container across views/minimize!)
  useEffect(() => {
    if (!ytReady || !ytMountRef.current) return;

    if (!activeItem || activeItem.provider !== 'youtube') {
      if (ytPlayerRef.current) {
        try {
          ytPlayerRef.current.pauseVideo();
        } catch {
          // Ignore
        }
      }
      if (activeItem?.provider === 'spotify') {
        setIsPlaying(false);
      }
      return;
    }

    const loadActiveIntoPlayer = (player: YTPlayerInstance) => {
      try {
        player.setVolume(volumeRef.current);
        if (activeItem.youtubePlaylistId && !activeItem.youtubeVideoId) {
          player.loadPlaylist({
            list: activeItem.youtubePlaylistId,
            listType: 'playlist',
            index: 0,
          });
        } else if (activeItem.youtubeVideoId) {
          player.loadVideoById(activeItem.youtubeVideoId);
        }

        if (playAttemptRef.current) {
          player.playVideo();
        }
      } catch {
        setStatusNotice('Tekan Putar pada pemutar YouTube untuk memulai pemutaran.');
      }
    };

    if (ytPlayerRef.current) {
      loadActiveIntoPlayer(ytPlayerRef.current);
      return;
    }

    const hostNode = document.createElement('div');
    ytMountRef.current.innerHTML = '';
    ytMountRef.current.appendChild(hostNode);

    const playerVars: Record<string, string | number> = {
      autoplay: playAttemptRef.current ? 1 : 0,
      controls: 1,
      rel: 0,
      modestbranding: 1,
      playsinline: 1,
      origin: window.location.origin,
    };
    if (activeItem.youtubePlaylistId) {
      playerVars.listType = 'playlist';
      playerVars.list = activeItem.youtubePlaylistId;
    }

    ytPlayerRef.current = new window.YT!.Player(hostNode, {
      width: '100%',
      height: '200',
      videoId: activeItem.youtubeVideoId,
      playerVars,
      events: {
        onReady: (e) => {
          e.target.setVolume(volumeRef.current);
          if (playAttemptRef.current) {
            try {
              e.target.playVideo();
            } catch {
              setStatusNotice('Tekan Putar jika browser menunda autoplay.');
            }
          }
          const data = e.target.getVideoData?.();
          if (data?.title) {
            setQueue((prev) =>
              prev.map((item) =>
                item.id === activeItem.id && item.title.startsWith('Video YouTube')
                  ? { ...item, title: data.title! }
                  : item
              )
            );
          }
        },
        onStateChange: (e) => {
          // 1 = PLAYING, 2 = PAUSED, 0 = ENDED
          if (e.data === 1) {
            setIsPlaying(true);
            setStatusNotice('');
            const data = e.target.getVideoData?.();
            if (data?.title) {
              setQueue((prev) =>
                prev.map((item) =>
                  item.id === activeIdRef.current && item.title.startsWith('Video YouTube')
                    ? { ...item, title: data.title! }
                    : item
                )
              );
            }
          } else if (e.data === 2) {
            setIsPlaying(false);
          } else if (e.data === 0) {
            const rep = repeatModeRef.current;
            if (rep === 'one') {
              e.target.playVideo();
            } else if (rep === 'all') {
              if (queueRef.current.length > 1) {
                handleNext();
              } else {
                e.target.playVideo();
              }
            } else {
              const list = queueRef.current;
              const idx = list.findIndex((i) => i.id === activeIdRef.current);
              if (idx >= 0 && idx + 1 < list.length) {
                handleNext();
              } else {
                setIsPlaying(false);
              }
            }
          }
        },
        onError: () => {
          setIsPlaying(false);
          setStatusNotice(
            'Video YouTube ini membatasi pemutaran embed atau URL tidak tersedia. Coba link YouTube lain atau buka langsung.'
          );
        },
      },
    });
  }, [activeItem, handleNext, ytReady]);

  useEffect(() => {
    if (ytPlayerRef.current) {
      try {
        ytPlayerRef.current.setVolume(volume);
      } catch {
        // Ignore
      }
    }
  }, [volume]);

  const toggleYouTubePlay = () => {
    if (!activeItem) {
      if (queue.length > 0) {
        playAttemptRef.current = true;
        setActiveId(queue[0].id);
      }
      return;
    }
    if (activeItem.provider !== 'youtube' || !ytPlayerRef.current) return;

    try {
      const state = ytPlayerRef.current.getPlayerState();
      if (state === 1) {
        ytPlayerRef.current.pauseVideo();
        setIsPlaying(false);
      } else {
        playAttemptRef.current = true;
        ytPlayerRef.current.playVideo();
      }
    } catch {
      setStatusNotice('Gunakan tombol putar pada frame video di dalam panel musik.');
    }
  };

  const handleAddAndPlayUrl = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseMusicUrl(urlInput, titleInput);
    if (!parsed) {
      setUrlError(
        'Tempel tautan valid dari YouTube (watch, youtu.be, playlist) atau Spotify (track, playlist, album).'
      );
      return;
    }
    setUrlError('');
    setStatusNotice('');
    setQueue((prev) => [parsed, ...prev]);
    playAttemptRef.current = true;
    setActiveId(parsed.id);
    setUrlInput('');
    setTitleInput('');
  };

  const handleRemoveFromQueue = (id: string) => {
    setQueue((prev) => prev.filter((item) => item.id !== id));
    if (activeId === id) {
      setActiveId(null);
      setIsPlaying(false);
      try {
        ytPlayerRef.current?.stopVideo();
      } catch {
        // Ignore
      }
    }
  };

  const handleStopAndDismiss = () => {
    try {
      ytPlayerRef.current?.stopVideo();
    } catch {
      // Ignore
    }
    setIsPlaying(false);
    setActiveId(null);
    setStatusNotice('');
  };

  return (
    <>
      {/* Minimized Floating Icon / Compact Bar */}
      {!isOpen && !activeItem && (
        <button
          type="button"
          onClick={onOpen}
          aria-label="Buka pemutar musik belajar"
          className="fixed bottom-4 right-4 z-40 saas-btn saas-card-elevated px-3.5 py-2.5 flex items-center gap-2 text-xs font-semibold text-white shadow-lg"
        >
          <Music className="w-4 h-4" style={{ color: '#8197ff' }} aria-hidden="true" />
          <span>Musik</span>
        </button>
      )}

      {!isOpen && activeItem && (
        <div
          className="fixed bottom-3 left-3 right-3 sm:left-auto sm:right-5 sm:bottom-5 sm:w-[340px] z-40 saas-card-elevated p-2.5 flex items-center gap-2.5 shadow-xl"
          role="region"
          aria-label="Pemutar musik mini"
        >
          <button
            type="button"
            onClick={onOpen}
            className="flex items-center gap-2.5 min-w-0 flex-1 text-left cursor-pointer"
            title="Buka panel pemutar musik"
          >
            <div
              className="w-9 h-9 rounded-lg border border-[#292929] bg-[#1c1c1c] flex items-center justify-center shrink-0"
              style={{ color: activeItem.provider === 'spotify' ? '#34d399' : '#8197ff' }}
            >
              <Music className="w-4 h-4" aria-hidden="true" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-white truncate">{activeItem.title}</p>
              <p className="text-[11px] truncate" style={{ color: 'var(--ink-muted)' }}>
                {activeItem.provider === 'youtube' ? 'YouTube Embed' : 'Spotify Embed'} ·{' '}
                {repeatMode === 'one'
                  ? 'Repeat One'
                  : repeatMode === 'all'
                    ? 'Repeat All'
                    : 'Normal'}
              </p>
            </div>
          </button>

          <div className="flex items-center gap-1 shrink-0">
            {activeItem.provider === 'youtube' && (
              <button
                type="button"
                onClick={toggleYouTubePlay}
                aria-label={isPlaying ? 'Jeda' : 'Putar'}
                className="saas-btn saas-btn-primary p-2"
              >
                {isPlaying ? (
                  <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </button>
            )}
            <button
              type="button"
              onClick={handleNext}
              aria-label="Berikutnya"
              className="saas-btn saas-btn-ghost p-2"
            >
              <SkipForward className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleStopAndDismiss}
              aria-label="Hentikan pemutar"
              className="saas-btn saas-btn-ghost p-2"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* Persistent Player Shell (NEVER unmounts iframes on minimize/navigation!) */}
      <div
        className={
          isOpen
            ? 'fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80'
            : 'fixed -left-[9999px] top-0 w-[320px] h-[240px] opacity-0 pointer-events-none overflow-hidden'
        }
        role={isOpen ? 'dialog' : undefined}
        aria-modal={isOpen ? 'true' : undefined}
        aria-labelledby="music-player-title"
        onClick={(e) => {
          if (isOpen && e.target === e.currentTarget) onClose();
        }}
      >
        <div className="saas-card-elevated w-full sm:max-w-xl h-[90dvh] sm:h-auto sm:max-h-[88vh] flex flex-col overflow-hidden rounded-b-none rounded-t-3xl sm:rounded-3xl">
          {/* Header */}
          <div className="px-4 py-3 border-b border-[var(--border-subtle)] flex items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <Music className="w-4.5 h-4.5 shrink-0" style={{ color: '#8197ff' }} aria-hidden="true" />
              <div className="min-w-0">
                <h2
                  id="music-player-title"
                  className="font-display text-sm sm:text-base font-bold text-white truncate"
                >
                  Pemutar Musik Belajar
                </h2>
                <p className="text-[11px] truncate" style={{ color: 'var(--ink-muted)' }}>
                  Embed Resmi YouTube &amp; Spotify · Tetap aktif saat berpindah halaman
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Perkecil pemutar musik"
              className="saas-btn saas-btn-ghost px-2.5 py-1.5 text-xs font-semibold flex items-center gap-1 shrink-0"
            >
              <ChevronDown className="w-4 h-4" aria-hidden="true" />
              <span>Perkecil</span>
            </button>
          </div>

          <div className="p-4 overflow-y-auto space-y-4 flex-1">
            {/* URL Input Form */}
            <form onSubmit={handleAddAndPlayUrl} className="saas-card p-3.5 space-y-2.5" style={{ backgroundColor: 'var(--bg-secondary)' }}>
              <label htmlFor="media-url-input" className="block text-xs font-semibold text-white">
                Tempel Link Lagu atau Playlist (YouTube / Spotify)
              </label>
              <div className="flex flex-col sm:flex-row gap-2">
                <div className="relative flex-1">
                  <Link2
                    className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 opacity-55 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="media-url-input"
                    type="url"
                    value={urlInput}
                    onChange={(e) => {
                      setUrlInput(e.target.value);
                      if (urlError) setUrlError('');
                    }}
                    placeholder="https://www.youtube.com/watch?v=... atau open.spotify.com/..."
                    className="saas-input w-full pl-8 pr-3 py-2 text-xs font-medium"
                  />
                </div>
                <input
                  type="text"
                  maxLength={50}
                  value={titleInput}
                  onChange={(e) => setTitleInput(e.target.value)}
                  placeholder="Label opsional..."
                  className="saas-input sm:w-36 px-3 py-2 text-xs font-medium"
                />
                <button
                  type="submit"
                  className="saas-btn saas-btn-primary px-3.5 py-2 text-xs font-semibold flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Putar</span>
                </button>
              </div>
              {urlError && (
                <p
                  role="alert"
                  className="text-[11px] font-medium"
                  style={{ color: 'var(--err-ink)' }}
                >
                  {urlError}
                </p>
              )}
            </form>

            {/* Persistent Official Embed Container */}
            <div className="rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-input)]">
              {/* YouTube Container (kept mounted) */}
              <div
                className={
                  activeItem?.provider === 'youtube' ? 'block w-full min-h-[200px]' : 'hidden'
                }
              >
                <div ref={ytMountRef} className="w-full min-h-[200px]" />
              </div>

              {/* Spotify Official Embed IFrame */}
              {activeItem?.provider === 'spotify' && activeItem.spotifyEmbedUrl && (
                <iframe
                  title={activeItem.title}
                  src={activeItem.spotifyEmbedUrl}
                  width="100%"
                  height={activeItem.kind === 'track' ? 152 : 352}
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  loading="lazy"
                  className="border-0 block w-full"
                />
              )}

              {!activeItem && (
                <div className="p-6 text-center space-y-2">
                  <p className="text-xs font-semibold text-white">Belum Ada Media Aktif</p>
                  <p className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                    Pilih lagu dari daftar tersimpan di bawah atau tempel link YouTube / Spotify di
                    atas.
                  </p>
                </div>
              )}
            </div>

            {statusNotice && (
              <p
                role="status"
                className="text-[11px] font-medium px-3 py-2 rounded-lg border"
                style={{
                  backgroundColor: 'var(--accent-amber-soft)',
                  borderColor: 'var(--accent-amber-border)',
                  color: '#fcd34d',
                }}
              >
                {statusNotice}
              </p>
            )}

            {/* Playback Controls */}
            <div className="saas-card p-3.5 space-y-3" style={{ backgroundColor: 'var(--bg-secondary)' }}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handlePrev}
                    disabled={queue.length === 0}
                    aria-label="Lagu sebelumnya"
                    className="saas-btn saas-btn-ghost p-2"
                  >
                    <SkipBack className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      if (!activeItem && queue.length > 0) {
                        playAttemptRef.current = true;
                        setActiveId(queue[0].id);
                      } else if (activeItem?.provider === 'youtube') {
                        toggleYouTubePlay();
                      }
                    }}
                    disabled={queue.length === 0 || activeItem?.provider === 'spotify'}
                    title={
                      activeItem?.provider === 'spotify'
                        ? 'Gunakan tombol putar pada widget Spotify di atas'
                        : 'Putar / Jeda'
                    }
                    className="saas-btn saas-btn-primary px-3.5 py-2 text-xs font-semibold flex items-center gap-1.5"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Jeda</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Putar</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleNext}
                    disabled={queue.length === 0}
                    aria-label="Lagu berikutnya"
                    className="saas-btn saas-btn-ghost p-2"
                  >
                    <SkipForward className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                {/* Volume Control (YouTube API) */}
                <div className="flex items-center gap-2">
                  <Volume2 className="w-4 h-4 opacity-70" aria-hidden="true" />
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={5}
                    value={volume}
                    onChange={(e) => setVolume(Number(e.target.value))}
                    aria-label="Volume pemutar"
                    className="w-24 accent-[#4f6ef7] cursor-pointer"
                  />
                  <span className="font-mono-num text-[11px] w-8 text-right" style={{ color: 'var(--ink-muted)' }}>
                    {volume}%
                  </span>
                </div>
              </div>

              {/* Repeat Mode */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--border-subtle)]">
                <span className="text-[11px] font-medium" style={{ color: 'var(--ink-muted)' }}>
                  Mode Repeat:
                </span>
                <div className="flex items-center gap-1.5" role="group" aria-label="Mode repeat">
                  <button
                    type="button"
                    onClick={() => setRepeatMode('off')}
                    className={`saas-btn px-2.5 py-1 text-[11px] font-semibold ${
                      repeatMode === 'off' ? 'saas-btn-primary' : 'saas-btn-ghost'
                    }`}
                  >
                    Off
                  </button>
                  <button
                    type="button"
                    onClick={() => setRepeatMode('all')}
                    className={`saas-btn px-2.5 py-1 text-[11px] font-semibold flex items-center gap-1 ${
                      repeatMode === 'all' ? 'saas-btn-primary' : 'saas-btn-ghost'
                    }`}
                  >
                    <Repeat className="w-3 h-3" aria-hidden="true" />
                    <span>All</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setRepeatMode('one')}
                    className={`saas-btn px-2.5 py-1 text-[11px] font-semibold flex items-center gap-1 ${
                      repeatMode === 'one' ? 'saas-btn-primary' : 'saas-btn-ghost'
                    }`}
                  >
                    <Repeat1 className="w-3 h-3" aria-hidden="true" />
                    <span>One</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Saved Links Queue */}
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold text-white flex items-center gap-1.5">
                  <ListMusic className="w-3.5 h-3.5" style={{ color: '#8197ff' }} aria-hidden="true" />
                  <span>Daftar Tautan Tersimpan ({queue.length})</span>
                </p>
                {activeIndex >= 0 && (
                  <span className="text-[11px] font-mono-num" style={{ color: 'var(--ink-dim)' }}>
                    Item {activeIndex + 1}/{queue.length}
                  </span>
                )}
              </div>

              {queue.length === 0 ? (
                <p className="text-xs py-2" style={{ color: 'var(--ink-dim)' }}>
                  Daftar kosong. Tempel link lagu atau playlist YouTube/Spotify di atas.
                </p>
              ) : (
                <div className="space-y-1.5">
                  {queue.map((item) => {
                    const isCurrent = item.id === activeId;
                    return (
                      <div
                        key={item.id}
                        className="saas-card p-2.5 flex items-center justify-between gap-2"
                        style={
                          isCurrent
                            ? {
                                backgroundColor: 'var(--accent-primary-soft)',
                                borderColor: 'var(--accent-primary-border)',
                              }
                            : undefined
                        }
                      >
                        <button
                          type="button"
                          onClick={() => {
                            playAttemptRef.current = true;
                            setActiveId(item.id);
                            setStatusNotice('');
                          }}
                          className="flex items-center gap-2.5 min-w-0 flex-1 text-left cursor-pointer"
                        >
                          <span
                            className="font-mono-num text-[10px] font-semibold px-2 py-0.5 rounded-lg border border-[var(--border-subtle)] shrink-0"
                            style={{
                              color: item.provider === 'spotify' ? '#34d399' : '#fca5a5',
                              backgroundColor: 'var(--bg-input)',
                            }}
                          >
                            {item.provider === 'spotify' ? 'SPOTIFY' : 'YT'}
                          </span>
                          <span className="text-xs font-medium text-white truncate">
                            {item.title}
                          </span>
                        </button>

                        <div className="flex items-center gap-1 shrink-0">
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`Buka ${item.title} di sumber asli`}
                            className="saas-btn saas-btn-ghost p-1.5"
                          >
                            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                          <button
                            type="button"
                            onClick={() => handleRemoveFromQueue(item.id)}
                            aria-label={`Hapus ${item.title}`}
                            className="saas-btn saas-btn-ghost p-1.5"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
