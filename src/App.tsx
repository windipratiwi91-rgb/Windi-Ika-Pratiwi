import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ModuleId } from './data/curriculumData';
import { HomeView } from './components/HomeView';
import { MateriView } from './components/MateriView';
import { SimulasiYaumulAkhir } from './components/SimulasiYaumulAkhir';
import { HikmahPerilakuView } from './components/HikmahPerilakuView';
import { EvaluasiView } from './components/EvaluasiView';

const NAV_ITEMS: { id: ModuleId; label: string }[] = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'materi', label: 'Materi' },
  { id: 'simulasi', label: 'Alur Yaumul Akhir' },
  { id: 'hikmah', label: 'Hikmah & Perilaku' },
  { id: 'evaluasi', label: 'Evaluasi' },
];

export default function App() {
  const [activeModule, setActiveModule] = useState<ModuleId>('beranda');
  const [visitedModules, setVisitedModules] = useState<ModuleId[]>(['beranda']);
  const [quizScore, setQuizScore] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  const handleNavigate = (module: ModuleId) => {
    setActiveModule(module);
    setVisitedModules((prev) => (prev.includes(module) ? prev : [...prev, module]));
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Three-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Wordmark */}
          <button
            type="button"
            onClick={() => handleNavigate('beranda')}
            className="font-display text-lg font-bold tracking-tight text-slate-900 hover:text-emerald-800 transition-colors whitespace-nowrap shrink-0 text-left"
          >
            Iman Kepada Hari Akhir
          </button>

          {/* Zone 2: 5 Single-Line Navigation Links */}
          <nav
            aria-label="Navigasi Modul MPI"
            className="hidden lg:flex items-center gap-6 text-sm font-medium"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeModule === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'border-emerald-700 text-emerald-800 font-semibold'
                      : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleNavigate(activeModule === 'evaluasi' ? 'materi' : 'evaluasi')}
              className="hidden sm:inline-flex px-4 py-2 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              {activeModule === 'evaluasi' ? 'Kembali ke Materi' : 'Mulai Evaluasi'}
            </button>

            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Navigasi Mobile"
            className="lg:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeModule === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-emerald-50 text-emerald-900 font-semibold'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        )}
      </header>

      {/* Main Content Stage */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {activeModule === 'beranda' && (
          <HomeView
            onNavigate={handleNavigate}
            visitedModules={visitedModules}
            quizScore={quizScore}
          />
        )}
        {activeModule === 'materi' && <MateriView onNavigate={handleNavigate} />}
        {activeModule === 'simulasi' && <SimulasiYaumulAkhir onNavigate={handleNavigate} />}
        {activeModule === 'hikmah' && <HikmahPerilakuView onNavigate={handleNavigate} />}
        {activeModule === 'evaluasi' && (
          <EvaluasiView onScoreRecorded={(score) => setQuizScore(score)} />
        )}
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            Media Pembelajaran Interaktif PAI & Budi Pekerti · SMP Kelas IX · Materi Iman Kepada Hari Akhir
          </p>
          <div className="flex flex-wrap items-center gap-4">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className="hover:text-slate-900 transition-colors whitespace-nowrap"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
