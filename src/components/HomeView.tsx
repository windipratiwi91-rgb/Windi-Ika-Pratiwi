import { ArrowRight, BookOpen, CheckCircle2, Compass, GitBranch, ClipboardCheck } from 'lucide-react';
import { LEARNING_OBJECTIVES, ModuleId } from '../data/curriculumData';
import { ResilientImage } from './ResilientImage';

interface HomeViewProps {
  onNavigate: (module: ModuleId) => void;
  visitedModules: ModuleId[];
  quizScore: number | null;
}

const CONCEPT_MAP_NODES: {
  id: ModuleId;
  step: string;
  title: string;
  subtitle: string;
  topics: string;
  icon: typeof BookOpen;
}[] = [
  {
    id: 'materi',
    step: '01',
    title: 'Makna, Dalil & Macam Kiamat',
    subtitle: 'Landasan Akidah & Ayat Al-Qur’an',
    topics: 'Pengertian · Q.S. Al-Hajj: 7 · Q.S. Al-Qari’ah · Kiamat Sugra & Kubra · Tanda Kiamat',
    icon: BookOpen,
  },
  {
    id: 'simulasi',
    step: '02',
    title: 'Simulasi Alur Yaumul Akhir',
    subtitle: 'Visualisasi 7 Tahapan & Timbangan Amal',
    topics: 'Alam Barzakh · Ba’ats · Mahsyar · Hisab & Mizan · Ash-Shirath · Surga & Neraka',
    icon: GitBranch,
  },
  {
    id: 'hikmah',
    step: '03',
    title: 'Hikmah & Perilaku Mulia',
    subtitle: 'Studi Kasus Remaja SMP & Muhasabah',
    topics: '6 Hikmah Utama · 4 Dilema Moral Siswa · Daftar Cek Refleksi Harian',
    icon: Compass,
  },
  {
    id: 'evaluasi',
    step: '04',
    title: 'Evaluasi Kompetensi & Rapor',
    subtitle: 'Uji Pemahaman 12 Soal HOTS',
    topics: '12 Soal Pilihan Ganda · Pembahasan Lengkap · Skor Otomatis & Cetak Rapor',
    icon: ClipboardCheck,
  },
];

