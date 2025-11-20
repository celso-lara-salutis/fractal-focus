import React from 'react';
import { ConceptCard } from './types';

interface ConceptsProps {
  onAskTutor: (question: string) => void;
}

const conceptsData: ConceptCard[] = [
  {
    id: 'org-fractal',
    title: 'Fractal Organizacional',
    description: 'A organização inteira age a partir de uma regra simples que se repete em todos os níveis, do estagiário ao CEO. A regra é a pergunta: "Que mudança concreta isso vai gerar quando estiver pronto?". Fractal não é desenho, é disciplina mental.',
    promptSuggestions: ['Vamos jogar o Jogo do Fractal Organizacional', 'Avalie se minha tarefa tem mudança concreta', 'Como o líder aplica o Fractal?'],
    reflectionQuestions: [
      'Qual a regra simples por trás deste fractal?',
      'Que mudança concreta resulta deste conhecimento?'
    ]
  },
  {
    id: 'personal-fractal',
    title: 'Pessoal Fractal',
    description: 'Aplicação do conceito em metas pessoais. A "bússola" interna que alinha suas micro-decisões diárias com seu propósito maior. Se o hábito de hoje não gera a mudança concreta que você busca no futuro, o fractal está quebrado.',
    promptSuggestions: ['Como aplico o Foco Fractal na minha rotina?', 'Analise meu objetivo pessoal pelo método fractal'],
    reflectionQuestions: [
      'Qual a regra simples por trás deste fractal?',
      'Que mudança concreta resulta deste conhecimento?'
    ]
  },
  {
    id: 'mandelbrot',
    title: 'Conjunto de Mandelbrot',
    description: 'O ícone visual do caos ordenado. Definido por Z = Z² + C. A complexidade infinita surge de uma iteração simples. No Foco Fractal, isso nos ensina que repetições consistentes de uma regra simples geram resultados de impacto infinito.',
    promptSuggestions: ['O que muda em cada iteração do Mandelbrot?', 'Qual a regra simples do conjunto de Mandelbrot?'],
    reflectionQuestions: [
      'Qual a regra simples por trás deste fractal?',
      'Que mudança concreta resulta deste conhecimento?'
    ]
  },
  {
    id: 'intro',
    title: 'O que são Fractais?',
    description: 'Estruturas onde o todo é semelhante às partes (auto-similaridade). Na vida, significa que a qualidade de uma pequena reunião reflete a qualidade de toda a empresa. Se a parte está doente, o todo adoece.',
    promptSuggestions: ['Como a auto-similaridade se aplica à gestão?', 'Explique o conceito básico de fractal'],
    reflectionQuestions: [
      'Qual a regra simples por trás deste fractal?',
      'Que mudança concreta resulta deste conhecimento?'
    ]
  },
  {
    id: 'nature',
    title: 'Natureza e Eficiência',
    description: 'A natureza usa fractais (árvores, pulmões, rios) para maximizar eficiência e distribuição de recursos. O Foco Fractal busca essa mesma eficiência organizacional: máximo impacto com o fluxo natural de processos.',
    promptSuggestions: ['O que a natureza ensina sobre eficiência fractal?', 'Exemplos de fractais biológicos'],
    reflectionQuestions: [
      'Qual a regra simples por trás deste fractal?',
      'Que mudança concreta resulta deste conhecimento?'
    ]
  }
];

const Concepts: React.FC<ConceptsProps> = ({ onAskTutor }) => {
  return (
    <div className="p-6 max-w-6xl mx-auto overflow-y-auto h-full custom-scrollbar">
      <header className="mb-10 text-center mt-4">
        <h1 className="text-5xl font-bold text-white mb-2 tracking-tight">
          Foco Fractal
        </h1>
        <p className="text-cyan-400 text-lg font-medium uppercase tracking-widest mb-6">
          propague o impacto do seu propósito, um nível de cada vez
        </p>
        <p className="text-slate-400 max-w-2xl mx-auto italic border-l-4 border-cyan-500 pl-4 py-2 bg-slate-800/50 rounded-r-lg">
          "O mesmo princípio que aparece no diretor, aparece no gestor, aparece no estagiário. Muda o tamanho da responsabilidade, não muda o princípio."
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Fractal Organizacional - Destaque */}
        <div className="col-span-1 md:col-span-2 bg-gradient-to-r from-slate-800 to-slate-900 rounded-2xl border border-cyan-500/40 overflow-hidden hover:border-cyan-400 transition-all shadow-lg shadow-cyan-900/10 group">
            <div className="p-8 flex flex-col md:flex-row gap-8 items-start">
                <div className="flex-1">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-8 h-8 rounded-full bg-cyan-500 flex items-center justify-center text-slate-900 font-bold">1</div>
                        <h3 className="text-2xl font-bold text-white tracking-tight">{conceptsData[0].title}</h3>
                    </div>
                    <p className="text-slate-300 leading-relaxed mb-6 text-lg">
                        {conceptsData[0].description}
                    </p>
                    
                    {/* Seção Reflexão Obrigatória */}
                    <div className="bg-slate-900/60 p-4 rounded-xl border-l-4 border-purple-500 mb-6">
                        <h4 className="text-purple-400 font-bold text-xs uppercase mb-2 tracking-wider">Reflexão do Foco Fractal</h4>
                        <ul className="space-y-2">
                            {conceptsData[0].reflectionQuestions.map((q, i) => (
                                <li key={i} className="text-slate-200 text-sm flex items-start gap-2">
                                    <span className="text-purple-500">➤</span> {q}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="space-y-3">
                        <p className="text-xs uppercase tracking-wider text-slate-500 font-semibold">Ações no Tutor AI:</p>
                        <div className="flex flex-wrap gap-2">
                        {conceptsData[0].promptSuggestions.map((prompt, idx) => (
                            <button
                            key={idx}
                            onClick={() => onAskTutor(prompt)}
                            className="text-sm bg-cyan-900/30 hover:bg-cyan-600 border border-cyan-700/50 text-cyan-100 hover:text-white px-4 py-2 rounded-lg transition-colors text-left"
                            >
                            {prompt}
                            </button>
                        ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>

        {/* Other Cards */}
        {conceptsData.slice(1).map((concept) => (
          <div key={concept.id} className="bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden hover:border-purple-500/50 transition-all shadow-lg hover:shadow-purple-900/20 flex flex-col">
            <div className="p-6 flex-1">
              <h3 className="text-xl font-bold text-white mb-3">{concept.title}</h3>
              <p className="text-slate-300 leading-relaxed mb-6 text-sm">
                {concept.description}
              </p>
              
              <div className="bg-slate-900/50 p-3 rounded-lg border-l-2 border-purple-500 mb-4">
                 <ul className="space-y-1">
                    {concept.reflectionQuestions.map((q, i) => (
                        <li key={i} className="text-slate-300 text-xs italic">
                            "{q}"
                        </li>
                    ))}
                 </ul>
              </div>
            </div>
            <div className="bg-slate-900/30 p-4 border-t border-slate-700">
                <div className="flex flex-wrap gap-2">
                  {concept.promptSuggestions.map((prompt, idx) => (
                    <button
                      key={idx}
                      onClick={() => onAskTutor(prompt)}
                      className="text-xs bg-slate-700 hover:bg-purple-600 text-slate-200 hover:text-white px-3 py-2 rounded-lg transition-colors text-left"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Concepts;