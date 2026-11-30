import React, { useState } from 'react';
import { ArrowRight, Trophy } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

interface WelcomeScreenProps {
  initialName?: string;
  onStart: (name: string) => void;
  onOpenLeaderboard: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  initialName = '',
  onStart,
  onOpenLeaderboard,
}) => {
  const [nameInput, setNameInput] = useState(initialName);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = nameInput.trim().replace(/\s+/g, ' ');
    if (!cleaned) {
      setErrorMsg('Tuliskan nama singkatmu terlebih dahulu sebelum mulai.');
      return;
    }
    if (cleaned.length < 2) {
      setErrorMsg('Nama minimal terdiri dari 2 huruf.');
      return;
    }
    setErrorMsg('');
    onStart(cleaned);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-10">
      {/* Main Frosted Glass + Neo-Brutalist Dark Academy Hero Card */}
      <ScrollReveal>
        <section
          className="nb-card-elevated relative p-6 sm:p-10"
          aria-labelledby="hero-heading"
        >
          <div className="space-y-5">
            <p
              className="text-xs sm:text-sm font-semibold tracking-wide"
              style={{ color: 'var(--accent-brass)' }}
            >
              Asesmen Sumatif Akhir Semester · SMP/MTs Kelas VII
            </p>

            <h1
              id="hero-heading"
              className="font-academy text-4xl sm:text-6xl font-bold leading-[1.03] tracking-tight max-w-2xl"
              style={{ textWrap: 'balance' }}
            >
              Latihan ASAS Kelas 7
            </h1>

            <p className="text-sm sm:text-base leading-relaxed max-w-2xl" style={{ color: 'var(--ink-muted)' }}>
              Platform latihan ujian interaktif sesuai kisi-kisi ASAS untuk mata pelajaran Fiqih
              (45 soal) dan IPA (40 soal). Dilengkapi pengacakan opsi otomatis, pembahasan langsung
              di setiap soal, pemutar musik belajar, serta papan peringkat real-time.
            </p>

            {/* Name Entry Form */}
            <form onSubmit={handleSubmit} className="pt-2 max-w-lg space-y-3" noValidate>
              <label
                htmlFor="student-name-input"
                className="block text-xs sm:text-sm font-bold tracking-wide"
              >
                Nama Singkat Peserta (Wajib Diisi)
              </label>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  id="student-name-input"
                  type="text"
                  maxLength={40}
                  value={nameInput}
                  onChange={(e) => {
                    setNameInput(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  placeholder="Contoh: Alya 7A"
                  autoComplete="name"
                  className="nb-input flex-1 px-4 py-3 text-base font-semibold placeholder:font-normal"
                />
                <button
                  type="submit"
                  className="nb-btn px-6 py-3 font-bold text-base flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
                  style={{
                    backgroundColor: 'var(--accent-crimson)',
                    color: 'var(--accent-crimson-ink)',
                  }}
                >
                  <span>Mulai</span>
                  <ArrowRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
              {errorMsg && (
                <p
                  role="alert"
                  className="text-xs font-bold px-3.5 py-2 rounded-xl border-2 border-current inline-block"
                  style={{ backgroundColor: 'var(--err-bg)', color: 'var(--err-ink)' }}
                >
                  {errorMsg}
                </p>
              )}
            </form>
          </div>
        </section>
      </ScrollReveal>

      <div className="academy-rule" aria-hidden="true" />

      {/* Editorial Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        <ScrollReveal delayMs={60}>
          <article className="nb-card p-6 h-full flex flex-col justify-between space-y-4">
            <div className="space-y-2.5">
              <p className="text-xs font-semibold" style={{ color: 'var(--accent-brass)' }}>
                01 · Struktur Latihan
              </p>
              <h2 className="font-academy text-2xl font-bold">PG, Isian &amp; Uraian</h2>
              <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                Jumlah dan indikator soal disesuaikan penuh dengan kisi-kisi resmi ASAS Kelas 7.
                Opsi jawaban Pilihan Ganda diacak di setiap sesi agar posisi kunci bervariasi.
              </p>
            </div>
            <p className="text-xs font-semibold pt-4 border-t border-current/20">
              Fiqih (45 Soal) · IPA (40 Soal)
            </p>
          </article>
        </ScrollReveal>

        <ScrollReveal delayMs={120}>
          <article className="nb-card p-6 h-full flex flex-col justify-between space-y-4">
            <div className="space-y-2.5">
              <p className="text-xs font-semibold" style={{ color: 'var(--accent-navy)' }}>
                02 · Klasemen Real-Time
              </p>
              <h2 className="font-academy text-2xl font-bold">Papan Peringkat Kelas</h2>
              <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                Skor dan kecepatan pengerjaan otomatis tersimpan per mata pelajaran. Pantau posisi
                terbaikmu kapan saja secara langsung.
              </p>
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenLeaderboard}
                className="nb-btn px-4 py-2.5 text-xs font-bold flex items-center gap-2 whitespace-nowrap"
                style={{
                  backgroundColor: 'var(--accent-navy)',
                  color: 'var(--accent-navy-ink)',
                }}
              >
                <Trophy className="w-4 h-4" aria-hidden="true" />
                <span>Lihat Peringkat Sekarang</span>
              </button>
            </div>
          </article>
        </ScrollReveal>
      </div>
    </div>
  );
};
