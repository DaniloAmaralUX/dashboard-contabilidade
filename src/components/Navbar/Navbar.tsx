import { LogOut, Building2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { logout, getCurrentUser } from '../../utils/auth';

export const Navbar = () => {
  const navigate = useNavigate();
  const user = getCurrentUser();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-background border-b border-neutral-light">
      <div className="container-padding">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <Building2 className="w-8 h-8 text-primary" />
            <h1 className="text-xl font-bold text-neutral-dark">
              Dashboard Contabilidade
            </h1>
          </div>
          
          {user && (
            <div className="flex items-center gap-4">
              <span className="text-sm text-neutral-dark hidden sm:block">
                {user.nome || user.email}
              </span>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 text-sm text-neutral-dark hover:bg-neutral-light rounded-small transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Sair</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

