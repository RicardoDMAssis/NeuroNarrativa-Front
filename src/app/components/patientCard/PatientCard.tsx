import { User } from 'lucide-react';

interface Patient {
  name: string;
  age: number;
  level: string;
  status?: string;
}

export const PatientCard = ({ name, age, level, status }: Patient) => (
  <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center overflow-hidden">
      <User className="text-blue-500 w-10 h-10" /> {/* Substituir por <img> quando tiver a foto */}
    </div>
    <div className="flex-1">
      <h3 className="font-bold text-gray-800 text-lg">{name}</h3>
      <p className="text-gray-500 text-sm">{age} anos • TEA {level}</p>
      {status && (
        <span className="text-green-600 text-xs font-medium flex items-center gap-1 mt-1">
          ● {status}
        </span>
      )}
    </div>
  </div>
);