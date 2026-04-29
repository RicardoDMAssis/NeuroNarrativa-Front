'use client';
import { CheckCircle2, Printer, Smartphone, Copy, MessageCircle, Lock, ShieldCheck, ArrowRight } from 'lucide-react';
import Image from 'next/image';

export default function ExportPage() {
  const hqLink = "neuronnarrativa.ai/hq/abc123";

  const copyToClipboard = () => {
    navigator.clipboard.writeText(hqLink);
    alert("Link copiado!");
  };

  return (
    <div className="max-w-7xl mx-auto p-6 flex-1 bg-white rounded-xl border border-gray-100 shadow-sm">
      
      {/* Banner de Sucesso */}
      <div className="bg-green-50 border border-green-100 rounded-2xl p-6 mb-8 flex items-center gap-4">
        <div className="bg-white p-2 rounded-full shadow-sm">
          <CheckCircle2 className="text-green-500 w-8 h-8" />
        </div>
        <div>
          <h2 className="font-bold text-green-900 text-xl flex items-center gap-2">
            Sua história está pronta! 🎉
          </h2>
          <p className="text-green-700/70 font-medium">Compartilhe o aprendizado além da clínica.</p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-6 mb-8">
        
        {/* Card: Exportar para Impressão */}
        <div className="flex-1 bg-blue-50/30 border border-blue-100 rounded-3xl p-6 flex flex-col items-center text-center">
          <div className="flex items-center gap-2 text-blue-900 font-bold mb-4 self-start">
            <Printer className="w-5 h-5" /> Exportar para Impressão
          </div>
          <p className="text-sm text-gray-600 mb-6 text-left w-full">
            Gere um PDF em alta qualidade, formato A4, pronto para imprimir.
          </p>
          
          {/* Preview da HQ */}
          <div className="relative w-full aspect-[4/3] bg-white rounded-xl shadow-lg border border-gray-200 mb-6 overflow-hidden p-2 group cursor-zoom-in">
             <Image 
                src="/cards/image-dentista-narrativa.jpeg" 
                alt="Preview da HQ" 
                fill 
                className="object-contain p-2 group-hover:scale-105 transition-transform"
             />
             {/* Simulação de bordas de papel/grampos no lado */}
             <div className="absolute left-1 top-1/2 -translate-y-1/2 flex flex-col gap-2">
                {[1,2,3].map(i => <div key={i} className="w-1.5 h-1.5 rounded-full bg-gray-300" />)}
             </div>
          </div>

          <button className="w-full bg-blue-600 hover:bg-blue-700 hover:cursor-pointer text-white py-4 rounded-2xl font-bold transition-all shadow-lg shadow-blue-100 mt-auto">
            Gerar PDF (A4)
          </button>
        </div>

        {/* Card: Compartilhar com a Família */}
        <div className="flex-1 bg-blue-50/30 border border-blue-100 rounded-3xl p-6">
          <div className="flex items-center gap-2 text-blue-900 font-bold mb-4">
            <Smartphone className="w-5 h-5" /> Compartilhar com a Família
          </div>
          <p className="text-sm text-gray-600 mb-6">
            Envie um link seguro para a família ler junto com a criança.
          </p>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-gray-800">O link expira em</span>
              <span className="bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                ⚡ 7 dias
              </span>
            </div>
            <p className="text-xs text-gray-500">Após isso, o acesso é bloqueado.</p>

            {/* Input de Link */}
            <div className="flex items-center bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
              <div className="px-3 text-blue-600 text-xs truncate flex-1 font-medium">
                {hqLink}
              </div>
              <button 
                onClick={copyToClipboard}
                className="p-3 bg-gray-50 border-l border-gray-100 hover:bg-gray-100 text-blue-600 transition"
              >
                <Copy size={18} />
              </button>
            </div>

            <button 
              onClick={copyToClipboard}
              className="w-full border-2 border-blue-100 text-blue-700 hover:cursor-pointer py-3 rounded-2xl font-bold hover:bg-blue-50 transition"
            >
              Copiar link
            </button>

            <button className="w-full bg-green-50 text-green-700 py-4 hover:cursor-pointer rounded-2xl font-bold flex items-center justify-center gap-2 border border-green-100 hover:bg-green-100 transition shadow-sm">
              <MessageCircle className="fill-green-700 text-green-50 text-xs" /> Compartilhar via WhatsApp
            </button>
          </div>
        </div>
      </div>

      {/* Footer de Segurança */}
      <div className="bg-blue-50/40 rounded-2xl p-4 flex items-center justify-between border border-blue-50">
        <div className="flex items-center gap-4">
          <div className="bg-white p-2 rounded-xl shadow-sm border border-blue-100">
            <Lock className="text-blue-500 w-6 h-6" />
          </div>
          <div>
            <h4 className="font-bold text-blue-900 text-sm">Segurança em primeiro lugar</h4>
            <p className="text-xs text-blue-700/60">Protegemos os dados do seu paciente em todas as etapas.</p>
          </div>
        </div>
        <ShieldCheck className="text-blue-400 w-8 h-8 opacity-50" />
      </div>

    </div>
  );
}