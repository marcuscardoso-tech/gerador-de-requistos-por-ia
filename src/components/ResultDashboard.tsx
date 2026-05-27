import {
  CheckSquare,
  Shield,
  BookOpen,
  Users,
  GitBranch,
  Layout,
  ChevronRight,
  Star,
  AlertCircle,
  Zap,
  RefreshCw,
} from 'lucide-react';
import { mockDocumentacao } from '../mockData';

interface ResultDashboardProps {
  onReset: () => void;
  ideaText: string;
}

const prioridadeConfig = {
  Alta: { bg: 'bg-rose-500/20', text: 'text-rose-300', border: 'border-rose-500/40' },
  Média: { bg: 'bg-amber-500/20', text: 'text-amber-300', border: 'border-amber-500/40' },
  Baixa: { bg: 'bg-emerald-500/20', text: 'text-emerald-300', border: 'border-emerald-500/40' },
};

const tipoAtorConfig = {
  Primário: { bg: 'bg-cyan-500/20', text: 'text-cyan-300', border: 'border-cyan-500/40' },
  Secundário: { bg: 'bg-slate-500/20', text: 'text-slate-300', border: 'border-slate-500/40' },
};

export default function ResultDashboard({ onReset, ideaText }: ResultDashboardProps) {
  const { requisitosFuncionais, requisitosNaoFuncionais, regrasDeNegocio, atores, casosDeUso, sugestoesDeTelas } = mockDocumentacao;

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
      {/* Result Header */}
      <div className="mb-10 animate-fade-in">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
          <div>
            <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 rounded-full px-4 py-1.5 mb-3">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-emerald-400 text-sm font-medium">Análise concluída com sucesso</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Documentação Técnica Gerada
            </h2>
            <p className="text-slate-400 mt-1 text-sm sm:text-base line-clamp-2">
              Baseado em: <span className="text-slate-300 italic">"{ideaText}"</span>
            </p>
          </div>
          <button
            onClick={onReset}
            className="group flex items-center gap-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-600 hover:border-slate-500 text-slate-300 hover:text-white px-5 py-2.5 rounded-xl font-medium transition-all duration-200 self-start sm:self-auto shrink-0"
          >
            <RefreshCw size={16} className="group-hover:rotate-180 transition-transform duration-500" />
            Reiniciar Análise
          </button>
        </div>

        {/* Stats bar */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mt-6">
          {[
            { label: 'Req. Funcionais', count: requisitosFuncionais.length, color: 'from-rose-500 to-pink-500' },
            { label: 'Req. Não Funcionais', count: requisitosNaoFuncionais.length, color: 'from-amber-500 to-orange-500' },
            { label: 'Regras de Negócio', count: regrasDeNegocio.length, color: 'from-violet-500 to-purple-500' },
            { label: 'Atores', count: atores.length, color: 'from-cyan-500 to-sky-500' },
            { label: 'Casos de Uso', count: casosDeUso.length, color: 'from-teal-500 to-emerald-500' },
            { label: 'Sugestões de Telas', count: sugestoesDeTelas.length, color: 'from-blue-500 to-indigo-500' },
          ].map((stat) => (
            <div key={stat.label} className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-3 text-center">
              <div className={`text-2xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                {stat.count}
              </div>
              <div className="text-slate-400 text-xs mt-0.5 leading-tight">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-8">
        {/* 1 - Requisitos Funcionais */}
        <section className="animate-slide-up" style={{ animationDelay: '0ms' }}>
          <SectionHeader
            icon={<CheckSquare size={20} />}
            title="Requisitos Funcionais"
            count={requisitosFuncionais.length}
            gradient="from-rose-500 to-pink-500"
            description="O que o sistema DEVE fazer — funcionalidades e comportamentos esperados."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            {requisitosFuncionais.map((req) => {
              const p = prioridadeConfig[req.prioridade];
              return (
                <div
                  key={req.id}
                  className="group bg-slate-800/60 hover:bg-slate-800/90 border border-slate-700/50 hover:border-rose-500/30 rounded-2xl p-5 transition-all duration-300 hover:shadow-lg hover:shadow-rose-500/5"
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono text-slate-500 bg-slate-700/50 rounded px-1.5 py-0.5">{req.id}</span>
                      <h4 className="text-white font-semibold text-sm">{req.titulo}</h4>
                    </div>
                    <span className={`shrink-0 text-xs font-medium px-2.5 py-1 rounded-full border ${p.bg} ${p.text} ${p.border}`}>
                      {req.prioridade}
                    </span>
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed">{req.descricao}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 2 - Requisitos Não Funcionais */}
        <section className="animate-slide-up" style={{ animationDelay: '80ms' }}>
          <SectionHeader
            icon={<Shield size={20} />}
            title="Requisitos Não Funcionais"
            count={requisitosNaoFuncionais.length}
            gradient="from-amber-500 to-orange-500"
            description="Qualidades do sistema — desempenho, segurança, usabilidade e conformidade."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
            {requisitosNaoFuncionais.map((rnf) => (
              <div
                key={rnf.id}
                className="group bg-slate-800/60 hover:bg-slate-800/90 border border-slate-700/50 hover:border-amber-500/30 rounded-2xl p-5 transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/5"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-mono text-slate-500 bg-slate-700/50 rounded px-1.5 py-0.5">{rnf.id}</span>
                  <span className="text-amber-400 font-semibold text-sm">{rnf.categoria}</span>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">{rnf.descricao}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 3 - Regras de Negócio */}
        <section className="animate-slide-up" style={{ animationDelay: '160ms' }}>
          <SectionHeader
            icon={<BookOpen size={20} />}
            title="Regras de Negócio"
            count={regrasDeNegocio.length}
            gradient="from-violet-500 to-purple-500"
            description="Políticas e restrições do domínio que o sistema deve respeitar obrigatoriamente."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            {regrasDeNegocio.map((rn) => (
              <div
                key={rn.id}
                className="group bg-slate-800/60 hover:bg-slate-800/90 border border-slate-700/50 hover:border-violet-500/30 rounded-2xl p-5 transition-all duration-300 hover:shadow-lg hover:shadow-violet-500/5"
              >
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 shrink-0">
                    <AlertCircle size={16} className="text-violet-400" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="text-xs font-mono text-slate-500 bg-slate-700/50 rounded px-1.5 py-0.5">{rn.id}</span>
                      <h4 className="text-white font-semibold text-sm">{rn.titulo}</h4>
                    </div>
                    <p className="text-slate-400 text-sm leading-relaxed">{rn.descricao}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4 - Atores */}
        <section className="animate-slide-up" style={{ animationDelay: '240ms' }}>
          <SectionHeader
            icon={<Users size={20} />}
            title="Atores"
            count={atores.length}
            gradient="from-cyan-500 to-sky-500"
            description="Entidades humanas ou externas que interagem com o sistema direta ou indiretamente."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
            {atores.map((ator) => {
              const t = tipoAtorConfig[ator.tipo];
              const initials = ator.nome.split(' ').map(w => w[0]).slice(0, 2).join('');
              return (
                <div
                  key={ator.nome}
                  className="group bg-slate-800/60 hover:bg-slate-800/90 border border-slate-700/50 hover:border-cyan-500/30 rounded-2xl p-5 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/5"
                >
                  <div className="flex items-start gap-4">
                    <div className="shrink-0 w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-500 to-sky-600 flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-cyan-500/20">
                      {initials}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <h4 className="text-white font-semibold text-sm">{ator.nome}</h4>
                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full border ${t.bg} ${t.text} ${t.border}`}>
                          {ator.tipo}
                        </span>
                      </div>
                      <p className="text-slate-400 text-sm leading-relaxed">{ator.descricao}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 5 - Casos de Uso */}
        <section className="animate-slide-up" style={{ animationDelay: '320ms' }}>
          <SectionHeader
            icon={<GitBranch size={20} />}
            title="Casos de Uso"
            count={casosDeUso.length}
            gradient="from-teal-500 to-emerald-500"
            description="Sequências de interação entre atores e o sistema para atingir um objetivo específico."
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
            {casosDeUso.map((uc) => (
              <div
                key={uc.id}
                className="group bg-slate-800/60 hover:bg-slate-800/90 border border-slate-700/50 hover:border-teal-500/30 rounded-2xl p-5 transition-all duration-300 hover:shadow-lg hover:shadow-teal-500/5"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-mono text-slate-500 bg-slate-700/50 rounded px-1.5 py-0.5">{uc.id}</span>
                  <h4 className="text-white font-semibold">{uc.nome}</h4>
                  <span className="ml-auto shrink-0 text-xs text-teal-400 bg-teal-500/10 border border-teal-500/30 rounded-full px-2.5 py-0.5">
                    {uc.ator}
                  </span>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">{uc.descricao}</p>
                <div className="space-y-2">
                  <div className="flex gap-2 text-xs">
                    <span className="shrink-0 text-emerald-400 font-semibold">Pré-condição:</span>
                    <span className="text-slate-400">{uc.preCondicao}</span>
                  </div>
                  <div className="flex gap-2 text-xs">
                    <span className="shrink-0 text-sky-400 font-semibold">Pós-condição:</span>
                    <span className="text-slate-400">{uc.posCondicao}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 6 - Sugestão de Telas */}
        <section className="animate-slide-up" style={{ animationDelay: '400ms' }}>
          <SectionHeader
            icon={<Layout size={20} />}
            title="Sugestão de Telas"
            count={sugestoesDeTelas.length}
            gradient="from-blue-500 to-indigo-500"
            description="Proposta de interfaces principais do sistema com seus componentes essenciais."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 mt-4">
            {sugestoesDeTelas.map((tela, idx) => (
              <div
                key={tela.nome}
                className="group bg-slate-800/60 hover:bg-slate-800/90 border border-slate-700/50 hover:border-blue-500/30 rounded-2xl p-5 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/5"
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className="shrink-0 w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-xs shadow-md">
                    T{idx + 1}
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-sm leading-tight">{tela.nome}</h4>
                    <p className="text-slate-400 text-xs mt-1 leading-relaxed">{tela.descricao}</p>
                  </div>
                </div>
                <div className="space-y-1.5 mt-4 border-t border-slate-700/50 pt-4">
                  <p className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-2">Componentes</p>
                  {tela.componentes.map((comp, ci) => (
                    <div key={ci} className="flex items-start gap-2">
                      <ChevronRight size={12} className="text-blue-400 shrink-0 mt-0.5" />
                      <span className="text-slate-400 text-xs leading-relaxed">{comp}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Footer note */}
        <div className="flex items-center gap-3 bg-slate-800/40 border border-slate-700/40 rounded-2xl p-4 mt-6">
          <Star size={16} className="text-amber-400 shrink-0" />
          <p className="text-slate-400 text-sm">
            <span className="text-slate-300 font-medium">Dica para estudantes ADS:</span>{' '}
            Utilize esta documentação como ponto de partida. Refine cada requisito com seu professor e adapte os casos de uso às regras específicas do seu projeto acadêmico.
          </p>
        </div>
      </div>
    </div>
  );
}

interface SectionHeaderProps {
  icon: React.ReactNode;
  title: string;
  count: number;
  gradient: string;
  description: string;
}

function SectionHeader({ icon, title, count, gradient, description }: SectionHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-3">
      <div className={`flex items-center gap-3 shrink-0`}>
        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center text-white shadow-lg`}>
          {icon}
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-white font-bold text-lg leading-tight">{title}</h3>
            <span className={`text-xs font-bold bg-gradient-to-r ${gradient} bg-clip-text text-transparent bg-slate-700/50 border border-slate-600/50 rounded-full px-2 py-0.5`}>
              {count}
            </span>
          </div>
        </div>
      </div>
      <div className="sm:border-l sm:border-slate-700 sm:pl-4">
        <p className="text-slate-500 text-sm">{description}</p>
      </div>
    </div>
  );
}
