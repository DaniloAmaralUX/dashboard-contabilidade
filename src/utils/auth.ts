import { User, UserRole } from '../types';

const STORAGE_KEY = 'dashboard_auth';

export const login = (email: string, password: string, role: UserRole): User | null => {
  // Simulação de autenticação
  if (role === 'escritorio' && email === 'escritorio@contabilidade.com' && password === 'admin123') {
    const user: User = {
      id: 'usr001',
      email,
      role: 'escritorio',
      nome: 'Escritório Contábil'
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    return user;
  }
  
  if (role === 'cliente' && email === 'cliente@empresa.com' && password === 'cliente123') {
    const user: User = {
      id: 'cli001',
      email,
      role: 'cliente',
      nome: 'Cliente Demo'
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    return user;
  }
  
  return null;
};

export const logout = (): void => {
  localStorage.removeItem(STORAGE_KEY);
};

export const getCurrentUser = (): User | null => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return null;
  try {
    return JSON.parse(stored) as User;
  } catch {
    return null;
  }
};

export const isAuthenticated = (): boolean => {
  return getCurrentUser() !== null;
};

