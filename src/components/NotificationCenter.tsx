import { Bell, CheckCircle2, Clock, X, XCircle } from 'lucide-react';
import type { RealTimeNotificationItem } from '../types/exam';

interface ToastBannerProps {
  notification: RealTimeNotificationItem | null;
  onDismiss: () => void;
  onOpenCenter: () => void;
}

export function RealTimeToastBanner({
  notification,
  onDismiss,
  onOpenCenter,
}: ToastBannerProps) {
  if (!notification) return null;

  return (
    <div className="fixed top-16 right-4 left-4 sm:left-auto sm:w-96 z-40 animate-in fade-in slide-in-from-top-2 duration-200">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg rounded-2xl p-4 flex items-start gap-3">
        {notification.passed ? (
          <CheckCircle2 className="w-5 h-5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
        ) : (
          <XCircle className="w-5 h-5 text-rose-700 dark:text-rose-400 shrink-0 mt-0.5" />
        )}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
              Notifikasi Hasil Real-Time
            </p>
            <span className="text-xs font-mono font-bold tabular-nums text-slate-800 dark:text-slate-100">
              Nilai {notification.score}
            </span>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 line-clamp-2">
            {notification.message}
          </p>
          <button
            type="button"
            onClick={onOpenCenter}
            className="mt-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
          >
            Lihat detail notifikasi
          </button>
        </div>
        <button
          type="button"
          aria-label="Tutup notifikasi"
          onClick={onDismiss}
          className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded-lg"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

interface NotificationCenterProps {
  notifications: RealTimeNotificationItem[];
  browserNotifPermission: NotificationPermission | 'unsupported';
  onRequestBrowserPermission: () => void;
}

export function NotificationCenter({
  notifications,
  browserNotifPermission,
  onRequestBrowserPermission,
}: NotificationCenterProps) {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-6">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              Notifikasi Hasil Ujian Real-Time
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
              Riwayat notifikasi langsung untuk setiap percobaan ujian yang kamu kirimkan.
            </p>
          </div>

          {browserNotifPermission !== 'unsupported' &&
            browserNotifPermission !== 'granted' && (
              <button
                type="button"
                onClick={onRequestBrowserPermission}
                className="min-h-[42px] px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-100 flex items-center gap-2 whitespace-nowrap shrink-0"
              >
                <Bell className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                <span>Aktifkan Notifikasi Perangkat</span>
              </button>
            )}
        </div>

        {notifications.length === 0 ? (
          <div className="border border-dashed border-slate-200 dark:border-slate-700 rounded-xl p-8 text-center space-y-2">
            <Bell className="w-6 h-6 text-slate-400 mx-auto" />
            <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
              Belum ada notifikasi hasil ujian
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Notifikasi nilai dan status ketuntasan akan muncul otomatis secara real-time setelah
              kamu menyelesaikan ujian.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-200 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
            {notifications.map((item) => (
              <div key={item.id} className="p-4 bg-white dark:bg-slate-900 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {item.passed ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
                    ) : (
                      <XCircle className="w-4 h-4 text-rose-700 dark:text-rose-400 shrink-0" />
                    )}
                    <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {item.studentName} ({item.studentClass} · Absen {item.absentNumber})
                    </span>
                  </div>
                  <span
                    className={`text-xs font-mono font-bold tabular-nums ${
                      item.passed
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-rose-700 dark:text-rose-400'
                    }`}
                  >
                    Nilai {item.score} · {item.passed ? 'TUNTAS' : 'BELUM TUNTAS'}
                  </span>
                </div>

                <p className="text-sm text-slate-700 dark:text-slate-300">{item.message}</p>

                {item.teacherNote && (
                  <p className="text-xs text-emerald-900 dark:text-emerald-100 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 rounded-lg px-3 py-2">
                    <strong className="font-semibold">Catatan Guru:</strong> {item.teacherNote}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <Clock className="w-3.5 h-3.5" />
                  <span className="tabular-nums">
                    {new Date(item.createdAtIso).toLocaleString('id-ID')}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {item.syncedToServer
                      ? 'Terkonfirmasi tersimpan di server'
                      : 'Menunggu sinkronisasi'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
