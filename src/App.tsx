import { useEffect, useRef, useState } from 'react';
import type { User } from 'firebase/auth';
import { Bell, ShieldCheck } from 'lucide-react';
import { AdminDashboard } from './components/AdminDashboard';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ExamResultView } from './components/ExamResultView';
import { ExamWorkspace } from './components/ExamWorkspace';
import { NotificationCenter, RealTimeToastBanner } from './components/NotificationCenter';
import { StudentLogin } from './components/StudentLogin';
import { createShuffledQuestions, gradeExam } from './data/questions';
import {
  generateResultId,
  subscribeAuthState,
  subscribeToNotification,
  submitExamAttempt,
} from './lib/firebase';
import type {
  ExamQuestion,
  ExamSubmissionResult,
  RealTimeNotificationItem,
  StudentAnswers,
  StudentIdentity,
} from './types/exam';

type AppTab = 'exam' | 'notifications' | 'admin';
type ExamStage = 'login' | 'taking' | 'result';

export function AppContent() {
  const [activeTab, setActiveTab] = useState<AppTab>('exam');
  const [examStage, setExamStage] = useState<ExamStage>('login');
  const [student, setStudent] = useState<StudentIdentity | null>(null);
  const [questions, setQuestions] = useState<ExamQuestion[]>([]);
  const [attemptNumber, setAttemptNumber] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentResult, setCurrentResult] = useState<ExamSubmissionResult | null>(null);

  const [notifications, setNotifications] = useState<RealTimeNotificationItem[]>([]);
  const [activeToast, setActiveToast] = useState<RealTimeNotificationItem | null>(null);
  const [unreadCount, setUnreadCount] = useState(0);

  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);

  const [browserNotifPermission, setBrowserNotifPermission] = useState<
    NotificationPermission | 'unsupported'
  >(() => {
    if (typeof window === 'undefined' || !('Notification' in window)) return 'unsupported';
    return window.Notification.permission;
  });

  const activeNotifUnsubRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const unsubscribe = subscribeAuthState((authUser) => {
      setUser(authUser);
      setAuthReady(true);
    });
    return () => {
      unsubscribe();
      if (activeNotifUnsubRef.current) {
        activeNotifUnsubRef.current();
      }
    };
  }, []);

  const handleRequestBrowserNotif = async () => {
    if (typeof window === 'undefined' || !('Notification' in window)) return;
    try {
      const perm = await window.Notification.requestPermission();
      setBrowserNotifPermission(perm);
    } catch {
      // Ignore browser notification permission rejection
    }
  };

  const triggerBrowserNotification = (item: RealTimeNotificationItem) => {
    if (
      typeof window !== 'undefined' &&
      'Notification' in window &&
      window.Notification.permission === 'granted'
    ) {
      try {
        new window.Notification(`Hasil Remidial PAI VIII: Nilai ${item.score}`, {
          body: `${item.studentName} (${item.status === 'TUNTAS' ? 'TUNTAS' : 'BELUM TUNTAS'}) - ${item.message}`,
        });
      } catch {
        // Ignore environments blocking Notification constructor
      }
    }
  };

  const handleStartExam = (identity: StudentIdentity) => {
    setStudent(identity);
    setAttemptNumber(1);
    setQuestions(createShuffledQuestions());
    setCurrentResult(null);
    setExamStage('taking');
    setActiveTab('exam');
  };

  const handleSubmitExam = async (answers: StudentAnswers, durationSeconds: number) => {
    if (!student || isSubmitting) return;
    setIsSubmitting(true);

    const resultId = generateResultId();
    const graded = gradeExam(student, answers, attemptNumber, durationSeconds, resultId);

    // Tampilkan hasil & notifikasi langsung secara real-time
    setCurrentResult(graded);
    setExamStage('result');

    const initialNotif: RealTimeNotificationItem = {
      id: resultId,
      resultId,
      studentName: student.fullName,
      studentClass: student.studentClass,
      absentNumber: student.absentNumber,
      score: graded.score,
      passed: graded.passed,
      status: graded.status,
      message: graded.message,
      syncedToServer: false,
      createdAtIso: graded.submittedAtIso,
    };

    setNotifications((prev) => [initialNotif, ...prev]);
    setActiveToast(initialNotif);
    setUnreadCount((c) => c + 1);
    triggerBrowserNotification(initialNotif);

    try {
      await submitExamAttempt(graded);

      setNotifications((prev) =>
        prev.map((n) => (n.resultId === resultId ? { ...n, syncedToServer: true } : n)),
      );

      if (activeNotifUnsubRef.current) {
        activeNotifUnsubRef.current();
      }
      activeNotifUnsubRef.current = subscribeToNotification(resultId, (live) => {
        setNotifications((prev) =>
          prev.map((n) =>
            n.resultId === resultId
              ? {
                  ...n,
                  syncedToServer: live.synced,
                  teacherNote: live.teacherNote ?? n.teacherNote,
                }
              : n,
          ),
        );
        if (live.teacherNote) {
          setActiveToast((prev) =>
            prev && prev.resultId === resultId
              ? { ...prev, teacherNote: live.teacherNote, syncedToServer: true }
              : {
                  ...initialNotif,
                  syncedToServer: true,
                  teacherNote: live.teacherNote,
                  message: `Catatan Guru: ${live.teacherNote}`,
                },
          );
        }
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRetryExam = () => {
    if (!student) return;
    setAttemptNumber((n) => n + 1);
    setQuestions(createShuffledQuestions());
    setCurrentResult(null);
    setExamStage('taking');
  };

  const handleExitExam = () => {
    if (activeNotifUnsubRef.current) {
      activeNotifUnsubRef.current();
      activeNotifUnsubRef.current = null;
    }
    setStudent(null);
    setCurrentResult(null);
    setQuestions([]);
    setAttemptNumber(1);
    setExamStage('login');
  };

  const activeNotificationRecord = currentResult
    ? notifications.find((n) => n.resultId === currentResult.resultId)
    : undefined;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 h-14 bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between gap-4 sm:gap-8">
        <button
          type="button"
          onClick={() => setActiveTab('exam')}
          className="text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
        >
          ASAS I PAI VIII
        </button>

        <nav className="flex items-center gap-4 sm:gap-6 text-xs sm:text-sm font-medium text-slate-600">
          <button
            type="button"
            onClick={() => setActiveTab('exam')}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors ${
              activeTab === 'exam'
                ? 'text-emerald-700 font-semibold border-b-2 border-emerald-700'
                : 'hover:text-slate-900'
            }`}
          >
            Ujian Siswa
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('notifications');
              setUnreadCount(0);
            }}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors inline-flex items-center gap-1.5 ${
              activeTab === 'notifications'
                ? 'text-emerald-700 font-semibold border-b-2 border-emerald-700'
                : 'hover:text-slate-900'
            }`}
          >
            <Bell className="w-3.5 h-3.5" />
            <span>Notifikasi{unreadCount > 0 ? ` (${unreadCount})` : ''}</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('admin')}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors inline-flex items-center gap-1.5 ${
              activeTab === 'admin'
                ? 'text-emerald-700 font-semibold border-b-2 border-emerald-700'
                : 'hover:text-slate-900'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5 hidden sm:inline" />
            <span>Admin</span>
          </button>
        </nav>

        <div className="hidden sm:flex items-center shrink-0">
          {student && examStage !== 'login' ? (
            <button
              type="button"
              onClick={handleExitExam}
              className="px-4 py-2 text-xs font-semibold text-slate-700 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
            >
              Keluar Sesi
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setActiveTab(activeTab === 'admin' ? 'exam' : 'admin')}
              className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 rounded-xl hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
            >
              {activeTab === 'admin' ? 'Ke Halaman Ujian' : 'Portal Admin'}
            </button>
          )}
        </div>
      </header>

      <RealTimeToastBanner
        notification={activeToast}
        onDismiss={() => setActiveToast(null)}
        onOpenCenter={() => {
          setActiveToast(null);
          setActiveTab('notifications');
          setUnreadCount(0);
        }}
      />

      <div className="flex-1">
        {activeTab === 'exam' && examStage === 'login' && (
          <StudentLogin onStartExam={handleStartExam} initialStudent={student} />
        )}

        {activeTab === 'exam' && examStage === 'taking' && student && (
          <ExamWorkspace
            key={`attempt-${attemptNumber}`}
            student={student}
            questions={questions}
            attemptNumber={attemptNumber}
            isSubmitting={isSubmitting}
            onSubmitExam={handleSubmitExam}
          />
        )}

        {activeTab === 'exam' && examStage === 'result' && currentResult && (
          <ExamResultView
            result={currentResult}
            liveTeacherNote={activeNotificationRecord?.teacherNote}
            syncedToServer={activeNotificationRecord?.syncedToServer ?? false}
            onRetryExam={handleRetryExam}
            onExitExam={handleExitExam}
          />
        )}

        {activeTab === 'notifications' && (
          <NotificationCenter
            notifications={notifications}
            browserNotifPermission={browserNotifPermission}
            onRequestBrowserPermission={handleRequestBrowserNotif}
          />
        )}

        {activeTab === 'admin' && (
          <AdminDashboard user={user} authReady={authReady} />
        )}
      </div>

      {examStage !== 'taking' && (
        <footer className="border-t border-slate-200 bg-white px-4 sm:px-6 py-4 text-center text-xs text-slate-500">
          SMP Negeri 1 Wonosari · Assesmen Sumatif Akhir Semester I Pendidikan Agama Islam Kelas
          VIII (2026/2027)
        </footer>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppContent />
    </ErrorBoundary>
  );
}
