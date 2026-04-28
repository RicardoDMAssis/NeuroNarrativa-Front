"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Users, Settings, LogOut } from 'lucide-react';

export default function Sidebar() {
  const pathname = usePathname();

  const menuItems = [
    { icon: <Home size={24} />, path: '/dashboard' },
    { icon: <Users size={24} />, path: '/dashboard/patientPage' },
    { icon: <Settings size={24} />, path: '/dashboard/configs' },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-20 bg-white border-r border-gray-200 flex flex-col items-center py-6 z-50">
      <div className="mb-10 bg-primary text-white w-12 h-12 flex items-center justify-center rounded-xl font-bold text-xl shadow-lg shadow-primary/20">
        N
      </div>
      
      <nav className="flex flex-col gap-6 flex-1">
        {menuItems.map((item) => (
          <Link 
            key={item.path} 
            href={item.path}
            className={`p-3 rounded-xl transition-all ${
              pathname === item.path 
                ? 'bg-indigo-50 text-primary shadow-inner' 
                : 'text-gray-400 hover:bg-gray-50 hover:text-gray-600'
            }`}
          >
            {item.icon}
          </Link>
        ))}
      </nav>

      <Link href="/login" className="mt-auto p-3 text-gray-400 hover:text-red-500 transition-colors">
        <LogOut size={24} />
      </Link>
    </aside>
  );
}