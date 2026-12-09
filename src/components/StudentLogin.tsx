import { useState, type FormEvent } from 'react';
import { ArrowRight, BookOpenCheck, CheckSquare, FileSpreadsheet, ListChecks } from 'lucide-react';
import type { StudentIdentity } from '../types/exam';

interface StudentLoginProps {
  onStartExam: (student: StudentIdentity) => void;
  initialStudent?: StudentIdentity | null;
}

const CLASS_OPTIONS = [
  'VIII A',
  'VIII B',
  'VIII C',
  'VIII D',
  'VIII E',
  'VIII F',
  'VIII G',
];

export function StudentLogin({ onStartExam, initialStudent }: StudentLoginProps) {
  const [fullName, setFullName] = useState(initialStudent?.fullName ?? '');
  const [selectedClass, setSelectedClass] = useState(() => {
    if (initialStudent?.studentClass && CLASS_OPTIONS.includes(initialStudent.studentClass)) {
      return initialStudent.studentClass;
    }
    return 'VIII A';
  });
  const [absentNumber, setAbsentNumber] = useState(initialStudent?.absentNumber ?? '');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = fullName.trim();
    const cleanClass = selectedClass.trim();
    const cleanAbsent = absentNumber.replace(/\D/g, '');

    if (cleanName.length < 2) {
      setError('Masukkan nama lengkap minimal 2 huruf.');
      return;
    }
    if (!cleanClass) {
      setError('Pilih atau masukkan kelas terlebih dahulu.');
      return;
    }
    if (!cleanAbsent || Number(cleanAbsent) < 1 || Number(cleanAbsent) > 999) {
      setError('Masukkan nomor absen yang valid (angka 1–999).');
      return;
    }

    setError('');
    onStartExam({
      fullName: cleanName,
      studentClass: cleanClass,
      absentNumber: cleanAbsent,
    });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch">
        {/* Left: Exam Information */}
        <section className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
          <div className="space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400 tracking-wide">
                SMP Negeri 1 Wonosari · Tahun Pelajaran 2026/2027
              </p>
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100 tracking-tight text-balance">
                Remidial Assesmen Sumatif Akhir Semester I
              </h1>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Mata Pelajaran Pendidikan Agama Islam Kelas VIII. Kerjakan seluruh soal dengan teliti
                untuk mencapai nilai ketuntasan minimal.
              </p>
            </div>

            <div className="border-t border-slate-200 dark:border-slate-800 pt-5 grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Jumlah Soal</p>
                <p className="text-xl font-bold text-slate-900 dark:text-slate-100 tabular-nums mt-0.5">
                  40 Soal
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Bobot Soal</p>
                <p className="text-xl font-bold text-slate-900 dark:text-slate-100 tabular-nums mt-0.5">
                  2,5 Poin
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Nilai Maksimal</p>
                <p className="text-xl font-bold text-slate-900 dark:text-slate-100 tabular-nums mt-0.5">
                  100
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Batas Tuntas</p>
                <p className="text-xl font-bold text-emerald-700 dark:text-emerald-400 tabular-nums mt-0.5">
                  ≥ 80
                </p>
              </div>
            </div>

            <div className="border-t border-slate-200 dark:border-slate-800 pt-5 space-y-3">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Ketentuan & Bentuk Soal Ujian
              </h2>
              <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
                <li className="flex items-start gap-2.5">
                  <BookOpenCheck className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="font-medium text-slate-800 dark:text-slate-100">
                      25 Soal Pilihan Ganda
                    </strong>{' '}
                    (pilih satu jawaban paling tepat dari opsi A–D).
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckSquare className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="font-medium text-slate-800 dark:text-slate-100">
                      10 Soal Pilihan Ganda Kompleks
                    </strong>{' '}
                    (pilih lebih dari satu jawaban yang benar).
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ListChecks className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="font-medium text-slate-800 dark:text-slate-100">
                      5 Soal Benar / Salah
                    </strong>{' '}
                    (tentukan Benar atau Salah pada masing-masing pernyataan).
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <FileSpreadsheet className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    Urutan pilihan jawaban diacak otomatis pada setiap sesi. Nilai dan notifikasi
                    hasil tampil langsung setelah selesai.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400 border-t border-slate-200 dark:border-slate-800 pt-4 mt-6">
            Jika nilai masih di bawah 80, siswa dapat langsung mengulangi ujian remidial hingga
            mencapai ketuntasan minimal.
          </p>
        </section>

        {/* Right: Student Identity Form */}
        <section className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-center">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">Login Siswa</h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
              Lengkapi identitas diri sesuai daftar hadir kelas sebelum memulai soal.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="student-name"
                className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5"
              >
                Nama Lengkap
              </label>
              <input
                id="student-name"
                type="text"
                required
                maxLength={100}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Contoh: Ahmad Fajar Pratama"
                className="w-full min-h-[46px] px-3.5 py-2.5 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="student-class"
                  className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5"
                >
                  Kelas
                </label>
                <select
                  id="student-class"
                  value={selectedClass}
                  onChange={(e) => setSelectedClass(e.target.value)}
                  className="w-full min-h-[46px] px-3.5 py-2.5 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600"
                >
                  {CLASS_OPTIONS.map((cls) => (
                    <option key={cls} value={cls}>
                      {cls}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="absent-number"
                  className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5"
                >
                  No Absen
                </label>
                <input
                  id="absent-number"
                  type="text"
                  inputMode="numeric"
                  required
                  maxLength={3}
                  value={absentNumber}
                  onChange={(e) => setAbsentNumber(e.target.value.replace(/\D/g, ''))}
                  placeholder="Contoh: 12"
                  className="w-full min-h-[46px] px-3.5 py-2.5 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-slate-100 tabular-nums placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600"
                />
              </div>
            </div>

            {error && (
              <p
                role="alert"
                className="text-sm text-rose-700 dark:text-rose-200 bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 rounded-xl px-3.5 py-2.5"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full min-h-[48px] mt-2 px-5 py-3 bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 active:scale-[0.99] text-white text-sm font-semibold rounded-xl transition-all flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <span>Mulai Mengerjakan Soal</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
