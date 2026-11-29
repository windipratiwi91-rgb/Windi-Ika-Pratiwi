import { useState } from 'react';
import {
  CheckCircle2,
  AlertCircle,
  Printer,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/curriculumData';

interface EvaluasiViewProps {
  onScoreRecorded: (score: number) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export function EvaluasiView({ onScoreRecorded }: EvaluasiViewProps) {
  const [studentName, setStudentName] = useState<string>('');
  const [studentClass, setStudentClass] = useState<string>('IX-A');
  const [hasStarted, setHasStarted] = useState<boolean>(false);
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  const totalQuestions = QUIZ_QUESTIONS.length;
  const answeredCount = Object.keys(answers).length;
  const currentQuestion = QUIZ_QUESTIONS[currentIdx];

  const correctCount = QUIZ_QUESTIONS.filter(
    (q) => answers[q.id] === q.correctIndex
  ).length;
  const finalScore = Math.round((correctCount / totalQuestions) * 100);

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName.trim()) {
      setValidationError('Mohon isi nama lengkap siswa terlebih dahulu sebelum memulai evaluasi.');
      return;
    }
    setValidationError(null);
    setHasStarted(true);
  };

  const handleSubmitQuiz = () => {
    if (answeredCount < totalQuestions) {
      setValidationError(
        `Masih ada ${totalQuestions - answeredCount} soal yang belum dijawab. Lengkapi seluruh soal sebelum mengirim hasil.`
      );
      return;
    }
    setValidationError(null);
    setIsSubmitted(true);
    onScoreRecorded(finalScore);
  };

  const handleReset = () => {
    setAnswers({});
    setCurrentIdx(0);
    setIsSubmitted(false);
    setValidationError(null);
  };

  const getPredicate = (score: number) => {
    if (score >= 90) return { label: 'Sangat Baik (Mumtaz)', color: 'text-emerald-800' };
    if (score >= 75) return { label: 'Tuntas / Baik (Jayyid)', color: 'text-emerald-700' };
    return { label: 'Perlu Bimbingan (Remedial)', color: 'text-amber-800' };
  };

  // Start Screen (Identity Form)
  if (!hasStarted) {
    return (
      <div className="max-w-2xl mx-auto bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
        <div className="space-y-2 border-b border-slate-200 pb-5">
          <div className="flex items-center gap-2 text-xs font-medium text-emerald-800">
            <span>Modul 04</span>
            <span aria-hidden="true">·</span>
            <span>Evaluasi Kompetensi Akhir</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-slate-900">
            Uji Pemahaman Iman Kepada Hari Kiamat
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            Terdiri atas 12 soal pilihan ganda mencakup makna, dalil naqli, kiamat sugra/kubra, tanda kiamat, tahapan Yaumul Akhir, dan perilaku mulia. Kriteria Ketuntasan Minimal (KKM): 75.
          </p>
        </div>

        <form onSubmit={handleStart} className="space-y-5">
          <div className="space-y-1.5">
            <label htmlFor="student-name" className="block text-sm font-medium text-slate-900">
              Nama Lengkap Siswa
            </label>
            <input
              id="student-name"
              type="text"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              placeholder="Contoh: Ahmad Fauzan"
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-700"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="student-class" className="block text-sm font-medium text-slate-900">
              Kelas
            </label>
            <select
              id="student-class"
              value={studentClass}
              onChange={(e) => setStudentClass(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-emerald-700"
            >
              {['IX-A', 'IX-B', 'IX-C', 'IX-D', 'IX-E', 'IX-F'].map((cls) => (
                <option key={cls} value={cls}>
                  Kelas {cls}
                </option>
              ))}
            </select>
          </div>

          {validationError && (
            <p className="text-xs font-medium text-rose-700">{validationError}</p>
          )}

          <div className="pt-2">
            <button
              type="submit"
              className="w-full sm:w-auto px-6 py-2.5 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap"
            >
              Mulai Mengerjakan Evaluasi
            </button>
          </div>
        </form>
      </div>
    );
  }

  // Result Report Screen
  if (isSubmitted) {
    const predicate = getPredicate(finalScore);
    return (
      <div className="space-y-8">
        <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
            <div>
              <p className="text-xs font-medium text-emerald-800">Rapor Hasil Evaluasi PAI Kelas IX</p>
              <h1 className="text-2xl sm:text-3xl font-semibold text-slate-900 mt-1">
                {studentName} — Kelas {studentClass}
              </h1>
            </div>
            <div className="flex items-center gap-2 no-print">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <Printer className="w-4 h-4" aria-hidden="true" />
                <span>Cetak Rapor</span>
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Ulangi Evaluasi</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
              <p className="text-xs font-medium text-slate-500">Nilai Akhir</p>
              <p className="mt-1 text-3xl font-semibold text-slate-900 tabular-nums">
                {finalScore} / 100
              </p>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
              <p className="text-xs font-medium text-slate-500">Jawaban Benar</p>
              <p className="mt-1 text-3xl font-semibold text-slate-900 tabular-nums">
                {correctCount} / {totalQuestions}
              </p>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
              <p className="text-xs font-medium text-slate-500">Predikat Ketuntasan (KKM 75)</p>
              <p className={`mt-1 text-lg font-semibold ${predicate.color}`}>{predicate.label}</p>
            </div>
          </div>
        </div>

        {/* Detailed Question-by-Question Review */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5">
          <h2 className="text-xl font-semibold text-slate-900 border-b border-slate-200 pb-3">
            Pembahasan Lengkap Setiap Soal
          </h2>

          <div className="divide-y divide-slate-200">
            {QUIZ_QUESTIONS.map((q) => {
              const userPick = answers[q.id];
              const isCorrect = userPick === q.correctIndex;
              return (
                <div key={q.id} className="py-5 first:pt-2 last:pb-0 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-mono font-medium text-slate-500 tabular-nums">
                      Soal {q.id} · {q.competency}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                        isCorrect ? 'text-emerald-800' : 'text-rose-800'
                      }`}
                    >
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                          <span>Benar</span>
                        </>
                      ) : (
                        <>
                          <AlertCircle className="w-4 h-4" aria-hidden="true" />
                          <span>Kurang Tepat</span>
                        </>
                      )}
                    </span>
                  </div>

                  <p className="text-sm sm:text-base font-medium text-slate-900">{q.question}</p>
                  {q.arabicSnippet && (
                    <p className="font-arabic text-xl text-slate-900 text-right bg-slate-50 p-3 rounded-lg border border-slate-200">
                      {q.arabicSnippet}
                    </p>
                  )}

                  <div className="text-xs sm:text-sm space-y-1">
                    <p className="text-slate-700">
                      <strong className="text-slate-900">Jawabanmu:</strong>{' '}
                      {OPTION_LETTERS[userPick]}. {q.options[userPick]}
                    </p>
                    {!isCorrect && (
                      <p className="text-emerald-800">
                        <strong>Kunci Jawaban:</strong> {OPTION_LETTERS[q.correctIndex]}.{' '}
                        {q.options[q.correctIndex]}
                      </p>
                    )}
                    <p className="text-slate-600 pt-1 leading-relaxed">
                      <strong className="text-slate-800">Pembahasan:</strong> {q.explanation}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Active Quiz Interface
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Main Question Area */}
      <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div className="space-y-0.5">
            <p className="text-xs font-mono text-emerald-800 tabular-nums">
              Soal {currentIdx + 1} dari {totalQuestions} · {currentQuestion.competency}
            </p>
            <p className="text-xs text-slate-500">
              Peserta: {studentName} ({studentClass})
            </p>
          </div>
          <span className="text-xs font-medium text-slate-600 tabular-nums">
            Terjawab: {answeredCount} / {totalQuestions}
          </span>
        </div>

        <div className="space-y-4">
          <h2 className="text-lg sm:text-xl font-semibold text-slate-900 leading-snug">
            {currentQuestion.question}
          </h2>

          {currentQuestion.arabicSnippet && (
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
              <p className="font-arabic text-2xl sm:text-3xl text-slate-900 text-right">
                {currentQuestion.arabicSnippet}
              </p>
            </div>
          )}

          <div className="space-y-2.5 pt-2">
            {currentQuestion.options.map((opt, idx) => {
              const isSelected = answers[currentQuestion.id] === idx;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    setAnswers((prev) => ({
                      ...prev,
                      [currentQuestion.id]: idx,
                    }));
                    setValidationError(null);
                  }}
                  className={`w-full text-left px-4 py-3.5 rounded-xl border transition-colors flex items-start gap-3 ${
                    isSelected
                      ? 'bg-emerald-50 border-emerald-700 text-emerald-950 font-medium'
                      : 'bg-white border-slate-200 text-slate-800 hover:border-slate-400'
                  }`}
                >
                  <span
                    className={`inline-flex items-center justify-center w-6 h-6 rounded-md text-xs font-mono font-semibold shrink-0 mt-0.5 ${
                      isSelected
                        ? 'bg-emerald-700 text-white'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {OPTION_LETTERS[idx]}
                  </span>
                  <span className="text-sm leading-relaxed">{opt}</span>
                </button>
              );
            })}
          </div>
        </div>

        {validationError && (
          <p className="text-xs font-medium text-rose-700">{validationError}</p>
        )}

        <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-4">
          <button
            type="button"
            disabled={currentIdx === 0}
            onClick={() => setCurrentIdx((prev) => Math.max(0, prev - 1))}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 disabled:pointer-events-none rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            <span>Sebelumnya</span>
          </button>

          {currentIdx < totalQuestions - 1 ? (
            <button
              type="button"
              onClick={() => setCurrentIdx((prev) => Math.min(totalQuestions - 1, prev + 1))}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <span>Soal Berikutnya</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmitQuiz}
              className="px-5 py-2 text-xs sm:text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              Selesai & Lihat Rapor
            </button>
          )}
        </div>
      </div>

      {/* Question Navigator Panel */}
      <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="space-y-1">
          <h3 className="text-sm font-semibold text-slate-900">Navigasi Nomor Soal</h3>
          <p className="text-xs text-slate-500">
            Klik nomor untuk melompat ke soal tertentu.
          </p>
        </div>

        <div className="grid grid-cols-4 gap-2">
          {QUIZ_QUESTIONS.map((q, idx) => {
            const isCurrent = idx === currentIdx;
            const isAnswered = answers[q.id] !== undefined;
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setCurrentIdx(idx)}
                className={`py-2.5 rounded-lg text-xs font-mono font-medium border transition-colors tabular-nums ${
                  isCurrent
                    ? 'bg-emerald-700 border-emerald-700 text-white'
                    : isAnswered
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300'
                }`}
              >
                {q.id}
              </button>
            );
          })}
        </div>

        <div className="pt-4 border-t border-slate-200 space-y-3">
          <button
            type="button"
            onClick={handleSubmitQuiz}
            className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap"
          >
            Kirim & Hitung Nilai ({answeredCount}/{totalQuestions})
          </button>
        </div>
      </aside>
    </div>
  );
}
