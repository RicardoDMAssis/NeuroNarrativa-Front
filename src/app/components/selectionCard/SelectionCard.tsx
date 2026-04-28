/* eslint-disable @typescript-eslint/no-explicit-any */
import Image from 'next/image'; // Importação essencial no Next.js
import { CheckCircle2 } from 'lucide-react';

export const SelectionCard = ({ title, subtitle, img, active, onClick }: any) => {
  return (
    <div 
      onClick={onClick}
      className={`relative cursor-pointer rounded-2xl border-2 transition-all overflow-hidden bg-white ${
        active ? 'border-blue-500 ring-4 ring-blue-50' : 'border-gray-100 hover:border-gray-200 shadow-sm'
      }`}
    >
      {/* Container da Imagem */}
      <div className="h-24 w-full relative bg-gray-100">
        <Image 
          src={img} 
          alt={title}
          fill // Faz a imagem preencher todo o container pai (o div de h-24)
          className="object-cover" // Garante que a imagem cubra a área sem distorcer
          sizes="(max-width: 768px) 100vw, 33vw" // Ajuda o Next a otimizar o carregamento
        />
        {/* Overlay suave para dar profundidade */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/5" />
      </div>

      {/* Textos abaixo da imagem */}
      <div className="p-3 text-center">
        <p className={`font-bold text-sm ${active ? 'text-blue-900' : 'text-gray-700'}`}>
          {title}
        </p>
        {subtitle && (
          <p className="text-[10px] text-gray-400 font-medium uppercase tracking-tight">
            {subtitle}
          </p>
        )}
      </div>

      {/* Check de Selecionado */}
      {active && (
        <div className="absolute top-2 right-2 z-10">
          <CheckCircle2 className="w-6 h-6 fill-blue-500 text-white shadow-md rounded-full" />
        </div>
      )}
    </div>
  );
}