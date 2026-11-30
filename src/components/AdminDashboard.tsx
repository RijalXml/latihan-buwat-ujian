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
import { SUBJECTS } from '../data/questions';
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
    const fiqihCount = attempts.filter((a) => a.subjectId === 'fiqih').length;
    const ipaCount = attempts.filter((a) => a.subjectId === 'ipa').length;
    const avgScore =
      total > 0
        ? Math.round(attempts.reduce((acc, cur) => acc + cur.score, 0) / total)
        : 0;
    return { total, fiqihCount, ipaCount, avgScore };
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

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      {/* Admin Header */}
      <ScrollReveal>
        <section className="nb-card-elevated p-6 sm:p-8 space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-xs sm:text-sm font-semibold" style={{ color: 'var(--accent-brass)' }}>
                Akses Pengelola Penuh · RIJAL
              </p>
              <h1 className="font-academy text-3xl sm:text-4xl font-bold tracking-tight">
                Panel Admin Leaderboard
              </h1>
              <p className="text-xs sm:text-sm" style={{ color: 'var(--ink-muted)' }}>
                Pantau seluruh hasil kuis peserta, periksa detail jawaban per siswa, atau reset
                papan peringkat.
              </p>
            </div>

            <button
              type="button"
              onClick={onTryQuiz}
              className="nb-btn px-5 py-3 font-bold text-xs sm:text-sm flex items-center gap-2 self-start md:self-auto whitespace-nowrap shrink-0"
              style={{
                backgroundColor: 'var(--accent-navy)',
                color: 'var(--accent-navy-ink)',
              }}
            >
              <Play className="w-4 h-4" aria-hidden="true" />
              <span>Coba Kuis (Mode Admin)</span>
            </button>
          </div>

          {/* 4-column Summary Metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
            <div className="nb-card p-3.5">
              <span className="block text-[11px] font-bold uppercase opacity-75">
                Total Percobaan
              </span>
              <span className="font-academy font-mono-num text-2xl sm:text-3xl font-bold">
                {stats.total}
              </span>
            </div>
            <div className="nb-card p-3.5">
              <span className="block text-[11px] font-bold uppercase opacity-75">
                Rata-rata Skor
              </span>
              <span className="font-academy font-mono-num text-2xl sm:text-3xl font-bold">
                {stats.avgScore}
              </span>
            </div>
            <div className="nb-card p-3.5">
              <span className="block text-[11px] font-bold uppercase opacity-75">Fiqih</span>
              <span className="font-academy font-mono-num text-2xl sm:text-3xl font-bold">
                {stats.fiqihCount}
              </span>
            </div>
            <div className="nb-card p-3.5">
              <span className="block text-[11px] font-bold uppercase opacity-75">IPA</span>
              <span className="font-academy font-mono-num text-2xl sm:text-3xl font-bold">
                {stats.ipaCount}
              </span>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Reset & Filter Controls */}
      <section className="nb-card p-5 sm:p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setFilterSubject('all')}
              className="nb-btn px-3.5 py-2 text-xs font-bold whitespace-nowrap"
              style={{
                backgroundColor:
                  filterSubject === 'all' ? 'var(--accent-brass)' : 'var(--glass-subtle)',
                color: filterSubject === 'all' ? 'var(--accent-brass-ink)' : 'var(--ink)',
              }}
            >
              Semua Mapel ({attempts.length})
            </button>
            {SUBJECTS.map((subj) => {
              const count = attempts.filter((a) => a.subjectId === subj.id).length;
              const active = filterSubject === subj.id;
              return (
                <button
                  key={subj.id}
                  type="button"
                  onClick={() => setFilterSubject(subj.id)}
                  className="nb-btn px-3.5 py-2 text-xs font-bold whitespace-nowrap"
                  style={{
                    backgroundColor: active ? 'var(--accent-navy)' : 'var(--glass-subtle)',
                    color: active ? 'var(--accent-navy-ink)' : 'var(--ink)',
                  }}
                >
                  {subj.name} ({count})
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-64">
            <Search
              className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none opacity-65"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Cari nama peserta..."
              aria-label="Cari nama peserta"
              className="nb-input w-full pl-9 pr-3 py-2 text-xs font-semibold"
            />
          </div>
        </div>

        {/* Reset Actions */}
        <div className="pt-4 border-t border-current/20 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-bold uppercase tracking-wider">
              Kontrol Reset Leaderboard:
            </span>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={stats.fiqihCount === 0 || isResetting}
                onClick={() => setPendingReset('fiqih')}
                className="nb-btn px-3 py-2 text-xs font-bold flex items-center gap-1.5 whitespace-nowrap"
                style={{ backgroundColor: 'var(--glass-subtle)', color: 'var(--ink)' }}
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset Fiqih</span>
              </button>
              <button
                type="button"
                disabled={stats.ipaCount === 0 || isResetting}
                onClick={() => setPendingReset('ipa')}
                className="nb-btn px-3 py-2 text-xs font-bold flex items-center gap-1.5 whitespace-nowrap"
                style={{ backgroundColor: 'var(--glass-subtle)', color: 'var(--ink)' }}
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset IPA</span>
              </button>
              <button
                type="button"
                disabled={stats.total === 0 || isResetting}
                onClick={() => setPendingReset('all')}
                className="nb-btn px-3 py-2 text-xs font-bold flex items-center gap-1.5 whitespace-nowrap"
                style={{
                  backgroundColor: 'var(--accent-crimson)',
                  color: 'var(--accent-crimson-ink)',
                }}
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset Semua</span>
              </button>
            </div>
          </div>

          {pendingReset && (
            <div
              role="alertdialog"
              aria-label="Konfirmasi penghapusan peringkat"
              className="p-4 rounded-xl border-[2.5px] border-current flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              style={{ backgroundColor: 'var(--err-bg)', color: 'var(--err-ink)' }}
            >
              <p className="text-xs font-bold">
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
                  className="nb-btn px-4 py-2 text-xs font-bold"
                  style={{
                    backgroundColor: 'var(--accent-crimson)',
                    color: 'var(--accent-crimson-ink)',
                  }}
                >
                  {isResetting ? 'Menghapus...' : 'Ya, Hapus Permanen'}
                </button>
                <button
                  type="button"
                  disabled={isResetting}
                  onClick={() => setPendingReset(null)}
                  className="nb-btn px-4 py-2 text-xs font-bold"
                  style={{ backgroundColor: 'var(--glass-elevated)', color: 'var(--ink)' }}
                >
                  Batal
                </button>
              </div>
            </div>
          )}

          {statusMessage && (
            <p
              role="status"
              className="text-xs font-bold px-3.5 py-2 rounded-xl border-2 border-current inline-block"
              style={{ backgroundColor: 'var(--ok-bg)', color: 'var(--ok-ink)' }}
            >
              {statusMessage}
            </p>
          )}
        </div>
      </section>

      <div className="academy-rule" aria-hidden="true" />

      {/* Full Leaderboard Table / Cards */}
      <section className="space-y-4" aria-label="Daftar lengkap semua peserta">
        <h2 className="font-academy text-2xl sm:text-3xl font-bold">
          Daftar Lengkap Peserta ({filteredAttempts.length})
        </h2>

        {loading ? (
          <div className="nb-card p-8 text-center text-sm font-bold">
            Memuat seluruh data peserta...
          </div>
        ) : filteredAttempts.length === 0 ? (
          <div className="nb-card p-8 text-center text-sm font-bold">
            Tidak ada data peserta yang cocok dengan filter saat ini.
          </div>
        ) : (
          <div className="space-y-3">
            {filteredAttempts.map((item, idx) => (
              <div
                key={item.id}
                className="nb-card p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                  <div
                    className="w-10 h-10 shrink-0 rounded-xl border-2 border-[var(--border-ink)] flex items-center justify-center font-mono-num font-bold text-sm"
                    style={{ backgroundColor: 'var(--glass-subtle)' }}
                  >
                    #{idx + 1}
                  </div>
                  <div className="min-w-0 space-y-0.5">
                    <p className="font-bold text-sm sm:text-base truncate">{item.studentName}</p>
                    <p className="text-xs font-semibold" style={{ color: 'var(--accent-brass)' }}>
                      {item.subjectName}
                    </p>
                    <p
                      className="text-[11px] font-mono-num"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      {formatDateID(item.createdAtMs)}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between md:justify-end gap-3 sm:gap-4 pt-3 md:pt-0 border-t md:border-t-0 border-current/20">
                  <div className="flex items-center gap-4 font-mono-num">
                    <span className="text-xs font-bold flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                      {formatDuration(item.durationSeconds)}
                    </span>
                    <div className="text-right">
                      <span className="font-academy text-2xl font-bold block leading-none">
                        {item.score}
                      </span>
                      <span className="text-[11px] font-bold opacity-75">
                        {item.correctCount}/{item.totalQuestions}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedAttempt(item)}
                      className="nb-btn px-3 py-2 text-xs font-bold flex items-center gap-1.5 whitespace-nowrap"
                      style={{
                        backgroundColor: 'var(--glass-subtle)',
                        color: 'var(--ink)',
                      }}
                    >
                      <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Detail</span>
                    </button>
                    <button
                      type="button"
                      disabled={deletingId === item.id}
                      onClick={() => handleDeleteSingle(item.id, item.studentName)}
                      aria-label={`Hapus hasil ${item.studentName}`}
                      className="nb-btn p-2 text-xs font-bold"
                      style={{
                        backgroundColor: 'var(--err-bg)',
                        color: 'var(--err-ink)',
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
          className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-md"
          style={{ backgroundColor: 'rgba(10, 9, 7, 0.65)' }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-detail-title"
        >
          <div className="nb-card-elevated w-full max-w-3xl max-h-[88vh] flex flex-col">
            <div
              className="p-4 sm:p-5 border-b-2 flex items-center justify-between gap-4"
              style={{ borderColor: 'var(--border-ink)' }}
            >
              <div className="min-w-0">
                <p
                  className="text-xs font-bold font-mono-num"
                  style={{ color: 'var(--accent-brass)' }}
                >
                  {selectedAttempt.subjectName} · Skor {selectedAttempt.score} (
                  {selectedAttempt.correctCount}/{selectedAttempt.totalQuestions})
                </p>
                <h3
                  id="modal-detail-title"
                  className="font-academy text-xl sm:text-2xl font-bold truncate"
                >
                  Detail Jawaban: {selectedAttempt.studentName}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedAttempt(null)}
                aria-label="Tutup detail jawaban"
                className="nb-btn p-2 shrink-0"
                style={{ backgroundColor: 'var(--glass-subtle)', color: 'var(--ink)' }}
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-4 sm:p-6 overflow-y-auto space-y-4">
              {selectedAttempt.answers.length === 0 ? (
                <p className="text-sm font-bold">Tidak ada rincian jawaban tersimpan.</p>
              ) : (
                selectedAttempt.answers.map((ans, idx) => (
                  <div key={`${ans.questionId}-${idx}`} className="nb-card p-4 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold font-mono-num">
                        Soal #{idx + 1} ·{' '}
                        {ans.type === 'multiple-choice'
                          ? 'Pilihan Ganda'
                          : ans.type === 'short-answer'
                            ? 'Isian Singkat'
                            : 'Uraian'}
                      </span>
                      <span
                        className="px-2 py-0.5 rounded-lg border-2 border-current text-[11px] font-bold inline-flex items-center gap-1"
                        style={{
                          backgroundColor: ans.isCorrect ? 'var(--ok-bg)' : 'var(--err-bg)',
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

                    <p className="text-xs sm:text-sm font-semibold whitespace-pre-line">
                      {ans.questionText}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      <div
                        className="p-2.5 rounded-xl border-2 border-[var(--border-ink)]"
                        style={{ backgroundColor: 'var(--glass-subtle)' }}
                      >
                        <span className="block opacity-75">Jawaban Peserta:</span>
                        <span className="font-bold">{ans.userAnswer}</span>
                      </div>
                      <div
                        className="p-2.5 rounded-xl border-2 border-current"
                        style={{ backgroundColor: 'var(--ok-bg)', color: 'var(--ok-ink)' }}
                      >
                        <span className="block opacity-85">Kunci Jawaban:</span>
                        <span className="font-bold">{ans.correctAnswer}</span>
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
