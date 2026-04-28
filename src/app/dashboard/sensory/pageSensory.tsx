/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';
import { useState } from 'react';
import { CheckCircle2, Lightbulb, ChevronUp, Link, ArrowRight } from 'lucide-react';
import { SelectionCard } from '../../components/selectionCard/SelectionCard';

export default function SensorySelectionPage() {
  const [colorPalette, setColorPalette] = useState('Pastéis');
  const [background, setBackground] = useState('Limpo');
  const [font, setFont] = useState('OpenDyslexic');

  return (
    <div className="max-w-7xl mx-auto p-6 flex-1 bg-white rounded-xl border border-gray-100 shadow-sm">
      {/* Header de Alerta/Dica */}
      <div className="bg-blue-50/50 border border-blue-100 rounded-2xl p-4 mb-8 flex items-start gap-3">
        <div className="bg-white p-2 rounded-lg shadow-sm">
          <Lightbulb className="text-yellow-500 w-5 h-5" />
        </div>
        <div>
          <h2 className="font-bold text-blue-900">Personalize para o conforto da criança</h2>
          <p className="text-sm text-blue-700/70">Ajuste as réguas de neurodivergência antes de gerar.</p>
        </div>
      </div>

      <div className="space-y-10">
        {/* Seção: Paleta de Cores */}
        <section>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-gray-800">Paleta de Cores</h3>
            <ChevronUp className="text-gray-400 w-5 h-5" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <SelectionCard 
              title="Realista" 
              img="/cards/color-realist.png" 
              active={colorPalette === 'Realista'} 
              onClick={() => setColorPalette('Realista')} 
            />
            <SelectionCard 
              title="Cores Pastéis" 
              subtitle="Suaves" 
              img="/cards/color-pastel.png" 
              active={colorPalette === 'Pastéis'} 
              onClick={() => setColorPalette('Pastéis')} 
            />
            <SelectionCard 
              title="Preto e Branco" 
              img="/cards/color-bw.png" 
              active={colorPalette === 'P&B'} 
              onClick={() => setColorPalette('P&B')} 
            />
          </div>
        </section>

        {/* Seção: Cenário de Fundo */}
        <section>
          <h3 className="text-lg font-bold text-gray-800 mb-4">Cenário de Fundo</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <SelectionCard 
              title="Rico em detalhes" 
              img="/cards/bg-detalhes.png" 
              active={background === 'Rico'} 
              onClick={() => setBackground('Rico')} 
            />
            <SelectionCard 
              title="Fundo Limpo" 
              subtitle="Focado" 
              img="/cards/bg-limpo.png" 
              active={background === 'Limpo'} 
              onClick={() => setBackground('Limpo')} 
            />
          </div>
        </section>

        {/* Seção: Fonte (Textos) */}
        <section>
          <h3 className="text-lg font-bold text-gray-800 mb-4">Fonte (Textos)</h3>
          <div className="flex gap-4">
            <button 
              onClick={() => setFont('OpenDyslexic')}
              className={`flex-1 p-4 rounded-xl border-2 flex items-center justify-center gap-3 font-bold transition-all ${font === 'OpenDyslexic' ? 'border-blue-600 bg-blue-50 text-blue-900' : 'border-gray-100 text-gray-500'}`}
            >
              {font === 'OpenDyslexic' && <CheckCircle2 className="w-5 h-5 fill-blue-600 text-white" />}
              OpenDyslexic
            </button>
            <button 
              onClick={() => setFont('Arial')}
              className={`flex-1 p-4 rounded-xl border-2 flex items-center justify-center gap-3 font-bold transition-all ${font === 'Arial' ? 'border-blue-600 bg-blue-50 text-blue-900' : 'border-gray-100 text-gray-500'}`}
            >
              <span className="text-xl italic">A</span> Arial Maiúscula
            </button>
          </div>
        </section>

        {/* Footer com Dica e Botão Final */}
        <div className="space-y-4 pt-4">
          <div className="bg-orange-50 p-3 rounded-xl flex items-center gap-2">
            <Lightbulb className="text-yellow-600 w-4 h-4" />
            <p className="text-xs text-orange-800 font-medium">
              Dica: Essas configurações ajudam a reduzir sobrecarga visual e melhoram a compreensão.
            </p>
          </div>
        </div>
      </div>
      <Link href="/dashboard/sensory" className="w-full bg-indigo-500 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-indigo-100 hover:bg-indigo-600 transition">
        Próximo passo <ArrowRight size={18} />
        </Link>
    </div>
  );
}