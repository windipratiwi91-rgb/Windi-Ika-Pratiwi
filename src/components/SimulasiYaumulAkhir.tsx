import { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Scale,
} from 'lucide-react';
import { AFTERLIFE_STAGES, MIZAN_DEEDS, ModuleId } from '../data/curriculumData';
import { ResilientImage } from './ResilientImage';

interface SimulasiYaumulAkhirProps {
  onNavigate: (module: ModuleId) => void;
}

export function SimulasiYaumulAkhir({ onNavigate }: SimulasiYaumulAkhirProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [checkpointAnswers, setCheckpointAnswers] = useState<Record<number, number>>({});

  // Interactive Al-Mizan Simulator state
  const [selectedDeeds, setSelectedDeeds] = useState<string[]>(['d1', 'd2']);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => {
        if (prev >= AFTERLIFE_STAGES.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const currentStage = AFTERLIFE_STAGES[activeIndex];
  const currentCheckpointAnswer = checkpointAnswers[currentStage.id];

  const toggleDeed = (id: string) => {
    setSelectedDeeds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const hasanatScore = MIZAN_DEEDS.filter(
    (d) => d.category === 'hasanat' && selectedDeeds.includes(d.id)
  ).reduce((sum, d) => sum + d.weight, 0);

  const sayyiatScore = MIZAN_DEEDS.filter(
    (d) => d.category === 'sayyiat' && selectedDeeds.includes(d.id)
  ).reduce((sum, d) => sum + d.weight, 0);

  const netDiff = hasanatScore - sayyiatScore;
  // Clamp beam rotation angle between -16deg and +16deg (positive tilts left/hasanat down)
  const beamAngle = Math.max(-16, Math.min(16, -(netDiff / 85) * 16));

  const mizanStatus =
    netDiff > 0
      ? {
          label: 'TIMBANGAN KEBAIKAN LEBIH BERAT',
          textClass: 'text-emerald-800',
          desc: 'Insyaallah memperoleh rahmat dan kemudahan menuju Surga (Q.S. Al-Qari’ah: 6–7).',
        }
      : netDiff < 0
      ? {
          label: 'TIMBANGAN KEBURUKAN LEBIH BERAT',
          textClass: 'text-rose-800',
          desc: 'Peringatan agar segera bertobat, memperbaiki akhlak, dan memperbanyak amal saleh (Q.S. Al-Qari’ah: 8–9).',
        }
      : {
          label: 'TIMBANGAN SEIMBANG',
          textClass: 'text-amber-800',
          desc: 'Perbanyak amal saleh sekecil zarah agar sisi kebaikan menjadi lebih berat.',
        };

  return (
    <div className="space-y-8">
      {/* Module Title */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-medium text-emerald-800">
            <span>Modul 02</span>
            <span aria-hidden="true">·</span>
            <span>Simulasi Edukatif Dua Zona</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-slate-900">
            Simulasi Perjalanan Yaumul Akhir & Timbangan Amal
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
            Ikuti 7 tahapan kehidupan setelah wafat secara interaktif, uji pemahaman di setiap pos, lalu simulasikan pengaruh amal harian terhadap neraca Al-Mizan.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            {isPlaying ? (
              <>
                <Pause className="w-4 h-4" aria-hidden="true" />
                <span>Jeda Otomatis</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4" aria-hidden="true" />
                <span>Putar Otomatis</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setActiveIndex(0);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Two-Zone Sandbox Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Zone (Interactive Stage: 7 columns) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Interactive SVG Flow Diagram */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-base font-semibold text-slate-900">
                Peta Alur 7 Tahapan Hari Akhir
              </h2>
              <span className="text-xs font-mono text-slate-500 tabular-nums">
                Tahap {activeIndex + 1} / {AFTERLIFE_STAGES.length}
              </span>
            </div>

            {/* Interactive Flowchart Nodes */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
              {AFTERLIFE_STAGES.map((stage, idx) => {
                const isActive = idx === activeIndex;
                const isCompleted = idx < activeIndex;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      setActiveIndex(idx);
                    }}
                    className={`p-2.5 rounded-lg border text-left transition-colors flex flex-col justify-between min-h-[72px] ${
                      isActive
                        ? 'bg-emerald-700 border-emerald-700 text-white'
                        : isCompleted
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-950 hover:border-emerald-400'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <span
                      className={`text-[11px] font-mono tabular-nums ${
                        isActive ? 'text-emerald-100' : 'text-slate-500'
                      }`}
                    >
                      0{stage.id}
                    </span>
                    <span className="text-xs font-semibold leading-tight mt-1">
                      {stage.shortLabel.replace(/^\d+\.\s*/, '')}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Stage Visual & Directional Flow Banner */}
            <div className="relative rounded-xl overflow-hidden border border-slate-200 bg-slate-900 h-60 sm:h-72">
              <ResilientImage
                src={
                  currentStage.id === 4
                    ? '/src/assets/images/stage_mizan_scale_1795916712607.jpg'
                    : '/src/assets/images/stage_barzakh_mahsyar_1795916712122.jpg'
                }
                alt={currentStage.name}
                className="w-full h-full object-cover"
                fallbackTitle={currentStage.name}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-transparent flex flex-col justify-end p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <div>
                    <p className="text-xs font-mono text-amber-300 tabular-nums">
                      Tahap 0{currentStage.id} dari 0{AFTERLIFE_STAGES.length}
                    </p>
                    <h3 className="text-xl sm:text-2xl font-semibold text-white mt-0.5">
                      {currentStage.name}
                    </h3>
                  </div>
                  <p className="font-arabic text-2xl text-amber-200">
                    {currentStage.arabicName}
                  </p>
                </div>
                <p className="text-sm text-slate-200 mt-2 leading-relaxed max-w-2xl">
                  {currentStage.summary}
                </p>
              </div>
            </div>

            {/* Playback Stepper Controls */}
            <div className="flex items-center justify-between gap-3 pt-1">
              <button
                type="button"
                disabled={activeIndex === 0}
                onClick={() => {
                  setIsPlaying(false);
                  setActiveIndex((prev) => Math.max(0, prev - 1));
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 disabled:pointer-events-none rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <SkipBack className="w-4 h-4" aria-hidden="true" />
                <span>Sebelumnya</span>
              </button>

              <div className="hidden sm:flex items-center gap-1.5">
                {AFTERLIFE_STAGES.map((s, idx) => (
                  <span
                    key={s.id}
                    className={`h-1.5 rounded-full transition-all ${
                      idx === activeIndex
                        ? 'w-6 bg-emerald-700'
                        : idx < activeIndex
                        ? 'w-2 bg-emerald-300'
                        : 'w-2 bg-slate-200'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                disabled={activeIndex === AFTERLIFE_STAGES.length - 1}
                onClick={() => {
                  setIsPlaying(false);
                  setActiveIndex((prev) => Math.min(AFTERLIFE_STAGES.length - 1, prev + 1));
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 disabled:opacity-40 disabled:pointer-events-none rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <span>Tahap Berikutnya</span>
                <SkipForward className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Zone (Concept Deck & Checkpoint: 5 columns) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
            <div className="space-y-2">
              <p className="text-xs font-medium text-emerald-800">Uraian Konsep Tahapan</p>
              <h3 className="text-lg font-semibold text-slate-900">{currentStage.name}</h3>
              <p className="text-sm text-slate-700 leading-relaxed">{currentStage.detail}</p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-1.5">
              <p className="text-xs font-mono font-medium text-emerald-800">
                {currentStage.dalilSource}
              </p>
              <p className="text-sm italic text-slate-800 leading-relaxed">
                {currentStage.dalilQuote}
              </p>
            </div>

            <div className="pt-2 border-t border-slate-200">
              <p className="text-xs font-medium text-slate-500">Istilah Kunci</p>
              <p className="text-sm font-semibold text-slate-900 mt-1">
                {currentStage.keyTerm.term}
              </p>
              <p className="text-xs text-slate-600 mt-0.5">{currentStage.keyTerm.meaning}</p>
            </div>

            {/* Mini Checkpoint Quiz per Stage */}
            <div className="pt-4 border-t border-slate-200 space-y-3">
              <p className="text-xs font-medium text-amber-800">Cek Pemahaman Tahap Ini</p>
              <p className="text-sm font-semibold text-slate-900">
                {currentStage.checkpoint.question}
              </p>

              <div className="space-y-2">
                {currentStage.checkpoint.options.map((opt, idx) => {
                  const isPicked = currentCheckpointAnswer === idx;
                  const isCorrect = idx === currentStage.checkpoint.correctIndex;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() =>
                        setCheckpointAnswers((prev) => ({
                          ...prev,
                          [currentStage.id]: idx,
                        }))
                      }
                      className={`w-full text-left px-3.5 py-2.5 text-xs sm:text-sm rounded-lg border transition-colors ${
                        isPicked
                          ? isCorrect
                            ? 'bg-emerald-50 border-emerald-600 text-emerald-950 font-medium'
                            : 'bg-rose-50 border-rose-600 text-rose-950 font-medium'
                          : 'bg-white border-slate-200 text-slate-700 hover:border-slate-400'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {currentCheckpointAnswer !== undefined && (
                <div
                  className={`flex items-start gap-2 text-xs leading-relaxed pt-1 ${
                    currentCheckpointAnswer === currentStage.checkpoint.correctIndex
                      ? 'text-emerald-800'
                      : 'text-rose-800'
                  }`}
                >
                  {currentCheckpointAnswer === currentStage.checkpoint.correctIndex ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  ) : (
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  )}
                  <span>
                    {currentCheckpointAnswer === currentStage.checkpoint.correctIndex
                      ? currentStage.checkpoint.feedback
                      : 'Coba periksa kembali uraian tahapan di atas lalu pilih jawaban yang paling tepat.'}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Al-Mizan Sandbox Simulator */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-medium text-emerald-800">
              <Scale className="w-4 h-4" aria-hidden="true" />
              <span>Eksperimen Interaktif Al-Mizan (Q.S. Az-Zalzalah: 7–8)</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-semibold text-slate-900">
              Simulasi Neraca Amal Harian Pelajar
            </h2>
            <p className="text-sm text-slate-600 max-w-2xl">
              Aktifkan atau nonaktifkan contoh kebiasaan sehari-hari siswa SMP di bawah ini untuk mengamati bagaimana timbangan kebaikan (Hasanat) dan keburukan (Sayyi’at) bergeser.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setSelectedDeeds([])}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Kosongkan Timbangan</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Live SVG Scale Visual */}
          <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-xl p-6 flex flex-col items-center justify-between space-y-5">
            <svg
              viewBox="0 0 320 210"
              className="w-full max-w-xs h-auto"
              role="img"
              aria-label={`Ilustrasi timbangan Al-Mizan dengan skor kebaikan ${hasanatScore} dan keburukan ${sayyiatScore}`}
            >
              {/* Pedestal & Pillar */}
              <rect x="110" y="184" width="100" height="12" rx="4" fill="#334155" />
              <rect x="155" y="42" width="10" height="142" rx="3" fill="#475569" />
              <circle cx="160" cy="40" r="8" fill="#047857" />

              {/* Rotating Balance Beam (Compositor-only transform) */}
              <g
                style={{
                  transform: `rotate(${beamAngle}deg)`,
                  transformOrigin: '160px 44px',
                  transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                <rect x="44" y="40" width="232" height="7" rx="3.5" fill="#1e293b" />
                {/* Left Pan: Hasanat */}
                <line x1="58" y1="47" x2="40" y2="112" stroke="#64748b" strokeWidth="2" />
                <line x1="58" y1="47" x2="76" y2="112" stroke="#64748b" strokeWidth="2" />
                <path d="M 30 112 Q 58 134 86 112 Z" fill="#047857" />
                <text x="58" y="148" textAnchor="middle" fontSize="11" fontWeight="600" fill="#065f46">
                  Hasanat ({hasanatScore})
                </text>

                {/* Right Pan: Sayyiat */}
                <line x1="262" y1="47" x2="244" y2="112" stroke="#64748b" strokeWidth="2" />
                <line x1="262" y1="47" x2="280" y2="112" stroke="#64748b" strokeWidth="2" />
                <path d="M 234 112 Q 262 134 290 112 Z" fill="#b91c1c" />
                <text x="262" y="148" textAnchor="middle" fontSize="11" fontWeight="600" fill="#991b1b">
                  Sayyi’at ({sayyiatScore})
                </text>
              </g>
            </svg>

            <div className="w-full pt-4 border-t border-slate-200 text-center space-y-1.5">
              <p className={`text-xs font-semibold tracking-wide ${mizanStatus.textClass}`}>
                {mizanStatus.label}
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">{mizanStatus.desc}</p>
            </div>
          </div>

          {/* Interactive Deed Toggles */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {MIZAN_DEEDS.map((deed) => {
              const active = selectedDeeds.includes(deed.id);
              const isGood = deed.category === 'hasanat';
              return (
                <button
                  key={deed.id}
                  type="button"
                  onClick={() => toggleDeed(deed.id)}
                  className={`text-left p-4 rounded-xl border transition-colors flex flex-col justify-between gap-2 ${
                    active
                      ? isGood
                        ? 'bg-emerald-50 border-emerald-600 text-slate-900'
                        : 'bg-rose-50 border-rose-600 text-slate-900'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-medium">
                    <span className={isGood ? 'text-emerald-800' : 'text-rose-800'}>
                      {isGood ? 'Amal Kebaikan' : 'Perbuatan Tercela'}
                    </span>
                    <span className="font-mono tabular-nums text-slate-500">
                      {isGood ? `+${deed.weight}` : `-${deed.weight}`}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-slate-900 leading-snug">{deed.label}</p>
                  <p className="text-xs text-slate-600">{deed.note}</p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => onNavigate('hikmah')}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
        >
          <span>Lanjut ke Hikmah & Perilaku Mulia</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
