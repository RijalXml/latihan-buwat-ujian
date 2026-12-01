import React, { useState } from 'react';
import { ArrowRight, Calendar, Menu, Trophy } from 'lucide-react';
import { getTomorrowExamSchedule } from '../data/schedule';
import { SUBJECTS } from '../data/subjects';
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
  const tomorrow = getTomorrowExamSchedule();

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

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
      <ScrollReveal>
        <section
          className="saas-card-elevated p-6 sm:p-10 space-y-6"
          aria-labelledby="hero-heading"
        >
          <div className="space-y-3">
            <p className="text-xs font-semibold tracking-wide" style={{ color: '#93a6ff' }}>
              ASAS MTsN 7 Klaten 2026/2027 · Kelas VII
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
              Persiapan ASAS lengkap {SUBJECTS.length} mata pelajaran dengan jadwal &amp; simulasi
              ujian otomatis, koreksi isian cerdas, serta daftar mapel lengkap yang dapat dibuka
              lewat menu garis tiga di kiri atas.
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
                className="saas-input flex-1 px-4 py-3 text-sm sm:text-base font-medium"
              />
              <button
                type="submit"
                className="saas-btn saas-btn-primary px-6 py-3 font-semibold text-sm flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
              >
                <span>Masuk</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            {errorMsg && (
              <p
                role="alert"
                className="text-xs font-medium px-3.5 py-2.5 rounded-2xl border inline-block"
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
            className="pt-3 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-4 text-xs"
            style={{ color: 'var(--ink-muted)' }}
          >
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" style={{ color: '#93a6ff' }} aria-hidden="true" />
              Besok: {tomorrow.schedule.dayLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5">
              <Menu className="w-3.5 h-3.5" aria-hidden="true" />
              15 Mapel ada di menu kiri atas
            </span>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={onOpenLeaderboard}
              className="inline-flex items-center gap-1.5 text-white/90 hover:text-white font-semibold cursor-pointer"
            >
              <Trophy className="w-3.5 h-3.5" style={{ color: '#fbbf24' }} aria-hidden="true" />
              <span>Papan Peringkat</span>
            </button>
          </div>
        </section>
      </ScrollReveal>
    </div>
  );
};
