import { useEffect, useMemo, useState } from 'react';
import type { User } from 'firebase/auth';
import * as XLSX from 'xlsx';
import {
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Lock,
  LogOut,
  MessageSquarePlus,
  Search,
  Trash2,
  XCircle,
} from 'lucide-react';
import firebaseConfig from '../../firebase-applet-config.json';
import {
  ADMIN_EMAIL,
  OperationType,
  deleteExamResult,
  handleFirestoreError,
  isAuthorizedAdminUser,
  sendTeacherNote,
  signInAdminWithGoogle,
  signOutAdmin,
  subscribeToAdminExamResults,
} from '../lib/firebase';
import type { StoredExamRecord } from '../types/exam';

interface AdminDashboardProps {
  user: User | null;
  authReady: boolean;
}

export function AdminDashboard({ user, authReady }: AdminDashboardProps) {
  const [records, setRecords] = useState<StoredExamRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [authError, setAuthError] = useState('');
  const [isUnauthorizedDomain, setIsUnauthorizedDomain] = useState(false);
  const [copiedDomain, setCopiedDomain] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [classFilter, setClassFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'TUNTAS' | 'BELUM_TUNTAS'>('ALL');
  const [noteTarget, setNoteTarget] = useState<StoredExamRecord | null>(null);
  const [noteText, setNoteText] = useState('');
  const [savingNote, setSavingNote] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const isAdmin = isAuthorizedAdminUser(user);
  const currentHostname = typeof window !== 'undefined' ? window.location.hostname : '';

  useEffect(() => {
    if (!authReady || !isAdmin) {
      setRecords([]);
      return;
    }

    setLoading(true);
    const unsubscribe = subscribeToAdminExamResults(
      (data) => {
        setRecords(data);
        setLoading(false);
      },
      (error) => {
        setLoading(false);
        handleFirestoreError(error, OperationType.LIST, 'exam_results');
      },
    );

    return unsubscribe;
  }, [authReady, isAdmin]);

  const uniqueClasses = useMemo(() => {
    const set = new Set<string>();
    records.forEach((r) => {
      if (r.studentClass) set.add(r.studentClass);
    });
    return Array.from(set).sort();
  }, [records]);

  const filteredRecords = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    return records.filter((rec) => {
      if (classFilter !== 'ALL' && rec.studentClass !== classFilter) return false;
      if (statusFilter !== 'ALL' && rec.status !== statusFilter) return false;
      if (query) {
        const matchesName = rec.studentName.toLowerCase().includes(query);
        const matchesAbsen = rec.absentNumber.toLowerCase().includes(query);
        const matchesClass = rec.studentClass.toLowerCase().includes(query);
        if (!matchesName && !matchesAbsen && !matchesClass) return false;
      }
      return true;
    });
  }, [records, searchTerm, classFilter, statusFilter]);

  const stats = useMemo(() => {
    const total = filteredRecords.length;
    const passedCount = filteredRecords.filter((r) => r.passed).length;
    const failedCount = total - passedCount;
    const avgScore =
      total > 0
        ? (filteredRecords.reduce((acc, r) => acc + r.score, 0) / total).toFixed(1)
        : '0.0';
    return { total, passedCount, failedCount, avgScore };
  }, [filteredRecords]);

  const handleGoogleLogin = async () => {
    setAuthError('');
    setIsUnauthorizedDomain(false);
    try {
      await signInAdminWithGoogle();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Gagal masuk dengan akun Google.';
      if (msg.includes('auth/unauthorized-domain')) {
        setIsUnauthorizedDomain(true);
        setAuthError(
          `Domain aplikasi (${currentHostname}) belum terdaftar di Authorized Domains Firebase Authentication.`,
        );
      } else if (msg.includes('auth/popup-blocked')) {
        setAuthError(
          'Popup login diblokir oleh browser. Izinkan popup untuk situs ini lalu coba lagi.',
        );
      } else if (msg.includes('auth/popup-closed-by-user')) {
        setAuthError('Jendela login Google ditutup sebelum selesai.');
      } else {
        setAuthError(msg);
      }
    }
  };

  const handleCopyHostname = async () => {
    if (!currentHostname || typeof navigator === 'undefined' || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(currentHostname);
      setCopiedDomain(true);
      window.setTimeout(() => setCopiedDomain(false), 2000);
    } catch {
      // Ignore clipboard error
    }
  };

  const handleDownloadExcel = () => {
    const rows = filteredRecords.map((rec, index) => ({
      No: index + 1,
      'Nama Lengkap': rec.studentName,
      Kelas: rec.studentClass,
      'No Absen': Number(rec.absentNumber) || rec.absentNumber,
      'Percobaan Ke': rec.attemptNumber,
      'Nilai Akhir': rec.score,
      'Total Benar (/40)': rec.correctCount,
      'PG Benar (/25)': rec.pgCorrect,
      'PGK Benar (/10)': rec.pgkCorrect,
      'Benar/Salah (/5)': rec.bsCorrect,
      'Status Ketuntasan': rec.passed ? 'TUNTAS' : 'BELUM TUNTAS',
      'Durasi (Detik)': rec.durationSeconds,
      'Waktu Selesai': rec.submittedAt
        ? rec.submittedAt.toLocaleString('id-ID')
        : '-',
    }));

    const worksheet = XLSX.utils.json_to_sheet(rows);
    worksheet['!cols'] = [
      { wch: 5 },
      { wch: 28 },
      { wch: 10 },
      { wch: 10 },
      { wch: 13 },
      { wch: 12 },
      { wch: 16 },
      { wch: 14 },
      { wch: 15 },
      { wch: 16 },
      { wch: 18 },
      { wch: 14 },
      { wch: 22 },
    ];

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Hasil Remidial PAI VIII');

    const dateTag = new Date().toISOString().slice(0, 10);
    XLSX.writeFile(workbook, `Rekap_Remidial_ASAS_I_PAI_VIII_${dateTag}.xlsx`);
  };

  const handleSaveNote = async () => {
    if (!noteTarget) return;
    setSavingNote(true);
    try {
      await sendTeacherNote(noteTarget.id, noteText.trim());
      setNoteTarget(null);
      setNoteText('');
    } finally {
      setSavingNote(false);
    }
  };

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    try {
      await deleteExamResult(id);
    } finally {
      setDeletingId(null);
    }
  };

  if (!authReady) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 text-center text-sm text-slate-600 dark:text-slate-300">
          Memeriksa sesi admin...
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-md mx-auto px-4 sm:px-6 py-12">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-5 text-center">
          <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 flex items-center justify-center mx-auto">
            <Lock className="w-6 h-6" />
          </div>
          <div className="space-y-1.5">
            <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              Dashboard Admin Guru
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Masuk dengan akun Google guru ({ADMIN_EMAIL}) untuk melihat riwayat ujian secara
              real-time dan mengunduh rekap Excel.
            </p>
          </div>
          {authError && (
            <div className="text-left text-xs text-rose-800 dark:text-rose-200 bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 rounded-xl p-3.5 space-y-2.5">
              <p className="font-medium leading-relaxed">{authError}</p>
              {isUnauthorizedDomain && currentHostname && (
                <div className="space-y-2 pt-1 border-t border-rose-200 dark:border-rose-800">
                  <p className="text-rose-700 dark:text-rose-200 leading-relaxed">
                    Tambahkan domain berikut ke{' '}
                    <strong>Firebase Console → Authentication → Settings → Authorized domains</strong>:
                  </p>
                  <div className="flex items-center gap-2 bg-white dark:bg-slate-900 border border-rose-200 dark:border-rose-800 rounded-lg px-2.5 py-1.5">
                    <code className="text-[11px] font-mono text-slate-900 dark:text-slate-100 truncate flex-1">
                      {currentHostname}
                    </code>
                    <button
                      type="button"
                      onClick={() => void handleCopyHostname()}
                      className="px-2 py-1 text-[11px] font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded inline-flex items-center gap-1 shrink-0"
                    >
                      <Copy className="w-3 h-3" />
                      <span>{copiedDomain ? 'Tersalin' : 'Salin'}</span>
                    </button>
                  </div>
                  <a
                    href={`https://console.firebase.google.com/project/${firebaseConfig.projectId}/authentication/settings`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-800 dark:text-emerald-400 hover:underline"
                  >
                    <span>Buka Pengaturan Auth Firebase Console</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              )}
            </div>
          )}
          <button
            type="button"
            onClick={handleGoogleLogin}
            className="w-full min-h-[48px] px-5 py-3 bg-slate-900 dark:bg-slate-100 hover:bg-slate-800 dark:hover:bg-slate-200 text-white dark:text-slate-900 text-sm font-semibold rounded-xl transition-colors"
          >
            Masuk dengan Google (Admin)
          </button>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="max-w-md mx-auto px-4 sm:px-6 py-12">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-5 text-center">
          <XCircle className="w-10 h-10 text-rose-700 dark:text-rose-400 mx-auto" />
          <div className="space-y-1.5">
            <h1 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Akses Admin Ditolak
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Akun <strong>{user.email}</strong> tidak memiliki izin admin. Silakan masuk
              menggunakan akun guru <strong>{ADMIN_EMAIL}</strong>.
            </p>
          </div>
          <div className="flex flex-col gap-2.5">
            <button
              type="button"
              onClick={handleGoogleLogin}
              className="w-full min-h-[44px] px-4 py-2.5 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-sm font-semibold rounded-xl"
            >
              Ganti Akun Google
            </button>
            <button
              type="button"
              onClick={() => void signOutAdmin()}
              className="w-full min-h-[44px] px-4 py-2.5 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-sm font-medium rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              Keluar
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
            Rekapitulasi Real-Time · {user.email}
          </p>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
            Dashboard Admin Remidial PAI VIII
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={filteredRecords.length === 0}
            onClick={handleDownloadExcel}
            className="min-h-[44px] px-4 py-2.5 bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 disabled:opacity-40 text-white text-sm font-semibold rounded-xl transition-colors flex items-center gap-2 whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            <span>Unduh Excel (.xlsx)</span>
          </button>

          <button
            type="button"
            onClick={() => void signOutAdmin()}
            className="min-h-[44px] px-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-sm font-medium rounded-xl transition-colors flex items-center gap-2 whitespace-nowrap"
          >
            <LogOut className="w-4 h-4" />
            <span>Keluar Admin</span>
          </button>
        </div>
      </div>

      {/* KPI Summary Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Total Riwayat Ujian</p>
          <p className="text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-slate-100 mt-1">
            {stats.total}
          </p>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Tuntas (≥ 80)</p>
          <p className="text-2xl font-bold font-mono tabular-nums text-emerald-700 dark:text-emerald-400 mt-1">
            {stats.passedCount}
          </p>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Belum Tuntas (&lt; 80)</p>
          <p className="text-2xl font-bold font-mono tabular-nums text-rose-700 dark:text-rose-400 mt-1">
            {stats.failedCount}
          </p>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Rata-Rata Nilai</p>
          <p className="text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-slate-100 mt-1">
            {stats.avgScore}
          </p>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Cari nama siswa atau no absen..."
            className="w-full min-h-[42px] pl-10 pr-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-600"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            aria-label="Filter Kelas"
            value={classFilter}
            onChange={(e) => setClassFilter(e.target.value)}
            className="min-h-[42px] px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-700 dark:text-slate-100 bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-600"
          >
            <option value="ALL">Semua Kelas</option>
            {uniqueClasses.map((cls) => (
              <option key={cls} value={cls}>
                {cls}
              </option>
            ))}
          </select>

          <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
            <button
              type="button"
              onClick={() => setStatusFilter('ALL')}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                statusFilter === 'ALL'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Semua
            </button>
            <button
              type="button"
              onClick={() => setStatusFilter('TUNTAS')}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                statusFilter === 'TUNTAS'
                  ? 'bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Tuntas
            </button>
            <button
              type="button"
              onClick={() => setStatusFilter('BELUM_TUNTAS')}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                statusFilter === 'BELUM_TUNTAS'
                  ? 'bg-white dark:bg-slate-900 text-rose-700 dark:text-rose-400 shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Belum Tuntas
            </button>
          </div>
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
        {loading ? (
          <div className="p-8 space-y-3">
            {[1, 2, 3, 4].map((row) => (
              <div key={row} className="h-10 bg-slate-100 dark:bg-slate-800 rounded-lg animate-pulse" />
            ))}
          </div>
        ) : filteredRecords.length === 0 ? (
          <div className="p-10 text-center space-y-2">
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
              Belum ada riwayat pengerjaan ujian
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Data hasil ujian siswa akan langsung muncul di sini secara real-time setelah siswa
              mengirimkan jawaban.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/70 text-xs font-semibold text-slate-600 dark:text-slate-300">
                  <th className="py-3 px-4">No</th>
                  <th className="py-3 px-4">Nama Lengkap</th>
                  <th className="py-3 px-4">Kelas</th>
                  <th className="py-3 px-4 text-right">Absen</th>
                  <th className="py-3 px-4 text-right">Ke-</th>
                  <th className="py-3 px-4 text-right">Benar</th>
                  <th className="py-3 px-4 text-right">Nilai</th>
                  <th className="py-3 px-4">Ketuntasan</th>
                  <th className="py-3 px-4">Waktu Selesai</th>
                  <th className="py-3 px-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                {filteredRecords.map((rec, idx) => (
                  <tr
                    key={rec.id}
                    className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                  >
                    <td className="py-3 px-4 font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      {idx + 1}
                    </td>
                    <td className="py-3 px-4 font-medium text-slate-900 dark:text-slate-100">
                      {rec.studentName}
                    </td>
                    <td className="py-3 px-4 text-slate-700 dark:text-slate-300 whitespace-nowrap">
                      {rec.studentClass}
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-700 dark:text-slate-300">
                      {rec.absentNumber}
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-600 dark:text-slate-400">
                      {rec.attemptNumber}
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-700 dark:text-slate-300">
                      {rec.correctCount}/40
                    </td>
                    <td
                      className={`py-3 px-4 text-right font-mono font-bold tabular-nums ${
                        rec.passed
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-rose-700 dark:text-rose-400'
                      }`}
                    >
                      {rec.score}
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                          rec.passed
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-rose-700 dark:text-rose-400'
                        }`}
                      >
                        {rec.passed ? (
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        ) : (
                          <XCircle className="w-3.5 h-3.5" />
                        )}
                        {rec.passed ? 'TUNTAS' : 'BELUM TUNTAS'}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-xs text-slate-500 dark:text-slate-400 tabular-nums whitespace-nowrap">
                      {rec.submittedAt ? rec.submittedAt.toLocaleString('id-ID') : '-'}
                    </td>
                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          title="Kirim catatan real-time ke siswa"
                          onClick={() => {
                            setNoteTarget(rec);
                            setNoteText('');
                          }}
                          className="p-2 text-slate-500 dark:text-slate-400 hover:text-emerald-700 dark:hover:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/60 rounded-lg transition-colors"
                        >
                          <MessageSquarePlus className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          title="Hapus riwayat"
                          disabled={deletingId === rec.id}
                          onClick={() => void handleDelete(rec.id)}
                          className="p-2 text-slate-400 hover:text-rose-700 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/60 rounded-lg transition-colors disabled:opacity-40"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal: Send Real-Time Teacher Note */}
      {noteTarget && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                Kirim Catatan Real-Time ke Siswa
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                Untuk: <strong>{noteTarget.studentName}</strong> ({noteTarget.studentClass} · Nilai{' '}
                {noteTarget.score})
              </p>
            </div>
            <textarea
              rows={3}
              maxLength={250}
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              placeholder="Contoh: Bagus, nilai sudah tuntas. Silakan lanjutkan materi berikutnya."
              className="w-full p-3 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setNoteTarget(null)}
                className="min-h-[42px] px-4 py-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-200"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={savingNote || !noteText.trim()}
                onClick={() => void handleSaveNote()}
                className="min-h-[42px] px-4 py-2 bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white rounded-xl text-sm font-semibold disabled:opacity-50"
              >
                {savingNote ? 'Mengirim...' : 'Kirim Catatan'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
