import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Eye,
  Play,
  Search,
  Trash2,
  X,
  XCircle,
} from 'lucide-react';
import { SUBJECTS } from '../data/subjects';
import { deleteAttemptById, resetLeaderboard } from '../services/leaderboardService';
import { QuizAttempt, SubjectId } from '../types/quiz';
import { formatDateID, formatDuration } from '../utils/quizLogic';
import { ScrollReveal } from './ScrollReveal';

interface AdminDashboardProps {
  attempts: QuizAttempt[];
  loading: boolean;
  onTryQuiz: () => void;
}

type AdminFilter = 'all' | SubjectId;
type ResetTarget = null | 'all' | SubjectId;

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  attempts,
  loading,
  onTryQuiz,
}) => {
  const [filterSubject, setFilterSubject] = useState<AdminFilter>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAttempt, setSelectedAttempt] = useState<QuizAttempt | null>(null);
  const [pendingReset, setPendingReset] = useState<ResetTarget>(null);
  const [isResetting, setIsResetting] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string>('');

  const filteredAttempts = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return attempts.filter((item) => {
      const matchSubject = filterSubject === 'all' || item.subjectId === filterSubject;
      const matchName = !q || item.studentName.toLowerCase().includes(q);
      return matchSubject && matchName;
    });
  }, [attempts, filterSubject, searchTerm]);

  const stats = useMemo(() => {
    const total = attempts.length;
    const avgScore =
      total > 0
        ? Math.round(attempts.reduce((acc, cur) => acc + cur.score, 0) / total)
        : 0;
    const activeSubjectsCount = new Set(attempts.map((a) => a.subjectId)).size;
    const perSubject = SUBJECTS.map((subj) => ({
      id: subj.id,
      shortName: subj.shortName,
      name: subj.name,
      count: attempts.filter((a) => a.subjectId === subj.id).length,
    }));
    return { total, avgScore, activeSubjectsCount, perSubject };
  }, [attempts]);

  const handleConfirmReset = async () => {
    if (!pendingReset) return;
    setIsResetting(true);
    setStatusMessage('');
    try {
      const targetSubject = pendingReset === 'all' ? undefined : pendingReset;
      const deletedCount = await resetLeaderboard(targetSubject);
      const label =
        pendingReset === 'all'
          ? 'semua mapel'
          : SUBJECTS.find((s) => s.id === pendingReset)?.name ?? pendingReset;
      setStatusMessage(
        `Berhasil menghapus ${deletedCount} data peringkat untuk ${label}.`
      );
      setPendingReset(null);
    } catch (err) {
      setStatusMessage(
        err instanceof Error ? `Gagal mereset data: ${err.message}` : 'Gagal mereset data.'
      );
    } finally {
      setIsResetting(false);
    }
  };

  const handleDeleteSingle = async (id: string, name: string) => {
    setDeletingId(id);
    setStatusMessage('');
    try {
      await deleteAttemptById(id);
      setStatusMessage(`Data milik "${name}" berhasil dihapus.`);
      if (selectedAttempt?.id === id) {
        setSelectedAttempt(null);
      }
    } catch (err) {
      setStatusMessage(
        err instanceof Error ? `Gagal menghapus data: ${err.message}` : 'Gagal menghapus data.'
      );
    } finally {
      setDeletingId(null);
    }
  };

  const selectedFilterCount =
    filterSubject === 'all'
      ? stats.total
      : stats.perSubject.find((s) => s.id === filterSubject)?.count ?? 0;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      {/* Admin Header */}
      <ScrollReveal>
        <section className="saas-card-elevated p-5 sm:p-7 space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold" style={{ color: '#fbbf24' }}>
                Akses Pengelola Penuh · RIJAL
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Panel Admin Leaderboard
              </h1>
              <p className="text-xs sm:text-sm" style={{ color: 'var(--ink-muted)' }}>
                Pantau seluruh hasil latihan dari 15 mata pelajaran, periksa detail jawaban, atau
                reset peringkat.
              </p>
            </div>

            <button
              type="button"
              onClick={onTryQuiz}
              className="saas-btn saas-btn-primary px-4 py-2.5 font-semibold text-xs sm:text-sm flex items-center gap-2 self-start md:self-auto whitespace-nowrap shrink-0"
            >
              <Play className="w-4 h-4" aria-hidden="true" />
              <span>Coba Kuis (Mode Admin)</span>
            </button>
          </div>

          {/* Compact Summary Metrics */}
          <div className="grid grid-cols-3 gap-3 pt-1">
            <div className="saas-card p-3.5" style={{ backgroundColor: 'var(--bg-secondary)' }}>
              <span className="block text-[11px]" style={{ color: 'var(--ink-dim)' }}>
                Total Percobaan
              </span>
              <span className="font-display font-mono-num text-2xl font-bold text-white">
                {stats.total}
              </span>
            </div>
            <div className="saas-card p-3.5" style={{ backgroundColor: 'var(--bg-secondary)' }}>
              <span className="block text-[11px]" style={{ color: 'var(--ink-dim)' }}>
                Rata-rata Skor
              </span>
              <span className="font-display font-mono-num text-2xl font-bold text-white">
                {stats.avgScore}
              </span>
            </div>
            <div className="saas-card p-3.5" style={{ backgroundColor: 'var(--bg-secondary)' }}>
              <span className="block text-[11px]" style={{ color: 'var(--ink-dim)' }}>
                Mapel Terisi
              </span>
              <span className="font-display font-mono-num text-2xl font-bold text-white">
                {stats.activeSubjectsCount}/{SUBJECTS.length}
              </span>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Reset & Filter Controls */}
      <section className="saas-card p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
            <label htmlFor="admin-subject-filter" className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
              Filter Mapel:
            </label>
            <select
              id="admin-subject-filter"
              value={filterSubject}
              onChange={(e) => setFilterSubject(e.target.value as AdminFilter)}
              className="saas-input px-3 py-2 text-xs font-medium sm:w-64"
            >
              <option value="all">Semua Mapel ({attempts.length})</option>
              {stats.perSubject.map((subj) => (
                <option key={subj.id} value={subj.id}>
                  {subj.name} ({subj.count})
                </option>
              ))}
            </select>
          </div>

          <div className="relative w-full md:w-64">
            <Search
              className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none opacity-55"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Cari nama peserta..."
              aria-label="Cari nama peserta"
              className="saas-input w-full pl-9 pr-3 py-2 text-xs font-medium"
            />
          </div>
        </div>

        {/* Reset Actions */}
        <div className="pt-4 border-t border-[var(--border-subtle)] space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span
              className="text-[11px] font-semibold uppercase tracking-wider"
              style={{ color: 'var(--ink-dim)' }}
            >
              Kontrol Reset Leaderboard:
            </span>
            <div className="flex flex-wrap gap-2">
              {filterSubject !== 'all' && (
                <button
                  type="button"
                  disabled={selectedFilterCount === 0 || isResetting}
                  onClick={() => setPendingReset(filterSubject)}
                  className="saas-btn saas-btn-ghost px-3 py-1.5 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    Reset {SUBJECTS.find((s) => s.id === filterSubject)?.shortName} ({selectedFilterCount})
                  </span>
                </button>
              )}
              <button
                type="button"
                disabled={stats.total === 0 || isResetting}
                onClick={() => setPendingReset('all')}
                className="saas-btn px-3 py-1.5 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap"
                style={{
                  backgroundColor: 'var(--err-bg)',
                  color: 'var(--err-ink)',
                  borderColor: 'var(--err-border)',
                }}
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset Semua ({stats.total})</span>
              </button>
            </div>
          </div>

          {pendingReset && (
            <div
              role="alertdialog"
              aria-label="Konfirmasi penghapusan peringkat"
              className="p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              style={{
                backgroundColor: 'var(--err-bg)',
                borderColor: 'var(--err-border)',
                color: 'var(--err-ink)',
              }}
            >
              <p className="text-xs font-semibold">
                Yakin ingin menghapus seluruh data peringkat{' '}
                {pendingReset === 'all'
                  ? 'SEMUA MAPEL'
                  : SUBJECTS.find((s) => s.id === pendingReset)?.name}
                ? Tindakan ini tidak dapat dibatalkan.
              </p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  disabled={isResetting}
                  onClick={handleConfirmReset}
                  className="saas-btn px-4 py-2 text-xs font-semibold"
                  style={{
                    backgroundColor: 'rgba(239,68,68,0.28)',
                    borderColor: 'var(--err-border)',
                    color: '#ffffff',
                  }}
                >
                  {isResetting ? 'Menghapus...' : 'Ya, Hapus Permanen'}
                </button>
                <button
                  type="button"
                  disabled={isResetting}
                  onClick={() => setPendingReset(null)}
                  className="saas-btn saas-btn-ghost px-4 py-2 text-xs font-semibold"
                >
                  Batal
                </button>
              </div>
            </div>
          )}

          {statusMessage && (
            <p
              role="status"
              className="text-xs font-medium px-3.5 py-2 rounded-lg border inline-block"
              style={{
                backgroundColor: 'var(--ok-bg)',
                color: 'var(--ok-ink)',
                borderColor: 'var(--ok-border)',
              }}
            >
              {statusMessage}
            </p>
          )}
        </div>
      </section>

      {/* Full Leaderboard Cards */}
      <section className="space-y-3" aria-label="Daftar lengkap semua peserta">
        <h2 className="font-display text-xl font-bold text-white">
          Daftar Lengkap Peserta ({filteredAttempts.length})
        </h2>

        {loading ? (
          <div className="saas-card p-8 text-center text-sm" style={{ color: 'var(--ink-muted)' }}>
            Memuat seluruh data peserta...
          </div>
        ) : filteredAttempts.length === 0 ? (
          <div className="saas-card p-8 text-center text-sm" style={{ color: 'var(--ink-muted)' }}>
            Tidak ada data peserta yang cocok dengan filter saat ini.
          </div>
        ) : (
          <div className="space-y-2.5">
            {filteredAttempts.map((item, idx) => (
              <div
                key={item.id}
                className="saas-card p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 shrink-0 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] flex items-center justify-center font-mono-num font-bold text-xs text-white/75">
                    #{idx + 1}
                  </div>
                  <div className="min-w-0 space-y-0.5">
                    <p className="font-semibold text-sm sm:text-base text-white truncate">
                      {item.studentName}
                    </p>
                    <p className="text-xs font-medium" style={{ color: '#8197ff' }}>
                      {item.subjectName}
                    </p>
                    <p className="text-[11px] font-mono-num" style={{ color: 'var(--ink-dim)' }}>
                      {formatDateID(item.createdAtMs)}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between md:justify-end gap-3 sm:gap-4 pt-3 md:pt-0 border-t md:border-t-0 border-[var(--border-subtle)]">
                  <div className="flex items-center gap-4 font-mono-num">
                    <span
                      className="text-xs font-medium flex items-center gap-1"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                      {formatDuration(item.durationSeconds)}
                    </span>
                    <div className="text-right">
                      <span className="font-display text-2xl font-bold text-white block leading-none">
                        {item.score}
                      </span>
                      <span className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                        {item.correctCount}/{item.totalQuestions}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedAttempt(item)}
                      className="saas-btn saas-btn-ghost px-3 py-1.5 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap"
                    >
                      <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Detail</span>
                    </button>
                    <button
                      type="button"
                      disabled={deletingId === item.id}
                      onClick={() => handleDeleteSingle(item.id, item.studentName)}
                      aria-label={`Hapus hasil ${item.studentName}`}
                      className="saas-btn p-2 text-xs font-semibold"
                      style={{
                        backgroundColor: 'var(--err-bg)',
                        color: 'var(--err-ink)',
                        borderColor: 'var(--err-border)',
                      }}
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Answer Detail Modal */}
      {selectedAttempt && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-detail-title"
        >
          <div className="saas-card-elevated w-full max-w-3xl max-h-[88vh] flex flex-col overflow-hidden">
            <div className="p-4 sm:p-5 border-b border-[var(--border-subtle)] flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-xs font-semibold font-mono-num" style={{ color: '#8197ff' }}>
                  {selectedAttempt.subjectName} · Skor {selectedAttempt.score} (
                  {selectedAttempt.correctCount}/{selectedAttempt.totalQuestions})
                </p>
                <h3
                  id="modal-detail-title"
                  className="font-display text-lg sm:text-xl font-bold text-white truncate"
                >
                  Detail Jawaban: {selectedAttempt.studentName}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedAttempt(null)}
                aria-label="Tutup detail jawaban"
                className="saas-btn saas-btn-ghost p-2 shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-4 sm:p-6 overflow-y-auto space-y-3">
              {selectedAttempt.answers.length === 0 ? (
                <p className="text-sm" style={{ color: 'var(--ink-muted)' }}>
                  Tidak ada rincian jawaban tersimpan.
                </p>
              ) : (
                selectedAttempt.answers.map((ans, idx) => (
                  <div key={`${ans.questionId}-${idx}`} className="saas-card p-4 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold font-mono-num text-white/80">
                        Soal #{idx + 1} ·{' '}
                        {ans.type === 'multiple-choice'
                          ? 'Pilihan Ganda'
                          : ans.type === 'short-answer'
                            ? 'Isian Singkat'
                            : 'Uraian'}
                      </span>
                      <span
                        className="px-2 py-0.5 rounded-lg border text-[11px] font-semibold inline-flex items-center gap-1"
                        style={{
                          backgroundColor: ans.isCorrect ? 'var(--ok-bg)' : 'var(--err-bg)',
                          borderColor: ans.isCorrect ? 'var(--ok-border)' : 'var(--err-border)',
                          color: ans.isCorrect ? 'var(--ok-ink)' : 'var(--err-ink)',
                        }}
                      >
                        {ans.isCorrect ? (
                          <>
                            <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                            <span>Benar</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-3 h-3" aria-hidden="true" />
                            <span>Salah</span>
                          </>
                        )}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm font-medium text-white whitespace-pre-line">
                      {ans.questionText}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      <div className="p-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-input)]">
                        <span className="block mb-0.5" style={{ color: 'var(--ink-dim)' }}>
                          Jawaban Peserta:
                        </span>
                        <span className="font-semibold text-white">{ans.userAnswer}</span>
                      </div>
                      <div
                        className="p-3 rounded-2xl border"
                        style={{
                          backgroundColor: 'var(--ok-bg)',
                          borderColor: 'var(--ok-border)',
                          color: 'var(--ok-ink)',
                        }}
                      >
                        <span className="block opacity-80 mb-0.5">Kunci Jawaban:</span>
                        <span className="font-semibold">{ans.correctAnswer}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
