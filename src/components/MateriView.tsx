import { useState } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle, RotateCcw, Volume2 } from 'lucide-react';
import {
  DALIL_LIST,
  KIAMAT_CLASSIFIER_ITEMS,
  SIGNS_LIST,
  ModuleId,
} from '../data/curriculumData';

type MateriTab = 'pengertian' | 'dalil' | 'macam' | 'tanda';

interface MateriViewProps {
  onNavigate: (module: ModuleId) => void;
}

export function MateriView({ onNavigate }: MateriViewProps) {
  const [activeTab, setActiveTab] = useState<MateriTab>('pengertian');
  const [selectedDalilId, setSelectedDalilId] = useState<string>(DALIL_LIST[0].id);
  const [showVocab, setShowVocab] = useState<boolean>(true);
  const [speechNotice, setSpeechNotice] = useState<string | null>(null);

  // Interactive classifier state for Kiamat Sugra vs Kubra
  const [classifierAnswers, setClassifierAnswers] = useState<Record<string, 'sugra' | 'kubra'>>({});
  const [signFilter, setSignFilter] = useState<'all' | 'sughra' | 'kubra'>('all');

  const selectedDalil = DALIL_LIST.find((d) => d.id === selectedDalilId) || DALIL_LIST[0];

  const handleSpeakTranslation = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setSpeechNotice('Fitur pembacaan suara tidak didukung pada peramban ini.');
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'id-ID';
    utterance.rate = 0.95;
    utterance.onend = () => setSpeechNotice(null);
    setSpeechNotice('Sedang membacakan terjemahan ayat...');
    window.speechSynthesis.speak(utterance);
  };

  const classifierCorrectCount = KIAMAT_CLASSIFIER_ITEMS.filter(
    (item) => classifierAnswers[item.id] === item.category
  ).length;
  const classifierAnsweredCount = Object.keys(classifierAnswers).length;

  const filteredSigns =
    signFilter === 'all' ? SIGNS_LIST : SIGNS_LIST.filter((item) => item.type === signFilter);

  return (
    <div className="space-y-8">
      {/* Header & Sub-topic Segmented Tabs */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-medium text-emerald-800">
              <span>Modul 01</span>
              <span aria-hidden="true">·</span>
              <span>Pendalaman Materi Kurikulum SMP Kelas IX</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-semibold text-slate-900">
              Memahami Iman Kepada Hari Kiamat
            </h1>
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
              Pelajari makna akidah, dalil Al-Qur’an beserta kosakata kunci, perbedaan kiamat sugra dan kubra, serta tanda-tanda datangnya hari akhir.
            </p>
          </div>
        </div>

        {/* Interactive Segmented Control */}
        <div
          role="tablist"
          aria-label="Sub-topik Materi"
          className="flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-100 rounded-lg w-fit"
        >
          {(
            [
              { id: 'pengertian', label: '01. Pengertian & Kedudukan' },
              { id: 'dalil', label: '02. Dalil Naqli & Aqli' },
              { id: 'macam', label: '03. Kiamat Sugra & Kubra' },
              { id: 'tanda', label: '04. Tanda-Tanda Kiamat' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              role="tab"
              type="button"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                activeTab === tab.id
                  ? 'bg-white text-emerald-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab 1: Pengertian & Kedudukan */}
      {activeTab === 'pengertian' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5">
              <h2 className="text-xl font-semibold text-slate-900">
                Pengertian Secara Bahasa dan Istilah
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
                <p>
                  Secara bahasa (etimologi), kata <strong className="text-slate-900">Iman</strong> berarti percaya atau yakin, sedangkan <strong className="text-slate-900">Hari Kiamat (Yaumul Qiyamah)</strong> berarti hari kebangkitan atau hari berakhirnya seluruh kehidupan di alam semesta.
                </p>
                <p>
                  Secara istilah (terminologi), <strong className="text-slate-900">Iman kepada Hari Akhir</strong> adalah meyakini dengan sepenuh hati, diucapkan dengan lisan, dan dibuktikan dengan amal perbuatan bahwa seluruh alam semesta beserta isinya suatu saat akan mengalami kehancuran total, lalu manusia dibangkitkan kembali untuk mempertanggungjawabkan seluruh amalnya di hadapan Allah Swt. menuju kehidupan akhirat yang kekal.
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <p className="text-xs font-medium text-emerald-800">Kedudukan dalam Akidah</p>
                  <p className="mt-1 text-base font-semibold text-slate-900">Rukun Iman Kelima</p>
                  <p className="mt-1 text-sm text-slate-600">
                    Tidak sah keimanan seorang muslim apabila mengingkari adanya hari kebangkitan dan pembalasan amal.
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-amber-800">Kerahasiaan Waktu Terjadi</p>
                  <p className="mt-1 text-base font-semibold text-slate-900">Hanya Allah yang Tahu</p>
                  <p className="mt-1 text-sm text-slate-600">
                    Sesuai Q.S. Al-A’raf: 187, tidak ada malaikat atau nabi yang diberi tahu tanggal pasti terjadinya Kiamat Kubra.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5">
              <h2 className="text-xl font-semibold text-slate-900">
                Nama-Nama Lain Hari Akhir dalam Al-Qur’an
              </h2>
              <div className="divide-y divide-slate-200">
                {[
                  { name: 'Yaumul Qiyāmah', meaning: 'Hari Kebangkitan besar / penegakan keadilan' },
                  { name: 'Yaumul Ba‘ats', meaning: 'Hari dibangkitkannya manusia dari kubur' },
                  { name: 'Yaumul Hasyr', meaning: 'Hari dikumpulkannya seluruh umat manusia' },
                  { name: 'Yaumul Hisāb', meaning: 'Hari perhitungan seluruh amal perbuatan' },
                  { name: 'Yaumul Mīzān', meaning: 'Hari penimbangan berat ringannya amal' },
                  { name: 'Yaumud Dīn / Jazā’', meaning: 'Hari pembalasan yang penuh keadilan' },
                  { name: 'As-Sā‘ah', meaning: 'Waktu yang pasti datang secara tiba-tiba' },
                ].map((item) => (
                  <div key={item.name} className="py-3 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                    <span className="text-sm font-semibold text-slate-900">{item.name}</span>
                    <span className="text-xs text-slate-600">{item.meaning}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setActiveTab('dalil')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <span>Lanjut ke Dalil Naqli & Aqli</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* Tab 2: Dalil Naqli & Aqli */}
      {activeTab === 'dalil' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Selector list */}
            <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-4 space-y-2">
              <p className="px-2 pt-1 pb-2 text-xs font-medium text-slate-500 border-b border-slate-100">
                Pilih Dalil untuk Ditelaah
              </p>
              {DALIL_LIST.map((dalil) => {
                const active = dalil.id === selectedDalil.id;
                return (
                  <button
                    key={dalil.id}
                    type="button"
                    onClick={() => {
                      setSelectedDalilId(dalil.id);
                      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
                        window.speechSynthesis.cancel();
                        setSpeechNotice(null);
                      }
                    }}
                    className={`w-full text-left px-3.5 py-3 rounded-lg transition-colors ${
                      active
                        ? 'bg-emerald-50 text-emerald-950 border border-emerald-200'
                        : 'hover:bg-slate-50 text-slate-700 border border-transparent'
                    }`}
                  >
                    <p className="text-xs font-mono font-medium text-emerald-800">{dalil.source}</p>
                    <p className="text-sm font-semibold mt-0.5">{dalil.topic}</p>
                  </button>
                );
              })}
            </div>

            {/* Active Dalil Panel */}
            <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
                <div>
                  <p className="text-xs font-mono font-medium text-emerald-800">{selectedDalil.source}</p>
                  <h2 className="text-xl font-semibold text-slate-900 mt-1">{selectedDalil.topic}</h2>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowVocab((prev) => !prev)}
                    className="px-3.5 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    {showVocab ? 'Sembunyikan Mufradat' : 'Tampilkan Mufradat'}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSpeakTranslation(selectedDalil.translation)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-emerald-900 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Dengarkan Arti</span>
                  </button>
                </div>
              </div>

              {speechNotice && (
                <p className="text-xs font-medium text-emerald-800">{speechNotice}</p>
              )}

              {/* Arabic Text Block */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-4">
                <p className="font-arabic text-2xl sm:text-3xl text-slate-900 text-right leading-[2.25]">
                  {selectedDalil.arabic}
                </p>
                <p className="text-sm italic text-slate-600">{selectedDalil.transliteration}</p>
              </div>

              {/* Translation */}
              <div className="space-y-1.5">
                <p className="text-xs font-medium text-slate-500">Terjemahan</p>
                <p className="text-base font-medium text-slate-900 leading-relaxed">
                  “{selectedDalil.translation}”
                </p>
              </div>

              {/* Key Vocabulary */}
              {showVocab && (
                <div className="space-y-3 pt-2">
                  <p className="text-xs font-medium text-slate-500">Kosakata Kunci (Mufradat)</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedDalil.keyVocab.map((vocab) => (
                      <div
                        key={vocab.latin}
                        className="flex items-center justify-between gap-4 bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5"
                      >
                        <div>
                          <p className="text-xs font-medium text-slate-900">{vocab.latin}</p>
                          <p className="text-xs text-slate-600">{vocab.meaning}</p>
                        </div>
                        <p className="font-arabic text-xl text-emerald-900 shrink-0">{vocab.arabic}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tafsir / Explanation */}
              <div className="pt-4 border-t border-slate-200 space-y-1.5">
                <p className="text-xs font-medium text-emerald-800">Inti Kandungan Ayat</p>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  {selectedDalil.explanation}
                </p>
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setActiveTab('macam')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <span>Lanjut ke Kiamat Sugra & Kubra</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* Tab 3: Macam Kiamat + Interactive Classifier */}
      {activeTab === 'macam' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7 space-y-3">
              <p className="text-xs font-mono font-medium text-amber-800">Jenis Pertama</p>
              <h2 className="text-xl font-semibold text-slate-900">Kiamat Sugra (Kiamat Kecil)</h2>
              <p className="text-sm text-slate-700 leading-relaxed">
                Berakhirnya kehidupan sebagian makhluk atau rusaknya sebagian wilayah alam, sementara kehidupan di bagian dunia lain masih terus berlangsung.
              </p>
              <div className="pt-3 border-t border-slate-100 text-sm text-slate-600 space-y-1">
                <p><strong className="text-slate-900">Contoh:</strong> Kematian individu, gempa bumi, tsunami, banjir bandang, tanah longsor, dan wabah penyakit.</p>
                <p><strong className="text-slate-900">Pelajaran:</strong> Kiamat Sugra menjadi pengingat terdekat bahwa ajal manusia bisa datang sewaktu-waktu.</p>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7 space-y-3">
              <p className="text-xs font-mono font-medium text-emerald-800">Jenis Kedua</p>
              <h2 className="text-xl font-semibold text-slate-900">Kiamat Kubra (Kiamat Besar)</h2>
              <p className="text-sm text-slate-700 leading-relaxed">
                Hancurnya seluruh alam semesta (bumi, planet, matahari, bintang, dan seluruh kehidupan) secara serentak yang diawali tiupan sangkakala pertama Malaikat Israfil.
              </p>
              <div className="pt-3 border-t border-slate-100 text-sm text-slate-600 space-y-1">
                <p><strong className="text-slate-900">Contoh:</strong> Gunung berhamburan bagaikan kapas (Q.S. Al-Qari’ah: 5), laut meluap, langit terbelah, dan seluruh makhluk wafat.</p>
                <p><strong className="text-slate-900">Pelajaran:</strong> Dunia bersifat fana dan akan digantikan alam akhirat yang kekal selamanya.</p>
              </div>
            </div>
          </div>

          {/* Interactive Classifier Activity */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <p className="text-xs font-medium text-emerald-800">Aktivitas Klasifikasi Interaktif</p>
                <h3 className="text-lg font-semibold text-slate-900 mt-1">
                  Latihan Membedakan Kiamat Sugra & Kiamat Kubra
                </h3>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-slate-700 tabular-nums">
                  Benar: {classifierCorrectCount} / {KIAMAT_CLASSIFIER_ITEMS.length}
                </span>
                {classifierAnsweredCount > 0 && (
                  <button
                    type="button"
                    onClick={() => setClassifierAnswers({})}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Ulangi</span>
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {KIAMAT_CLASSIFIER_ITEMS.map((item) => {
                const chosen = classifierAnswers[item.id];
                const isCorrect = chosen === item.category;

                return (
                  <div
                    key={item.id}
                    className="border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4 bg-slate-50/60"
                  >
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{item.event}</p>
                      <p className="text-xs text-slate-600 mt-1">{item.context}</p>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setClassifierAnswers((prev) => ({ ...prev, [item.id]: 'sugra' }))
                          }
                          className={`flex-1 py-2 px-3 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                            chosen === 'sugra'
                              ? item.category === 'sugra'
                                ? 'bg-emerald-700 text-white border-emerald-700'
                                : 'bg-rose-700 text-white border-rose-700'
                              : 'bg-white text-slate-700 border-slate-300 hover:border-slate-400'
                          }`}
                        >
                          Kiamat Sugra
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setClassifierAnswers((prev) => ({ ...prev, [item.id]: 'kubra' }))
                          }
                          className={`flex-1 py-2 px-3 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                            chosen === 'kubra'
                              ? item.category === 'kubra'
                                ? 'bg-emerald-700 text-white border-emerald-700'
                                : 'bg-rose-700 text-white border-rose-700'
                              : 'bg-white text-slate-700 border-slate-300 hover:border-slate-400'
                          }`}
                        >
                          Kiamat Kubra
                        </button>
                      </div>

                      {chosen && (
                        <div
                          className={`flex items-start gap-2 text-xs leading-relaxed ${
                            isCorrect ? 'text-emerald-800' : 'text-rose-800'
                          }`}
                        >
                          {isCorrect ? (
                            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                          ) : (
                            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                          )}
                          <span>
                            <strong>{isCorrect ? 'Benar: ' : 'Kurang tepat: '}</strong>
                            {item.rationale}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setActiveTab('tanda')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <span>Lanjut ke Tanda-Tanda Kiamat</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* Tab 4: Tanda-Tanda Kiamat */}
      {activeTab === 'tanda' && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <h2 className="text-xl font-semibold text-slate-900">
                  Tanda-Tanda Mendekatnya Hari Kiamat
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Rasulullah saw. mengabarkan tanda kecil (Sughra) yang telah tampak di masyarakat serta tanda besar (Kubra) menjelang akhir zaman.
                </p>
              </div>

              <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg w-fit shrink-0">
                {(
                  [
                    { id: 'all', label: 'Semua' },
                    { id: 'sughra', label: 'Tanda Kecil' },
                    { id: 'kubra', label: 'Tanda Besar' },
                  ] as const
                ).map((filter) => (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => setSignFilter(filter.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      signFilter === filter.id
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredSigns.map((sign) => (
                <div
                  key={sign.id}
                  className="border border-slate-200 rounded-xl p-5 space-y-2 bg-slate-50/50"
                >
                  <div className="flex items-center gap-2 text-xs font-medium">
                    <span
                      className={
                        sign.type === 'sughra' ? 'text-amber-800' : 'text-emerald-800'
                      }
                    >
                      {sign.type === 'sughra' ? 'Tanda Kecil (Sughra)' : 'Tanda Besar (Kubra)'}
                    </span>
                    <span aria-hidden="true" className="text-slate-400">·</span>
                    <span className="text-slate-500 font-mono">{sign.reference}</span>
                  </div>
                  <h3 className="text-base font-semibold text-slate-900">{sign.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{sign.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => onNavigate('simulasi')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <span>Lanjut ke Simulasi Alur Yaumul Akhir</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
