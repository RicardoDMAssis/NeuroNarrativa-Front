import styles from './page.module.css';
import { Plus, Users, CreditCard, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function HomePage() {
  // CORREÇÃO: Caminhos das imagens agora começam com "/" para referenciar a pasta public corretamente
  const recentHQs = [
    { 
      id: 1, 
      title: 'O primeiro dia de aula do Pedro', 
      date: 'Gerada há 2 dias', 
      patient: 'Pedro, 6 anos', 
      image: '/cards/image-escola-narrativa.jpeg' 
    },
    { 
      id: 2, 
      title: 'Indo ao dentista sem medo', 
      date: 'Gerada há 5 dias', 
      patient: 'Maria, 7 anos', 
      image: '/cards/image-dentista-narrativa.jpeg' // Ajustado para o nome que você usou no git
    },
    { 
      id: 3, 
      title: 'Hora de arrumar os brinquedos', 
      date: 'Gerada há 1 semana', 
      patient: 'Lucas, 5 anos', 
      image: '/cards/image-brinquedos-narrativa.jpeg' 
    },
  ];

  return (
    <div className={styles.pageWrapper}>
      <header className={styles.header}>
        <div>
          <h1>Bem-vindo de volta, João! 👋</h1>
          <p>Aqui está o resumo do seu mês.</p>
        </div>
      </header>

      {/* Stats Grid */}
      <section className={styles.statsGrid}>
        <div className={styles.statCard}>
          <span className={styles.statValue}>15</span>
          <span className={styles.statLabel}>HQs geradas este mês</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statValue}>8</span>
          <span className={styles.statLabel}>Pacientes ativos</span>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statHeader}>
            <span className={styles.statValue}>320</span>
            <CreditCard size={20} className={styles.iconCloud} />
          </div>
          <span className={styles.statLabel}>Créditos restantes</span>
        </div>
      </section>

      {/* Quick Actions */}
      <section className={styles.actions}>
        <Link href="/dashboard/create" className={styles.btnPrimary}>
          <Plus size={24} />
          <div>
            <strong>Criar Nova HQ</strong>
            <span>Começar agora</span>
          </div>
        </Link>
        <Link href="/dashboard/patientPage" className={styles.btnSecondary}>
          <Users size={24} />
          <div>
            <strong>Gerenciar Pacientes</strong>
            <span>Ver todos</span>
          </div>
        </Link>
      </section>

      {/* Recent HQs Section */}
      <section className="mt-8">
        <h3 className="font-bold text-gray-800 mb-4 px-1">Atividades Recentes</h3>
        <div className="space-y-3">
          {recentHQs.map((hq, index) => (
            <div 
              key={hq.id} 
              className="flex items-center gap-4 p-3 bg-white border border-gray-100 rounded-2xl hover:shadow-md transition-all cursor-pointer group"
            >
              {/* MINIATURA DA HQ */}
              <div className="relative w-20 h-20 flex-shrink-0 bg-gray-50 rounded-xl overflow-hidden border border-gray-100">
                <Image 
                  // Fallback para evitar erro de URL inválida caso a string esteja vazia
                  src={hq.image || '/cards/placeholder-hq.png'}
                  alt={`Preview de ${hq.title}`}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300" 
                  sizes="80px"
                  // Carrega a primeira imagem com prioridade para performance (LCP)
                  priority={index === 0}
                />
              </div>

              {/* INFORMAÇÕES DA HQ */}
              <div className="flex-1">
                <h4 className="font-bold text-gray-800 text-sm leading-tight mb-1">
                  {hq.title}
                </h4>
                <p className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">
                  {hq.date} • {hq.patient}
                </p>
              </div>

              <div className="p-2 text-gray-300 group-hover:text-blue-600 group-hover:translate-x-1 transition-all">
                <ArrowRight size={20} />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}