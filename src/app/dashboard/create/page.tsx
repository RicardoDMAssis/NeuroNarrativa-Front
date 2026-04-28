'use client';

import { useState } from 'react';
import { ChevronDown, Pencil, Plus, User, ArrowRight, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function CreateActivityPage() {
  const [selectedTheme, setSelectedTheme] = useState('Tomar Vacina');
  const [selectedFeeling, setSelectedFeeling] = useState('Frustração');

  const themes = [
    { id: 'vacina', label: 'Tomar Vacina', icon: '💉', color: 'bg-blue-50 border-blue-200 text-blue-700' },
    { id: 'dentista', label: 'Ir ao Dentista', icon: '🦷', color: 'bg-green-50 border-green-200 text-green-700' },
    { id: 'cabelo', label: 'Cortar o Cabelo', icon: '✂️', color: 'bg-purple-50 border-purple-200 text-purple-700' },
    { id: 'raiva', label: 'Regulação de Raiva', icon: '❤️‍🔥', color: 'bg-red-50 border-red-200 text-red-700' },
  ];

  const feelings = [
    { id: 'frustracao', label: 'Frustração', icon: '😡' },
    { id: 'resiliencia', label: 'Resiliência', icon: '💪' },
    { id: 'alegria', label: 'Alegria', icon: '😄' },
  ];

  return (
    /* REMOVIDO: items-center | ADICIONADO: flex flex-col w-full */
    <div className="max-w-7xl mx-auto p-6 bg-white rounded-xl border border-gray-100 shadow-sm flex flex-col w-full">
      
      {/* Seleção de Paciente */}
      <section className="mb-8 w-full">
        <label className="block font-bold text-gray-800 mb-1">Selecione o paciente</label>
        <p className="text-xs text-gray-500 mb-3">O modelo facial será carregado automaticamente.</p>
        <div className="flex items-center justify-between p-3 border border-gray-100 rounded-2xl bg-gray-50/50 w-full">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-200 rounded-full flex items-center justify-center overflow-hidden">
               <User className="text-blue-500 w-6 h-6" />
            </div>
            <div>
              <p className="font-bold text-sm text-gray-800">Pedro Silva <span className="font-normal text-gray-500">• 6 anos • TEA Nível 1</span></p>
            </div>
          </div>  
          <div className="flex items-center gap-1 text-green-600 text-xs font-bold cursor-pointer">
            Modelo ativo <ChevronDown size={14} />
          </div>
        </div>
      </section>

      {/* Escolha o Tema */}
      <section className="mb-8 w-full">
        <h3 className="font-bold text-gray-800 mb-4">Escolha o tema (AVDs)</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 w-full">
          {themes.map((theme) => (
            <button
              key={theme.id}
              onClick={() => setSelectedTheme(theme.label)}
              className={`flex flex-col items-center hover:cursor-pointer p-4 rounded-xl border-2 transition-all ${
                selectedTheme === theme.label ? theme.color : 'border-transparent bg-gray-50 hover:bg-gray-100'
              }`}
            >
              <span className="text-2xl mb-2">{theme.icon}</span>
              <span className="text-xs font-bold leading-tight text-center">{theme.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Tema Personalizado */}
      <section className="mb-8 w-full">
        <h3 className="font-bold text-gray-800 mb-2">Ou crie um tema personalizado</h3>
        <div className="relative w-full">
          <input 
            type="text" 
            placeholder="Ex: 'Entender que precisa esperar sua vez'" 
            className="w-full bg-gray-50 border border-gray-100 rounded-xl p-3 pr-10 text-sm outline-none focus:ring-2 focus:ring-blue-500 transition-all"
          />
          <Pencil className="absolute right-3 top-3 text-gray-400" size={18} />
        </div>
      </section>

      {/* Sentimento Foco */}
      <section className="mb-8 w-full">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-gray-800">Sentimento foco</h3>
          <ChevronDown size={18} className="text-gray-400" />
        </div>
        <div className="flex items-center justify-around gap-4 w-full py-2">
          {feelings.map((feeling) => (
            <button key={feeling.id} 
              onClick={() => setSelectedFeeling(feeling.label)}
              className={`flex flex-col items-center p-4 rounded-2xl border-2 transition-all min-w-[100px] hover:cursor-pointer ${
                selectedFeeling === feeling.label ? 'border-blue-500 bg-blue-50 text-blue-700 shadow-sm' : 'border-gray-50 bg-gray-50 text-gray-400'
              }`}
            >
              <span className="text-3xl mb-1">{feeling.icon}</span>
              <span className="text-[10px] font-bold uppercase tracking-wider">{feeling.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Coadjuvantes */}
      <section className="mb-10 w-full">
        <h3 className="font-bold text-gray-800 mb-1">Coadjuvantes na história</h3>
        <p className="text-xs text-gray-500 mb-4">Quem estará nas cenas com o(a) Pedro?</p>
        <div className="flex flex-wrap gap-6">
          {['Mãe', 'Pai', 'Professora', 'Colega'].map((role) => (
            <div key={role} className="flex flex-col items-center group cursor-pointer">
              <div className="w-14 h-14 bg-orange-100 rounded-full mb-1 border-2 border-transparent group-hover:border-blue-500 transition-all flex items-center justify-center">
                <User className="text-orange-400 w-8 h-8" />
              </div>
              <span className="text-xs font-medium text-gray-600">{role}</span>
            </div>
          ))}
          <div className="flex flex-col items-center group">
            <button className="w-14 h-14 border-2 border-dashed border-gray-200 rounded-full flex items-center justify-center text-gray-400 group-hover:border-blue-300 group-hover:text-blue-400 transition-all">
              <Plus size={24} />
            </button>
            <span className="text-xs font-medium text-gray-600 mt-1">Outro</span>
          </div>
        </div>
      </section>

      {/* BOTÃO PRÓXIMO PASSO - Ajustado para ocupar largura total e visual da Tela 5 */}
      <div className="w-full mt-auto">
        <Link 
          href="/dashboard/sensory" 
          className="w-full bg-[#7c3aed] hover:bg-[#6d28d9] text-white py-5 rounded-2xl font-bold text-xl flex flex-col items-center justify-center shadow-xl shadow-indigo-100 transition-all group no-underline"
        >
          <div className="flex items-center gap-2">
            Próximo passo <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </div>
          <span className="text-xs opacity-80 font-normal">Configurações Sensoriais</span>
        </Link>
      </div>

    </div>
  );
}