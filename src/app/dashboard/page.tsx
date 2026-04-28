import styles from './page.module.css';
import { Plus, Users, CreditCard, ChevronRight } from 'lucide-react';
import Link from 'next/link';

export default function HomePage() {
  const recentHQs = [
    { id: 1, title: 'O primeiro dia de aula do Pedro', date: 'Gerada há 2 dias', patient: 'Pedro, 6 anos' },
    { id: 2, title: 'Indo ao dentista sem medo', date: 'Gerada há 5 dias', patient: 'Maria, 7 anos' },
    { id: 3, title: 'Hora de arrumar os brinquedos', date: 'Gerada há 1 semana', patient: 'Lucas, 5 anos' },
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

      {/* Recents */}
      <section className={styles.recents}>
        <div className={styles.sectionHeader}>
          <h2>Recentes</h2>
          <button className={styles.textBtn}>Ver todas</button>
        </div>
        
        <div className={styles.list}>
          {recentHQs.map((hq) => (
            <div key={hq.id} className={styles.listItem}>
              <div className={styles.itemInfo}>
                <div className={styles.avatarPlaceholder} />
                <div>
                  <h3>{hq.title}</h3>
                  <p>{hq.date} • {hq.patient}</p>
                </div>
              </div>
              <button className={styles.btnOpen}>Abrir</button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}