export function HomeView({ onNavigate, visitedModules, quizScore }: HomeViewProps) {
  return (
    <div className="space-y-12">
      {/* Hero Split Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between bg-white border border-slate-200 rounded-xl p-8">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-emerald-800">
              <span>Pendidikan Agama Islam & Budi Pekerti</span>
              <span aria-hidden="true">·</span>
              <span>SMP Kelas IX</span>
              <span aria-hidden="true">·</span>
              <span>Rukun Iman Ke-5</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-tight text-slate-900 leading-[1.15]">
              Iman Kepada Hari Kiamat: Meyakini Kehidupan Akhirat yang Kekal
            </h1>

            <p className="text-base text-slate-600 leading-relaxed max-w-xl">
              Media Pembelajaran Interaktif (MPI) lengkap untuk memahami makna iman kepada hari akhir, menelaah dalil Al-Qur’an, mengeksplorasi simulasi 7 tahapan Yaumul Akhir, serta membiasakan perilaku jujur dan mawas diri dalam keseharian pelajar muslim.
            </p>
          </div>

          <div className="pt-8 mt-8 border-t border-slate-200 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('materi')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
            >
              <span>Mulai Pelajari Materi</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('simulasi')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-700"
            >
              <span>Buka Simulasi Yaumul Akhir</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 relative rounded-xl overflow-hidden border border-slate-200 bg-slate-900 min-h-[280px]">
          <ResilientImage
            src="/src/assets/images/hero_islamic_cosmos_1795916711903.jpg"
            alt="Ilustrasi halaman masjid bernuansa arsitektur Islam menghadap langit fajar berbintang"
            className="w-full h-full object-cover lg:h-full"
            fallbackTitle="Iman Kepada Hari Akhir — SMP Kelas IX"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent flex flex-col justify-end p-6 sm:p-8">
            <p className="font-arabic text-xl sm:text-2xl text-amber-200 text-right mb-2">
              وَأَنَّ السَّاعَةَ آتِيَةٌ لَا رَيْبَ فِيهَا
            </p>
            <p className="text-sm text-slate-100 leading-relaxed max-w-lg">
              “Dan sungguh, (hari) Kiamat itu pasti datang, tidak ada keraguan padanya...” — Q.S. Al-Hajj [22]: 7
            </p>
          </div>
        </div>
      </section>

      {/* 4-Column Curriculum Summary Strip Below Hero */}
      <section aria-label="Ringkasan Kurikulum" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500">Cakupan Materi</p>
          <p className="mt-1 text-2xl font-semibold text-slate-900 tabular-nums">4 Sub-Bab</p>
          <p className="mt-1 text-xs text-slate-600">Makna, Dalil, Macam & Tanda</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500">Simulasi Interaktif</p>
          <p className="mt-1 text-2xl font-semibold text-slate-900 tabular-nums">7 Tahapan</p>
          <p className="mt-1 text-xs text-slate-600">Barzakh hingga Yaumul Jaza’</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500">Studi Kasus & Refleksi</p>
          <p className="mt-1 text-2xl font-semibold text-slate-900 tabular-nums">4 Kasus</p>
          <p className="mt-1 text-xs text-slate-600">Dilema moral pelajar SMP</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500">Evaluasi Akhir</p>
          <p className="mt-1 text-2xl font-semibold text-slate-900 tabular-nums">
            {quizScore !== null ? `${quizScore} / 100` : '12 Soal'}
          </p>
          <p className="mt-1 text-xs text-slate-600">
            {quizScore !== null ? 'Skor evaluasi terakhir kamu' : 'Pilihan ganda & pembahasan'}
          </p>
        </div>
      </section>

      {/* Peta Konsep Interaktif */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <p className="text-xs font-medium text-emerald-800">Alur Pembelajaran Terstruktur</p>
            <h2 className="text-2xl font-semibold text-slate-900 mt-1">
              Peta Konsep Interaktif
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md">
            Pilih salah satu modul di bawah ini untuk langsung mempelajari materi, mencoba simulasi, atau mengerjakan evaluasi.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {CONCEPT_MAP_NODES.map((node) => {
            const Icon = node.icon;
            const isVisited = visitedModules.includes(node.id);
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => onNavigate(node.id)}
                className="group text-left bg-white border border-slate-200 hover:border-emerald-600 rounded-xl p-6 transition-colors flex flex-col justify-between focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-slate-100 text-emerald-800 font-mono text-sm font-medium tabular-nums">
                        {node.step}
                      </span>
                      <span className="text-xs font-medium text-slate-500">{node.subtitle}</span>
                    </div>
                    {isVisited ? (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 whitespace-nowrap shrink-0">
                        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                        <span>Dibuka</span>
                      </span>
                    ) : (
                      <Icon className="w-5 h-5 text-slate-400 group-hover:text-emerald-700 transition-colors shrink-0" aria-hidden="true" />
                    )}
                  </div>

                  <h3 className="text-lg font-semibold text-slate-900 group-hover:text-emerald-800 transition-colors">
                    {node.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {node.topics}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-sm font-medium text-emerald-800">
                  <span>Buka Modul</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Tujuan Pembelajaran */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
        <div className="border-b border-slate-200 pb-4">
          <p className="text-xs font-medium text-emerald-800">Capaian & Indikator Kompetensi</p>
          <h2 className="text-2xl font-semibold text-slate-900 mt-1">
            Tujuan Pembelajaran Kelas IX
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {LEARNING_OBJECTIVES.map((item) => (
            <div key={item.code} className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-mono font-medium text-emerald-800">
                <span>{item.code}</span>
                <span aria-hidden="true">·</span>
                <span className="font-sans text-slate-500">Kompetensi Inti</span>
              </div>
              <h3 className="text-base font-semibold text-slate-900">{item.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
