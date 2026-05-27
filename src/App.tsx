import { useState } from 'react';
import { Code2, GraduationCap, Github } from 'lucide-react';
import HeroSection from './components/HeroSection';
import ResultDashboard from './components/ResultDashboard';

type AppState = 'idle' | 'loading' | 'result';

export default function App() {
  const [appState, setAppState] = useState<AppState>('idle');
  const [ideaText, setIdeaText] = useState('');

  const handleGenerate = (idea: string) => {
    setIdeaText(idea);
    setAppState('loading');
    setTimeout(() => {
      setAppState('result');
    }, 2000);
  };

  const handleReset = () => {
    setAppState('idle');
    setIdeaText('');
  };

  return (
    <div className="min-h-screen bg-[#0a0f1e] relative overflow-hidden">
      {/* Ambient background blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-cyan-500/5 blur-[120px]" />
        <div className="absolute top-[20%] right-[-15%] w-[500px] h-[500px] rounded-full bg-blue-600/5 blur-[100px]" />
        <div className="absolute bottom-[-10%] left-[20%] w-[700px] h-[400px] rounded-full bg-indigo-600/4 blur-[140px]" />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: `linear-gradient(rgba(148,163,184,1) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,1) 1px, transparent 1px)`,
            backgroundSize: '64px 64px',
          }}
        />
      </div>

      {/* Header */}
      <header className="relative z-10 border-b border-slate-800/60 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-md shadow-cyan-500/20">
              <Code2 size={14} className="text-white" />
            </div>
            <span className="text-white font-bold text-sm hidden sm:block">RequisitoAI</span>
            <span className="text-slate-600 text-xs hidden sm:block">·</span>
            <span className="text-slate-500 text-xs hidden sm:block">Gerador de Documentação</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-slate-800/60 border border-slate-700/60 rounded-full px-3 py-1.5">
              <GraduationCap size={13} className="text-cyan-400" />
              <span className="text-slate-400 text-xs">Para estudantes de ADS</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="relative z-10">
        {appState === 'idle' && (
          <HeroSection onGenerate={handleGenerate} isLoading={false} />
        )}

        {appState === 'loading' && (
          <div className="flex flex-col items-center justify-center min-h-[70vh] px-4">
            <LoadingState />
          </div>
        )}

        {appState === 'result' && (
          <div className="pt-10">
            <ResultDashboard onReset={handleReset} ideaText={ideaText} />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-800/50 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-12 flex items-center justify-between">
          <p className="text-slate-600 text-xs">
            RequisitoAI · Ferramenta educacional para estudantes de Análise e Desenvolvimento de Sistemas
          </p>
          <div className="flex items-center gap-1.5 text-slate-600 text-xs">
            <Github size={12} />
            <span className="hidden sm:inline">Open Source · MIT License</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

function LoadingState() {
  return (
    <div className="text-center max-w-md animate-fade-in">
      {/* Animated ring */}
      <div className="relative w-24 h-24 mx-auto mb-8">
        <div className="absolute inset-0 rounded-full border-2 border-slate-700" />
        <div className="absolute inset-0 rounded-full border-2 border-t-cyan-400 border-r-blue-500 border-b-transparent border-l-transparent animate-spin" />
        <div className="absolute inset-3 rounded-full border border-cyan-500/20 animate-pulse" />
        <div className="absolute inset-0 flex items-center justify-center">
          <Code2 size={24} className="text-cyan-400" />
        </div>
      </div>

      <h2 className="text-white font-bold text-xl mb-2">IA analisando engenharia do sistema...</h2>
      <p className="text-slate-400 text-sm leading-relaxed mb-8">
        Identificando requisitos, mapeando casos de uso e estruturando a documentação técnica do seu sistema.
      </p>

      {/* Progress steps */}
      <div className="space-y-2.5 text-left bg-slate-800/50 border border-slate-700/50 rounded-2xl p-5">
        {[
          { label: 'Analisando contexto do domínio', delay: 0 },
          { label: 'Extraindo requisitos funcionais', delay: 300 },
          { label: 'Identificando regras de negócio', delay: 600 },
          { label: 'Mapeando atores e casos de uso', delay: 900 },
          { label: 'Gerando sugestões de interface', delay: 1200 },
        ].map((step) => (
          <LoadingStep key={step.label} label={step.label} delay={step.delay} />
        ))}
      </div>
    </div>
  );
}

function LoadingStep({ label, delay }: { label: string; delay: number }) {
  return (
    <div
      className="flex items-center gap-3 animate-fade-in"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="w-4 h-4 rounded-full border border-cyan-500/40 bg-cyan-500/10 flex items-center justify-center shrink-0">
        <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
      </div>
      <span className="text-slate-400 text-sm">{label}</span>
    </div>
  );
}
