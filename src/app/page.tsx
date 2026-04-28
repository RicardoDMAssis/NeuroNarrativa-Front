// src/app/page.tsx
import { redirect } from 'next/navigation';

/**
 * A página raiz atua como um roteador de entrada.
 * Em um cenário real de Hackathon, aqui seria verificada a autenticação.
 */
export default function RootPage() {
  // Redireciona automaticamente para a rota de login [cite: 55, 57]
  redirect('/login');
}