import { initializeApp } from 'firebase/app';
import {
  GoogleAuthProvider,
  getAuth,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDocFromServer,
  getFirestore,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  writeBatch,
  type Timestamp,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import type { ExamSubmissionResult, StoredExamRecord } from '../types/exam';

export const ADMIN_EMAIL = 'pujirahmat80@guru.smp.belajar.id';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null,
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

void testConnection();

export function generateResultId(): string {
  const randomPart =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().replace(/-/g, '')
      : `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 12)}`;
  return `res_${randomPart}`.slice(0, 64);
}

function clampString(value: string, maxLen: number): string {
  return value.trim().slice(0, maxLen);
}

export async function submitExamAttempt(result: ExamSubmissionResult): Promise<void> {
  const safeId = result.resultId.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 128);
  const studentName = clampString(result.student.fullName, 100);
  const studentClass = clampString(result.student.studentClass, 30);
  const absentDigits = result.student.absentNumber.replace(/\D/g, '').slice(0, 3) || '0';
  const message = clampString(result.message, 250);

  const resultPath = `exam_results/${safeId}`;
  const notifPath = `exam_notifications/${safeId}`;

  const batch = writeBatch(db);

  batch.set(doc(db, 'exam_results', safeId), {
    studentName,
    studentClass,
    absentNumber: absentDigits,
    score: Math.min(100, Math.max(0, result.score)),
    correctCount: Math.min(40, Math.max(0, Math.round(result.correctCount))),
    totalQuestions: 40,
    pgCorrect: Math.min(25, Math.max(0, Math.round(result.pgCorrect))),
    pgkCorrect: Math.min(10, Math.max(0, Math.round(result.pgkCorrect))),
    bsCorrect: Math.min(5, Math.max(0, Math.round(result.bsCorrect))),
    passed: result.passed,
    status: result.status,
    attemptNumber: Math.min(100, Math.max(1, Math.round(result.attemptNumber))),
    durationSeconds: Math.min(86400, Math.max(0, Math.round(result.durationSeconds))),
    submittedAt: serverTimestamp(),
  });

  batch.set(doc(db, 'exam_notifications', safeId), {
    resultId: safeId,
    score: Math.min(100, Math.max(0, result.score)),
    passed: result.passed,
    status: result.status,
    message,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `${resultPath} + ${notifPath}`);
  }
}

export function subscribeToNotification(
  resultId: string,
  onUpdate: (data: {
    synced: boolean;
    message?: string;
    teacherNote?: string;
    score?: number;
    status?: 'TUNTAS' | 'BELUM_TUNTAS';
  }) => void,
  onError?: (err: unknown) => void,
): () => void {
  const safeId = resultId.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 128);
  const path = `exam_notifications/${safeId}`;

  return onSnapshot(
    doc(db, 'exam_notifications', safeId),
    (snapshot) => {
      if (!snapshot.exists()) return;
      const data = snapshot.data();
      onUpdate({
        synced: true,
        message: typeof data.message === 'string' ? data.message : undefined,
        teacherNote: typeof data.teacherNote === 'string' ? data.teacherNote : undefined,
        score: typeof data.score === 'number' ? data.score : undefined,
        status:
          data.status === 'TUNTAS' || data.status === 'BELUM_TUNTAS' ? data.status : undefined,
      });
    },
    (error) => {
      if (onError) {
        onError(error);
      } else {
        handleFirestoreError(error, OperationType.GET, path);
      }
    },
  );
}

export function isAuthorizedAdminUser(user: User | null): boolean {
  if (!user || !user.emailVerified) return false;
  return user.email === ADMIN_EMAIL;
}

export function subscribeAuthState(callback: (user: User | null) => void): () => void {
  return onAuthStateChanged(auth, callback);
}

export async function signInAdminWithGoogle(): Promise<User> {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  const cred = await signInWithPopup(auth, provider);
  return cred.user;
}

export async function signOutAdmin(): Promise<void> {
  await signOut(auth);
}

export function subscribeToAdminExamResults(
  onData: (records: StoredExamRecord[]) => void,
  onError: (error: unknown) => void,
): () => void {
  const path = 'exam_results';
  const q = query(collection(db, path), orderBy('submittedAt', 'desc'), limit(250));

  return onSnapshot(
    q,
    (snapshot) => {
      const records: StoredExamRecord[] = snapshot.docs.map((docSnap) => {
        const d = docSnap.data();
        const ts = d.submittedAt as Timestamp | undefined;
        return {
          id: docSnap.id,
          studentName: String(d.studentName ?? ''),
          studentClass: String(d.studentClass ?? ''),
          absentNumber: String(d.absentNumber ?? ''),
          score: Number(d.score ?? 0),
          correctCount: Number(d.correctCount ?? 0),
          totalQuestions: Number(d.totalQuestions ?? 40),
          pgCorrect: Number(d.pgCorrect ?? 0),
          pgkCorrect: Number(d.pgkCorrect ?? 0),
          bsCorrect: Number(d.bsCorrect ?? 0),
          passed: Boolean(d.passed),
          status: d.status === 'TUNTAS' ? 'TUNTAS' : 'BELUM_TUNTAS',
          attemptNumber: Number(d.attemptNumber ?? 1),
          durationSeconds: Number(d.durationSeconds ?? 0),
          submittedAt: ts && typeof ts.toDate === 'function' ? ts.toDate() : null,
        };
      });
      onData(records);
    },
    (error) => {
      onError(error);
    },
  );
}

export async function sendTeacherNote(resultId: string, note: string): Promise<void> {
  const safeId = resultId.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 128);
  const path = `exam_notifications/${safeId}`;
  try {
    await updateDoc(doc(db, 'exam_notifications', safeId), {
      teacherNote: clampString(note, 250),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteExamResult(resultId: string): Promise<void> {
  const safeId = resultId.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 128);
  const path = `exam_results/${safeId}`;
  try {
    await deleteDoc(doc(db, 'exam_results', safeId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
