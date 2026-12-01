import React, { useState } from 'react';
import { ArrowRight, BookOpen, ScrollText, Sparkles, Trophy } from 'lucide-react';
import { SUBJECTS } from '../data/subjects';
import { countQuestionsBySubject } from '../utils/quizLogic';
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
      setErrorMsg('Tuliskan nama singkatmu terlebih dahulu sebelum masuk.');
      return;
    }
    if (cleaned.length < 2) {
      setErrorMsg('Nama minimal terdiri dari 2 huruf.');
      return;
    }
    setErrorMsg('');
    onStart(cleaned);
  };

  const getIcon = (id: string) => {
    switch (id) {
      case 'bahasa-inggris':
        return BookOpen;
      case 'akidah-akhlak':
        return ScrollText;
      default:
        return Sparkles;
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
      <ScrollReveal>
        <section
          className="saas-card-elevated p-6 sm:p-10 space-y-6"
          aria-labelledby="hero-heading"
        >
          <div className="space-y-3">
            <p className="text-xs font-semibold tracking-wide" style={{ color: '#8197ff' }}>
              Asesmen Sumatif Akhir Semester · SMP/MTs Kelas VII
            </p>

            <h1
              id="hero-heading"
              className="font-display text-3xl sm:text-5xl font-bold leading-[1.08] tracking-tight text-white max-w-2xl"
            >
              Latihan ASAS Kelas 7
            </h1>

            <p
              className="text-sm sm:text-base leading-relaxed max-w-2xl"
              style={{ color: 'var(--ink-muted)' }}
            >
              Ruang belajar terstruktur sesuai kisi-kisi resmi untuk Bahasa Inggris, Akidah Akhlak,
              serta Seni Budaya (Seni Rupa, Musik &amp; Tari). Soal dan pilihan jawaban A–D diacak
              setiap sesi, lengkap dengan pembahasan otomatis dan penyimpanan progres.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="max-w-lg space-y-3" noValidate>
            <label
              htmlFor="student-name-input"
              className="block text-xs font-semibold text-white/90"
            >
              Nama Singkat Peserta
            </label>
            <div className="flex flex-col sm:flex-row gap-2.5">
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
                className="saas-input flex-1 px-4 py-2.5 text-sm sm:text-base font-medium"
              />
              <button
                type="submit"
                className="saas-btn saas-btn-primary px-6 py-2.5 font-semibold text-sm flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
              >
                <span>Mulai Belajar</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            {errorMsg && (
              <p
                role="alert"
                className="text-xs font-medium px-3 py-2 rounded-lg border inline-block"
                style={{
                  backgroundColor: 'var(--err-bg)',
                  color: 'var(--err-ink)',
                  borderColor: 'var(--err-border)',
                }}
              >
                {errorMsg}
              </p>
            )}
          </form>

          <div
            className="pt-2 flex flex-wrap items-center gap-4 text-xs"
            style={{ color: 'var(--ink-muted)' }}
          >
            <span>Acak soal &amp; opsi A-D</span>
            <span aria-hidden="true">·</span>
            <span>Pembahasan instan</span>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={onOpenLeaderboard}
              className="inline-flex items-center gap-1.5 text-white/90 hover:text-white font-semibold cursor-pointer"
            >
              <Trophy className="w-3.5 h-3.5" style={{ color: '#fbbf24' }} aria-hidden="true" />
              <span>Lihat Papan Peringkat</span>
            </button>
          </div>
        </section>
      </ScrollReveal>

      <div className="saas-divider" aria-hidden="true" />

      {/* 3 Subjects Overview */}
      <section className="space-y-4">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="font-display text-lg sm:text-xl font-bold text-white">
            Daftar Mata Pelajaran
          </h2>
          <span className="text-xs font-mono-num" style={{ color: 'var(--ink-dim)' }}>
            {SUBJECTS.length} Mapel Aktif
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {SUBJECTS.map((subj, idx) => {
            const Icon = getIcon(subj.id);
            const counts = countQuestionsBySubject(subj.id);
            return (
              <ScrollReveal key={subj.id} delayMs={idx * 45}>
                <article className="saas-card p-5 h-full flex flex-col justify-between gap-3">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-base font-bold text-white">{subj.name}</h3>
                      <Icon className="w-4 h-4 shrink-0 text-white/60" aria-hidden="true" />
                    </div>
                    <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                      {subj.description}
                    </p>
                  </div>
                  <p
                    className="text-[11px] font-mono-num pt-2 border-t border-white/[0.06]"
                    style={{ color: 'var(--ink-dim)' }}
                  >
                    {counts.mc} PG · {counts.short} Isian · {counts.essay} Uraian · {counts.total} Soal
                  </p>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </section>
    </div>
  );
};
