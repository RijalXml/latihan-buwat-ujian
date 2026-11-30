import React, { useEffect, useRef, useState } from 'react';
import {
  Disc3,
  Music,
  Pause,
  Play,
  Repeat,
  Search,
  SkipBack,
  SkipForward,
  Volume2,
  X,
} from 'lucide-react';

export interface MusicTrack {
  trackId: number;
  trackName: string;
  artistName: string;
  collectionName: string;
  artworkUrl100: string;
  previewUrl: string;
}

interface MusicPlayerProps {
  isOpen: boolean;
  onClose: () => void;
  onPlayingChange: (playing: boolean, trackTitle?: string) => void;
}

const QUICK_QUERIES = ['Tulus', 'Hindia', 'Maher Zain', 'Lofi Study', 'Nadhif Basalamah'];

export const MusicPlayer: React.FC<MusicPlayerProps> = ({
  isOpen,
  onClose,
  onPlayingChange,
}) => {
  const [searchQuery, setSearchQuery] = useState('Tulus');
  const [tracks, setTracks] = useState<MusicTrack[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState('');

  const [currentTrackIndex, setCurrentTrackIndex] = useState<number>(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLooping, setIsLooping] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(30);
  const [volume, setVolume] = useState(0.8);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const currentTrack = currentTrackIndex >= 0 ? tracks[currentTrackIndex] ?? null : null;

  const searchSongs = async (term: string) => {
    const cleaned = term.trim();
    if (!cleaned) return;
    setIsSearching(true);
    setSearchError('');

    try {
      const res = await fetch(
        `https://itunes.apple.com/search?term=${encodeURIComponent(cleaned)}&media=music&entity=song&limit=12`
      );
      if (!res.ok) {
        throw new Error('Layanan pencarian lagu sedang sibuk.');
      }
      const data = await res.json();
      const results = Array.isArray(data?.results)
        ? (data.results as MusicTrack[]).filter((item) => Boolean(item.previewUrl))
        : [];
      setTracks(results);
      if (results.length === 0) {
        setSearchError(`Tidak ditemukan lagu dengan kata kunci "${cleaned}".`);
      }
    } catch {
      setSearchError('Gagal mencari lagu. Periksa koneksi internet lalu coba lagi.');
    } finally {
      setIsSearching(false);
    }
  };

  // Load initial curated search once so the player is immediately ready
  useEffect(() => {
    void searchSongs('Tulus');
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  useEffect(() => {
    onPlayingChange(isPlaying, currentTrack ? `${currentTrack.trackName} — ${currentTrack.artistName}` : undefined);
  }, [isPlaying, currentTrack, onPlayingChange]);

  const playTrackAtIndex = async (idx: number) => {
    const target = tracks[idx];
    if (!target || !audioRef.current) return;

    setCurrentTrackIndex(idx);
    setCurrentTime(0);
    setSearchError('');

    audioRef.current.src = target.previewUrl;
    audioRef.current.load();
    try {
      await audioRef.current.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
      setSearchError('Browser memblokir pemutaran otomatis. Tekan tombol Play.');
    }
  };

  const togglePlayPause = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!currentTrack && tracks.length > 0) {
      await playTrackAtIndex(0);
      return;
    }

    if (audio.paused) {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  const handleNext = () => {
    if (tracks.length === 0) return;
    const nextIdx = currentTrackIndex + 1 >= tracks.length ? 0 : currentTrackIndex + 1;
    void playTrackAtIndex(nextIdx);
  };

  const handlePrev = () => {
    if (tracks.length === 0) return;
    const prevIdx = currentTrackIndex - 1 < 0 ? tracks.length - 1 : currentTrackIndex - 1;
    void playTrackAtIndex(prevIdx);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    if (audioRef.current && !Number.isNaN(val)) {
      audioRef.current.currentTime = val;
      setCurrentTime(val);
    }
  };

  const handleSubmitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    void searchSongs(searchQuery);
  };

  const formatSec = (s: number) => {
    const safe = Math.max(0, Math.floor(s));
    const m = Math.floor(safe / 60);
    const r = safe % 60;
    return `${m}:${String(r).padStart(2, '0')}`;
  };

  return (
    <>
      {/* Persistent audio element stays alive even when drawer is closed */}
      <audio
        ref={audioRef}
        loop={isLooping}
        onTimeUpdate={() => {
          if (audioRef.current) setCurrentTime(audioRef.current.currentTime);
        }}
        onLoadedMetadata={() => {
          if (audioRef.current && audioRef.current.duration) {
            setDuration(audioRef.current.duration);
          }
        }}
        onEnded={() => {
          if (!isLooping) handleNext();
        }}
      />

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-3 sm:p-4"
          style={{ backgroundColor: 'rgba(10, 9, 7, 0.68)' }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="music-player-title"
        >
          <div className="nb-card-elevated w-full max-w-xl max-h-[90vh] flex flex-col overflow-hidden">
            {/* Header */}
            <div
              className="p-4 border-b-2 flex items-center justify-between gap-3"
              style={{ borderColor: 'var(--border-ink)' }}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <Music className="w-5 h-5 shrink-0" style={{ color: 'var(--accent-brass)' }} aria-hidden="true" />
                <div className="min-w-0">
                  <h2 id="music-player-title" className="font-academy text-lg sm:text-xl font-bold truncate">
                    Pemutar Musik Belajar
                  </h2>
                  <p className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                    Cari lagu &amp; putar sambil mengerjakan kuis (tetap jalan di latar)
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup pemutar musik"
                className="nb-btn p-2 shrink-0"
                style={{ backgroundColor: 'var(--glass-subtle)', color: 'var(--ink)' }}
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Now Playing Bar */}
            <div
              className="p-4 border-b-2 space-y-3"
              style={{
                borderColor: 'var(--border-ink)',
                backgroundColor: 'var(--glass-subtle)',
              }}
            >
              <div className="flex items-center gap-3.5">
                {currentTrack?.artworkUrl100 ? (
                  <img
                    src={currentTrack.artworkUrl100}
                    alt={currentTrack.trackName}
                    referrerPolicy="no-referrer"
                    className="w-14 h-14 rounded-xl border-2 border-[var(--border-ink)] object-cover shrink-0"
                  />
                ) : (
                  <div
                    className="w-14 h-14 rounded-xl border-2 border-[var(--border-ink)] flex items-center justify-center shrink-0"
                    style={{ backgroundColor: 'var(--bg-canvas)' }}
                  >
                    <Disc3 className="w-6 h-6 opacity-70" aria-hidden="true" />
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <p className="font-bold text-sm truncate">
                    {currentTrack ? currentTrack.trackName : 'Belum ada lagu diputar'}
                  </p>
                  <p className="text-xs truncate" style={{ color: 'var(--ink-muted)' }}>
                    {currentTrack
                      ? `${currentTrack.artistName} · ${currentTrack.collectionName}`
                      : 'Pilih lagu di bawah atau cari judul lagu'}
                  </p>
                </div>
              </div>

              {/* Scrubber */}
              <div className="flex items-center gap-2.5 text-[11px] font-mono-num">
                <span>{formatSec(currentTime)}</span>
                <input
                  type="range"
                  min={0}
                  max={duration || 30}
                  step={0.1}
                  value={currentTime}
                  onChange={handleSeek}
                  aria-label="Progres lagu"
                  className="flex-1 accent-[var(--accent-brass)] cursor-pointer"
                />
                <span>{formatSec(duration)}</span>
              </div>

              {/* Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    disabled={tracks.length === 0}
                    aria-label="Lagu sebelumnya"
                    className="nb-btn p-2"
                    style={{ backgroundColor: 'var(--bg-canvas)', color: 'var(--ink)' }}
                  >
                    <SkipBack className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={togglePlayPause}
                    disabled={tracks.length === 0}
                    aria-label={isPlaying ? 'Jeda lagu' : 'Putar lagu'}
                    className="nb-btn px-4 py-2 font-bold text-xs flex items-center gap-1.5"
                    style={{
                      backgroundColor: 'var(--accent-brass)',
                      color: 'var(--accent-brass-ink)',
                    }}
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
                    disabled={tracks.length === 0}
                    aria-label="Lagu berikutnya"
                    className="nb-btn p-2"
                    style={{ backgroundColor: 'var(--bg-canvas)', color: 'var(--ink)' }}
                  >
                    <SkipForward className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsLooping((p) => !p)}
                    aria-label="Ulangi lagu"
                    title="Ulangi lagu ini"
                    className="nb-btn p-2"
                    style={{
                      backgroundColor: isLooping ? 'var(--accent-navy)' : 'var(--bg-canvas)',
                      color: isLooping ? 'var(--accent-navy-ink)' : 'var(--ink)',
                    }}
                  >
                    <Repeat className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <Volume2 className="w-4 h-4 opacity-75" aria-hidden="true" />
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={volume}
                    onChange={(e) => setVolume(Number(e.target.value))}
                    aria-label="Volume musik"
                    className="w-20 accent-[var(--accent-brass)] cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* Search Input & Quick Chips */}
            <div className="p-4 space-y-3 border-b border-current/20">
              <form onSubmit={handleSubmitSearch} className="flex gap-2">
                <div className="relative flex-1">
                  <Search
                    className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 opacity-65 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari judul lagu atau penyanyi..."
                    aria-label="Cari lagu"
                    className="nb-input w-full pl-9 pr-3 py-2 text-xs sm:text-sm font-semibold"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSearching}
                  className="nb-btn px-4 py-2 text-xs font-bold whitespace-nowrap shrink-0"
                  style={{
                    backgroundColor: 'var(--accent-navy)',
                    color: 'var(--accent-navy-ink)',
                  }}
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
                    className="px-2.5 py-1 rounded-lg border border-[var(--border-ink)] text-[11px] font-semibold hover:opacity-80 cursor-pointer"
                    style={{ backgroundColor: 'var(--glass-subtle)' }}
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            {/* Track Results */}
            <div className="p-4 overflow-y-auto space-y-2 flex-1">
              {searchError && (
                <p
                  role="alert"
                  className="text-xs font-bold p-3 rounded-xl border-2 border-current"
                  style={{ backgroundColor: 'var(--err-bg)', color: 'var(--err-ink)' }}
                >
                  {searchError}
                </p>
              )}

              {isSearching ? (
                <p className="text-xs font-bold text-center py-6">Mencari daftar lagu...</p>
              ) : (
                tracks.map((track, idx) => {
                  const active = currentTrack?.trackId === track.trackId;
                  return (
                    <button
                      key={track.trackId}
                      type="button"
                      onClick={() => void playTrackAtIndex(idx)}
                      className="nb-btn w-full p-2.5 flex items-center gap-3 text-left"
                      style={{
                        backgroundColor: active ? 'var(--accent-brass)' : 'var(--glass-subtle)',
                        color: active ? 'var(--accent-brass-ink)' : 'var(--ink)',
                      }}
                    >
                      <img
                        src={track.artworkUrl100}
                        alt={track.trackName}
                        referrerPolicy="no-referrer"
                        className="w-10 h-10 rounded-lg border border-current object-cover shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs sm:text-sm font-bold truncate">{track.trackName}</p>
                        <p className="text-[11px] truncate opacity-80">{track.artistName}</p>
                      </div>
                      <span className="shrink-0 p-1.5">
                        {active && isPlaying ? (
                          <Pause className="w-4 h-4" aria-hidden="true" />
                        ) : (
                          <Play className="w-4 h-4" aria-hidden="true" />
                        )}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
