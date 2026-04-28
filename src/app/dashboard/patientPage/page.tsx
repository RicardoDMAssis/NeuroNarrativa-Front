'use client';
import { useState } from 'react';
import { Search, Plus } from 'lucide-react';
import { PatientCard } from '../../components/patientCard/PatientCard';
import { PatientModal } from '../../components/patientModal/patientModal';

export default function PatientsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const mockPatients = [
    { name: 'Pedro Silva', age: 6, level: 'Nível 2' },
    { name: 'Maria Oliveira', age: 7, level: 'Nível 2', status: 'Modelo pronto' },
    { name: 'Lucas Santos', age: 5, level: 'Nível 1' },
    { name: 'Gabriel Lima', age: 8, level: 'Nível 3' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-blue-900">Pacientes</h1>
            <p className="text-gray-500 text-sm">Seus pacientes, com segurança e carinho.</p>
          </div>
        </div>

        <div className="flex gap-3 mb-8">
          <div className="flex-1 bg-white flex items-center px-4 rounded-xl border border-gray-100 shadow-sm">
            <Search className="text-gray-400 w-5 h-5" />
            <input type="text" placeholder="Buscar paciente..." className="w-full p-3 outline-none bg-transparent" />
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-xl font-bold flex items-center gap-2 shadow-md hover:bg-blue-700 transition"
          >
            <Plus size={20} /> Novo Paciente
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {mockPatients.map((p, i) => (
            <PatientCard key={i} {...p} />
          ))}
        </div>

        <PatientModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      </div>
    </div>
  );
}