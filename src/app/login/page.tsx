// src/app/login/page.tsx
import Link from 'next/link';
import styles from './login.module.css';

export default function LoginPage() {
  return (
    <div className={styles.container}>
      <div className={styles.loginBox}>
        <div className={styles.logo}>
          <div className={styles.logoIcon}>N</div>
          <h1>NeuroNarrativa AI</h1>
        </div>
        
        <p className={styles.subtitle}>Histórias que conectam, terapias que transformam.</p>
        
        {/* Futura implementação de Form aqui  */}
        <div className={styles.formPlaceholder}>
          <input type="email" placeholder="E-mail corporativo" className={styles.input} disabled />
          <input type="password" placeholder="Senha" className={styles.input} disabled />
        </div>

        <Link href="/dashboard" className={styles.loginBtn}>
          Entrar no Sistema
        </Link>
        
        <p className={styles.footer}>Acesso Seguro (B2B)</p>
      </div>
    </div>
  );
}