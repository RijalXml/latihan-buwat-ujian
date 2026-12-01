import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  Disc3,
  Flame,
  ListMusic,
  Music,
  Pause,
  Play,
  Plus,
  Repeat,
  Repeat1,
  Search,
  SkipBack,
  SkipForward,
  Trash2,
  Volume2,
  X,
} from 'lucide-react';

export interface MusicTrack {
  id: string;
  title: string;
  artist: string;
  duration: number;
  artworkUrl?: string;
  streamUrl: string;
  genre?: string;
}

export interface Playlist {
  id: string;
  name: string;
  tracks: MusicTrack[];
  createdAt: number;
}

export type RepeatMode = 'off' | 'all' | 'one';
type PlayerTab = 'viral' | 'search' | 'playlists';

interface MusicPlayerProps {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  onPlayingChange: (playing: boolean, trackTitle?: string, hasTrack?: boolean) => void;
}

interface AudiusRawTrack {
  id?: string;
  title?: string;
  duration?: number;
  genre?: string;
  is_streamable?: boolean;
  is_delete?: boolean;
  user?: {
    name?: string;
  };
  artwork?: {
    '150x150'?: string;
    '480x480'?: string;
  } | null;
}

interface ViralCategory {
  id: string;
  label: string;
  mode: 'trending' | 'queries';
  queries?: string[];
}

const APP_NAME = 'LatihanASAS7';
const AUDIUS_HOSTS = ['https://api.audius.co', 'https://discoveryprovider.audius.co'];
const PLAYLIST_STORAGE_KEY = 'asas7_music_playlists_v1';

const VIRAL_CATEGORIES: ViralCategory[] = [
  { id: 'tiktok-viral', label: 'Viral TikTok', mode: 'queries', queries: ['tiktok viral', 'dj tiktok'] },
  { id: 'trending', label: 'Trending Global', mode: 'trending' },
  { id: 'jedag-jedug', label: 'DJ & Jedag Jedug', mode: 'queries', queries: ['jedag jedug', 'dj viral'] },
  { id: 'slowed-sped', label: 'Slowed & Sped Up', mode: 'queries', queries: ['sped up', 'slowed'] },
  { id: 'phonk', label: 'Phonk Viral', mode: 'queries', queries: ['phonk'] },
  { id: 'indo-pop', label: 'Pop & Galau Indo', mode: 'queries', queries: ['pop indonesia', 'lagu galau', 'bernadya'] },
  { id: 'lofi-focus', label: 'Lofi & Piano Fokus', mode: 'queries', queries: ['lofi study', 'piano study'] },
  { id: 'sholawat', label: 'Sholawat & Nasyid', mode: 'queries', queries: ['sholawat', 'nasyid'] },
];

const QUICK_QUERIES = [
  'TikTok Viral',
  'DJ TikTok',
  'Sped Up',
  'Phonk',
  'Bernadya',
  'Tulus',
  'Hindia',
  'Maher Zain',
  'Sholawat',
  'Lofi Study',
];

