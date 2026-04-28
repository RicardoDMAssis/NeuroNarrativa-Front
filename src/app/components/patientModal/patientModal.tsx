import { X, Upload } from 'lucide-react';

export const PatientModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl w-full max-w-lg overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-blue-900">Novo Paciente</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><X /></button>
        </div>

        <form className="p-6 space-y-4">
          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-sm font-bold text-gray-700">Nome</label>
              <input type="text" placeholder="Ex: João Silva" className="w-full border rounded-lg p-2 mt-1 focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
            <div className="w-24">
              <label className="block text-sm font-bold text-gray-700">Idade</label>
              <div className="flex items-center gap-2 border rounded-lg p-2 mt-1">
                <input type="number" className="w-full outline-none" />
                <span className="text-gray-400 text-xs">anos</span>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Nível de Suporte (TEA)</label>
            <div className="flex gap-2">
              {['Nível 1', 'Nível 2', 'Nível 3'].map((lvl) => (
                <button key={lvl} type="button" className={`flex-1 py-2 px-4 rounded-lg border transition ${lvl === 'Nível 1' ? 'bg-blue-600 text-white' : 'bg-gray-50 text-gray-600'}`}>
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          <div className="border-2 border-dashed border-blue-200 rounded-xl p-8 text-center bg-blue-50/50">
            <Upload className="mx-auto text-blue-500 mb-2" />
            <p className="text-sm text-blue-900 font-medium">Arraste e solte as fotos aqui</p>
            <p className="text-xs text-gray-500">ou clique para selecionar (10-20 fotos)</p>
          </div>

          <div className="flex items-start gap-2 py-2">
            <input type="checkbox" className="mt-1" id="consent" />
            <label htmlFor="consent" className="text-xs text-gray-600 leading-tight">
              Confirmo que possuo o <span className="text-blue-600 underline">consentimento</span> dos pais/responsáveis para o uso provisório da imagem...
            </label>
          </div>

          <div className="flex gap-3 pt-4">
            <button type="button" onClick={onClose} className="flex-1 py-3 font-bold text-gray-600">Cancelar</button>
            <button type="submit" className="flex-1 py-3 font-bold bg-blue-600 text-white rounded-xl shadow-lg shadow-blue-200">Salvar Paciente</button>
          </div>
        </form>
      </div>
    </div>
  );
};