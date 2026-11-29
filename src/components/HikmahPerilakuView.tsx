import { useState } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle, CheckSquare, Square } from 'lucide-react';
import {
  CASE_STUDIES,
  HIKMAH_ITEMS,
  MUHASABAH_ITEMS,
  ModuleId,
} from '../data/curriculumData';
import { ResilientImage } from './ResilientImage';

interface HikmahPerilakuViewProps {
  onNavigate: (module: ModuleId) => void;
}

export function HikmahPerilakuView({ onNavigate }: HikmahPerilakuViewProps) {
  const [caseAnswers, setCaseAnswers] = useState<Record<string, number>>({});
  const [checkedMuhasabah, setCheckedMuhasabah] = useState<string[]>([]);

  const toggleMuhasabah = (id: string) => {
    setCheckedMuhasabah((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const muhasabahCount = checkedMuhasabah.length;
  const muhasabahTotal = MUHASABAH_ITEMS.length;

  return (
    <div className="space-y-10">
      {/* Header + Reflection Image Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-medium text-emerald-800">
              <span>Modul 03</span>
              <span aria-hidden="true">·</span>
              <span>Penghayatan & Penerapan Akhlak Mulia</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-semibold text-slate-900">
              Hikmah & Cerminan Perilaku Iman Kepada Hari Akhir
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Iman kepada hari kiamat bukan sekadar pengetahuan hafalan, melainkan kompas moral yang membimbing sikap jujur, disiplin beribadah, santun berucap, dan peduli sesama di lingkungan sekolah maupun rumah.
            </p>
          </div>

          <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
            <div className="text-sm text-slate-700">
              <strong className="text-slate-900">Prinsip Muraqabah:</strong> Merasa selalu diawasi oleh Allah Swt. di mana pun berada.
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-xl overflow-hidden border border-slate-200 bg-slate-100 min-h-[220px]">
          <ResilientImage
            src="/src/assets/images/hikmah_student_reflection_1795916713546.jpg"
            alt="Meja belajar rapi dengan mushaf terbuka di bawah cahaya pagi"
            className="w-full h-full object-cover lg:h-full"
            fallbackTitle="Pembiasaan Akhlak Mulia Pelajar Muslim"
          />
        </div>
      </section>

      {/* 6 Hikmah Utama */}
      <section className="space-y-5">
        <div className="border-b border-slate-200 pb-3">
          <p className="text-xs font-medium text-emerald-800">Nilai & Manfaat Keimanan</p>
          <h2 className="text-2xl font-semibold text-slate-900 mt-1">
            Enam Hikmah Utama Beriman Kepada Hari Akhir
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {HIKMAH_ITEMS.map((item) => (
            <div
              key={item.index}
              className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <span className="text-xs font-mono font-medium text-emerald-800 tabular-nums">
                  {item.index}. Hikmah
                </span>
                <h3 className="text-base font-semibold text-slate-900">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
              </div>
              <div className="pt-3 border-t border-slate-100">
                <p className="text-xs font-medium text-slate-500">Contoh Aksi Siswa</p>
                <p className="text-xs text-slate-800 mt-1 leading-relaxed">{item.concreteAction}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Studi Kasus Dilema Moral Siswa SMP */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
        <div className="border-b border-slate-200 pb-4">
          <p className="text-xs font-medium text-emerald-800">Simulasi Pengambilan Sikap</p>
          <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 mt-1">
            Studi Kasus Kehidupan Pelajar SMP
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Pilih keputusan terbaik pada setiap situasi berikut dan baca analisis kaitannya dengan kesadaran akan Yaumul Hisab.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CASE_STUDIES.map((cs) => {
            const chosenIdx = caseAnswers[cs.id];
            const chosenChoice = chosenIdx !== undefined ? cs.choices[chosenIdx] : null;

            return (
              <div
                key={cs.id}
                className="border border-slate-200 rounded-xl p-5 space-y-4 bg-slate-50/50"
              >
                <div className="space-y-1.5">
                  <h3 className="text-base font-semibold text-slate-900">{cs.title}</h3>
                  <p className="text-sm text-slate-700 leading-relaxed">{cs.scenario}</p>
                </div>

                <div className="space-y-2">
                  {cs.choices.map((choice, idx) => {
                    const isSelected = chosenIdx === idx;
                    return (
                      <button
                        key={choice.label}
                        type="button"
                        onClick={() =>
                          setCaseAnswers((prev) => ({
                            ...prev,
                            [cs.id]: idx,
                          }))
                        }
                        className={`w-full text-left px-4 py-3 text-xs sm:text-sm rounded-lg border transition-colors ${
                          isSelected
                            ? choice.isVirtuous
                              ? 'bg-emerald-50 border-emerald-600 text-emerald-950 font-medium'
                              : 'bg-rose-50 border-rose-600 text-rose-950 font-medium'
                            : 'bg-white border-slate-200 text-slate-700 hover:border-slate-400'
                        }`}
                      >
                        {choice.label}
                      </button>
                    );
                  })}
                </div>

                {chosenChoice && (
                  <div
                    className={`flex items-start gap-2 text-xs leading-relaxed pt-1 ${
                      chosenChoice.isVirtuous ? 'text-emerald-800' : 'text-rose-800'
                    }`}
                  >
                    {chosenChoice.isVirtuous ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    ) : (
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    )}
                    <span>{chosenChoice.reflection}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Muhasabah / Refleksi Diri */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <p className="text-xs font-medium text-emerald-800">Muhasabah Diri</p>
            <h2 className="text-xl font-semibold text-slate-900 mt-1">
              Daftar Cek Pembiasaan Akhlak Harian
            </h2>
          </div>
          <span className="text-sm font-semibold text-emerald-800 tabular-nums">
            Terpenuhi: {muhasabahCount} / {muhasabahTotal} Kebiasaan
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {MUHASABAH_ITEMS.map((item) => {
            const checked = checkedMuhasabah.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleMuhasabah(item.id)}
                className={`text-left p-4 rounded-xl border transition-colors flex items-start gap-3 ${
                  checked
                    ? 'bg-emerald-50 border-emerald-600'
                    : 'bg-slate-50/50 border-slate-200 hover:border-slate-300'
                }`}
              >
                {checked ? (
                  <CheckSquare className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                ) : (
                  <Square className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
                )}
                <div>
                  <p className="text-xs font-medium text-slate-500">{item.indicator}</p>
                  <p className="text-sm font-medium text-slate-900 mt-0.5 leading-snug">
                    {item.statement}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="pt-2 text-sm text-slate-700">
          {muhasabahCount === 0 &&
            'Centang kebiasaan baik yang sudah rutin kamu lakukan sebagai refleksi kesiapan diri.'}
          {muhasabahCount > 0 && muhasabahCount < 4 && (
            <span>
              <strong>Catatan Refleksi:</strong> Langkah awal yang baik! Terus tingkatkan kedisiplinan ibadah dan kejujuran setiap hari.
            </span>
          )}
          {muhasabahCount >= 4 && (
            <span>
              <strong>Catatan Refleksi:</strong> Masyaallah! Pertahankan kebiasaan mulia ini dengan niat ikhlas karena Allah Swt.
            </span>
          )}
        </div>
      </section>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => onNavigate('evaluasi')}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
        >
          <span>Lanjut ke Evaluasi Akhir (12 Soal)</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