function loadPlaylists(): Playlist[] {
  try {
    const raw = localStorage.getItem(PLAYLIST_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function savePlaylists(playlists: Playlist[]): void {
  try {
    localStorage.setItem(PLAYLIST_STORAGE_KEY, JSON.stringify(playlists));
  } catch {
    // Ignore storage quota errors
  }
}

function formatSec(seconds: number): string {
  const safe = Math.max(0, Math.floor(Number.isFinite(seconds) ? seconds : 0));
  const h = Math.floor(safe / 3600);
  const m = Math.floor((safe % 3600) / 60);
  const s = safe % 60;
  if (h > 0) {
    return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }
  return `${m}:${String(s).padStart(2, '0')}`;
}

function mapAudiusTracks(rawList: AudiusRawTrack[], host: string): MusicTrack[] {
  return rawList
    .filter(
      (item) =>
        Boolean(item.id) &&
        item.is_streamable === true &&
        item.is_delete !== true &&
        typeof item.duration === 'number' &&
        item.duration >= 25
    )
    .map((item) => ({
      id: String(item.id),
      title: (item.title || 'Tanpa Judul').trim(),
      artist: (item.user?.name || 'Artis Independen').trim(),
      duration: item.duration || 0,
      artworkUrl: item.artwork?.['150x150'] || item.artwork?.['480x480'] || undefined,
      streamUrl: `${host}/v1/tracks/${encodeURIComponent(String(item.id))}/stream?app_name=${APP_NAME}`,
      genre: item.genre || undefined,
    }));
}

function deduplicateTracks(list: MusicTrack[]): MusicTrack[] {
  const seen = new Set<string>();
  const out: MusicTrack[] = [];
  for (const item of list) {
    if (!seen.has(item.id)) {
      seen.add(item.id);
      out.push(item);
    }
  }
  return out;
}

async function fetchAudiusEndpoint(path: string): Promise<{ tracks: MusicTrack[]; host: string }> {
  let lastErr: unknown = null;
  for (const host of AUDIUS_HOSTS) {
    try {
      const res = await fetch(`${host}${path}`);
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const json = await res.json();
      const rawList: AudiusRawTrack[] = Array.isArray(json?.data) ? json.data : [];
      return { tracks: mapAudiusTracks(rawList, host), host };
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr instanceof Error ? lastErr : new Error('Gagal terhubung ke layanan musik.');
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({
  isOpen,
  onOpen,
  onClose,
  onPlayingChange,
}) => {
  const [activeTab, setActiveTab] = useState<PlayerTab>('viral');

  const [activeCategoryId, setActiveCategoryId] = useState<string>('tiktok-viral');
  const [viralTracks, setViralTracks] = useState<MusicTrack[]>([]);
  const [isLoadingViral, setIsLoadingViral] = useState(false);
  const [viralError, setViralError] = useState('');

  const [searchQuery, setSearchQuery] = useState('TikTok Viral');
  const [searchResults, setSearchResults] = useState<MusicTrack[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState('');

  const [queue, setQueue] = useState<MusicTrack[]>([]);
  const [queueLabel, setQueueLabel] = useState<string>('Viral TikTok');
  const [currentTrackIndex, setCurrentTrackIndex] = useState<number>(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [repeatMode, setRepeatMode] = useState<RepeatMode>('all');
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.85);
  const [playbackStatus, setPlaybackStatus] = useState('');

  const [playlists, setPlaylists] = useState<Playlist[]>(() => loadPlaylists());
  const [selectedPlaylistId, setSelectedPlaylistId] = useState<string>(() => {
    const initial = loadPlaylists();
    return initial[0]?.id ?? '';
  });
  const [newPlaylistName, setNewPlaylistName] = useState('');
  const [addingTrack, setAddingTrack] = useState<MusicTrack | null>(null);
  const [toastMsg, setToastMsg] = useState('');
  const [confirmDeletePlaylistId, setConfirmDeletePlaylistId] = useState<string | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const repeatModeRef = useRef<RepeatMode>(repeatMode);
  const queueRef = useRef<MusicTrack[]>(queue);
  const currentIndexRef = useRef<number>(currentTrackIndex);
  const toastTimerRef = useRef<number | null>(null);
  const categoryCacheRef = useRef<Record<string, MusicTrack[]>>({});

  repeatModeRef.current = repeatMode;
  queueRef.current = queue;
  currentIndexRef.current = currentTrackIndex;

  const currentTrack = currentTrackIndex >= 0 ? queue[currentTrackIndex] ?? null : null;

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg('');
    }, 2600);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    savePlaylists(playlists);
    if (playlists.length > 0 && !playlists.some((p) => p.id === selectedPlaylistId)) {
      setSelectedPlaylistId(playlists[0].id);
    } else if (playlists.length === 0 && selectedPlaylistId) {
      setSelectedPlaylistId('');
    }
  }, [playlists, selectedPlaylistId]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  useEffect(() => {
    onPlayingChange(
      isPlaying,
      currentTrack ? `${currentTrack.title} — ${currentTrack.artist}` : undefined,
      Boolean(currentTrack)
    );
  }, [isPlaying, currentTrack, onPlayingChange]);

  const loadCategory = useCallback(async (categoryId: string) => {
    setActiveCategoryId(categoryId);
    setViralError('');

    const cached = categoryCacheRef.current[categoryId];
    if (cached && cached.length > 0) {
      setViralTracks(cached);
      return;
    }

    const cat = VIRAL_CATEGORIES.find((c) => c.id === categoryId) ?? VIRAL_CATEGORIES[0];
    setIsLoadingViral(true);

    try {
      let tracks: MusicTrack[] = [];
      if (cat.mode === 'trending') {
        const res = await fetchAudiusEndpoint(
          `/v1/tracks/trending?limit=35&app_name=${APP_NAME}`
        );
        tracks = res.tracks;
      } else {
        const queries = cat.queries ?? ['tiktok viral'];
        const batches = await Promise.all(
          queries.map((q) =>
            fetchAudiusEndpoint(
              `/v1/tracks/search?query=${encodeURIComponent(q)}&limit=30&app_name=${APP_NAME}`
            ).then((r) => r.tracks)
          )
        );
        tracks = deduplicateTracks(batches.flat()).slice(0, 40);
      }

      categoryCacheRef.current[categoryId] = tracks;
      setViralTracks(tracks);
      if (tracks.length === 0) {
        setViralError('Belum ada lagu tersedia di kategori ini saat ini.');
      }
    } catch {
      setViralError('Gagal memuat daftar lagu. Periksa koneksi internet lalu coba lagi.');
    } finally {
      setIsLoadingViral(false);
    }
  }, []);

  const searchSongs = useCallback(async (term: string) => {
    const cleaned = term.trim();
    if (!cleaned) return;
    setIsSearching(true);
    setSearchError('');

    try {
      const primary = await fetchAudiusEndpoint(
        `/v1/tracks/search?query=${encodeURIComponent(cleaned)}&limit=40&app_name=${APP_NAME}`
      );
      let combined = primary.tracks;

      const words = cleaned.split(/\s+/).filter((w) => w.length >= 3);
      if (combined.length < 8 && words.length > 1) {
        try {
          const fallback = await fetchAudiusEndpoint(
            `/v1/tracks/search?query=${encodeURIComponent(words[0])}&limit=30&app_name=${APP_NAME}`
          );
          combined = deduplicateTracks([...combined, ...fallback.tracks]);
        } catch {
          // Keep primary results
        }
      }

      const finalResults = combined.slice(0, 40);
      setSearchResults(finalResults);
      if (finalResults.length === 0) {
        setSearchError(
          `Tidak ditemukan lagu penuh untuk "${cleaned}". Coba kata kunci lebih umum (mis. DJ TikTok, Slowed, Phonk, atau Pop).`
        );
      }
    } catch {
      setSearchError('Gagal mencari lagu. Periksa koneksi internet lalu coba lagi.');
    } finally {
      setIsSearching(false);
    }
  }, []);

  useEffect(() => {
    void loadCategory('tiktok-viral');
    void searchSongs('TikTok Viral');
  }, [loadCategory, searchSongs]);

  const startQueueAt = useCallback(
    async (targetQueue: MusicTrack[], index: number, label: string) => {
      const target = targetQueue[index];
      const audio = audioRef.current;
      if (!target || !audio) return;

      setQueue(targetQueue);
      setQueueLabel(label);
      setCurrentTrackIndex(index);
      setCurrentTime(0);
      setDuration(target.duration || 0);
      setPlaybackStatus('');

      audio.src = target.streamUrl;
      audio.load();
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
        setPlaybackStatus('Tekan tombol Putar untuk memulai audio.');
      }
    },
    []
  );

  const playTrackInCurrentQueue = useCallback(async (index: number) => {
    const list = queueRef.current;
    const target = list[index];
    const audio = audioRef.current;
    if (!target || !audio) return;

    setCurrentTrackIndex(index);
    setCurrentTime(0);
    setDuration(target.duration || 0);
    setPlaybackStatus('');

    audio.src = target.streamUrl;
    audio.load();
    try {
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
      setPlaybackStatus('Tekan tombol Putar untuk melanjutkan.');
    }
  }, []);

  const togglePlayPause = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!currentTrack) {
      if (viralTracks.length > 0) {
        await startQueueAt(viralTracks, 0, 'Viral TikTok');
      } else if (searchResults.length > 0) {
        await startQueueAt(searchResults, 0, 'Hasil Pencarian');
      }
      return;
    }

    if (audio.paused) {
      try {
        await audio.play();
        setIsPlaying(true);
        setPlaybackStatus('');
      } catch {
        setIsPlaying(false);
        setPlaybackStatus('Browser menunda pemutaran. Coba tekan Putar sekali lagi.');
      }
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  }, [currentTrack, viralTracks, searchResults, startQueueAt]);

  const handleNext = useCallback(() => {
    const list = queueRef.current;
    if (list.length === 0) return;
    const idx = currentIndexRef.current;
    const nextIdx = idx + 1 >= list.length ? 0 : idx + 1;
    void playTrackInCurrentQueue(nextIdx);
  }, [playTrackInCurrentQueue]);

  const handlePrev = useCallback(() => {
    const list = queueRef.current;
    if (list.length === 0) return;
    const audio = audioRef.current;
    if (audio && audio.currentTime > 4) {
      audio.currentTime = 0;
      setCurrentTime(0);
      return;
    }
    const idx = currentIndexRef.current;
    const prevIdx = idx - 1 < 0 ? list.length - 1 : idx - 1;
    void playTrackInCurrentQueue(prevIdx);
  }, [playTrackInCurrentQueue]);

  const handleTrackEnded = useCallback(() => {
    const mode = repeatModeRef.current;
    const list = queueRef.current;
    const idx = currentIndexRef.current;
    const audio = audioRef.current;

    if (mode === 'one') {
      if (audio) {
        audio.currentTime = 0;
        audio
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }
      return;
    }

    if (list.length === 0) {
      setIsPlaying(false);
      return;
    }

    if (mode === 'all') {
      const nextIdx = idx + 1 >= list.length ? 0 : idx + 1;
      void playTrackInCurrentQueue(nextIdx);
      return;
    }

    if (idx + 1 < list.length) {
      void playTrackInCurrentQueue(idx + 1);
    } else {
      setIsPlaying(false);
    }
  }, [playTrackInCurrentQueue]);

  const handleStopAndDismissMini = () => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
    }
    setIsPlaying(false);
    setCurrentTrackIndex(-1);
    setCurrentTime(0);
    setDuration(0);
    setPlaybackStatus('');
  };

  useEffect(() => {
    if (!('mediaSession' in navigator) || !currentTrack) return;

    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: currentTrack.title,
        artist: currentTrack.artist,
        album: queueLabel,
        artwork: currentTrack.artworkUrl
          ? [{ src: currentTrack.artworkUrl, sizes: '150x150', type: 'image/jpeg' }]
          : [],
      });
      navigator.mediaSession.setActionHandler('play', () => void togglePlayPause());
      navigator.mediaSession.setActionHandler('pause', () => void togglePlayPause());
      navigator.mediaSession.setActionHandler('previoustrack', () => handlePrev());
      navigator.mediaSession.setActionHandler('nexttrack', () => handleNext());
    } catch {
      // MediaSession not supported in some webviews
    }
  }, [currentTrack, queueLabel, togglePlayPause, handlePrev, handleNext]);

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    if (audioRef.current && !Number.isNaN(val)) {
      audioRef.current.currentTime = val;
      setCurrentTime(val);
    }
  };

  const handleCreatePlaylist = (e: React.FormEvent, trackToAdd?: MusicTrack | null) => {
    e.preventDefault();
    const cleaned = newPlaylistName.trim().replace(/\s+/g, ' ');
    if (!cleaned) return;

    const newPlaylist: Playlist = {
      id: `pl_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      name: cleaned,
      tracks: trackToAdd ? [trackToAdd] : [],
      createdAt: Date.now(),
    };

    setPlaylists((prev) => [newPlaylist, ...prev]);
    setSelectedPlaylistId(newPlaylist.id);
    setNewPlaylistName('');
    if (trackToAdd) {
      setAddingTrack(null);
      showToast(`Playlist "${cleaned}" dibuat & lagu ditambahkan.`);
    } else {
      showToast(`Playlist "${cleaned}" berhasil dibuat.`);
    }
  };

  const handleAddTrackToPlaylist = (playlistId: string, track: MusicTrack) => {
    const targetPlaylist = playlists.find((p) => p.id === playlistId);
    if (!targetPlaylist) return;

    if (targetPlaylist.tracks.some((t) => t.id === track.id)) {
      showToast(`Lagu sudah ada di "${targetPlaylist.name}".`);
      setAddingTrack(null);
      return;
    }

    const updatedTracks = [...targetPlaylist.tracks, track];
    setPlaylists((prev) =>
      prev.map((p) => (p.id === playlistId ? { ...p, tracks: updatedTracks } : p))
    );

    if (queueLabel === `Playlist: ${targetPlaylist.name}`) {
      setQueue(updatedTracks);
    }

    setAddingTrack(null);
    showToast(`Ditambahkan ke "${targetPlaylist.name}".`);
  };

  const handleRemoveTrackFromPlaylist = (playlistId: string, trackId: string) => {
    const targetPlaylist = playlists.find((p) => p.id === playlistId);
    if (!targetPlaylist) return;

    const updatedTracks = targetPlaylist.tracks.filter((t) => t.id !== trackId);
    setPlaylists((prev) =>
      prev.map((p) => (p.id === playlistId ? { ...p, tracks: updatedTracks } : p))
    );
    showToast('Lagu dihapus dari playlist.');
  };

  const handleDeletePlaylist = (playlistId: string) => {
    const target = playlists.find((p) => p.id === playlistId);
    setPlaylists((prev) => prev.filter((p) => p.id !== playlistId));
    setConfirmDeletePlaylistId(null);
    if (target) {
      showToast(`Playlist "${target.name}" dihapus.`);
    }
  };

  const selectedPlaylist = playlists.find((p) => p.id === selectedPlaylistId) ?? null;
  const activeCategory =
    VIRAL_CATEGORIES.find((c) => c.id === activeCategoryId) ?? VIRAL_CATEGORIES[0];
  const effectiveDuration = duration > 0 ? duration : currentTrack?.duration || 1;

  const renderTrackList = (tracksList: MusicTrack[], listLabel: string) => (
    <div className="space-y-2">
      {tracksList.map((track, idx) => {
        const active = currentTrack?.id === track.id;
        return (
          <div
            key={track.id}
            className="saas-card p-2.5 flex items-center gap-2.5"
            style={
              active
                ? {
                    backgroundColor: 'var(--accent-primary-soft)',
                    borderColor: 'var(--accent-primary-border)',
                  }
                : undefined
            }
          >
            <button
              type="button"
              onClick={() => void startQueueAt(tracksList, idx, listLabel)}
              className="flex items-center gap-2.5 min-w-0 flex-1 text-left cursor-pointer"
            >
              {track.artworkUrl ? (
                <img
                  src={track.artworkUrl}
                  alt={track.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-lg border border-white/[0.12] object-cover shrink-0"
                />
              ) : (
                <div className="w-10 h-10 rounded-lg border border-white/[0.12] bg-black/40 flex items-center justify-center shrink-0">
                  <Disc3 className="w-4 h-4 opacity-70" aria-hidden="true" />
                </div>
              )}
              <div className="min-w-0 flex-1">
                <p className="text-xs sm:text-sm font-semibold text-white truncate">
                  {track.title}
                </p>
                <p className="text-[11px] truncate" style={{ color: 'var(--ink-muted)' }}>
                  {track.artist} ·{' '}
                  <span className="font-mono-num">{formatSec(track.duration)}</span>
                </p>
              </div>
              <span className="shrink-0 p-1.5 text-white/85">
                {active && isPlaying ? (
                  <Pause className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Play className="w-4 h-4" aria-hidden="true" />
                )}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setAddingTrack(track)}
              title="Tambahkan ke Playlist"
              aria-label={`Tambahkan ${track.title} ke playlist`}
              className="saas-btn saas-btn-ghost p-2 shrink-0"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        );
      })}
    </div>
  );

  return (
    <>
      <audio
        ref={audioRef}
        preload="metadata"
        loop={repeatMode === 'one'}
        onTimeUpdate={() => {
          if (audioRef.current) setCurrentTime(audioRef.current.currentTime);
        }}
        onLoadedMetadata={() => {
          if (
            audioRef.current &&
            Number.isFinite(audioRef.current.duration) &&
            audioRef.current.duration > 0
          ) {
            setDuration(audioRef.current.duration);
          }
        }}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={handleTrackEnded}
        onError={() => {
          setIsPlaying(false);
          setPlaybackStatus('Lagu ini gagal dimuat. Coba pilih lagu lain.');
        }}
      />

      {/* Persistent Small Floating Music Button when collapsed & no active track */}
      {!isOpen && !currentTrack && (
        <button
          type="button"
          onClick={onOpen}
          aria-label="Buka pemutar musik floating"
          className="fixed bottom-4 right-4 z-40 saas-btn saas-card-elevated px-3.5 py-2.5 flex items-center gap-2 text-xs font-semibold text-white"
        >
          <Music className="w-4 h-4" style={{ color: '#8197ff' }} aria-hidden="true" />
          <span>Musik</span>
        </button>
      )}

      {/* Lightweight Floating Mini Player when minimized and a track is loaded */}
      {!isOpen && currentTrack && (
        <div
          className="fixed bottom-3 left-3 right-3 sm:left-auto sm:right-5 sm:bottom-5 sm:w-[360px] z-40 saas-card-elevated p-2.5 flex items-center gap-2.5"
          role="region"
          aria-label="Mini player musik"
        >
          <button
            type="button"
            onClick={onOpen}
            className="flex items-center gap-2.5 min-w-0 flex-1 text-left cursor-pointer"
            title="Buka pemutar musik"
          >
            {currentTrack.artworkUrl ? (
              <img
                src={currentTrack.artworkUrl}
                alt={currentTrack.title}
                referrerPolicy="no-referrer"
                className="w-10 h-10 rounded-lg border border-white/[0.12] object-cover shrink-0"
              />
            ) : (
              <div className="w-10 h-10 rounded-lg border border-white/[0.12] bg-black/40 flex items-center justify-center shrink-0">
                <Disc3 className="w-4 h-4 opacity-75" aria-hidden="true" />
              </div>
            )}

            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-white truncate">{currentTrack.title}</p>
              <p className="text-[11px] truncate" style={{ color: 'var(--ink-muted)' }}>
                {currentTrack.artist} ·{' '}
                {repeatMode === 'one'
                  ? 'Repeat One'
                  : repeatMode === 'all'
                    ? 'Repeat All'
                    : 'Normal'}
              </p>
            </div>
          </button>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={togglePlayPause}
              aria-label={isPlaying ? 'Jeda lagu' : 'Putar lagu'}
              className="saas-btn saas-btn-primary p-2"
            >
              {isPlaying ? (
                <Pause className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Lagu berikutnya"
              className="saas-btn saas-btn-ghost p-2"
            >
              <SkipForward className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleStopAndDismissMini}
              aria-label="Hentikan dan tutup mini player"
              className="saas-btn saas-btn-ghost p-2"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* Expanded Floating Music Modal */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="music-player-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <div className="saas-card-elevated w-full sm:max-w-xl h-[90dvh] sm:h-auto sm:max-h-[88vh] flex flex-col overflow-hidden rounded-b-none sm:rounded-2xl">
            {/* Header */}
            <div className="px-4 py-3 border-b border-white/[0.08] flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <Music className="w-5 h-5 shrink-0" style={{ color: '#8197ff' }} aria-hidden="true" />
                <div className="min-w-0">
                  <h2
                    id="music-player-title"
                    className="font-display text-base sm:text-lg font-bold text-white truncate"
                  >
                    Pemutar Musik Belajar
                  </h2>
                  <p className="text-[11px] truncate" style={{ color: 'var(--ink-muted)' }}>
                    Lagu Penuh · Viral TikTok · Bebas Iklan (Audius)
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup atau perkecil pemutar musik"
                className="saas-btn saas-btn-ghost px-2.5 py-1.5 text-xs font-semibold flex items-center gap-1 shrink-0"
              >
                <ChevronDown className="w-4 h-4" aria-hidden="true" />
                <span>Tutup</span>
              </button>
            </div>

            {/* Now Playing Bar */}
            <div className="p-3.5 sm:p-4 border-b border-white/[0.08] bg-black/30 space-y-2.5 shrink-0">
              <div className="flex items-center gap-3">
                {currentTrack?.artworkUrl ? (
                  <img
                    src={currentTrack.artworkUrl}
                    alt={currentTrack.title}
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded-xl border border-white/[0.12] object-cover shrink-0"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-xl border border-white/[0.12] bg-white/[0.04] flex items-center justify-center shrink-0">
                    <Disc3 className="w-5 h-5 opacity-70" aria-hidden="true" />
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-[10px] font-semibold uppercase tracking-wider truncate"
                      style={{ color: '#8197ff' }}
                    >
                      {currentTrack ? queueLabel : 'Siap Diputar'}
                    </span>
                    {currentTrack && (
                      <span
                        className="text-[10px] font-mono-num shrink-0"
                        style={{ color: 'var(--ink-muted)' }}
                      >
                        {currentTrackIndex + 1}/{queue.length}
                      </span>
                    )}
                  </div>
                  <p className="font-semibold text-sm text-white truncate">
                    {currentTrack ? currentTrack.title : 'Belum ada lagu diputar'}
                  </p>
                  <p className="text-xs truncate" style={{ color: 'var(--ink-muted)' }}>
                    {currentTrack
                      ? currentTrack.artist
                      : 'Pilih lagu viral TikTok, cari judul lagu, atau putar playlist'}
                  </p>
                </div>
              </div>

              {/* Scrubber */}
              <div className="flex items-center gap-2 text-[11px] font-mono-num" style={{ color: 'var(--ink-muted)' }}>
                <span className="w-10 text-right">{formatSec(currentTime)}</span>
                <input
                  type="range"
                  min={0}
                  max={effectiveDuration}
                  step={0.5}
                  value={Math.min(currentTime, effectiveDuration)}
                  onChange={handleSeek}
                  disabled={!currentTrack}
                  aria-label="Progres lagu"
                  className="flex-1 accent-[#4f6ef7] cursor-pointer"
                />
                <span className="w-10">{formatSec(effectiveDuration)}</span>
              </div>

              {/* Controls & Volume */}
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
                    onClick={togglePlayPause}
                    disabled={
                      queue.length === 0 && viralTracks.length === 0 && searchResults.length === 0
                    }
                    aria-label={isPlaying ? 'Jeda lagu' : 'Putar lagu'}
                    className="saas-btn saas-btn-primary px-3.5 py-2 font-semibold text-xs flex items-center gap-1.5"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="w-4 h-4" aria-hidden="true" />
                        <span>Jeda</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4" aria-hidden="true" />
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

                <div className="flex items-center gap-1.5">
                  <Volume2 className="w-4 h-4 opacity-70" aria-hidden="true" />
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={volume}
                    onChange={(e) => setVolume(Number(e.target.value))}
                    aria-label="Volume musik"
                    className="w-20 accent-[#4f6ef7] cursor-pointer"
                  />
                </div>
              </div>

              {/* Repeat Mode Selector */}
              <div className="flex items-center justify-between gap-2 pt-0.5">
                <span className="text-[11px] font-medium" style={{ color: 'var(--ink-muted)' }}>
                  Mode Putar Ulang:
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
                    <span>Repeat All</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setRepeatMode('one')}
                    className={`saas-btn px-2.5 py-1 text-[11px] font-semibold flex items-center gap-1 ${
                      repeatMode === 'one' ? 'saas-btn-primary' : 'saas-btn-ghost'
                    }`}
                  >
                    <Repeat1 className="w-3 h-3" aria-hidden="true" />
                    <span>Repeat One</span>
                  </button>
                </div>
              </div>

              {playbackStatus && (
                <p
                  role="status"
                  className="text-[11px] font-medium px-2.5 py-1.5 rounded-lg border"
                  style={{
                    backgroundColor: 'var(--err-bg)',
                    color: 'var(--err-ink)',
                    borderColor: 'var(--err-border)',
                  }}
                >
                  {playbackStatus}
                </p>
              )}
            </div>

            {/* 3 Tabs */}
            <div
              className="px-4 py-2.5 border-b border-white/[0.08] flex items-center gap-1.5 shrink-0"
              role="tablist"
              aria-label="Menu musik"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'viral'}
                onClick={() => setActiveTab('viral')}
                className={`saas-btn flex-1 py-2 text-[11px] sm:text-xs font-semibold flex items-center justify-center gap-1 whitespace-nowrap ${
                  activeTab === 'viral' ? 'saas-btn-primary' : 'saas-btn-ghost'
                }`}
              >
                <Flame className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Viral TikTok</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'search'}
                onClick={() => setActiveTab('search')}
                className={`saas-btn flex-1 py-2 text-[11px] sm:text-xs font-semibold flex items-center justify-center gap-1 whitespace-nowrap ${
                  activeTab === 'search' ? 'saas-btn-primary' : 'saas-btn-ghost'
                }`}
              >
                <Search className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Cari Lagu</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'playlists'}
                onClick={() => setActiveTab('playlists')}
                className={`saas-btn flex-1 py-2 text-[11px] sm:text-xs font-semibold flex items-center justify-center gap-1 whitespace-nowrap ${
                  activeTab === 'playlists' ? 'saas-btn-primary' : 'saas-btn-ghost'
                }`}
              >
                <ListMusic className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Playlist ({playlists.length})</span>
              </button>
            </div>

            {/* Toast feedback */}
            {toastMsg && (
              <div
                role="status"
                className="mx-4 mt-2.5 px-3 py-1.5 rounded-lg border text-[11px] font-medium shrink-0"
                style={{
                  backgroundColor: 'var(--ok-bg)',
                  color: 'var(--ok-ink)',
                  borderColor: 'var(--ok-border)',
                }}
              >
                {toastMsg}
              </div>
            )}

            {/* Quick Playlist Picker Modal Sheet */}
            {addingTrack && (
              <div className="mx-4 mt-3 p-3.5 rounded-xl border border-white/[0.14] bg-black/40 space-y-2.5 shrink-0">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-white truncate">
                    Tambah ke Playlist: {addingTrack.title}
                  </p>
                  <button
                    type="button"
                    onClick={() => setAddingTrack(null)}
                    aria-label="Batal tambah ke playlist"
                    className="p-1 hover:opacity-75 cursor-pointer"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                {playlists.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {playlists.map((pl) => (
                      <button
                        key={pl.id}
                        type="button"
                        onClick={() => handleAddTrackToPlaylist(pl.id, addingTrack)}
                        className="saas-btn saas-btn-ghost px-2.5 py-1.5 text-[11px] font-semibold flex items-center gap-1"
                      >
                        <Plus className="w-3 h-3" aria-hidden="true" />
                        <span>
                          {pl.name} ({pl.tracks.length})
                        </span>
                      </button>
                    ))}
                  </div>
                )}

                <form onSubmit={(e) => handleCreatePlaylist(e, addingTrack)} className="flex gap-2">
                  <input
                    type="text"
                    maxLength={40}
                    value={newPlaylistName}
                    onChange={(e) => setNewPlaylistName(e.target.value)}
                    placeholder="Atau buat playlist baru..."
                    className="saas-input flex-1 px-3 py-1.5 text-xs font-medium"
                  />
                  <button
                    type="submit"
                    className="saas-btn saas-btn-primary px-3 py-1.5 text-xs font-semibold shrink-0"
                  >
                    Buat &amp; Tambah
                  </button>
                </form>
              </div>
            )}

            {/* Tab 1: Viral TikTok */}
            {activeTab === 'viral' && (
              <div className="flex flex-col flex-1 min-h-0">
                <div className="px-4 py-2.5 border-b border-white/[0.08] space-y-2 shrink-0">
                  <div className="flex flex-wrap gap-1.5">
                    {VIRAL_CATEGORIES.map((cat) => {
                      const active = cat.id === activeCategoryId;
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => void loadCategory(cat.id)}
                          className={`saas-btn px-2.5 py-1 text-[11px] font-semibold ${
                            active ? 'saas-btn-primary' : 'saas-btn-ghost'
                          }`}
                        >
                          {cat.label}
                        </button>
                      );
                    })}
                  </div>
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span style={{ color: 'var(--ink-muted)' }}>
                      {isLoadingViral
                        ? 'Memuat daftar lagu...'
                        : `${viralTracks.length} lagu penuh siap diputar`}
                    </span>
                    {viralTracks.length > 0 && (
                      <button
                        type="button"
                        onClick={() => void startQueueAt(viralTracks, 0, activeCategory.label)}
                        className="font-semibold hover:underline cursor-pointer"
                        style={{ color: '#8197ff' }}
                      >
                        Putar Semua
                      </button>
                    )}
                  </div>
                </div>

                <div className="p-4 overflow-y-auto flex-1 space-y-3">
                  {viralError && (
                    <p
                      role="alert"
                      className="text-xs font-medium p-3 rounded-xl border"
                      style={{
                        backgroundColor: 'var(--err-bg)',
                        color: 'var(--err-ink)',
                        borderColor: 'var(--err-border)',
                      }}
                    >
                      {viralError}
                    </p>
                  )}

                  {isLoadingViral ? (
                    <p className="text-xs text-center py-6" style={{ color: 'var(--ink-muted)' }}>
                      Memuat lagu viral &amp; trending...
                    </p>
                  ) : (
                    renderTrackList(viralTracks, activeCategory.label)
                  )}
                </div>
              </div>
            )}

            {/* Tab 2: Search */}
            {activeTab === 'search' && (
              <div className="flex flex-col flex-1 min-h-0">
                <div className="px-4 py-3 space-y-2.5 border-b border-white/[0.08] shrink-0">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      void searchSongs(searchQuery);
                    }}
                    className="flex gap-2"
                  >
                    <div className="relative flex-1">
                      <Search
                        className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 opacity-55 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        type="search"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Cari lagu viral TikTok, artis, remix, atau genre..."
                        aria-label="Cari lagu"
                        className="saas-input w-full pl-9 pr-3 py-2 text-xs sm:text-sm font-medium"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={isSearching}
                      className="saas-btn saas-btn-primary px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0"
                    >
                      {isSearching ? 'Mencari...' : 'Cari'}
                    </button>
                  </form>

                  <div className="flex flex-wrap gap-1.5">
                    {QUICK_QUERIES.map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => {
                          setSearchQuery(q);
                          void searchSongs(q);
                        }}
                        className="saas-btn saas-btn-ghost px-2.5 py-1 text-[11px] font-medium"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-4 overflow-y-auto space-y-3 flex-1">
                  {searchError && (
                    <p
                      role="alert"
                      className="text-xs font-medium p-3 rounded-xl border"
                      style={{
                        backgroundColor: 'var(--err-bg)',
                        color: 'var(--err-ink)',
                        borderColor: 'var(--err-border)',
                      }}
                    >
                      {searchError}
                    </p>
                  )}

                  {isSearching ? (
                    <p className="text-xs text-center py-6" style={{ color: 'var(--ink-muted)' }}>
                      Mencari lagu penuh...
                    </p>
                  ) : (
                    renderTrackList(searchResults, `Pencarian: ${searchQuery}`)
                  )}

                  <p className="text-[11px] leading-relaxed pt-2" style={{ color: 'var(--ink-dim)' }}>
                    Pemutaran penuh bebas iklan memakai katalog resmi Audius (remix, viral TikTok,
                    indie, lofi, dan rilisan terbuka).
                  </p>
                </div>
              </div>
            )}

            {/* Tab 3: Playlists */}
            {activeTab === 'playlists' && (
              <div className="flex flex-col flex-1 min-h-0 p-4 overflow-y-auto space-y-4">
                <form onSubmit={(e) => handleCreatePlaylist(e)} className="flex gap-2 shrink-0">
                  <input
                    type="text"
                    maxLength={40}
                    value={newPlaylistName}
                    onChange={(e) => setNewPlaylistName(e.target.value)}
                    placeholder="Nama playlist baru (mis. Viral Belajar)"
                    aria-label="Nama playlist baru"
                    className="saas-input flex-1 px-3 py-2 text-xs sm:text-sm font-medium"
                  />
                  <button
                    type="submit"
                    className="saas-btn saas-btn-primary px-3.5 py-2 text-xs font-semibold flex items-center gap-1 shrink-0"
                  >
                    <Plus className="w-4 h-4" aria-hidden="true" />
                    <span>Buat</span>
                  </button>
                </form>

                {playlists.length === 0 ? (
                  <div className="saas-card p-6 text-center space-y-2">
                    <p className="font-display text-base font-bold text-white">Belum Ada Playlist</p>
                    <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                      Buat playlist baru di atas, lalu tekan tombol <strong>+</strong> pada lagu di
                      tab <strong>Viral TikTok</strong> atau <strong>Cari Lagu</strong>.
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="flex flex-wrap gap-2">
                      {playlists.map((pl) => {
                        const isSel = pl.id === selectedPlaylistId;
                        return (
                          <button
                            key={pl.id}
                            type="button"
                            onClick={() => {
                              setSelectedPlaylistId(pl.id);
                              setConfirmDeletePlaylistId(null);
                            }}
                            className={`saas-btn px-3 py-1.5 text-xs font-semibold ${
                              isSel ? 'saas-btn-primary' : 'saas-btn-ghost'
                            }`}
                          >
                            {pl.name} ({pl.tracks.length})
                          </button>
                        );
                      })}
                    </div>

                    {selectedPlaylist && (
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/[0.08]">
                          <div className="min-w-0">
                            <h3 className="font-display text-base font-bold text-white truncate">
                              {selectedPlaylist.name}
                            </h3>
                            <p className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                              {selectedPlaylist.tracks.length} lagu tersimpan
                            </p>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              disabled={selectedPlaylist.tracks.length === 0}
                              onClick={() =>
                                void startQueueAt(
                                  selectedPlaylist.tracks,
                                  0,
                                  `Playlist: ${selectedPlaylist.name}`
                                )
                              }
                              className="saas-btn saas-btn-primary px-3 py-1.5 text-xs font-semibold flex items-center gap-1.5"
                            >
                              <Play className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Putar Semua</span>
                            </button>

                            {confirmDeletePlaylistId === selectedPlaylist.id ? (
                              <button
                                type="button"
                                onClick={() => handleDeletePlaylist(selectedPlaylist.id)}
                                className="saas-btn px-3 py-1.5 text-xs font-semibold"
                                style={{
                                  backgroundColor: 'var(--err-bg)',
                                  color: 'var(--err-ink)',
                                  borderColor: 'var(--err-border)',
                                }}
                              >
                                Yakin Hapus?
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmDeletePlaylistId(selectedPlaylist.id)}
                                aria-label={`Hapus playlist ${selectedPlaylist.name}`}
                                className="saas-btn p-1.5"
                                style={{
                                  backgroundColor: 'var(--err-bg)',
                                  color: 'var(--err-ink)',
                                  borderColor: 'var(--err-border)',
                                }}
                              >
                                <Trash2 className="w-4 h-4" aria-hidden="true" />
                              </button>
                            )}
                          </div>
                        </div>

                        {selectedPlaylist.tracks.length === 0 ? (
                          <p
                            className="text-xs py-4 text-center"
                            style={{ color: 'var(--ink-muted)' }}
                          >
                            Playlist ini masih kosong. Tambahkan lagu dari tab Viral TikTok atau
                            Cari Lagu.
                          </p>
                        ) : (
                          <div className="space-y-2">
                            {selectedPlaylist.tracks.map((track, idx) => {
                              const active =
                                currentTrack?.id === track.id &&
                                queueLabel === `Playlist: ${selectedPlaylist.name}`;
                              return (
                                <div
                                  key={track.id}
                                  className="saas-card p-2.5 flex items-center gap-2.5"
                                  style={
                                    active
                                      ? {
                                          backgroundColor: 'var(--accent-primary-soft)',
                                          borderColor: 'var(--accent-primary-border)',
                                        }
                                      : undefined
                                  }
                                >
                                  <button
                                    type="button"
                                    onClick={() =>
                                      void startQueueAt(
                                        selectedPlaylist.tracks,
                                        idx,
                                        `Playlist: ${selectedPlaylist.name}`
                                      )
                                    }
                                    className="flex items-center gap-2.5 min-w-0 flex-1 text-left cursor-pointer"
                                  >
                                    <span className="w-6 text-center text-xs font-mono-num font-bold opacity-70 shrink-0">
                                      {idx + 1}
                                    </span>
                                    <div className="min-w-0 flex-1">
                                      <p className="text-xs sm:text-sm font-semibold text-white truncate">
                                        {track.title}
                                      </p>
                                      <p
                                        className="text-[11px] truncate"
                                        style={{ color: 'var(--ink-muted)' }}
                                      >
                                        {track.artist} ·{' '}
                                        <span className="font-mono-num">
                                          {formatSec(track.duration)}
                                        </span>
                                      </p>
                                    </div>
                                    <span className="shrink-0 p-1 text-white/85">
                                      {active && isPlaying ? (
                                        <Pause className="w-4 h-4" aria-hidden="true" />
                                      ) : (
                                        <Play className="w-4 h-4" aria-hidden="true" />
                                      )}
                                    </span>
                                  </button>

                                  <button
                                    type="button"
                                    onClick={() =>
                                      handleRemoveTrackFromPlaylist(selectedPlaylist.id, track.id)
                                    }
                                    aria-label={`Hapus ${track.title} dari playlist`}
                                    className="saas-btn saas-btn-ghost p-1.5 shrink-0"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                                  </button>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    )}
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
