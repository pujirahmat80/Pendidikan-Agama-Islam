import {
  AlertTriangle,
  BellRing,
  CheckCircle2,
  LogOut,
  RotateCcw,
} from 'lucide-react';
import type { ExamSubmissionResult } from '../types/exam';

interface ExamResultViewProps {
  result: ExamSubmissionResult;
  liveTeacherNote?: string;
  syncedToServer: boolean;
  onRetryExam: () => void;
  onExitExam: () => void;
}

function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m} menit ${s} detik`;
}

export function ExamResultView({
  result,
  liveTeacherNote,
  syncedToServer,
  onRetryExam,
  onExitExam,
}: ExamResultViewProps) {
  const isPassed = result.passed;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-6">
      {/* Main Score & Threshold Result Card */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div className="space-y-1">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Hasil Remidial ASAS I PAI · Percobaan ke-{result.attemptNumber}
            </p>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
              {result.student.fullName}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 tabular-nums">
              Kelas {result.student.studentClass} · No Absen {result.student.absentNumber}
            </p>
          </div>

          <div className="flex sm:flex-col items-baseline sm:items-end justify-between gap-1 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl px-5 py-3.5">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Nilai Akhir
            </span>
            <div className="flex items-baseline gap-1">
              <span
                className={`text-3xl sm:text-4xl font-bold font-mono tabular-nums ${
                  isPassed
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : 'text-rose-700 dark:text-rose-400'
                }`}
              >
                {result.score}
              </span>
              <span className="text-sm font-mono text-slate-400 dark:text-slate-500">/100</span>
            </div>
          </div>
        </div>

        {/* Exact Required Status Message */}
        <div
          role="status"
          className={`rounded-xl p-4 sm:p-5 border flex items-start gap-3.5 ${
            isPassed
              ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-800 text-emerald-950 dark:text-emerald-100'
              : 'bg-rose-50 dark:bg-rose-950/60 border-rose-200 dark:border-rose-800 text-rose-950 dark:text-rose-100'
          }`}
        >
          {isPassed ? (
            <CheckCircle2 className="w-6 h-6 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
          ) : (
            <AlertTriangle className="w-6 h-6 text-rose-700 dark:text-rose-400 shrink-0 mt-0.5" />
          )}
          <div className="space-y-1">
            <p className="text-xs font-bold tracking-wide uppercase">
              {isPassed ? 'TUNTAS (KKM ≥ 80)' : 'BELUM TUNTAS (KKM 80)'}
            </p>
            <p className="text-sm sm:text-base font-medium leading-relaxed">{result.message}</p>
          </div>
        </div>

        {/* Score Breakdown (Equal Weight = 2.5 per Question) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          <div className="border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 rounded-xl p-3.5">
            <p className="text-xs text-slate-500 dark:text-slate-400">Total Benar</p>
            <p className="text-lg font-bold text-slate-900 dark:text-slate-100 tabular-nums mt-0.5">
              {result.correctCount} / {result.totalQuestions}
            </p>
          </div>
          <div className="border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 rounded-xl p-3.5">
            <p className="text-xs text-slate-500 dark:text-slate-400">Pilihan Ganda</p>
            <p className="text-lg font-bold text-slate-900 dark:text-slate-100 tabular-nums mt-0.5">
              {result.pgCorrect} / 25
            </p>
          </div>
          <div className="border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 rounded-xl p-3.5">
            <p className="text-xs text-slate-500 dark:text-slate-400">PG Kompleks</p>
            <p className="text-lg font-bold text-slate-900 dark:text-slate-100 tabular-nums mt-0.5">
              {result.pgkCorrect} / 10
            </p>
          </div>
          <div className="border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 rounded-xl p-3.5">
            <p className="text-xs text-slate-500 dark:text-slate-400">Benar / Salah</p>
            <p className="text-lg font-bold text-slate-900 dark:text-slate-100 tabular-nums mt-0.5">
              {result.bsCorrect} / 5
            </p>
          </div>
        </div>

        <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
          Bobot penilaian sama (2,5 poin per soal) · Durasi pengerjaan:{' '}
          {formatDuration(result.durationSeconds)}
        </p>

        {/* Real-Time Sync & Teacher Notification Feedback */}
        <div className="border-t border-slate-200 dark:border-slate-800 pt-5 space-y-3">
          <div className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300">
            <BellRing className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-slate-900 dark:text-slate-100">
                {syncedToServer
                  ? 'Notifikasi Real-Time: Hasil ujian telah tersimpan di Dashboard Admin.'
                  : 'Menyinkronkan hasil ujian ke Dashboard Admin...'}
              </p>
              {liveTeacherNote && (
                <p className="mt-1.5 text-sm text-emerald-900 dark:text-emerald-100 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 rounded-xl px-3.5 py-2.5">
                  <strong className="font-semibold">Catatan Guru:</strong> {liveTeacherNote}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-2 flex flex-col sm:flex-row gap-3">
          {!isPassed && (
            <button
              type="button"
              onClick={onRetryExam}
              className="flex-1 min-h-[48px] px-5 py-3 bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white text-sm font-semibold rounded-xl transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Ulangi Ujian</span>
            </button>
          )}
          <button
            type="button"
            onClick={onExitExam}
            className={`min-h-[48px] px-5 py-3 text-sm font-semibold rounded-xl transition-colors flex items-center justify-center gap-2 whitespace-nowrap ${
              isPassed
                ? 'w-full bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-slate-200 text-white dark:text-slate-900'
                : 'sm:w-44 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100'
            }`}
          >
            <LogOut className="w-4 h-4" />
            <span>Keluar</span>
          </button>
        </div>
      </section>
    </div>
  );
}
