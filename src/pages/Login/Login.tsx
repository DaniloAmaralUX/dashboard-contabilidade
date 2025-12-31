import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Building2 } from 'lucide-react';
import { PrimaryButton } from '../../components/Button';
import { login } from '../../utils/auth';
import { UserRole } from '../../types';

const loginSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'Senha deve ter no mínimo 6 caracteres'),
});

type LoginFormData = z.infer<typeof loginSchema>;

export const Login = () => {
  const [userType, setUserType] = useState<UserRole>('escritorio');
  const [error, setError] = useState<string>('');
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema)
  });

  const onSubmit = async (data: LoginFormData) => {
    setError('');
    const user = login(data.email, data.password, userType);
    
    if (user) {
      if (user.role === 'escritorio') {
        navigate('/escritorio');
      } else {
        navigate(`/cliente/CLI001?token=${btoa('CLI001')}`);
      }
    } else {
      setError('Credenciais inválidas. Use: escritorio@contabilidade.com/admin123 ou cliente@empresa.com/cliente123');
    }
  };

  return (
    <div className="min-h-screen bg-surface flex items-center justify-center container-padding">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <Building2 className="w-16 h-16 text-primary" />
          </div>
          <h1 className="text-3xl font-bold text-neutral-dark mb-2">
            Dashboard Contabilidade
          </h1>
          <p className="text-neutral-dark/60">
            Acesse sua conta para continuar
          </p>
        </div>

        <div className="bg-background rounded-card card-shadow p-8">
          {/* Toggle Escritório/Cliente */}
          <div className="flex gap-2 mb-6 p-1 bg-neutral-light rounded-small">
            <button
              type="button"
              onClick={() => setUserType('escritorio')}
              className={`
                flex-1 py-2 px-4 rounded-small text-sm font-semibold transition-colors
                ${userType === 'escritorio' 
                  ? 'bg-primary text-white' 
                  : 'text-neutral-dark/60 hover:text-neutral-dark'
                }
              `}
            >
              Escritório
            </button>
            <button
              type="button"
              onClick={() => setUserType('cliente')}
              className={`
                flex-1 py-2 px-4 rounded-small text-sm font-semibold transition-colors
                ${userType === 'cliente' 
                  ? 'bg-primary text-white' 
                  : 'text-neutral-dark/60 hover:text-neutral-dark'
                }
              `}
            >
              Cliente
            </button>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-neutral-dark mb-2">
                Email
              </label>
              <input
                id="email"
                type="email"
                {...register('email')}
                className="w-full px-4 py-3 border border-neutral-light rounded-small focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="seu@email.com"
              />
              {errors.email && (
                <p className="mt-1 text-sm text-danger">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-neutral-dark mb-2">
                Senha
              </label>
              <input
                id="password"
                type="password"
                {...register('password')}
                className="w-full px-4 py-3 border border-neutral-light rounded-small focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="••••••••"
              />
              {errors.password && (
                <p className="mt-1 text-sm text-danger">{errors.password.message}</p>
              )}
            </div>

            {error && (
              <div className="p-3 bg-danger/10 border border-danger/20 rounded-small">
                <p className="text-sm text-danger">{error}</p>
              </div>
            )}

            <PrimaryButton type="submit" isLoading={isSubmitting} className="w-full">
              Entrar
            </PrimaryButton>
          </form>

          <div className="mt-6 p-4 bg-neutral-light rounded-small">
            <p className="text-xs text-neutral-dark/60 text-center">
              <strong>Demo:</strong><br />
              Escritório: escritorio@contabilidade.com / admin123<br />
              Cliente: cliente@empresa.com / cliente123
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

