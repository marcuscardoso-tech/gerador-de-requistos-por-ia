import { useState } from 'react';
import { Sparkles, Lightbulb, Info, Loader2, ChevronRight, Code2, BookOpen, Layers } from 'lucide-react';

interface HeroSectionProps {
  onGenerate: (idea: string) => void;
  isLoading: boolean;
}

const exampleIdeas = [
  'Sistema para barbearia controlar agendamentos',
  'App de delivery para restaurante local',
  'Plataforma de cursos online para escola',
  'Sistema de controle de estoque para farmácia',
];

const tooltipItems = [
  {
    icon: <Lightbulb size={14} />,
    title: 'Seja específico',
    desc: 'Mencione o tipo de negócio e o problema central que o sistema resolve.',
  },
  {
    icon: <Code2 size={14} />,
    title: 'Contexto ajuda',
    desc: 'Inclua o público-alvo e as principais ações esperadas no sistema.',
  },
  {
    icon: <BookOpen size={14} />,
    title: 'Uma ideia por vez',
    desc: 'Descreva um único sistema para obter uma documentação mais precisa.',
  },
  {
    icon: <Layers size={14} />,
    title: 'Resultado',
    desc: 'Você receberá RFs, RNFs, regras, atores, casos de uso e telas.',
  },
];

export default function HeroSection({ onGenerate, isLoading }: HeroSectionProps) {
  const [idea, setIdea] = useState('');
  const [showTooltip, setShowTooltip] = useState(false);

  const handleSubmit = () => {
    if (idea.trim().length < 10 || isLoading) return;
    onGenerate(idea.trim());
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      handleSubmit();
    }
  };

  const charCount = idea.length;
  const isValid = idea.trim().length >= 10;

  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
      {/* Badge */}
      <div className="flex justify-center mb-6">
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-full px-5 py-2">
          <Sparkles size={14} className="text-cyan-400" />
          <span className="text-cyan-400 text-sm font-medium">Powered by IA · Para estudantes de ADS</span>
        </div>
      </div>

      {/* Title */}
      <div className="text-center mb-8 sm:mb-12">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-4">
          <span className="text-white">Gerador de</span>
          <br />
          <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-300 bg-clip-text text-transparent">
            Requisitos com IA
          </span>
        </h1>
        <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          Transforme a sua ideia em uma documentação técnica completa — requisitos funcionais, casos de uso, atores e muito mais — em segundos.
        </p>
      </div>

      {/* Main Input Card */}
      <div className="bg-slate-800/70 backdrop-blur-sm border border-slate-700/60 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-black/40">
        {/* Textarea Header */}
        <div className="flex items-center justify-between mb-3">
          <label className="text-slate-300 font-semibold text-sm flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400" />
            Descreva a sua ideia de sistema
          </label>
          <div className="relative">
            <button
              onMouseEnter={() => setShowTooltip(true)}
              onFocus={() => setShowTooltip(true)}
              onMouseLeave={() => setShowTooltip(false)}
              onBlur={() => setShowTooltip(false)}
              className="flex items-center gap-1.5 text-slate-500 hover:text-slate-300 transition-colors text-xs"
              aria-label="Dicas de uso"
            >
              <Info size={14} />
              <span className="hidden sm:inline">Como usar?</span>
            </button>
            {showTooltip && (
              <div className="absolute right-0 top-8 w-72 bg-slate-900 border border-slate-700 rounded-2xl p-4 shadow-2xl shadow-black/60 z-50 animate-fade-in">
                <p className="text-slate-300 font-semibold text-xs mb-3 uppercase tracking-wider">Dicas para melhores resultados</p>
                <div className="space-y-3">
                  {tooltipItems.map((item) => (
                    <div key={item.title} className="flex gap-2.5">
                      <div className="shrink-0 w-5 h-5 rounded-md bg-cyan-500/20 text-cyan-400 flex items-center justify-center mt-0.5">
                        {item.icon}
                      </div>
                      <div>
                        <p className="text-white text-xs font-medium">{item.title}</p>
                        <p className="text-slate-400 text-xs leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Textarea */}
        <div className="relative mb-4">
          <textarea
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ex: Preciso de um sistema para uma barbearia gerenciar agendamentos dos clientes, controlar a agenda dos barbeiros, enviar lembretes automáticos e gerar relatórios de faturamento mensal..."
            rows={5}
            maxLength={500}
            disabled={isLoading}
            className="w-full bg-slate-900/70 border border-slate-600/50 focus:border-cyan-500/60 focus:ring-2 focus:ring-cyan-500/20 text-slate-200 placeholder-slate-500 rounded-2xl px-5 py-4 text-sm sm:text-base resize-none outline-none transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed leading-relaxed"
          />
          <div className={`absolute bottom-3 right-4 text-xs ${charCount > 450 ? 'text-amber-400' : 'text-slate-600'}`}>
            {charCount}/500
          </div>
        </div>

        {/* Example ideas */}
        <div className="mb-6">
          <p className="text-slate-500 text-xs mb-2.5 font-medium">Exemplos rápidos:</p>
          <div className="flex flex-wrap gap-2">
            {exampleIdeas.map((ex) => (
              <button
                key={ex}
                onClick={() => setIdea(ex)}
                disabled={isLoading}
                className="group flex items-center gap-1.5 bg-slate-700/50 hover:bg-slate-700 border border-slate-600/50 hover:border-cyan-500/40 text-slate-400 hover:text-cyan-300 rounded-xl px-3 py-1.5 text-xs transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronRight size={10} className="group-hover:translate-x-0.5 transition-transform" />
                {ex}
              </button>
            ))}
          </div>
        </div>

        {/* CTA Button */}
        <button
          onClick={handleSubmit}
          disabled={!isValid || isLoading}
          className={`
            w-full relative overflow-hidden rounded-2xl font-bold text-base sm:text-lg py-4 px-8 transition-all duration-300
            ${isValid && !isLoading
              ? 'bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.01] active:scale-[0.99]'
              : 'bg-slate-700/50 text-slate-500 cursor-not-allowed border border-slate-600/50'
            }
          `}
        >
          {isLoading ? (
            <span className="flex items-center justify-center gap-3">
              <Loader2 size={20} className="animate-spin" />
              IA analisando engenharia do sistema...
            </span>
          ) : (
            <span className="flex items-center justify-center gap-2.5">
              <Sparkles size={20} />
              Gerar Documentação Técnica
              {isValid && (
                <span className="text-cyan-200/60 text-sm font-normal hidden sm:inline">
                  · Ctrl+Enter
                </span>
              )}
            </span>
          )}
          {isValid && !isLoading && (
            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/5 to-white/0 translate-x-[-100%] hover:translate-x-[100%] transition-transform duration-700" />
          )}
        </button>

        {!isValid && idea.length > 0 && idea.trim().length < 10 && (
          <p className="text-amber-400/80 text-xs mt-2 text-center">
            Descreva sua ideia com pelo menos 10 caracteres para continuar.
          </p>
        )}
      </div>

      {/* Features row */}
      <div className="grid grid-cols-3 gap-3 mt-8">
        {[
          { label: '6 seções', desc: 'de documentação' },
          { label: '100% pt-BR', desc: 'em português' },
          { label: 'Gratuito', desc: 'para estudantes' },
        ].map((f) => (
          <div key={f.label} className="text-center">
            <p className="text-white font-bold text-base sm:text-lg">{f.label}</p>
            <p className="text-slate-500 text-xs">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
